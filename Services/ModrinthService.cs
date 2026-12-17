using System;
using System.Collections.Concurrent;
using System.Collections.Generic;
using System.IO;
using System.IO.Compression;
using System.Linq;
using System.Net.Http;
using System.Net.Http.Headers;
using System.Security.Cryptography;
using System.Text;
using System.Text.Encodings.Web;
using System.Text.Json;
using System.Text.RegularExpressions;
using System.Threading;
using System.Threading.Tasks;
using TLauncher.Models;

namespace TLauncher.Services
{
    public class ModrinthService : IDisposable
    {
        private const string BaseUrl = "https://api.modrinth.com/v2";
        private const int MaxDependencyDepth = 6;

        private static readonly JsonSerializerOptions JsonOpts = new()
        {
            PropertyNameCaseInsensitive = true,
            WriteIndented = true,
            Encoder = JavaScriptEncoder.UnsafeRelaxedJsonEscaping
        };

        private static readonly Regex TomlSectionRegex = new(@"^\s*\[\[?([^\]]+)\]\]?\s*$", RegexOptions.Compiled);
        private static readonly Regex TomlKeyValueRegex = new(@"^\s*([A-Za-z0-9_.-]+)\s*=\s*(.+?)\s*$", RegexOptions.Compiled);
        private static readonly Regex ReleaseMcVersionRegex = new(@"^(\d+)\.(\d+)(?:\.(\d+))?$", RegexOptions.Compiled);
        private static readonly TimeSpan RealVersionCacheTtl = TimeSpan.FromMinutes(10);

        private readonly StorageService _storage;
        private readonly HttpClient _http;
        private readonly object _trackedLock = new();
        private readonly ConcurrentDictionary<string, CachedRealVersions> _realVersionCache = new(StringComparer.OrdinalIgnoreCase);
        private readonly SemaphoreSlim _versionFetchSemaphore = new(8, 8);

        private sealed class CachedRealVersions
        {
            public DateTimeOffset CachedAt { get; init; }
            public List<string> ReleaseVersions { get; init; } = new();
            public List<string> AllVersions { get; init; } = new();
            public HashSet<string> AllGameVersionsSet { get; init; } = new(StringComparer.OrdinalIgnoreCase);
        }

        public ModrinthService(StorageService storage)
        {
            _storage = storage;
            _http = new HttpClient { Timeout = TimeSpan.FromSeconds(30) };
            _http.DefaultRequestHeaders.UserAgent.ParseAdd($"TBLauncher/{StorageService.LauncherVersion} (desktop)");
            _http.DefaultRequestHeaders.Accept.Add(new MediaTypeWithQualityHeaderValue("application/json"));
        }

        public async Task<ModrinthSearchResponse> SearchAsync(
            string query,
            string projectType,
            string? mcVersion,
            string? loader,
            string? category,
            string? sortIndex,
            int limit,
            int offset,
            bool showSnapshots = false)
        {
            var type = NormalizeProjectType(projectType);
            var index = sortIndex?.Trim().ToLowerInvariant() switch
            {
                "relevance" => "relevance",
                "updated" => "updated",
                "follows" => "follows",
                "newest" => "newest",
                _ => "downloads"
            };

            var clampedLimit = Math.Clamp(limit <= 0 ? 24 : limit, 1, 100);
            var clampedOffset = Math.Max(0, offset);
            var cleanMc = string.IsNullOrWhiteSpace(mcVersion) ? null : mcVersion.Trim();
            var cleanLoader = string.IsNullOrWhiteSpace(loader) ? null : loader.Trim().ToLowerInvariant();
            var cleanCategory = string.IsNullOrWhiteSpace(category) ? null : category.Trim().ToLowerInvariant();

            var result = await ExecuteSearchRequestAsync(
                query ?? "",
                type,
                cleanMc,
                cleanLoader,
                cleanCategory,
                index,
                clampedLimit,
                clampedOffset);

            // For shaders and resourcepacks, many packs do not tag every minor MC patch immediately.
            // If filtering by exact mc_version returned 0 hits, retry cleanly without the version facet.
            if (type != "mod" && result.TotalHits == 0 && !string.IsNullOrEmpty(cleanMc))
            {
                result = await ExecuteSearchRequestAsync(
                    query ?? "",
                    type,
                    null,
                    null,
                    cleanCategory,
                    index,
                    clampedLimit,
                    clampedOffset);
            }

            if (result.Hits.Count > 0)
            {
                await EnrichHitsWithRealVersionsAsync(result.Hits, type, cleanMc, cleanLoader, showSnapshots);

                // When searching for a specific MC version, prioritize hits that ACTUALLY have a downloadable file for it,
                // preserving Modrinth's sort order within each group.
                if (!string.IsNullOrEmpty(cleanMc))
                {
                    result.Hits = result.Hits
                        .Select((hit, idx) => (hit, idx))
                        .OrderByDescending(x => x.hit.SupportsTargetMc)
                        .ThenBy(x => x.idx)
                        .Select(x => x.hit)
                        .ToList();
                }
            }

            return result;
        }

        private async Task EnrichHitsWithRealVersionsAsync(
            List<ModrinthSearchHit> hits,
            string defaultType,
            string? targetMcVersion,
            string? targetLoader,
            bool showSnapshots)
        {
            var tasks = hits.Select(hit => EnrichSingleHitAsync(hit, defaultType, targetMcVersion, targetLoader, showSnapshots));
            await Task.WhenAll(tasks);
        }

        private async Task EnrichSingleHitAsync(
            ModrinthSearchHit hit,
            string defaultType,
            string? targetMcVersion,
            string? targetLoader,
            bool showSnapshots)
        {
            var hitType = NormalizeProjectType(string.IsNullOrWhiteSpace(hit.ProjectType) ? defaultType : hit.ProjectType);
            var effectiveLoader = hitType == "mod" && !string.IsNullOrWhiteSpace(targetLoader) && targetLoader != "vanilla"
                ? targetLoader
                : "";

            var resolved = await GetCachedRealVersionsAsync(hit.ProjectId, hitType, effectiveLoader);
            if (resolved is not null)
            {
                var displayVersions = showSnapshots ? resolved.AllVersions : resolved.ReleaseVersions;
                hit.Versions = new List<string>(displayVersions);
                hit.MinVersion = displayVersions.Count > 0 ? displayVersions[0] : null;
                hit.MaxVersion = displayVersions.Count > 0 ? displayVersions[^1] : null;
                hit.SupportsTargetMc = string.IsNullOrWhiteSpace(targetMcVersion)
                    ? displayVersions.Count > 0
                    : resolved.AllGameVersionsSet.Contains(targetMcVersion);
                return;
            }

            // Network/rate-limit fallback: sanitize the raw search versions so bogus tags never leak through
            var fallbackAll = hit.Versions
                .Where(v => !string.IsNullOrWhiteSpace(v))
                .Distinct(StringComparer.OrdinalIgnoreCase)
                .OrderBy(v => v, McReleaseVersionComparer.Instance)
                .ToList();
            var fallbackRelease = fallbackAll
                .Where(IsOfficialReleaseVersion)
                .ToList();
            var fallbackDisplay = showSnapshots ? fallbackAll : fallbackRelease;

            hit.Versions = fallbackDisplay;
            hit.MinVersion = fallbackDisplay.Count > 0 ? fallbackDisplay[0] : null;
            hit.MaxVersion = fallbackDisplay.Count > 0 ? fallbackDisplay[^1] : null;
            hit.SupportsTargetMc = string.IsNullOrWhiteSpace(targetMcVersion)
                ? fallbackDisplay.Count > 0
                : fallbackAll.Contains(targetMcVersion, StringComparer.OrdinalIgnoreCase);
        }

        private async Task<CachedRealVersions?> GetCachedRealVersionsAsync(
            string projectId,
            string projectType,
            string effectiveLoader)
        {
            if (string.IsNullOrWhiteSpace(projectId)) return null;

            var cacheKey = $"{projectId.Trim()}|{projectType}|{effectiveLoader}";
            var now = DateTimeOffset.UtcNow;
            if (_realVersionCache.TryGetValue(cacheKey, out var cached) &&
                (now - cached.CachedAt) < RealVersionCacheTtl)
            {
                return cached;
            }

            await _versionFetchSemaphore.WaitAsync();
            try
            {
                // Double-check after acquiring semaphore
                if (_realVersionCache.TryGetValue(cacheKey, out cached) &&
                    (DateTimeOffset.UtcNow - cached.CachedAt) < RealVersionCacheTtl)
                {
                    return cached;
                }

                var url = $"{BaseUrl}/project/{Uri.EscapeDataString(projectId.Trim())}/version";
                string[]? loaderFilter = null;
                if (projectType == "mod" && !string.IsNullOrEmpty(effectiveLoader))
                {
                    loaderFilter = effectiveLoader == "quilt"
                        ? new[] { "quilt", "fabric" }
                        : new[] { effectiveLoader };
                    var loadersJson = JsonSerializer.Serialize(loaderFilter);
                    url += $"?loaders={Uri.EscapeDataString(loadersJson)}";
                }

                using var resp = await _http.GetAsync(url);
                if (!resp.IsSuccessStatusCode)
                {
                    return null;
                }

                var body = await resp.Content.ReadAsStringAsync();
                using var doc = JsonDocument.Parse(body);
                if (doc.RootElement.ValueKind != JsonValueKind.Array)
                {
                    return null;
                }

                var allSet = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
                foreach (var v in doc.RootElement.EnumerateArray())
                {
                    // Ensure this version actually has a downloadable file
                    var (fileName, downloadUrl, _, _) = ExtractPrimaryFile(v);
                    if (string.IsNullOrWhiteSpace(fileName) || string.IsNullOrWhiteSpace(downloadUrl))
                        continue;

                    // Defensive check: verify loader matches if filtering mods by loader
                    if (loaderFilter is not null)
                    {
                        var vLoaders = GetStringList(v, "loaders");
                        bool loaderOk = vLoaders.Any(vl =>
                            loaderFilter.Any(f => string.Equals(vl, f, StringComparison.OrdinalIgnoreCase)));
                        if (!loaderOk) continue;
                    }

                    foreach (var gv in GetStringList(v, "game_versions"))
                    {
                        var trimmedGv = gv.Trim();
                        if (!string.IsNullOrEmpty(trimmedGv))
                        {
                            allSet.Add(trimmedGv);
                        }
                    }
                }

                var allSorted = allSet
                    .OrderBy(v => v, McReleaseVersionComparer.Instance)
                    .ToList();
                var releaseSorted = allSorted
                    .Where(IsOfficialReleaseVersion)
                    .ToList();

                var entry = new CachedRealVersions
                {
                    CachedAt = DateTimeOffset.UtcNow,
                    ReleaseVersions = releaseSorted,
                    AllVersions = allSorted,
                    AllGameVersionsSet = allSet
                };

                _realVersionCache[cacheKey] = entry;
                return entry;
            }
            catch
            {
                return null;
            }
            finally
            {
                _versionFetchSemaphore.Release();
            }
        }

        internal static bool IsOfficialReleaseVersion(string? version)
        {
            if (string.IsNullOrWhiteSpace(version)) return false;
            var m = ReleaseMcVersionRegex.Match(version.Trim());
            if (!m.Success) return false;
            if (!int.TryParse(m.Groups[1].Value, out var major)) return false;

            // Classic Minecraft releases (1.0 - 1.21.x) and Mojang's 2026+ year-based releases (26.1+).
            // Excludes April Fools "2.0" and non-MC numbering like "0.x".
            return major == 1 || (major >= 26 && major <= 99);
        }

        private sealed class McReleaseVersionComparer : IComparer<string>
        {
            public static readonly McReleaseVersionComparer Instance = new();

            public int Compare(string? x, string? y)
            {
                if (ReferenceEquals(x, y)) return 0;
                if (x is null) return -1;
                if (y is null) return 1;

                var mx = ReleaseMcVersionRegex.Match(x.Trim());
                var my = ReleaseMcVersionRegex.Match(y.Trim());

                if (mx.Success && my.Success)
                {
                    int majX = int.Parse(mx.Groups[1].Value);
                    int majY = int.Parse(my.Groups[1].Value);
                    int cmp = majX.CompareTo(majY);
                    if (cmp != 0) return cmp;

                    int minX = int.Parse(mx.Groups[2].Value);
                    int minY = int.Parse(my.Groups[2].Value);
                    cmp = minX.CompareTo(minY);
                    if (cmp != 0) return cmp;

                    int patX = mx.Groups[3].Success ? int.Parse(mx.Groups[3].Value) : 0;
                    int patY = my.Groups[3].Success ? int.Parse(my.Groups[3].Value) : 0;
                    return patX.CompareTo(patY);
                }

                return string.Compare(x, y, StringComparison.OrdinalIgnoreCase);
            }
        }

        private async Task<ModrinthSearchResponse> ExecuteSearchRequestAsync(
            string query,
            string type,
            string? mcVersion,
            string? loader,
            string? category,
            string index,
            int limit,
            int offset)
        {
            var facets = new List<List<string>>
            {
                new() { $"project_type:{type}" }
            };

            if (!string.IsNullOrWhiteSpace(mcVersion))
            {
                facets.Add(new List<string> { $"versions:{mcVersion}" });
            }

            // CRITICAL: Only filter by mod loader when searching mods AND loader is non-empty and not vanilla.
            // Shaders (Iris/OptiFine) and resourcepacks must NEVER be filtered by fabric/forge/neoforge/quilt.
            if (type == "mod" && !string.IsNullOrWhiteSpace(loader) && loader != "vanilla")
            {
                if (loader == "quilt")
                {
                    facets.Add(new List<string> { "categories:quilt", "categories:fabric" });
                }
                else
                {
                    facets.Add(new List<string> { $"categories:{loader}" });
                }
            }

            if (!string.IsNullOrWhiteSpace(category))
            {
                facets.Add(new List<string> { $"categories:{category}" });
            }

            var facetsJson = JsonSerializer.Serialize(facets);
            var url = $"{BaseUrl}/search?query={Uri.EscapeDataString(query)}" +
                      $"&facets={Uri.EscapeDataString(facetsJson)}" +
                      $"&index={Uri.EscapeDataString(index)}" +
                      $"&limit={limit}&offset={offset}";

            using var resp = await _http.GetAsync(url);
            if (!resp.IsSuccessStatusCode)
            {
                throw new InvalidOperationException($"Modrinth arama isteği başarısız oldu (HTTP {(int)resp.StatusCode}).");
            }

            var body = await resp.Content.ReadAsStringAsync();
            using var doc = JsonDocument.Parse(body);
            var root = doc.RootElement;
            var result = new ModrinthSearchResponse
            {
                TotalHits = root.TryGetProperty("total_hits", out var th) && th.TryGetInt32(out var thVal) ? thVal : 0,
                Offset = root.TryGetProperty("offset", out var of) && of.TryGetInt32(out var ofVal) ? ofVal : offset,
                Limit = root.TryGetProperty("limit", out var lm) && lm.TryGetInt32(out var lmVal) ? lmVal : limit,
                Hits = new List<ModrinthSearchHit>()
            };

            if (root.TryGetProperty("hits", out var hitsEl) && hitsEl.ValueKind == JsonValueKind.Array)
            {
                foreach (var h in hitsEl.EnumerateArray())
                {
                    string? iconUrl = null;
                    if (h.TryGetProperty("icon_url", out var ic) && ic.ValueKind == JsonValueKind.String)
                    {
                        var rawIcon = ic.GetString();
                        if (!string.IsNullOrWhiteSpace(rawIcon)) iconUrl = rawIcon;
                    }

                    result.Hits.Add(new ModrinthSearchHit
                    {
                        ProjectId = GetStr(h, "project_id"),
                        Slug = GetStr(h, "slug"),
                        Title = GetStr(h, "title"),
                        Author = GetStr(h, "author"),
                        Description = GetStr(h, "description"),
                        Downloads = h.TryGetProperty("downloads", out var dl) && dl.TryGetInt64(out var dlVal) ? dlVal : 0,
                        ProjectType = GetStr(h, "project_type", type),
                        IconUrl = iconUrl,
                        Versions = GetStringList(h, "versions")
                    });
                }
            }

            return result;
        }

        public async Task<List<ModrinthVersionInfo>> GetProjectVersionsAsync(string projectId)
        {
            if (string.IsNullOrWhiteSpace(projectId))
                throw new ArgumentException("project_id gereklidir.");

            var url = $"{BaseUrl}/project/{Uri.EscapeDataString(projectId.Trim())}/version";
            using var resp = await _http.GetAsync(url);
            if (!resp.IsSuccessStatusCode)
            {
                throw new InvalidOperationException($"Modrinth sürüm listesi alınamadı (HTTP {(int)resp.StatusCode}).");
            }

            var body = await resp.Content.ReadAsStringAsync();
            using var doc = JsonDocument.Parse(body);
            var list = new List<(ModrinthVersionInfo Info, DateTimeOffset Published, int Index)>();
            if (doc.RootElement.ValueKind != JsonValueKind.Array) return new List<ModrinthVersionInfo>();

            int idx = 0;
            foreach (var v in doc.RootElement.EnumerateArray())
            {
                var (fileName, downloadUrl, fileSize, _) = ExtractPrimaryFile(v);
                var publishedRaw = GetStr(v, "date_published");
                var published = ParsePublishedDate(publishedRaw);

                list.Add((
                    new ModrinthVersionInfo
                    {
                        Id = GetStr(v, "id"),
                        ProjectId = GetStr(v, "project_id", projectId),
                        Name = GetStr(v, "name"),
                        VersionNumber = GetStr(v, "version_number"),
                        VersionType = GetStr(v, "version_type", "release"),
                        GameVersions = GetStringList(v, "game_versions"),
                        Loaders = GetStringList(v, "loaders"),
                        FileName = fileName,
                        DownloadUrl = downloadUrl,
                        FileSize = fileSize,
                        DatePublished = string.IsNullOrEmpty(publishedRaw) ? null : publishedRaw
                    },
                    published,
                    idx++
                ));
            }

            return list
                .OrderByDescending(x => x.Published)
                .ThenBy(x => x.Index)
                .Select(x => x.Info)
                .ToList();
        }

        public async Task<ModrinthInstallResult> InstallAsync(InstanceProfile instance, string projectId, string? versionId)
        {
            if (string.IsNullOrWhiteSpace(projectId))
                throw new ArgumentException("project_id gereklidir.");

            var cleanProjectId = projectId.Trim();

            // Fetch project info to determine canonical project_id, project_type, and real title
            var (canonicalProjectId, projectType, projectTitle, fetchedProject) = await FetchProjectMetaAsync(cleanProjectId);

            JsonDocument? versionDoc = null;
            try
            {
                if (!string.IsNullOrWhiteSpace(versionId))
                {
                    using var vResp = await _http.GetAsync($"{BaseUrl}/version/{Uri.EscapeDataString(versionId.Trim())}");
                    if (!vResp.IsSuccessStatusCode)
                    {
                        throw new InvalidOperationException($"Seçilen sürüm bulunamadı (HTTP {(int)vResp.StatusCode}).");
                    }
                    versionDoc = JsonDocument.Parse(await vResp.Content.ReadAsStringAsync());

                    var verProjId = GetStr(versionDoc.RootElement, "project_id");
                    if (!fetchedProject && !string.IsNullOrEmpty(verProjId))
                    {
                        var retryMeta = await FetchProjectMetaAsync(verProjId);
                        canonicalProjectId = retryMeta.ProjectId;
                        projectType = retryMeta.ProjectType;
                        projectTitle = retryMeta.Title;
                        fetchedProject = retryMeta.Found;
                    }

                    if (!fetchedProject)
                    {
                        projectType = InferProjectTypeFromVersion(versionDoc.RootElement, projectType);
                    }
                }
                else
                {
                    var normalizedLoader = (instance.Loader ?? "vanilla").Trim().ToLowerInvariant();
                    if (projectType == "mod" && normalizedLoader == "vanilla")
                    {
                        throw new InvalidOperationException(
                            "Vanilla profillere mod kurulamaz. Mod kurmak için Fabric, Quilt, Forge veya NeoForge profili seçin. / Cannot install mods onto a Vanilla profile.");
                    }

                    versionDoc = await ResolveBestVersionDocAsync(canonicalProjectId, projectType, instance.McVersion, normalizedLoader);
                    if (versionDoc is null)
                    {
                        throw new InvalidOperationException(
                            $"Bu profil ({instance.McVersion} / {instance.Loader}) için uyumlu sürüm bulunamadı. / No compatible version found for {instance.McVersion} ({instance.Loader}).");
                    }
                }

                var vEl = versionDoc.RootElement;
                var resolvedVersionId = GetStr(vEl, "id");
                var resolvedVersionNum = GetStr(vEl, "version_number");
                var (fileName, downloadUrl, _, expectedSha1) = ExtractPrimaryFile(vEl);

                if (string.IsNullOrWhiteSpace(downloadUrl) || string.IsNullOrWhiteSpace(fileName))
                {
                    throw new InvalidOperationException("İndirilebilir birincil dosya bulunamadı.");
                }

                var subFolder = GetContentSubfolder(projectType);
                var targetDir = Path.Combine(_storage.GetInstanceGameDir(instance), subFolder);
                Directory.CreateDirectory(targetDir);

                var safeFileName = SanitizeDownloadFileName(fileName);
                var destPath = Path.Combine(targetDir, safeFileName);
                var actualSha1 = await DownloadAndVerifyFileAsync(downloadUrl, destPath, expectedSha1);

                // Remove older file of the same project if filename changed so no duplicate JARs remain
                RemoveStaleTrackedFile(instance, targetDir, canonicalProjectId, safeFileName);

                UpsertTrackedMod(instance, new TrackedModEntry
                {
                    FileName = safeFileName,
                    ProjectId = canonicalProjectId,
                    VersionId = resolvedVersionId,
                    Title = projectTitle,
                    VersionNumber = resolvedVersionNum,
                    ProjectType = projectType,
                    Sha1 = actualSha1
                });

                var installedDeps = new List<string>();
                if (subFolder == "mods")
                {
                    var visited = new HashSet<string>(StringComparer.OrdinalIgnoreCase)
                    {
                        canonicalProjectId
                    };
                    await InstallRequiredDependenciesRecursiveAsync(
                        instance,
                        targetDir,
                        vEl,
                        visited,
                        installedDeps,
                        depth: 0);
                }

                return new ModrinthInstallResult
                {
                    PrimaryFile = safeFileName,
                    DependenciesInstalled = installedDeps,
                    ProjectType = projectType,
                    TargetFolder = subFolder
                };
            }
            finally
            {
                versionDoc?.Dispose();
            }
        }

        public List<InstalledModInfo> ListInstalledMods(InstanceProfile instance)
        {
            var modsDir = Path.Combine(_storage.GetInstanceGameDir(instance), "mods");
            if (!Directory.Exists(modsDir)) return new List<InstalledModInfo>();

            var tracked = LoadTrackedMods(instance);
            var trackedMap = new Dictionary<string, TrackedModEntry>(StringComparer.OrdinalIgnoreCase);
            foreach (var entry in tracked)
            {
                if (string.IsNullOrEmpty(entry.FileName)) continue;
                if (!string.IsNullOrEmpty(entry.ProjectType) &&
                    !string.Equals(entry.ProjectType, "mod", StringComparison.OrdinalIgnoreCase))
                {
                    continue;
                }
                trackedMap[StripDisabledSuffix(entry.FileName)] = entry;
            }

            var result = new List<InstalledModInfo>();
            foreach (var filePath in Directory.EnumerateFiles(modsDir))
            {
                var name = Path.GetFileName(filePath);
                var isJar = name.EndsWith(".jar", StringComparison.OrdinalIgnoreCase);
                var isDisabledJar = name.EndsWith(".jar.disabled", StringComparison.OrdinalIgnoreCase);
                if (!isJar && !isDisabledJar) continue;

                var fi = new FileInfo(filePath);
                var baseName = StripDisabledSuffix(name);
                trackedMap.TryGetValue(baseName, out var meta);

                string? title = !string.IsNullOrWhiteSpace(meta?.Title) ? meta.Title : null;
                string? version = !string.IsNullOrWhiteSpace(meta?.VersionNumber) ? meta.VersionNumber : null;

                if (title is null || version is null)
                {
                    var jarMeta = ReadJarModMetadata(filePath);
                    title ??= jarMeta.Title;
                    version ??= jarMeta.Version;
                }

                result.Add(new InstalledModInfo
                {
                    FileName = name,
                    Title = !string.IsNullOrWhiteSpace(title) ? title : FormatDisplayName(baseName),
                    VersionNumber = version,
                    SizeBytes = fi.Length,
                    Enabled = !isDisabledJar,
                    ProjectId = meta?.ProjectId,
                    VersionId = meta?.VersionId
                });
            }

            return result.OrderBy(m => m.Title ?? m.FileName, StringComparer.OrdinalIgnoreCase).ToList();
        }

        public bool ToggleMod(InstanceProfile instance, string fileName)
        {
            var safeName = ValidateModFileName(fileName);
            var modsDir = Path.Combine(_storage.GetInstanceGameDir(instance), "mods");
            var srcPath = Path.Combine(modsDir, safeName);
            if (!File.Exists(srcPath))
                throw new FileNotFoundException("Mod dosyası bulunamadı.", safeName);

            bool nowEnabled;
            string destName;
            if (safeName.EndsWith(".disabled", StringComparison.OrdinalIgnoreCase))
            {
                destName = safeName[..^".disabled".Length];
                nowEnabled = true;
            }
            else
            {
                destName = safeName + ".disabled";
                nowEnabled = false;
            }

            var destPath = Path.Combine(modsDir, destName);
            File.Move(srcPath, destPath, overwrite: true);

            // Keep tracked metadata filename in sync with toggled state
            lock (_trackedLock)
            {
                var tracked = LoadTrackedModsUnsafe(instance);
                var baseName = StripDisabledSuffix(safeName);
                bool modified = false;
                foreach (var entry in tracked)
                {
                    if (string.Equals(StripDisabledSuffix(entry.FileName), baseName, StringComparison.OrdinalIgnoreCase) &&
                        (string.IsNullOrEmpty(entry.ProjectType) || string.Equals(entry.ProjectType, "mod", StringComparison.OrdinalIgnoreCase)))
                    {
                        entry.FileName = destName;
                        modified = true;
                    }
                }
                if (modified)
                {
                    SaveTrackedModsUnsafe(instance, tracked);
                }
            }

            return nowEnabled;
        }

        public void DeleteMod(InstanceProfile instance, string fileName)
        {
            var safeName = ValidateModFileName(fileName);
            var modsDir = Path.Combine(_storage.GetInstanceGameDir(instance), "mods");
            var path = Path.Combine(modsDir, safeName);
            if (File.Exists(path))
            {
                File.Delete(path);
            }

            lock (_trackedLock)
            {
                var tracked = LoadTrackedModsUnsafe(instance);
                var baseName = StripDisabledSuffix(safeName);
                if (tracked.RemoveAll(t =>
                    string.Equals(StripDisabledSuffix(t.FileName), baseName, StringComparison.OrdinalIgnoreCase) &&
                    (string.IsNullOrEmpty(t.ProjectType) || string.Equals(t.ProjectType, "mod", StringComparison.OrdinalIgnoreCase))) > 0)
                {
                    SaveTrackedModsUnsafe(instance, tracked);
                }
            }
        }

        public async Task<List<ModUpdateInfo>> CheckModUpdatesAsync(InstanceProfile instance)
        {
            var modsDir = Path.Combine(_storage.GetInstanceGameDir(instance), "mods");
            var loader = (instance.Loader ?? "vanilla").Trim().ToLowerInvariant();
            if (!Directory.Exists(modsDir) || loader == "vanilla" || string.IsNullOrWhiteSpace(instance.McVersion))
                return new List<ModUpdateInfo>();

            var hashToFiles = new Dictionary<string, List<(string FileName, string FullPath)>>(StringComparer.OrdinalIgnoreCase);
            foreach (var filePath in Directory.EnumerateFiles(modsDir))
            {
                var name = Path.GetFileName(filePath);
                if (!name.EndsWith(".jar", StringComparison.OrdinalIgnoreCase) &&
                    !name.EndsWith(".jar.disabled", StringComparison.OrdinalIgnoreCase))
                    continue;

                try
                {
                    var fi = new FileInfo(filePath);
                    if (fi.Length <= 0) continue;
                    var sha1 = await ComputeSha1Async(filePath);
                    if (!hashToFiles.TryGetValue(sha1, out var list))
                    {
                        list = new List<(string, string)>();
                        hashToFiles[sha1] = list;
                    }
                    list.Add((name, filePath));
                }
                catch
                {
                    // Skip unreadable/locked file
                }
            }

            if (hashToFiles.Count == 0) return new List<ModUpdateInfo>();

            var loaders = loader == "quilt"
                ? new[] { "quilt", "fabric" }
                : new[] { loader };

            var tracked = LoadTrackedMods(instance);
            var updates = new List<ModUpdateInfo>();

            // Query Modrinth bulk hash update endpoint in chunks of 100 hashes
            var allHashes = hashToFiles.Keys.ToList();
            for (int i = 0; i < allHashes.Count; i += 100)
            {
                var chunk = allHashes.Skip(i).Take(100).ToArray();
                var reqObj = new
                {
                    hashes = chunk,
                    algorithm = "sha1",
                    loaders,
                    game_versions = new[] { instance.McVersion.Trim() }
                };

                using var content = new StringContent(JsonSerializer.Serialize(reqObj), Encoding.UTF8, "application/json");
                using var resp = await _http.PostAsync($"{BaseUrl}/version_files/update", content);
                if (!resp.IsSuccessStatusCode) continue;

                var body = await resp.Content.ReadAsStringAsync();
                using var doc = JsonDocument.Parse(body);
                if (doc.RootElement.ValueKind != JsonValueKind.Object) continue;

                foreach (var prop in doc.RootElement.EnumerateObject())
                {
                    var oldHash = prop.Name;
                    if (!hashToFiles.TryGetValue(oldHash, out var matchedFiles)) continue;

                    var vEl = prop.Value;
                    var latestVersionId = GetStr(vEl, "id");
                    var latestVersionNum = GetStr(vEl, "version_number");
                    var latestProjectId = GetStr(vEl, "project_id");
                    var (_, _, _, primarySha1) = ExtractPrimaryFile(vEl);

                    // Skip if this version already matches our current file hash
                    if (string.IsNullOrEmpty(primarySha1) || VersionContainsSha1(vEl, oldHash))
                        continue;

                    foreach (var (fileName, fullPath) in matchedFiles)
                    {
                        var baseName = StripDisabledSuffix(fileName);
                        var meta = tracked.FirstOrDefault(t =>
                            string.Equals(StripDisabledSuffix(t.FileName), baseName, StringComparison.OrdinalIgnoreCase) &&
                            (string.IsNullOrEmpty(t.ProjectType) || string.Equals(t.ProjectType, "mod", StringComparison.OrdinalIgnoreCase)));

                        if (!string.IsNullOrEmpty(meta?.VersionId) &&
                            string.Equals(meta.VersionId, latestVersionId, StringComparison.OrdinalIgnoreCase))
                        {
                            continue;
                        }

                        var currentVer = !string.IsNullOrWhiteSpace(meta?.VersionNumber)
                            ? meta.VersionNumber
                            : ReadJarModMetadata(fullPath).Version ?? baseName;

                        updates.Add(new ModUpdateInfo
                        {
                            FileName = fileName,
                            CurrentVersion = currentVer,
                            LatestVersionId = latestVersionId,
                            LatestVersionNumber = latestVersionNum,
                            ProjectId = latestProjectId
                        });
                    }
                }
            }

            return updates;
        }

        public async Task<ModUpdateResult> UpdateInstanceModsAsync(InstanceProfile instance, string? singleFileName = null)
        {
            var updates = await CheckModUpdatesAsync(instance);
            bool isSingleTarget = !string.IsNullOrWhiteSpace(singleFileName);
            if (isSingleTarget)
            {
                updates = updates
                    .Where(u => string.Equals(u.FileName, singleFileName!.Trim(), StringComparison.OrdinalIgnoreCase))
                    .ToList();
            }

            var modsDir = Path.Combine(_storage.GetInstanceGameDir(instance), "mods");
            Directory.CreateDirectory(modsDir);
            var updatedNames = new List<string>();

            foreach (var upd in updates)
            {
                try
                {
                    using var vDoc = await FetchVersionDocAsync(upd.LatestVersionId);
                    if (vDoc is null)
                    {
                        if (isSingleTarget) throw new InvalidOperationException("Güncel sürüm bilgisi Modrinth'ten alınamadı.");
                        continue;
                    }

                    var vEl = vDoc.RootElement;
                    var (newFileName, downloadUrl, _, expectedSha1) = ExtractPrimaryFile(vEl);
                    if (string.IsNullOrEmpty(newFileName) || string.IsNullOrEmpty(downloadUrl))
                    {
                        if (isSingleTarget) throw new InvalidOperationException("Güncel sürümün indirilebilir dosyası bulunamadı.");
                        continue;
                    }

                    var wasDisabled = upd.FileName.EndsWith(".disabled", StringComparison.OrdinalIgnoreCase);
                    var cleanNewBase = SanitizeDownloadFileName(newFileName);
                    var safeNewName = cleanNewBase + (wasDisabled ? ".disabled" : "");
                    var destPath = Path.Combine(modsDir, safeNewName);
                    var actualSha1 = await DownloadAndVerifyFileAsync(downloadUrl, destPath, expectedSha1);

                    var oldPath = Path.Combine(modsDir, ValidateModFileName(upd.FileName));
                    if (!string.Equals(oldPath, destPath, StringComparison.OrdinalIgnoreCase) && File.Exists(oldPath))
                    {
                        File.Delete(oldPath);
                    }

                    var existing = LoadTrackedMods(instance).FirstOrDefault(t =>
                        string.Equals(StripDisabledSuffix(t.FileName), StripDisabledSuffix(upd.FileName), StringComparison.OrdinalIgnoreCase));

                    string title = existing?.Title ?? "";
                    if (string.IsNullOrWhiteSpace(title) && !string.IsNullOrWhiteSpace(upd.ProjectId))
                    {
                        var meta = await FetchProjectMetaAsync(upd.ProjectId);
                        if (meta.Found && !string.IsNullOrWhiteSpace(meta.Title))
                        {
                            title = meta.Title;
                        }
                    }
                    if (string.IsNullOrWhiteSpace(title))
                    {
                        title = ReadJarModMetadata(destPath).Title ?? FormatDisplayName(cleanNewBase);
                    }

                    lock (_trackedLock)
                    {
                        var tracked = LoadTrackedModsUnsafe(instance);
                        var oldBase = StripDisabledSuffix(upd.FileName);
                        var newBase = StripDisabledSuffix(safeNewName);
                        tracked.RemoveAll(t =>
                            string.Equals(StripDisabledSuffix(t.FileName), oldBase, StringComparison.OrdinalIgnoreCase) ||
                            string.Equals(StripDisabledSuffix(t.FileName), newBase, StringComparison.OrdinalIgnoreCase) ||
                            (!string.IsNullOrEmpty(upd.ProjectId) && string.Equals(t.ProjectId, upd.ProjectId, StringComparison.OrdinalIgnoreCase)));

                        tracked.Add(new TrackedModEntry
                        {
                            FileName = safeNewName,
                            ProjectId = upd.ProjectId,
                            VersionId = upd.LatestVersionId,
                            Title = title,
                            VersionNumber = upd.LatestVersionNumber,
                            ProjectType = "mod",
                            Sha1 = actualSha1
                        });
                        SaveTrackedModsUnsafe(instance, tracked);
                    }

                    // Ensure any newly introduced required dependencies are installed too
                    var visited = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
                    if (!string.IsNullOrEmpty(upd.ProjectId)) visited.Add(upd.ProjectId);
                    var depList = new List<string>();
                    await InstallRequiredDependenciesRecursiveAsync(instance, modsDir, vEl, visited, depList, depth: 0);

                    updatedNames.Add($"{title} → {upd.LatestVersionNumber}");
                }
                catch when (!isSingleTarget)
                {
                    // Continue updating remaining mods in bulk mode
                }
            }

            return new ModUpdateResult { UpdatedMods = updatedNames };
        }

        // --- Dependency Recursion & Resolution Helpers ---

        private async Task InstallRequiredDependenciesRecursiveAsync(
            InstanceProfile instance,
            string modsDir,
            JsonElement versionEl,
            HashSet<string> visitedProjectIds,
            List<string> installedDeps,
            int depth)
        {
            if (depth >= MaxDependencyDepth) return;
            if (!versionEl.TryGetProperty("dependencies", out var depsEl) || depsEl.ValueKind != JsonValueKind.Array)
                return;

            var loader = (instance.Loader ?? "vanilla").Trim().ToLowerInvariant();

            foreach (var dep in depsEl.EnumerateArray())
            {
                var depType = GetStr(dep, "dependency_type");
                if (!string.Equals(depType, "required", StringComparison.OrdinalIgnoreCase)) continue;

                var depProjId = GetStr(dep, "project_id");
                var depVerId = GetStr(dep, "version_id");
                if (string.IsNullOrEmpty(depProjId) && string.IsNullOrEmpty(depVerId)) continue;

                if (!string.IsNullOrEmpty(depProjId) && visitedProjectIds.Contains(depProjId))
                    continue;

                try
                {
                    using var depDoc = !string.IsNullOrEmpty(depVerId)
                        ? await FetchVersionDocAsync(depVerId)
                        : await ResolveBestVersionDocAsync(depProjId, "mod", instance.McVersion, loader);

                    if (depDoc is null) continue;

                    var depEl = depDoc.RootElement;
                    var resolvedProjId = GetStr(depEl, "project_id", depProjId);
                    if (string.IsNullOrEmpty(resolvedProjId)) continue;

                    // Cycle guard
                    if (!visitedProjectIds.Add(resolvedProjId)) continue;

                    // Skip if this dependency project already exists on disk in mods/
                    if (IsTrackedProjectPresentOnDisk(instance, modsDir, resolvedProjId))
                    {
                        continue;
                    }

                    var (depFile, depUrl, _, depExpectedSha1) = ExtractPrimaryFile(depEl);
                    if (string.IsNullOrEmpty(depFile) || string.IsNullOrEmpty(depUrl)) continue;

                    var safeDepFile = SanitizeDownloadFileName(depFile);
                    var depDest = Path.Combine(modsDir, safeDepFile);
                    var depDisabledDest = depDest + ".disabled";

                    string depSha1;
                    if (!File.Exists(depDest) && !File.Exists(depDisabledDest))
                    {
                        depSha1 = await DownloadAndVerifyFileAsync(depUrl, depDest, depExpectedSha1);
                        installedDeps.Add(safeDepFile);
                    }
                    else
                    {
                        var existingPath = File.Exists(depDest) ? depDest : depDisabledDest;
                        depSha1 = await ComputeSha1Async(existingPath);
                        safeDepFile = Path.GetFileName(existingPath);
                    }

                    var (_, _, depTitle, foundMeta) = await FetchProjectMetaAsync(resolvedProjId);
                    if (!foundMeta || string.IsNullOrWhiteSpace(depTitle))
                    {
                        var jarPath = Path.Combine(modsDir, safeDepFile);
                        depTitle = ReadJarModMetadata(jarPath).Title ?? FormatDisplayName(StripDisabledSuffix(safeDepFile));
                    }

                    UpsertTrackedMod(instance, new TrackedModEntry
                    {
                        FileName = safeDepFile,
                        ProjectId = resolvedProjId,
                        VersionId = GetStr(depEl, "id"),
                        Title = depTitle,
                        VersionNumber = GetStr(depEl, "version_number"),
                        ProjectType = "mod",
                        Sha1 = depSha1
                    });

                    // Recurse into the dependency's own required dependencies
                    await InstallRequiredDependenciesRecursiveAsync(
                        instance,
                        modsDir,
                        depEl,
                        visitedProjectIds,
                        installedDeps,
                        depth + 1);
                }
                catch
                {
                    // Non-fatal dependency fetch failure; continue remaining dependencies
                }
            }
        }

        private async Task<(string ProjectId, string ProjectType, string Title, bool Found)> FetchProjectMetaAsync(string projectIdOrSlug)
        {
            try
            {
                using var resp = await _http.GetAsync($"{BaseUrl}/project/{Uri.EscapeDataString(projectIdOrSlug)}");
                if (resp.IsSuccessStatusCode)
                {
                    using var pDoc = JsonDocument.Parse(await resp.Content.ReadAsStringAsync());
                    var root = pDoc.RootElement;
                    var id = GetStr(root, "id", projectIdOrSlug);
                    var type = NormalizeProjectType(GetStr(root, "project_type", "mod"));
                    var title = GetStr(root, "title", projectIdOrSlug);
                    return (id, type, title, true);
                }
            }
            catch
            {
                // Fallback below
            }

            return (projectIdOrSlug, "mod", projectIdOrSlug, false);
        }

        private async Task<JsonDocument?> FetchVersionDocAsync(string versionId)
        {
            using var resp = await _http.GetAsync($"{BaseUrl}/version/{Uri.EscapeDataString(versionId)}");
            if (!resp.IsSuccessStatusCode) return null;
            return JsonDocument.Parse(await resp.Content.ReadAsStringAsync());
        }

        private async Task<JsonDocument?> ResolveBestVersionDocAsync(string projectId, string projectType, string mcVersion, string loader)
        {
            var url = $"{BaseUrl}/project/{Uri.EscapeDataString(projectId)}/version";
            using var resp = await _http.GetAsync(url);
            if (!resp.IsSuccessStatusCode) return null;

            var body = await resp.Content.ReadAsStringAsync();
            using var doc = JsonDocument.Parse(body);
            if (doc.RootElement.ValueKind != JsonValueKind.Array) return null;

            var cleanMc = (mcVersion ?? "").Trim();
            var cleanLoader = (loader ?? "vanilla").Trim().ToLowerInvariant();
            var minorBranch = ExtractMinorBranch(cleanMc);

            var candidates = new List<(JsonElement Element, DateTimeOffset Published, int TypeScore, bool ExactMc, bool MinorMc)>();

            foreach (var v in doc.RootElement.EnumerateArray())
            {
                var gvs = GetStringList(v, "game_versions");
                var lds = GetStringList(v, "loaders").Select(l => l.ToLowerInvariant()).ToList();

                bool loaderMatch = projectType != "mod"
                    || (cleanLoader == "quilt"
                        ? (lds.Contains("quilt") || lds.Contains("fabric"))
                        : lds.Contains(cleanLoader));

                if (!loaderMatch) continue;

                bool exactMc = !string.IsNullOrEmpty(cleanMc) &&
                               gvs.Contains(cleanMc, StringComparer.OrdinalIgnoreCase);

                bool minorMc = exactMc || (!string.IsNullOrEmpty(minorBranch) &&
                               gvs.Any(g => string.Equals(ExtractMinorBranch(g), minorBranch, StringComparison.OrdinalIgnoreCase)));

                if (projectType == "mod" && !exactMc) continue;

                var vType = GetStr(v, "version_type", "release").ToLowerInvariant();
                int typeScore = vType == "release" ? 30 : vType == "beta" ? 20 : 10;
                var published = ParsePublishedDate(GetStr(v, "date_published"));

                candidates.Add((v, published, typeScore, exactMc, minorMc));
            }

            if (candidates.Count == 0) return null;

            // For mods: exactMc is always true.
            // For shaders/resourcepacks: prefer exactMc > same minor branch (e.g. 1.21.x) > any release,
            // and within each tier prefer release > beta > alpha, then newest published date.
            var best = candidates
                .OrderByDescending(c => c.ExactMc)
                .ThenByDescending(c => c.MinorMc)
                .ThenByDescending(c => c.TypeScore)
                .ThenByDescending(c => c.Published)
                .First();

            return JsonDocument.Parse(best.Element.GetRawText());
        }

        private async Task<string> DownloadAndVerifyFileAsync(string url, string destPath, string? expectedSha1)
        {
            var tmp = destPath + $".part-{Guid.NewGuid():N}";
            try
            {
                using var resp = await _http.GetAsync(url, HttpCompletionOption.ResponseHeadersRead);
                if (!resp.IsSuccessStatusCode)
                {
                    throw new InvalidOperationException($"Dosya indirilemedi (HTTP {(int)resp.StatusCode}).");
                }

                await using (var fs = File.Create(tmp))
                {
                    await resp.Content.CopyToAsync(fs);
                }

                var fi = new FileInfo(tmp);
                if (!fi.Exists || fi.Length <= 0)
                {
                    throw new InvalidOperationException("İndirilen dosya boş veya bozuk.");
                }

                var actualSha1 = await ComputeSha1Async(tmp);
                if (!string.IsNullOrWhiteSpace(expectedSha1) &&
                    !string.Equals(actualSha1, expectedSha1.Trim(), StringComparison.OrdinalIgnoreCase))
                {
                    throw new InvalidOperationException("İndirilen dosyanın SHA-1 doğrulaması başarısız oldu.");
                }

                File.Move(tmp, destPath, overwrite: true);
                return actualSha1;
            }
            catch
            {
                try { if (File.Exists(tmp)) File.Delete(tmp); } catch { }
                throw;
            }
        }

        // --- JAR Metadata Inspector (Fabric / Quilt / Forge / NeoForge) ---

        private static (string? Title, string? Version) ReadJarModMetadata(string jarPath)
        {
            var (_, title, version) = ReadJarModFullMetadata(jarPath);
            return (title, version);
        }

        internal static (string? ModId, string? Title, string? Version) ReadJarModFullMetadata(string jarPath)
        {
            try
            {
                using var zip = ZipFile.OpenRead(jarPath);

                // 1. Fabric: fabric.mod.json
                var fabricEntry = zip.GetEntry("fabric.mod.json");
                if (fabricEntry is not null)
                {
                    using var sr = new StreamReader(fabricEntry.Open(), Encoding.UTF8);
                    using var doc = JsonDocument.Parse(sr.ReadToEnd());
                    var root = doc.RootElement;
                    var modId = GetStr(root, "id");
                    var name = GetStr(root, "name");
                    if (string.IsNullOrWhiteSpace(name)) name = modId;
                    var ver = GetStr(root, "version");
                    if (!string.IsNullOrWhiteSpace(modId) || !string.IsNullOrWhiteSpace(name) || !string.IsNullOrWhiteSpace(ver))
                    {
                        return (
                            string.IsNullOrWhiteSpace(modId) ? null : modId.Trim(),
                            string.IsNullOrWhiteSpace(name) ? null : name.Trim(),
                            string.IsNullOrWhiteSpace(ver) ? null : ver.Trim());
                    }
                }

                // 2. Quilt: quilt.mod.json
                var quiltEntry = zip.GetEntry("quilt.mod.json");
                if (quiltEntry is not null)
                {
                    using var sr = new StreamReader(quiltEntry.Open(), Encoding.UTF8);
                    using var doc = JsonDocument.Parse(sr.ReadToEnd());
                    if (doc.RootElement.TryGetProperty("quilt_loader", out var ql) && ql.ValueKind == JsonValueKind.Object)
                    {
                        var modId = GetStr(ql, "id");
                        string? name = null;
                        if (ql.TryGetProperty("metadata", out var meta) && meta.ValueKind == JsonValueKind.Object)
                        {
                            name = GetStr(meta, "name");
                        }
                        if (string.IsNullOrWhiteSpace(name)) name = modId;
                        var ver = GetStr(ql, "version");
                        if (!string.IsNullOrWhiteSpace(modId) || !string.IsNullOrWhiteSpace(name) || !string.IsNullOrWhiteSpace(ver))
                        {
                            return (
                                string.IsNullOrWhiteSpace(modId) ? null : modId.Trim(),
                                string.IsNullOrWhiteSpace(name) ? null : name.Trim(),
                                string.IsNullOrWhiteSpace(ver) ? null : ver.Trim());
                        }
                    }
                }

                // 3. NeoForge / Forge: META-INF/neoforge.mods.toml or META-INF/mods.toml
                var tomlEntry = zip.GetEntry("META-INF/neoforge.mods.toml") ?? zip.GetEntry("META-INF/mods.toml");
                if (tomlEntry is not null)
                {
                    using var sr = new StreamReader(tomlEntry.Open(), Encoding.UTF8);
                    var (modId, name, ver) = ParseModsTomlFull(sr.ReadToEnd());

                    if (string.Equals(ver, "${file.jarVersion}", StringComparison.OrdinalIgnoreCase))
                    {
                        ver = ReadManifestImplementationVersion(zip);
                    }

                    if (!string.IsNullOrWhiteSpace(modId) || !string.IsNullOrWhiteSpace(name) || !string.IsNullOrWhiteSpace(ver))
                    {
                        return (modId, name, ver);
                    }
                }
            }
            catch
            {
                // Corrupt/non-standard JAR: gracefully fall back to filename
            }

            return (null, null, null);
        }

        private static (string? ModId, string? Title, string? Version) ParseModsTomlFull(string toml)
        {
            string? displayName = null;
            string? modId = null;
            string? version = null;
            bool inModsSection = false;
            bool capturedFirstMod = false;

            using var reader = new StringReader(toml);
            string? rawLine;
            while ((rawLine = reader.ReadLine()) is not null)
            {
                var line = StripTomlComment(rawLine).Trim();
                if (string.IsNullOrEmpty(line)) continue;

                var secMatch = TomlSectionRegex.Match(line);
                if (secMatch.Success)
                {
                    var secName = secMatch.Groups[1].Value.Trim();
                    if (string.Equals(secName, "mods", StringComparison.OrdinalIgnoreCase))
                    {
                        if (capturedFirstMod) break;
                        inModsSection = true;
                    }
                    else
                    {
                        if (inModsSection) capturedFirstMod = true;
                        inModsSection = false;
                    }
                    continue;
                }

                if (!inModsSection) continue;

                var kvMatch = TomlKeyValueRegex.Match(line);
                if (!kvMatch.Success) continue;

                var key = kvMatch.Groups[1].Value.Trim();
                var val = UnquoteTomlValue(kvMatch.Groups[2].Value);

                if (string.Equals(key, "displayName", StringComparison.OrdinalIgnoreCase) && string.IsNullOrWhiteSpace(displayName))
                {
                    displayName = val;
                    capturedFirstMod = true;
                }
                else if (string.Equals(key, "modId", StringComparison.OrdinalIgnoreCase) && string.IsNullOrWhiteSpace(modId))
                {
                    modId = val;
                    capturedFirstMod = true;
                }
                else if (string.Equals(key, "version", StringComparison.OrdinalIgnoreCase) && string.IsNullOrWhiteSpace(version))
                {
                    version = val;
                    capturedFirstMod = true;
                }
            }

            var title = !string.IsNullOrWhiteSpace(displayName) ? displayName : modId;
            return (
                string.IsNullOrWhiteSpace(modId) ? null : modId.Trim(),
                string.IsNullOrWhiteSpace(title) ? null : title.Trim(),
                string.IsNullOrWhiteSpace(version) ? null : version.Trim());
        }

        private static string StripTomlComment(string line)
        {
            bool inDouble = false;
            bool inSingle = false;
            for (int i = 0; i < line.Length; i++)
            {
                char c = line[i];
                if (c == '"' && !inSingle && (i == 0 || line[i - 1] != '\\')) inDouble = !inDouble;
                else if (c == '\'' && !inDouble) inSingle = !inSingle;
                else if (c == '#' && !inDouble && !inSingle) return line[..i];
            }
            return line;
        }

        private static string UnquoteTomlValue(string raw)
        {
            var s = raw.Trim();
            if (s.Length >= 6 && ((s.StartsWith("\"\"\"") && s.EndsWith("\"\"\"")) || (s.StartsWith("'''") && s.EndsWith("'''"))))
            {
                return s[3..^3].Trim();
            }
            if (s.Length >= 2 && ((s.StartsWith('"') && s.EndsWith('"')) || (s.StartsWith('\'') && s.EndsWith('\''))))
            {
                return s[1..^1].Trim();
            }
            return s;
        }

        private static string? ReadManifestImplementationVersion(ZipArchive zip)
        {
            try
            {
                var mf = zip.GetEntry("META-INF/MANIFEST.MF");
                if (mf is null) return null;
                using var sr = new StreamReader(mf.Open(), Encoding.UTF8);
                string? line;
                while ((line = sr.ReadLine()) is not null)
                {
                    if (line.StartsWith("Implementation-Version:", StringComparison.OrdinalIgnoreCase))
                    {
                        var val = line["Implementation-Version:".Length..].Trim();
                        if (!string.IsNullOrWhiteSpace(val)) return val;
                    }
                }
            }
            catch
            {
                // Ignore manifest parse error
            }
            return null;
        }

        // --- Utility Helpers ---

        private static string NormalizeProjectType(string? projectType)
        {
            return (projectType ?? "mod").Trim().ToLowerInvariant() switch
            {
                "shader" => "shader",
                "resourcepack" => "resourcepack",
                _ => "mod"
            };
        }

        private static string InferProjectTypeFromVersion(JsonElement versionEl, string fallback)
        {
            var loaders = GetStringList(versionEl, "loaders").Select(l => l.ToLowerInvariant()).ToList();
            var (fileName, _, _, _) = ExtractPrimaryFile(versionEl);
            if (loaders.Any(l => l is "iris" or "optifine" or "canvas" or "vanilla"))
                return "shader";
            if (loaders.Contains("minecraft") && fileName.EndsWith(".zip", StringComparison.OrdinalIgnoreCase))
                return "resourcepack";
            return fallback;
        }

        private static string GetContentSubfolder(string projectType) => projectType switch
        {
            "shader" => "shaderpacks",
            "resourcepack" => "resourcepacks",
            _ => "mods"
        };

        private static string ExtractMinorBranch(string mcVersion)
        {
            var parts = (mcVersion ?? "").Trim().Split('.');
            return parts.Length >= 2 ? $"{parts[0]}.{parts[1]}" : mcVersion ?? "";
        }

        private static DateTimeOffset ParsePublishedDate(string? raw)
        {
            return DateTimeOffset.TryParse(raw, out var dto) ? dto : DateTimeOffset.MinValue;
        }

        private static (string FileName, string Url, long Size, string Sha1) ExtractPrimaryFile(JsonElement versionEl)
        {
            if (!versionEl.TryGetProperty("files", out var filesEl) || filesEl.ValueKind != JsonValueKind.Array)
                return ("", "", 0, "");

            JsonElement? chosen = null;
            foreach (var f in filesEl.EnumerateArray())
            {
                if (chosen is null) chosen = f;
                if (f.TryGetProperty("primary", out var pr) && pr.ValueKind == JsonValueKind.True)
                {
                    chosen = f;
                    break;
                }
            }

            if (chosen is null) return ("", "", 0, "");
            var el = chosen.Value;
            long size = el.TryGetProperty("size", out var sz) && sz.TryGetInt64(out var szVal) ? szVal : 0;
            string sha1 = el.TryGetProperty("hashes", out var hashesEl) && hashesEl.ValueKind == JsonValueKind.Object
                ? GetStr(hashesEl, "sha1")
                : "";
            return (GetStr(el, "filename"), GetStr(el, "url"), size, sha1);
        }

        private static bool VersionContainsSha1(JsonElement versionEl, string sha1)
        {
            if (string.IsNullOrWhiteSpace(sha1)) return false;
            if (!versionEl.TryGetProperty("files", out var filesEl) || filesEl.ValueKind != JsonValueKind.Array)
                return false;

            foreach (var f in filesEl.EnumerateArray())
            {
                if (f.TryGetProperty("hashes", out var hashesEl) && hashesEl.ValueKind == JsonValueKind.Object)
                {
                    var fileSha1 = GetStr(hashesEl, "sha1");
                    if (string.Equals(fileSha1, sha1, StringComparison.OrdinalIgnoreCase))
                        return true;
                }
            }
            return false;
        }

        private static string SanitizeDownloadFileName(string fileName)
        {
            var name = Path.GetFileName(fileName ?? "").Trim();
            foreach (var ch in Path.GetInvalidFileNameChars())
            {
                name = name.Replace(ch, '_');
            }
            if (string.IsNullOrWhiteSpace(name) || name == "." || name == "..")
                throw new InvalidOperationException("Geçersiz indirilen dosya adı.");
            return name;
        }

        private static string ValidateModFileName(string fileName)
        {
            if (string.IsNullOrWhiteSpace(fileName) ||
                fileName.Contains('/') ||
                fileName.Contains('\\') ||
                fileName.Contains(".."))
            {
                throw new ArgumentException("Geçersiz dosya adı.");
            }
            var trimmed = fileName.Trim();
            if (!trimmed.EndsWith(".jar", StringComparison.OrdinalIgnoreCase) &&
                !trimmed.EndsWith(".jar.disabled", StringComparison.OrdinalIgnoreCase))
            {
                throw new ArgumentException("Sadece .jar veya .jar.disabled mod dosyaları yönetilebilir.");
            }
            return trimmed;
        }

        private static string StripDisabledSuffix(string name)
        {
            return name.EndsWith(".disabled", StringComparison.OrdinalIgnoreCase)
                ? name[..^".disabled".Length]
                : name;
        }

        private static string FormatDisplayName(string jarName)
        {
            var clean = Path.GetFileNameWithoutExtension(jarName);
            return string.IsNullOrWhiteSpace(clean) ? jarName : clean;
        }

        private static async Task<string> ComputeSha1Async(string filePath)
        {
            await using var fs = File.OpenRead(filePath);
            var hash = await SHA1.HashDataAsync(fs);
            return Convert.ToHexString(hash).ToLowerInvariant();
        }

        private bool IsTrackedProjectPresentOnDisk(InstanceProfile instance, string modsDir, string projectId)
        {
            var tracked = LoadTrackedMods(instance);
            foreach (var entry in tracked)
            {
                if (!string.Equals(entry.ProjectId, projectId, StringComparison.OrdinalIgnoreCase))
                    continue;
                if (string.IsNullOrWhiteSpace(entry.FileName))
                    continue;

                var baseName = StripDisabledSuffix(entry.FileName);
                var enabledPath = Path.Combine(modsDir, baseName);
                var disabledPath = Path.Combine(modsDir, baseName + ".disabled");
                if (File.Exists(enabledPath) || File.Exists(disabledPath))
                {
                    return true;
                }
            }
            return false;
        }

        private void RemoveStaleTrackedFile(InstanceProfile instance, string targetDir, string projectId, string newFileName)
        {
            if (string.IsNullOrWhiteSpace(projectId)) return;

            var tracked = LoadTrackedMods(instance);
            var newBase = StripDisabledSuffix(newFileName);
            foreach (var entry in tracked)
            {
                if (!string.Equals(entry.ProjectId, projectId, StringComparison.OrdinalIgnoreCase)) continue;
                if (string.IsNullOrWhiteSpace(entry.FileName)) continue;

                var oldBase = StripDisabledSuffix(entry.FileName);
                if (string.Equals(oldBase, newBase, StringComparison.OrdinalIgnoreCase)) continue;

                try
                {
                    var oldEnabled = Path.Combine(targetDir, oldBase);
                    var oldDisabled = Path.Combine(targetDir, oldBase + ".disabled");
                    if (File.Exists(oldEnabled)) File.Delete(oldEnabled);
                    if (File.Exists(oldDisabled)) File.Delete(oldDisabled);
                }
                catch
                {
                    // Non-fatal cleanup
                }
            }
        }

        private string GetTrackedModsFile(InstanceProfile instance) =>
            Path.Combine(_storage.GetInstanceGameDir(instance), ".tblauncher-mods.json");

        private List<TrackedModEntry> LoadTrackedMods(InstanceProfile instance)
        {
            lock (_trackedLock)
            {
                return LoadTrackedModsUnsafe(instance);
            }
        }

        private List<TrackedModEntry> LoadTrackedModsUnsafe(InstanceProfile instance)
        {
            try
            {
                var path = GetTrackedModsFile(instance);
                if (!File.Exists(path)) return new List<TrackedModEntry>();
                return JsonSerializer.Deserialize<List<TrackedModEntry>>(File.ReadAllText(path, Encoding.UTF8), JsonOpts)
                    ?? new List<TrackedModEntry>();
            }
            catch
            {
                return new List<TrackedModEntry>();
            }
        }

        private void SaveTrackedModsUnsafe(InstanceProfile instance, List<TrackedModEntry> entries)
        {
            try
            {
                var path = GetTrackedModsFile(instance);
                var dir = Path.GetDirectoryName(path);
                if (!string.IsNullOrEmpty(dir)) Directory.CreateDirectory(dir);
                var tmp = path + ".tmp";
                File.WriteAllText(tmp, JsonSerializer.Serialize(entries, JsonOpts), Encoding.UTF8);
                File.Move(tmp, path, overwrite: true);
            }
            catch
            {
                // Ignore metadata write failure
            }
        }

        private void UpsertTrackedMod(InstanceProfile instance, TrackedModEntry entry)
        {
            lock (_trackedLock)
            {
                var list = LoadTrackedModsUnsafe(instance);
                var key = StripDisabledSuffix(entry.FileName);
                list.RemoveAll(e =>
                    (string.Equals(StripDisabledSuffix(e.FileName), key, StringComparison.OrdinalIgnoreCase) &&
                     string.Equals(e.ProjectType ?? "mod", entry.ProjectType ?? "mod", StringComparison.OrdinalIgnoreCase)) ||
                    (!string.IsNullOrEmpty(entry.ProjectId) && string.Equals(e.ProjectId, entry.ProjectId, StringComparison.OrdinalIgnoreCase)));
                list.Add(entry);
                SaveTrackedModsUnsafe(instance, list);
            }
        }

        private static string GetStr(JsonElement el, string prop, string fallback = "")
        {
            return el.TryGetProperty(prop, out var v) && v.ValueKind == JsonValueKind.String
                ? v.GetString() ?? fallback
                : fallback;
        }

        private static List<string> GetStringList(JsonElement el, string prop)
        {
            var list = new List<string>();
            if (el.TryGetProperty(prop, out var arr) && arr.ValueKind == JsonValueKind.Array)
            {
                foreach (var item in arr.EnumerateArray())
                {
                    if (item.ValueKind == JsonValueKind.String)
                    {
                        var s = item.GetString();
                        if (!string.IsNullOrEmpty(s)) list.Add(s);
                    }
                }
            }
            return list;
        }

        public void Dispose()
        {
            _versionFetchSemaphore.Dispose();
            _http.Dispose();
        }
    }
}
