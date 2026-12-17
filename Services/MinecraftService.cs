using System;
using System.Collections.Concurrent;
using System.Collections.Generic;
using System.Diagnostics;
using System.IO;
using System.Linq;
using System.Net.Http;
using System.Text;
using System.Text.Json;
using System.Text.RegularExpressions;
using System.Threading;
using System.Threading.Tasks;
using System.Xml.Linq;
using CmlLib.Core;
using CmlLib.Core.Auth;
using CmlLib.Core.ProcessBuilder;
using TLauncher.Models;

namespace TLauncher.Services
{
    public class MinecraftService : IDisposable
    {
        private readonly StorageService _storage;
        private readonly IWindowHost _windowHost;
        private readonly Action<string, object?> _sendEvent;
        private readonly ModrinthService? _modrinth;
        private readonly HttpClient _http;

        private readonly object _procLock = new();
        private Process? _runningProcess;
        private string? _runningInstanceId;
        private bool _killedByUser;
        private bool _launchInProgress;

        private McVersionsManifest? _cachedManifest;
        private DateTimeOffset _manifestCachedAt = DateTimeOffset.MinValue;

        public bool IsGameRunning
        {
            get
            {
                lock (_procLock)
                {
                    return _launchInProgress || (_runningProcess is not null && !_runningProcess.HasExited);
                }
            }
        }

        public string? RunningInstanceId
        {
            get
            {
                lock (_procLock)
                {
                    return _runningInstanceId;
                }
            }
        }

        public event Action<bool>? GameStateChanged;

        public MinecraftService(
            StorageService storage,
            IWindowHost windowHost,
            Action<string, object?> sendEvent,
            ModrinthService? modrinth = null)
        {
            _storage = storage;
            _windowHost = windowHost;
            _sendEvent = sendEvent;
            _modrinth = modrinth;
            _http = new HttpClient { Timeout = TimeSpan.FromSeconds(30) };
            _http.DefaultRequestHeaders.UserAgent.ParseAdd($"TBLauncher/{StorageService.LauncherVersion} (desktop)");
        }

        private void RaiseGameStateChanged(bool running)
        {
            try
            {
                GameStateChanged?.Invoke(running);
            }
            catch
            {
                // Non-fatal subscriber error
            }
        }

        // --- Versions ---

        public async Task<McVersionsManifest> FetchMcVersionsAsync()
        {
            if (_cachedManifest is not null && (DateTimeOffset.UtcNow - _manifestCachedAt) < TimeSpan.FromMinutes(10))
            {
                return _cachedManifest;
            }

            try
            {
                var path = new MinecraftPath(_storage.SharedMinecraftDir);
                var launcher = new MinecraftLauncher(path);
                var versions = await launcher.GetAllVersionsAsync();

                var items = versions
                    .Where(v => !string.IsNullOrWhiteSpace(v.Name))
                    .Select(v => new McVersionItem
                    {
                        Id = v.Name,
                        Type = string.IsNullOrWhiteSpace(v.Type) ? "release" : v.Type
                    })
                    .ToList();

                if (items.Count > 0)
                {
                    _cachedManifest = new McVersionsManifest { Versions = items };
                    _manifestCachedAt = DateTimeOffset.UtcNow;
                    return _cachedManifest;
                }
            }
            catch
            {
                // Fall back to Mojang piston-meta directly
            }

            try
            {
                using var resp = await _http.GetAsync("https://piston-meta.mojang.com/mc/game/version_manifest_v2.json");
                resp.EnsureSuccessStatusCode();
                using var doc = JsonDocument.Parse(await resp.Content.ReadAsStringAsync());
                var items = new List<McVersionItem>();
                if (doc.RootElement.TryGetProperty("versions", out var arr) && arr.ValueKind == JsonValueKind.Array)
                {
                    foreach (var v in arr.EnumerateArray())
                    {
                        var id = v.TryGetProperty("id", out var idEl) ? idEl.GetString() : null;
                        var type = v.TryGetProperty("type", out var tyEl) ? tyEl.GetString() : "release";
                        if (!string.IsNullOrEmpty(id))
                        {
                            items.Add(new McVersionItem { Id = id, Type = type ?? "release" });
                        }
                    }
                }
                if (items.Count > 0)
                {
                    _cachedManifest = new McVersionsManifest { Versions = items };
                    _manifestCachedAt = DateTimeOffset.UtcNow;
                    return _cachedManifest;
                }
            }
            catch
            {
                // Offline fallback below
            }

            return new McVersionsManifest
            {
                Versions = new List<McVersionItem>
                {
                    new() { Id = "1.21.4", Type = "release" },
                    new() { Id = "1.21.1", Type = "release" },
                    new() { Id = "1.20.4", Type = "release" },
                    new() { Id = "1.20.1", Type = "release" },
                    new() { Id = "1.19.4", Type = "release" },
                    new() { Id = "1.18.2", Type = "release" },
                    new() { Id = "1.16.5", Type = "release" },
                    new() { Id = "1.12.2", Type = "release" },
                    new() { Id = "1.8.9", Type = "release" }
                }
            };
        }

        public async Task<List<LoaderVersionInfo>> FetchLoaderVersionsAsync(string mcVersion, string loader)
        {
            var cleanMc = (mcVersion ?? "").Trim();
            var cleanLoader = (loader ?? "vanilla").Trim().ToLowerInvariant();
            if (string.IsNullOrEmpty(cleanMc) || cleanLoader == "vanilla")
                return new List<LoaderVersionInfo>();

            try
            {
                return cleanLoader switch
                {
                    "fabric" => await FetchFabricVersionsAsync(cleanMc),
                    "quilt" => await FetchQuiltVersionsAsync(cleanMc),
                    "forge" => await FetchForgeVersionsAsync(cleanMc),
                    "neoforge" => await FetchNeoForgeVersionsAsync(cleanMc),
                    _ => new List<LoaderVersionInfo>()
                };
            }
            catch
            {
                return new List<LoaderVersionInfo>();
            }
        }

        private async Task<List<LoaderVersionInfo>> FetchFabricVersionsAsync(string mcVersion)
        {
            using var resp = await _http.GetAsync($"https://meta.fabricmc.net/v2/versions/loader/{Uri.EscapeDataString(mcVersion)}");
            if (!resp.IsSuccessStatusCode) return new List<LoaderVersionInfo>();

            using var doc = JsonDocument.Parse(await resp.Content.ReadAsStringAsync());
            var list = new List<LoaderVersionInfo>();
            if (doc.RootElement.ValueKind != JsonValueKind.Array) return list;

            foreach (var item in doc.RootElement.EnumerateArray())
            {
                if (!item.TryGetProperty("loader", out var ld)) continue;
                var ver = ld.TryGetProperty("version", out var v) ? v.GetString() : null;
                var stable = ld.TryGetProperty("stable", out var st) && st.ValueKind == JsonValueKind.True;
                if (!string.IsNullOrEmpty(ver))
                {
                    list.Add(new LoaderVersionInfo { Version = ver, Stable = stable });
                }
            }
            return list;
        }

        private async Task<List<LoaderVersionInfo>> FetchQuiltVersionsAsync(string mcVersion)
        {
            using var resp = await _http.GetAsync($"https://meta.quiltmc.org/v3/versions/loader/{Uri.EscapeDataString(mcVersion)}");
            if (!resp.IsSuccessStatusCode) return new List<LoaderVersionInfo>();

            using var doc = JsonDocument.Parse(await resp.Content.ReadAsStringAsync());
            var list = new List<LoaderVersionInfo>();
            if (doc.RootElement.ValueKind != JsonValueKind.Array) return list;

            foreach (var item in doc.RootElement.EnumerateArray())
            {
                if (!item.TryGetProperty("loader", out var ld)) continue;
                var ver = ld.TryGetProperty("version", out var v) ? v.GetString() : null;
                if (!string.IsNullOrEmpty(ver))
                {
                    list.Add(new LoaderVersionInfo
                    {
                        Version = ver,
                        Stable = !ver.Contains("beta", StringComparison.OrdinalIgnoreCase)
                    });
                }
            }
            return list;
        }

        private async Task<List<LoaderVersionInfo>> FetchForgeVersionsAsync(string mcVersion)
        {
            using var resp = await _http.GetAsync("https://maven.minecraftforge.net/net/minecraftforge/forge/maven-metadata.xml");
            if (!resp.IsSuccessStatusCode) return new List<LoaderVersionInfo>();

            var xml = XDocument.Parse(await resp.Content.ReadAsStringAsync());
            var prefix = mcVersion + "-";
            var versions = xml.Descendants("version")
                .Select(e => e.Value.Trim())
                .Where(v => v.StartsWith(prefix, StringComparison.OrdinalIgnoreCase))
                .Select(v => v[prefix.Length..])
                .Distinct(StringComparer.OrdinalIgnoreCase)
                .OrderByDescending(v => v, VersionDescComparer.Instance)
                .Take(30)
                .Select(v => new LoaderVersionInfo { Version = v, Stable = !v.Contains("beta", StringComparison.OrdinalIgnoreCase) && !v.Contains("alpha", StringComparison.OrdinalIgnoreCase) })
                .ToList();
            return versions;
        }

        private async Task<List<LoaderVersionInfo>> FetchNeoForgeVersionsAsync(string mcVersion)
        {
            // Minecraft 1.20.1 uses legacy net/neoforged/forge with "1.20.1-<ver>"
            if (string.Equals(mcVersion, "1.20.1", StringComparison.OrdinalIgnoreCase))
            {
                using var legacyResp = await _http.GetAsync("https://maven.neoforged.net/api/maven/versions/releases/net/neoforged/forge");
                if (!legacyResp.IsSuccessStatusCode) return new List<LoaderVersionInfo>();

                using var legacyDoc = JsonDocument.Parse(await legacyResp.Content.ReadAsStringAsync());
                if (!legacyDoc.RootElement.TryGetProperty("versions", out var legacyArr) || legacyArr.ValueKind != JsonValueKind.Array)
                    return new List<LoaderVersionInfo>();

                var legacyMatches = new List<string>();
                foreach (var v in legacyArr.EnumerateArray())
                {
                    var s = v.GetString() ?? "";
                    if (s.StartsWith("1.20.1-", StringComparison.OrdinalIgnoreCase))
                    {
                        legacyMatches.Add(s["1.20.1-".Length..]);
                    }
                }

                return legacyMatches
                    .Distinct(StringComparer.OrdinalIgnoreCase)
                    .OrderByDescending(v => v, VersionDescComparer.Instance)
                    .Take(30)
                    .Select(s => new LoaderVersionInfo { Version = s, Stable = !s.Contains("beta", StringComparison.OrdinalIgnoreCase) })
                    .ToList();
            }

            // NeoForge versions for 1.20.2+ use "<minor>.<patch>.<build>" e.g. 1.21.4 -> "21.4."
            var parts = mcVersion.Split('.');
            if (parts.Length < 2) return new List<LoaderVersionInfo>();
            var nfPrefix = parts.Length >= 3 ? $"{parts[1]}.{parts[2]}." : $"{parts[1]}.0.";

            using var resp = await _http.GetAsync("https://maven.neoforged.net/api/maven/versions/releases/net/neoforged/neoforge");
            if (!resp.IsSuccessStatusCode) return new List<LoaderVersionInfo>();

            using var doc = JsonDocument.Parse(await resp.Content.ReadAsStringAsync());
            if (!doc.RootElement.TryGetProperty("versions", out var arr) || arr.ValueKind != JsonValueKind.Array)
                return new List<LoaderVersionInfo>();

            var matches = new List<string>();
            foreach (var v in arr.EnumerateArray())
            {
                var s = v.GetString() ?? "";
                if (s.StartsWith(nfPrefix, StringComparison.OrdinalIgnoreCase))
                {
                    matches.Add(s);
                }
            }

            return matches
                .Distinct(StringComparer.OrdinalIgnoreCase)
                .OrderByDescending(v => v, VersionDescComparer.Instance)
                .Take(30)
                .Select(s => new LoaderVersionInfo
                {
                    Version = s,
                    Stable = !s.Contains("beta", StringComparison.OrdinalIgnoreCase)
                })
                .ToList();
        }

        // --- Launch & Process Lifecycle ---

        public Task LaunchInstanceAsync(string instanceId)
        {
            lock (_procLock)
            {
                if (_launchInProgress || (_runningProcess is not null && !_runningProcess.HasExited))
                {
                    throw new InvalidOperationException("Oyun zaten başlatılıyor veya çalışıyor.");
                }
                _launchInProgress = true;
                _killedByUser = false;
            }

            var instance = _storage.GetInstance(instanceId);
            if (instance is null)
            {
                lock (_procLock) { _launchInProgress = false; }
                throw new InvalidOperationException("Seçili profil bulunamadı.");
            }

            var account = _storage.GetActiveAccount();
            if (account is null)
            {
                lock (_procLock) { _launchInProgress = false; }
                throw new InvalidOperationException("Oynamak için önce bir hesap seçin veya oluşturun.");
            }

            var settings = _storage.GetSettings();

            // Run full prepare/install/launch asynchronously so IPC call returns quickly while progress streams
            _ = Task.Run(() => LaunchWorkerAsync(instance, account, settings));
            return Task.CompletedTask;
        }

        public void KillGame()
        {
            Process? proc;
            lock (_procLock)
            {
                _killedByUser = true;
                proc = _runningProcess;
            }

            if (proc is null) return;

            try
            {
                if (!proc.HasExited)
                {
                    proc.Kill(entireProcessTree: true);
                }
            }
            catch
            {
                try
                {
                    if (!proc.HasExited) proc.Kill();
                }
                catch
                {
                    // Ignore kill race
                }
            }
        }

        private async Task LaunchWorkerAsync(InstanceProfile instance, StoredAccount account, LauncherSettings settings)
        {
            try
            {
                EmitProgress("hazırlık", 5, $"{instance.Name} hazırlanıyor...");
                EmitLogInfo($"[TBLauncher] Profil başlatılıyor: {instance.Name} ({instance.McVersion} / {instance.Loader})");

                var mcPath = BuildMinecraftPath(instance);
                mcPath.CreateDirs();
                Directory.CreateDirectory(mcPath.BasePath);
                if (!string.Equals(instance.Loader, "vanilla", StringComparison.OrdinalIgnoreCase))
                {
                    Directory.CreateDirectory(Path.Combine(mcPath.BasePath, "mods"));
                }

                var versionId = await ResolveAndInstallLoaderProfileAsync(instance, mcPath);

                var launcher = new MinecraftLauncher(mcPath);
                long lastProgressTicks = 0;
                int totalTasks = 0;
                int progressedTasks = 0;

                launcher.FileProgressChanged += (_, args) =>
                {
                    totalTasks = args.TotalTasks;
                    progressedTasks = args.ProgressedTasks;
                    var now = Environment.TickCount64;
                    if (now - lastProgressTicks < 100 && args.ProgressedTasks < args.TotalTasks) return;
                    lastProgressTicks = now;

                    double pct = args.TotalTasks > 0
                        ? 10.0 + (args.ProgressedTasks * 80.0 / args.TotalTasks)
                        : 50.0;
                    EmitProgress(
                        "indirme",
                        Math.Clamp(pct, 10, 92),
                        $"{args.Name} ({args.ProgressedTasks}/{args.TotalTasks})",
                        args.ProgressedTasks,
                        args.TotalTasks);
                };

                launcher.ByteProgressChanged += (_, args) =>
                {
                    var now = Environment.TickCount64;
                    if (now - lastProgressTicks < 120) return;
                    lastProgressTicks = now;

                    double ratio = args.ToRatio();
                    double pct = totalTasks > 0
                        ? 10.0 + ((progressedTasks + ratio) * 80.0 / Math.Max(1, totalTasks))
                        : 10.0 + ratio * 80.0;

                    var doneMb = args.ProgressedBytes / (1024.0 * 1024.0);
                    var totMb = args.TotalBytes / (1024.0 * 1024.0);
                    var msg = args.TotalBytes > 0
                        ? $"Dosyalar indiriliyor ({doneMb:F1} / {totMb:F1} MB)..."
                        : "Oyun dosyaları doğrulanıyor...";
                    EmitProgress("indirme", Math.Clamp(pct, 10, 94), msg, progressedTasks, totalTasks);
                };

                EmitProgress("indirme", 12, $"{versionId} dosyaları kontrol ediliyor...");
                await launcher.InstallAsync(versionId);

                EmitProgress("başlatma", 96, "JVM ve oyun süreci hazırlanıyor...");

                MSession session = account.AccountType == "microsoft" && !string.IsNullOrWhiteSpace(account.AccessToken)
                    ? new MSession(account.Username, account.AccessToken, account.Uuid)
                    {
                        UserType = "msa",
                        Xuid = account.Xuid
                    }
                    : MSession.CreateOfflineSession(account.Username);

                var launchOption = new MLaunchOption
                {
                    Path = mcPath,
                    Session = session,
                    MaximumRamMb = Math.Clamp(instance.MemoryMb, 1024, 65536),
                    MinimumRamMb = Math.Min(1024, Math.Clamp(instance.MemoryMb, 512, 2048)),
                    GameLauncherName = "TBLauncher",
                    GameLauncherVersion = StorageService.LauncherVersion
                };

                if (instance.Width is > 0 && instance.Height is > 0)
                {
                    launchOption.ScreenWidth = instance.Width.Value;
                    launchOption.ScreenHeight = instance.Height.Value;
                }

                var extraJvm = ParseJvmArgs(instance.JvmArgs);
                if (extraJvm.Count > 0)
                {
                    launchOption.ExtraJvmArguments = extraJvm.Select(a => new MArgument(a)).ToArray();
                }

                var process = await launcher.BuildProcessAsync(versionId, launchOption);
                var (resolvedJava, usesJavaw) = ConfigureProcessStartInfo(process.StartInfo, mcPath.BasePath);
                process.EnableRaisingEvents = true;

                EmitLogInfo($"[TBLauncher] Java başlatılıyor: {resolvedJava} (GUI={usesJavaw}, CreateNoWindow={process.StartInfo.CreateNoWindow}, WindowStyle={process.StartInfo.WindowStyle})");

                var logQueue = new ConcurrentQueue<GameLogLine>();
                var rollingLogs = new Queue<string>(420);
                var rollingLock = new object();

                void EnqueueLine(string stream, string? line)
                {
                    if (line is null) return;
                    logQueue.Enqueue(new GameLogLine { Stream = stream, Line = line });
                    lock (rollingLock)
                    {
                        rollingLogs.Enqueue(line);
                        while (rollingLogs.Count > 400) rollingLogs.Dequeue();
                    }
                }

                process.OutputDataReceived += (_, e) => EnqueueLine("stdout", e.Data);
                process.ErrorDataReceived += (_, e) => EnqueueLine("stderr", e.Data);

                var flushTimer = new Timer(_ => FlushLogBatch(logQueue), null, 80, 80);

                var startTimeUtc = DateTimeOffset.UtcNow;
                if (!process.Start())
                {
                    flushTimer.Dispose();
                    throw new InvalidOperationException("Minecraft süreci başlatılamadı.");
                }

                process.BeginOutputReadLine();
                process.BeginErrorReadLine();

                lock (_procLock)
                {
                    _runningProcess = process;
                    _runningInstanceId = instance.Id;
                    _launchInProgress = false;
                }

                _storage.TouchInstanceLastPlayed(instance.Id);
                EmitProgress("çalışıyor", 100, "Minecraft başlatıldı!");
                EmitLogInfo($"[TBLauncher] Minecraft çalışıyor (PID: {process.Id})");

                _sendEvent("game_state", new GameStateEvent
                {
                    Running = true,
                    InstanceId = instance.Id,
                    Pid = process.Id
                });
                RaiseGameStateChanged(true);

                try
                {
                    _windowHost.ApplyLaunchBehavior(settings.LaunchBehavior, gameStarted: true);
                }
                catch
                {
                    // Non-fatal UI behavior error
                }

                await process.WaitForExitAsync();
                int exitCode = process.ExitCode;

                await Task.Delay(150);
                flushTimer.Dispose();
                FlushLogBatch(logQueue);

                bool wasKilled;
                lock (_procLock)
                {
                    wasKilled = _killedByUser;
                    _runningProcess = null;
                    _runningInstanceId = null;
                }

                process.Dispose();

                EmitLogInfo($"[TBLauncher] Minecraft kapandı (Çıkış kodu: {exitCode})");

                try
                {
                    _windowHost.ApplyLaunchBehavior(settings.LaunchBehavior, gameStarted: false);
                }
                catch
                {
                    // Non-fatal
                }

                CrashReport? crashReport = null;
                if (exitCode != 0 && !wasKilled)
                {
                    List<string> snapshot;
                    lock (rollingLock) { snapshot = rollingLogs.ToList(); }
                    crashReport = AnalyzeCrash(instance, exitCode, snapshot, mcPath.BasePath, startTimeUtc);
                }

                _sendEvent("game_state", new GameStateEvent
                {
                    Running = false,
                    InstanceId = instance.Id,
                    ExitCode = exitCode,
                    CrashReport = crashReport
                });
                RaiseGameStateChanged(false);
            }
            catch (Exception ex)
            {
                lock (_procLock)
                {
                    _launchInProgress = false;
                    _runningProcess = null;
                    _runningInstanceId = null;
                }

                EmitLogLine("stderr", $"[TBLauncher Hata] {ex.Message}");
                _sendEvent("game_state", new GameStateEvent
                {
                    Running = false,
                    InstanceId = instance.Id,
                    ExitCode = -1,
                    CrashReport = new CrashReport
                    {
                        InstanceId = instance.Id,
                        InstanceName = instance.Name,
                        ExitCode = -1,
                        TitleTr = "Başlatma Hatası",
                        TitleEn = "Launch Failed",
                        SummaryTr = ex.Message,
                        SummaryEn = ex.Message,
                        Snippet = ex.ToString(),
                        FullLog = ex.ToString()
                    }
                });
                RaiseGameStateChanged(false);
            }
        }

        private MinecraftPath BuildMinecraftPath(InstanceProfile instance)
        {
            var gameDir = _storage.GetInstanceGameDir(instance);
            var normalizedGameDir = Path.GetFullPath(gameDir).TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar);
            var normalizedDefaultMc = Path.GetFullPath(_storage.DefaultMinecraftDir).TrimEnd(Path.DirectorySeparatorChar, Path.AltDirectorySeparatorChar);

            // If user explicitly chose .minecraft, use it directly as full MinecraftPath
            if (string.Equals(normalizedGameDir, normalizedDefaultMc, StringComparison.OrdinalIgnoreCase))
            {
                return new MinecraftPath(normalizedGameDir);
            }

            // Otherwise isolate game_dir (mods/saves/shaderpacks/options.txt) while sharing heavy assets/libraries/runtime
            var shared = new MinecraftPath(_storage.SharedMinecraftDir);
            return new MinecraftPath(normalizedGameDir)
            {
                Assets = shared.Assets,
                Library = shared.Library,
                Versions = shared.Versions,
                Runtime = shared.Runtime,
                Resource = shared.Resource
            };
        }

        private async Task<string> ResolveAndInstallLoaderProfileAsync(InstanceProfile instance, MinecraftPath mcPath)
        {
            var loader = (instance.Loader ?? "vanilla").Trim().ToLowerInvariant();
            if (loader == "vanilla")
            {
                return instance.McVersion;
            }

            if (loader == "fabric")
            {
                try
                {
                    var loaderVer = instance.LoaderVersion;
                    if (string.IsNullOrWhiteSpace(loaderVer))
                    {
                        EmitProgress("loader", 7, $"Fabric loader sürümü sorgulanıyor ({instance.McVersion})...");
                        var vers = await FetchFabricVersionsAsync(instance.McVersion);
                        var best = vers.FirstOrDefault(v => v.Stable) ?? vers.FirstOrDefault()
                            ?? throw new InvalidOperationException($"Minecraft {instance.McVersion} için Fabric loader bulunamadı.");
                        loaderVer = best.Version;
                    }

                    EmitProgress("loader", 9, $"Fabric {loaderVer} profili indiriliyor...");
                    var url = $"https://meta.fabricmc.net/v2/versions/loader/{Uri.EscapeDataString(instance.McVersion)}/{Uri.EscapeDataString(loaderVer)}/profile/json";
                    using var resp = await _http.GetAsync(url);
                    resp.EnsureSuccessStatusCode();
                    var json = await resp.Content.ReadAsStringAsync();

                    using var doc = JsonDocument.Parse(json);
                    var profileId = doc.RootElement.GetProperty("id").GetString()
                        ?? $"fabric-loader-{loaderVer}-{instance.McVersion}";

                    var versionDir = Path.Combine(mcPath.Versions, profileId);
                    Directory.CreateDirectory(versionDir);
                    await File.WriteAllTextAsync(Path.Combine(versionDir, $"{profileId}.json"), json, Encoding.UTF8);
                    return profileId;
                }
                catch
                {
                    var cached = FindCachedLoaderProfile(mcPath.Versions, "fabric-loader-", instance.McVersion, instance.LoaderVersion);
                    if (!string.IsNullOrEmpty(cached)) return cached;
                    throw;
                }
            }

            if (loader == "quilt")
            {
                try
                {
                    var loaderVer = instance.LoaderVersion;
                    if (string.IsNullOrWhiteSpace(loaderVer))
                    {
                        EmitProgress("loader", 7, $"Quilt loader sürümü sorgulanıyor ({instance.McVersion})...");
                        var vers = await FetchQuiltVersionsAsync(instance.McVersion);
                        var best = vers.FirstOrDefault(v => v.Stable) ?? vers.FirstOrDefault()
                            ?? throw new InvalidOperationException($"Minecraft {instance.McVersion} için Quilt loader bulunamadı.");
                        loaderVer = best.Version;
                    }

                    EmitProgress("loader", 9, $"Quilt {loaderVer} profili indiriliyor...");
                    var url = $"https://meta.quiltmc.org/v3/versions/loader/{Uri.EscapeDataString(instance.McVersion)}/{Uri.EscapeDataString(loaderVer)}/profile/json";
                    using var resp = await _http.GetAsync(url);
                    resp.EnsureSuccessStatusCode();
                    var json = await resp.Content.ReadAsStringAsync();

                    using var doc = JsonDocument.Parse(json);
                    var profileId = doc.RootElement.GetProperty("id").GetString()
                        ?? $"quilt-loader-{loaderVer}-{instance.McVersion}";

                    var versionDir = Path.Combine(mcPath.Versions, profileId);
                    Directory.CreateDirectory(versionDir);
                    await File.WriteAllTextAsync(Path.Combine(versionDir, $"{profileId}.json"), json, Encoding.UTF8);
                    return profileId;
                }
                catch
                {
                    var cached = FindCachedLoaderProfile(mcPath.Versions, "quilt-loader-", instance.McVersion, instance.LoaderVersion);
                    if (!string.IsNullOrEmpty(cached)) return cached;
                    throw;
                }
            }

            // Forge / NeoForge: check if already installed in versions/
            if (Directory.Exists(mcPath.Versions))
            {
                var matching = Directory.EnumerateDirectories(mcPath.Versions)
                    .Select(Path.GetFileName)
                    .Where(name => !string.IsNullOrEmpty(name) &&
                                   name.Contains(loader, StringComparison.OrdinalIgnoreCase) &&
                                   name.Contains(instance.McVersion, StringComparison.OrdinalIgnoreCase))
                    .FirstOrDefault(name => string.IsNullOrWhiteSpace(instance.LoaderVersion) ||
                                            name!.Contains(instance.LoaderVersion, StringComparison.OrdinalIgnoreCase));

                if (!string.IsNullOrEmpty(matching))
                {
                    return matching;
                }
            }

            throw new InvalidOperationException(
                $"{loader.ToUpperInvariant()} ({instance.McVersion}) profili yerel versions klasöründe bulunamadı. " +
                $"Otomatik kurulum için Fabric veya Vanilla profili kullanın ya da {loader} yükleyicisini çalıştırın.");
        }

        private static readonly HashSet<string> CoreSystemModIds = new(StringComparer.OrdinalIgnoreCase)
        {
            "minecraft", "java", "fabricloader", "fabric", "fabric-api", "fabric_api",
            "forge", "neoforge", "fml", "fmlcore", "javafmllanguage", "lowcodelanguage",
            "quilt_loader", "quilted_fabric_api", "mixin", "spongepowered", "mixinextras",
            "modlauncher", "bootstraplauncher"
        };

        private static readonly Regex MixinFromModRegex = new(
            @"from mod\s+['""`]?([a-zA-Z0-9_.-]{2,64})['""`]?",
            RegexOptions.IgnoreCase | RegexOptions.Compiled);

        private static readonly Regex MixinConfigFileRegex = new(
            @"(?:in|from|config|loading|applying|for)\s+['""`]?([a-zA-Z0-9_.-]{2,64})\.mixins\.json['""`]?",
            RegexOptions.IgnoreCase | RegexOptions.Compiled);

        private static readonly Regex MixinBareConfigRegex = new(
            @"\b([a-zA-Z0-9_-]{3,64})\.mixins\.json\b",
            RegexOptions.IgnoreCase | RegexOptions.Compiled);

        private static readonly Regex ModIdQuoteRegex = new(
            @"Mod\s*ID:\s*['""]([a-zA-Z0-9_.-]{2,64})['""]",
            RegexOptions.IgnoreCase | RegexOptions.Compiled);

        private static readonly Regex FailedCreateModInstanceRegex = new(
            @"Failed to create mod instance\.\s*ModID:\s*([a-zA-Z0-9_.-]{2,64})",
            RegexOptions.IgnoreCase | RegexOptions.Compiled);

        private static readonly Regex ModFileJarRegex = new(
            @"Mod\s*File:\s*([^\r\n\\\/]+\.jar)",
            RegexOptions.IgnoreCase | RegexOptions.Compiled);

        private static readonly Regex FabricIncompatibleModRegex = new(
            @"Mod\s+'([^'\r\n]{2,80})'\s+\(([a-zA-Z0-9_.-]{2,64})\)",
            RegexOptions.IgnoreCase | RegexOptions.Compiled);

        private static readonly Regex SuspectedModsLineRegex = new(
            @"Suspected\s+Mods?:\s*([^\r\n]+)",
            RegexOptions.IgnoreCase | RegexOptions.Compiled);

        private static readonly Regex FailureMessageModRegex = new(
            @"Failure\s+message:.*?\bMod\s+['""]?([a-zA-Z0-9_.-]{2,64})['""]?",
            RegexOptions.IgnoreCase | RegexOptions.Compiled);

        private static readonly Regex CausedByPackageRegex = new(
            @"Caused by:.*?\b(?:net|com|org|io|me|dev|gg)\.[a-zA-Z0-9_]+\.([a-zA-Z0-9_]{3,40})\.",
            RegexOptions.Compiled);

        private static readonly Regex ClassFileVersionRegex = new(
            @"class file version\s+(\d+)(?:\.\d+)?",
            RegexOptions.IgnoreCase | RegexOptions.Compiled);

        private CrashReport AnalyzeCrash(
            InstanceProfile instance,
            int exitCode,
            List<string> logTail,
            string gameDir,
            DateTimeOffset launchStart)
        {
            var consoleText = string.Join("\n", logTail);
            var snippet = string.Join("\n", logTail.TakeLast(45));
            string? crashReportName = null;
            string? crashReportText = null;
            string? latestLogTail = null;

            // 1. Read newest crash-reports/crash-*.txt written after launch start
            try
            {
                var crashDir = Path.Combine(gameDir, "crash-reports");
                if (Directory.Exists(crashDir))
                {
                    var latestCrash = new DirectoryInfo(crashDir)
                        .EnumerateFiles("crash-*.txt")
                        .OrderByDescending(f => f.LastWriteTimeUtc)
                        .FirstOrDefault();

                    if (latestCrash is not null && latestCrash.LastWriteTimeUtc >= launchStart.UtcDateTime.AddSeconds(-5))
                    {
                        crashReportName = latestCrash.Name;
                        crashReportText = ReadTextFileShared(latestCrash.FullName, maxBytes: 512 * 1024);
                        if (!string.IsNullOrWhiteSpace(crashReportText))
                        {
                            snippet = string.Join("\n", crashReportText.Split('\n').Take(48));
                        }
                    }
                }
            }
            catch
            {
                // Ignore crash-reports read failure
            }

            // 2. Read tail of logs/latest.log if updated after launch start
            try
            {
                var latestLogPath = Path.Combine(gameDir, "logs", "latest.log");
                if (File.Exists(latestLogPath))
                {
                    var fi = new FileInfo(latestLogPath);
                    if (fi.LastWriteTimeUtc >= launchStart.UtcDateTime.AddSeconds(-5))
                    {
                        latestLogTail = ReadTailShared(latestLogPath, maxLines: 400, maxBytes: 256 * 1024);
                    }
                }
            }
            catch
            {
                // Ignore latest.log read failure
            }

            // Build complete log for mclo.gs upload and combined analysis text
            var fullLogSb = new StringBuilder();
            if (!string.IsNullOrWhiteSpace(crashReportText))
            {
                fullLogSb.AppendLine($"=== CRASH REPORT ({crashReportName}) ===");
                fullLogSb.AppendLine(crashReportText.TrimEnd());
                fullLogSb.AppendLine();
            }
            if (!string.IsNullOrWhiteSpace(latestLogTail))
            {
                fullLogSb.AppendLine("=== LATEST.LOG (TAIL) ===");
                fullLogSb.AppendLine(latestLogTail.TrimEnd());
                fullLogSb.AppendLine();
            }
            if (!string.IsNullOrWhiteSpace(consoleText))
            {
                fullLogSb.AppendLine("=== CONSOLE OUTPUT ===");
                fullLogSb.AppendLine(consoleText.TrimEnd());
            }

            var fullLog = fullLogSb.ToString().Trim();
            if (fullLog.Length > 1_500_000)
            {
                fullLog = fullLog[..300_000] + "\n\n[... truncated ...]\n\n" + fullLog[^1_100_000..];
            }

            var combined = fullLog;

            // Diagnosis 1: Out of Memory
            if (combined.Contains("OutOfMemoryError", StringComparison.OrdinalIgnoreCase) ||
                combined.Contains("Java heap space", StringComparison.OrdinalIgnoreCase) ||
                combined.Contains("GC overhead limit exceeded", StringComparison.OrdinalIgnoreCase))
            {
                var sys = _storage.GetSystemInfo();
                var suggested = Math.Min(Math.Max(4096, sys.TotalRamMb - 2048), instance.MemoryMb + 2048);
                return new CrashReport
                {
                    InstanceId = instance.Id,
                    InstanceName = instance.Name,
                    ExitCode = exitCode,
                    TitleTr = "Bellek (RAM) Yetersiz Kaldı",
                    TitleEn = "Out of Memory (RAM)",
                    SummaryTr = $"Minecraft ayrılan {instance.MemoryMb} MB belleği aştı. RAM miktarını {suggested} MB seviyesine çıkarmanız önerilir.",
                    SummaryEn = $"Minecraft exceeded the allocated {instance.MemoryMb} MB of RAM. Increasing RAM to {suggested} MB is recommended.",
                    Snippet = snippet,
                    FullLog = fullLog,
                    ActionKind = "increase_ram",
                    ActionPayload = suggested.ToString()
                };
            }

            // Diagnosis 2: Java Version Mismatch
            if (combined.Contains("UnsupportedClassVersionError", StringComparison.OrdinalIgnoreCase) ||
                combined.Contains("has been compiled by a more recent version of the Java Runtime", StringComparison.OrdinalIgnoreCase))
            {
                var requiredJava = InferRequiredJavaVersion(combined);
                var reqLabel = requiredJava is > 0 ? $"Java {requiredJava}" : "daha güncel bir Java sürümü / a newer Java version";
                return new CrashReport
                {
                    InstanceId = instance.Id,
                    InstanceName = instance.Name,
                    ExitCode = exitCode,
                    TitleTr = "Java Sürümü Uyumsuz",
                    TitleEn = "Java Version Mismatch",
                    SummaryTr = $"Minecraft veya yüklü bir mod {reqLabel} gerektiriyor. Ayarlar bölümünden uyumlu bir Java çalışma zamanı seçin.",
                    SummaryEn = $"Minecraft or an installed mod requires {reqLabel}. Please select a compatible Java runtime in Settings.",
                    Snippet = snippet,
                    FullLog = fullLog
                };
            }

            // Diagnosis 3: Missing Fabric API (check explicitly for missing dependency, not merely listed in loaded mods)
            if (string.Equals(instance.Loader, "fabric", StringComparison.OrdinalIgnoreCase) &&
                IsMissingFabricApiCrash(combined, gameDir))
            {
                return new CrashReport
                {
                    InstanceId = instance.Id,
                    InstanceName = instance.Name,
                    ExitCode = exitCode,
                    TitleTr = "Eksik Bağımlılık: Fabric API",
                    TitleEn = "Missing Dependency: Fabric API",
                    SummaryTr = "Yüklü modlardan biri Fabric API gerektiriyor. Tek tıkla Fabric API kurabilirsiniz.",
                    SummaryEn = "One of your mods requires Fabric API. You can install Fabric API with one click.",
                    Snippet = snippet,
                    FullLog = fullLog,
                    ActionKind = "install_mod",
                    ActionPayload = "fabric-api"
                };
            }

            // Diagnosis 4: Smart Culprit Mod Detection -> one-click disable_mod!
            var culprit = TryFindCulpritMod(instance, gameDir, crashReportText, combined);
            if (culprit is not null)
            {
                return new CrashReport
                {
                    InstanceId = instance.Id,
                    InstanceName = instance.Name,
                    ExitCode = exitCode,
                    TitleTr = $"Sorunlu Mod Algılandı: {culprit.Value.DisplayName}",
                    TitleEn = $"Culprit Mod Detected: {culprit.Value.DisplayName}",
                    SummaryTr = $"Çökme analizinde '{culprit.Value.DisplayName}' ({culprit.Value.FileName}) modunun hataya yol açtığı tespit edildi. Tek tıkla bu modu devre dışı bırakabilirsiniz.",
                    SummaryEn = $"Crash analysis identified '{culprit.Value.DisplayName}' ({culprit.Value.FileName}) as the likely cause. You can disable this mod with one click.",
                    Snippet = snippet,
                    FullLog = fullLog,
                    ActionKind = "disable_mod",
                    ActionPayload = culprit.Value.FileName
                };
            }

            // Diagnosis 5: Mod conflict / Mixin crash without a matched .jar
            if (combined.Contains("Incompatible mods found", StringComparison.OrdinalIgnoreCase) ||
                combined.Contains("ModResolutionException", StringComparison.OrdinalIgnoreCase) ||
                combined.Contains("MixinApplyError", StringComparison.OrdinalIgnoreCase) ||
                combined.Contains("MixinTransformerError", StringComparison.OrdinalIgnoreCase) ||
                combined.Contains("Failed to create mod instance", StringComparison.OrdinalIgnoreCase) ||
                combined.Contains("Could not find required mod", StringComparison.OrdinalIgnoreCase))
            {
                return new CrashReport
                {
                    InstanceId = instance.Id,
                    InstanceName = instance.Name,
                    ExitCode = exitCode,
                    TitleTr = "Mod Uyumsuzluğu Algılandı",
                    TitleEn = "Mod Incompatibility Detected",
                    SummaryTr = "Yüklü modlar arasında sürüm veya bağımlılık çakışması var. Profilin modlarını kontrol edip uyumsuz modu devre dışı bırakın.",
                    SummaryEn = "A version or dependency conflict occurred between installed mods. Check your profile's mods list.",
                    Snippet = snippet,
                    FullLog = fullLog,
                    ActionKind = "open_mods"
                };
            }

            // Diagnosis 6: OpenGL / Graphics driver issue
            if (combined.Contains("Pixel format not accelerated", StringComparison.OrdinalIgnoreCase) ||
                combined.Contains("GLFW error", StringComparison.OrdinalIgnoreCase) ||
                combined.Contains("atio6axx.dll", StringComparison.OrdinalIgnoreCase) ||
                combined.Contains("nvoglv64.dll", StringComparison.OrdinalIgnoreCase) ||
                combined.Contains("igxelpicd64.dll", StringComparison.OrdinalIgnoreCase))
            {
                return new CrashReport
                {
                    InstanceId = instance.Id,
                    InstanceName = instance.Name,
                    ExitCode = exitCode,
                    TitleTr = "Ekran Kartı / OpenGL Hatası",
                    TitleEn = "Graphics Driver / OpenGL Error",
                    SummaryTr = "OpenGL bağlamı başlatılamadı veya ekran kartı sürücüsü çöktü. Ekran kartı sürücülerinizi güncellemeyi deneyin.",
                    SummaryEn = "Failed to initialize OpenGL context or graphics driver crashed. Try updating your graphics drivers.",
                    Snippet = snippet,
                    FullLog = fullLog
                };
            }

            // Diagnosis 7: Generic crash
            return new CrashReport
            {
                InstanceId = instance.Id,
                InstanceName = instance.Name,
                ExitCode = exitCode,
                TitleTr = "Minecraft Beklenmedik Şekilde Kapandı",
                TitleEn = "Minecraft Crashed Unexpectedly",
                SummaryTr = $"Oyun {exitCode} çıkış koduyla sonlandı. Ayrıntılar için aşağıdaki günlük kaydını veya tam konsolu inceleyin.",
                SummaryEn = $"The game exited with code {exitCode}. Inspect the log snippet below or open the full console for details.",
                Snippet = snippet,
                FullLog = fullLog,
                ActionKind = !string.Equals(instance.Loader, "vanilla", StringComparison.OrdinalIgnoreCase) ? "open_mods" : null
            };
        }

        private static int? InferRequiredJavaVersion(string log)
        {
            var m = ClassFileVersionRegex.Match(log);
            if (!m.Success || !int.TryParse(m.Groups[1].Value, out var majorClassVer))
                return null;
            int javaMajor = majorClassVer - 44;
            return javaMajor >= 8 && javaMajor <= 30 ? javaMajor : null;
        }

        private static bool IsMissingFabricApiCrash(string combined, string gameDir)
        {
            bool explicitMissing =
                Regex.IsMatch(combined, @"Could not find required mod:\s*fabric(-api)?\b", RegexOptions.IgnoreCase) ||
                Regex.IsMatch(combined, @"requires\s+[^\r\n]*?\b(?:fabric-api|fabric api|'fabric')\b", RegexOptions.IgnoreCase) ||
                Regex.IsMatch(combined, @"Install\s+fabric-api\b", RegexOptions.IgnoreCase) ||
                Regex.IsMatch(combined, @"Unmet dependency[^\r\n]*?\bfabric-api\b", RegexOptions.IgnoreCase);

            if (!explicitMissing) return false;

            // Verify fabric-api isn't already installed & enabled in mods/
            try
            {
                var modsDir = Path.Combine(gameDir, "mods");
                if (Directory.Exists(modsDir))
                {
                    bool hasFabricApi = Directory.EnumerateFiles(modsDir, "*.jar")
                        .Any(p => Path.GetFileName(p).Contains("fabric-api", StringComparison.OrdinalIgnoreCase));
                    if (hasFabricApi) return false;
                }
            }
            catch
            {
                // Ignore check errors
            }

            return true;
        }

        private (string FileName, string DisplayName)? TryFindCulpritMod(
            InstanceProfile instance,
            string gameDir,
            string? crashReportText,
            string combined)
        {
            var modsDir = Path.Combine(gameDir, "mods");
            if (!Directory.Exists(modsDir)) return null;

            var installedMods = BuildEnabledModIndex(instance, modsDir);
            if (installedMods.Count == 0) return null;

            // Prioritize primary crash report text, then full combined log
            var sources = new List<string>();
            if (!string.IsNullOrWhiteSpace(crashReportText)) sources.Add(crashReportText);
            if (!string.IsNullOrWhiteSpace(combined)) sources.Add(combined);

            var candidateJars = new List<string>();
            var candidateIds = new List<string>();

            void AddId(string? raw)
            {
                var clean = (raw ?? "").Trim().Trim('\'', '"', '`', ',', ';', '(', ')');
                if (clean.Length < 2 || clean.Length > 64) return;
                if (CoreSystemModIds.Contains(clean)) return;
                if (!candidateIds.Contains(clean, StringComparer.OrdinalIgnoreCase))
                {
                    candidateIds.Add(clean);
                }
            }

            foreach (var src in sources)
            {
                // 1. Explicit Mod File: foo.jar
                foreach (Match m in ModFileJarRegex.Matches(src))
                {
                    var jarName = m.Groups[1].Value.Trim();
                    if (!string.IsNullOrEmpty(jarName) && !candidateJars.Contains(jarName, StringComparer.OrdinalIgnoreCase))
                    {
                        candidateJars.Add(jarName);
                    }
                }

                // 2. Mixin attribution ("from mod <id>", "<id>.mixins.json")
                foreach (Match m in MixinFromModRegex.Matches(src))
                {
                    AddId(m.Groups[1].Value);
                }

                bool hasMixinError =
                    src.Contains("MixinApplyError", StringComparison.OrdinalIgnoreCase) ||
                    src.Contains("MixinTransformerError", StringComparison.OrdinalIgnoreCase) ||
                    src.Contains("InvalidInjectionException", StringComparison.OrdinalIgnoreCase) ||
                    src.Contains("Critical injection failure", StringComparison.OrdinalIgnoreCase);

                if (hasMixinError)
                {
                    foreach (Match m in MixinConfigFileRegex.Matches(src))
                    {
                        AddId(m.Groups[1].Value);
                    }
                    foreach (Match m in MixinBareConfigRegex.Matches(src))
                    {
                        AddId(m.Groups[1].Value);
                    }
                }

                // 3. Explicit Mod ID / Failed to create mod instance / Failure message
                foreach (Match m in ModIdQuoteRegex.Matches(src))
                {
                    AddId(m.Groups[1].Value);
                }
                foreach (Match m in FailedCreateModInstanceRegex.Matches(src))
                {
                    AddId(m.Groups[1].Value);
                }
                foreach (Match m in FailureMessageModRegex.Matches(src))
                {
                    AddId(m.Groups[1].Value);
                }

                // 4. Suspected Mods: Sodium (sodium), Iris (iris)
                foreach (Match m in SuspectedModsLineRegex.Matches(src))
                {
                    var line = m.Groups[1].Value.Trim();
                    if (line.Equals("None", StringComparison.OrdinalIgnoreCase) ||
                        line.Equals("Unknown", StringComparison.OrdinalIgnoreCase))
                    {
                        continue;
                    }

                    foreach (Match paren in Regex.Matches(line, @"\(([a-zA-Z0-9_.-]{2,64})\)"))
                    {
                        AddId(paren.Groups[1].Value);
                    }
                    foreach (var part in line.Split(',', StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries))
                    {
                        var bare = Regex.Replace(part, @"\s*\([^)]*\)", "").Trim();
                        AddId(bare);
                    }
                }

                // 5. Fabric Incompatible mods found!: Mod 'Iris' (iris) ...
                if (src.Contains("Incompatible mods found", StringComparison.OrdinalIgnoreCase))
                {
                    foreach (Match m in FabricIncompatibleModRegex.Matches(src))
                    {
                        AddId(m.Groups[2].Value);
                        AddId(m.Groups[1].Value);
                    }
                }

                // 6. Caused by: package segment fallback
                foreach (Match m in CausedByPackageRegex.Matches(src))
                {
                    AddId(m.Groups[1].Value);
                }
            }

            // Match 1: Direct .jar filename match
            foreach (var jar in candidateJars)
            {
                var exact = installedMods.FirstOrDefault(m =>
                    string.Equals(m.FileName, jar, StringComparison.OrdinalIgnoreCase));
                if (exact is not null)
                {
                    return (exact.FileName, exact.DisplayName);
                }
            }

            // Match 2: Exact ModId match (exact or hyphen/underscore normalized)
            foreach (var cand in candidateIds)
            {
                var normCand = NormalizeModToken(cand);
                var byId = installedMods.FirstOrDefault(m =>
                    !string.IsNullOrEmpty(m.ModId) &&
                    (string.Equals(m.ModId, cand, StringComparison.OrdinalIgnoreCase) ||
                     string.Equals(NormalizeModToken(m.ModId), normCand, StringComparison.OrdinalIgnoreCase)));
                if (byId is not null)
                {
                    return (byId.FileName, byId.DisplayName);
                }
            }

            // Match 3: Exact DisplayName/Title match
            foreach (var cand in candidateIds)
            {
                var normCand = NormalizeModToken(cand);
                var byTitle = installedMods.FirstOrDefault(m =>
                    string.Equals(m.DisplayName, cand, StringComparison.OrdinalIgnoreCase) ||
                    (normCand.Length >= 3 && string.Equals(NormalizeModToken(m.DisplayName), normCand, StringComparison.OrdinalIgnoreCase)));
                if (byTitle is not null)
                {
                    return (byTitle.FileName, byTitle.DisplayName);
                }
            }

            // Match 4: Filename prefix/stem match (strict length >= 4 to avoid accidental matches)
            foreach (var cand in candidateIds)
            {
                var normCand = NormalizeModToken(cand);
                if (normCand.Length < 4) continue;

                var byFile = installedMods.FirstOrDefault(m =>
                    m.NormalizedFileStem.StartsWith(normCand, StringComparison.OrdinalIgnoreCase) ||
                    m.NormalizedFileStem.Contains(normCand, StringComparison.OrdinalIgnoreCase));
                if (byFile is not null)
                {
                    return (byFile.FileName, byFile.DisplayName);
                }
            }

            return null;
        }

        private sealed class EnabledModIndexEntry
        {
            public string FileName { get; init; } = "";
            public string? ModId { get; init; }
            public string DisplayName { get; init; } = "";
            public string NormalizedFileStem { get; init; } = "";
        }

        private List<EnabledModIndexEntry> BuildEnabledModIndex(InstanceProfile instance, string modsDir)
        {
            var list = new List<EnabledModIndexEntry>();
            var knownTitles = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase);

            if (_modrinth is not null)
            {
                try
                {
                    foreach (var m in _modrinth.ListInstalledMods(instance))
                    {
                        if (m.Enabled && !string.IsNullOrWhiteSpace(m.FileName) && !string.IsNullOrWhiteSpace(m.Title))
                        {
                            knownTitles[m.FileName] = m.Title;
                        }
                    }
                }
                catch
                {
                    // Fall back to direct JAR scan below
                }
            }

            try
            {
                foreach (var jarPath in Directory.EnumerateFiles(modsDir, "*.jar"))
                {
                    var fileName = Path.GetFileName(jarPath);
                    if (string.IsNullOrWhiteSpace(fileName)) continue;

                    var (modId, jarTitle, _) = ModrinthService.ReadJarModFullMetadata(jarPath);
                    var displayName = knownTitles.TryGetValue(fileName, out var trackedTitle) && !string.IsNullOrWhiteSpace(trackedTitle)
                        ? trackedTitle
                        : !string.IsNullOrWhiteSpace(jarTitle)
                            ? jarTitle
                            : Path.GetFileNameWithoutExtension(fileName);

                    list.Add(new EnabledModIndexEntry
                    {
                        FileName = fileName,
                        ModId = modId,
                        DisplayName = displayName,
                        NormalizedFileStem = NormalizeModToken(Path.GetFileNameWithoutExtension(fileName))
                    });
                }
            }
            catch
            {
                // Ignore enumeration error
            }

            return list;
        }

        private static string NormalizeModToken(string raw)
        {
            if (string.IsNullOrWhiteSpace(raw)) return "";
            var sb = new StringBuilder(raw.Length);
            foreach (var ch in raw)
            {
                if (char.IsLetterOrDigit(ch))
                {
                    sb.Append(char.ToLowerInvariant(ch));
                }
            }
            return sb.ToString();
        }

        private static string? ReadTextFileShared(string path, int maxBytes)
        {
            using var fs = new FileStream(path, FileMode.Open, FileAccess.Read, FileShare.ReadWrite);
            if (fs.Length <= maxBytes)
            {
                using var sr = new StreamReader(fs, Encoding.UTF8, detectEncodingFromByteOrderMarks: true);
                return sr.ReadToEnd();
            }

            var buf = new byte[maxBytes];
            int read = fs.Read(buf, 0, maxBytes);
            return Encoding.UTF8.GetString(buf, 0, read);
        }

        private static string? ReadTailShared(string path, int maxLines, int maxBytes)
        {
            using var fs = new FileStream(path, FileMode.Open, FileAccess.Read, FileShare.ReadWrite);
            if (fs.Length == 0) return null;

            long start = Math.Max(0, fs.Length - maxBytes);
            fs.Seek(start, SeekOrigin.Begin);
            using var sr = new StreamReader(fs, Encoding.UTF8, detectEncodingFromByteOrderMarks: true);
            var text = sr.ReadToEnd();
            if (start > 0)
            {
                var firstNl = text.IndexOf('\n');
                if (firstNl >= 0 && firstNl + 1 < text.Length)
                {
                    text = text[(firstNl + 1)..];
                }
            }

            var lines = text.Split('\n');
            return lines.Length <= maxLines
                ? text
                : string.Join("\n", lines.TakeLast(maxLines));
        }

        private void FlushLogBatch(ConcurrentQueue<GameLogLine> queue)
        {
            if (queue.IsEmpty) return;
            var batch = new List<GameLogLine>(64);
            while (batch.Count < 64 && queue.TryDequeue(out var item))
            {
                batch.Add(item);
            }
            if (batch.Count > 0)
            {
                _sendEvent("game_log_batch", batch);
            }
        }

        private void EmitProgress(string stage, double percent, string message, int? completed = null, int? total = null)
        {
            _sendEvent("download_progress", new DownloadProgressEvent
            {
                Stage = stage,
                Percent = percent,
                Message = message,
                Completed = completed,
                Total = total
            });
        }

        private void EmitLogInfo(string line) => EmitLogLine("info", line);

        private void EmitLogLine(string stream, string line)
        {
            _sendEvent("game_log", new GameLogLine { Stream = stream, Line = line });
        }

        private static readonly string[] SanitizedEnvPrefixes =
        {
            "WEBVIEW2_",
            "CHROME_",
            "CHROMIUM_",
            "ELECTRON_"
        };

        private static readonly HashSet<string> SanitizedEnvNames = new(StringComparer.OrdinalIgnoreCase)
        {
            "ANGLE_DEFAULT_PLATFORM",
            "LIBGL_ALWAYS_SOFTWARE",
            "GALLIUM_DRIVER",
            "MESA_LOADER_DRIVER_OVERRIDE",
            "MESA_GL_VERSION_OVERRIDE",
            "OPENGL_FORCE_SOFTWARE",
            "QT_OPENGL",
            "GOOGLE_API_KEY",
            "GOOGLE_DEFAULT_CLIENT_ID",
            "GOOGLE_DEFAULT_CLIENT_SECRET"
        };

        internal static (string ExecutablePath, bool UsesJavaw) ConfigureProcessStartInfo(ProcessStartInfo startInfo, string workingDirectory)
        {
            var (resolvedJava, usesJavaw) = ResolvePreferredJavaExecutable(startInfo.FileName);
            startInfo.FileName = resolvedJava;
            startInfo.WorkingDirectory = workingDirectory;
            startInfo.UseShellExecute = false;
            // GUI-subsystem javaw.exe never spawns a console window; omitting CREATE_NO_WINDOW
            // (CreateNoWindow = false) and keeping WindowStyle = Normal matches the official
            // Minecraft Launcher & Prism Launcher so Discord Screen Share -> Applications and
            // Windows Graphics Capture enumerate the GLFW window cleanly. Only set CreateNoWindow
            // if we had to fall back to console-subsystem java.exe.
            startInfo.CreateNoWindow = !usesJavaw;
            startInfo.WindowStyle = ProcessWindowStyle.Normal;
            startInfo.RedirectStandardOutput = true;
            startInfo.RedirectStandardError = true;
            startInfo.StandardOutputEncoding = Encoding.UTF8;
            startInfo.StandardErrorEncoding = Encoding.UTF8;
            SanitizeChildEnvironment(startInfo);
            return (resolvedJava, usesJavaw);
        }

        internal static (string ExecutablePath, bool UsesJavaw) ResolvePreferredJavaExecutable(string? rawFileName)
        {
            var cleaned = (rawFileName ?? "").Trim().Trim('"');
            if (string.IsNullOrWhiteSpace(cleaned))
            {
                var found = FindJavaOnSystem("javaw.exe");
                return !string.IsNullOrEmpty(found) ? (found, true) : ("javaw.exe", true);
            }

            var fileNameOnly = Path.GetFileName(cleaned);
            var dir = Path.GetDirectoryName(cleaned);

            if (!string.IsNullOrEmpty(dir))
            {
                if (fileNameOnly.Equals("javaw.exe", StringComparison.OrdinalIgnoreCase))
                {
                    return (SafeFullPath(cleaned), true);
                }

                if (fileNameOnly.Equals("javaw", StringComparison.OrdinalIgnoreCase))
                {
                    var withExt = Path.Combine(dir, "javaw.exe");
                    return File.Exists(withExt) ? (SafeFullPath(withExt), true) : (SafeFullPath(cleaned), true);
                }

                if (fileNameOnly.Equals("java.exe", StringComparison.OrdinalIgnoreCase) ||
                    fileNameOnly.Equals("java", StringComparison.OrdinalIgnoreCase))
                {
                    var siblingJavaw = Path.Combine(dir, "javaw.exe");
                    if (File.Exists(siblingJavaw))
                    {
                        return (SafeFullPath(siblingJavaw), true);
                    }
                    return (SafeFullPath(cleaned), false);
                }

                return (cleaned, false);
            }

            // Bare executable name (resolved via PATH / JAVA_HOME)
            if (fileNameOnly.Equals("java", StringComparison.OrdinalIgnoreCase) ||
                fileNameOnly.Equals("java.exe", StringComparison.OrdinalIgnoreCase) ||
                fileNameOnly.Equals("javaw", StringComparison.OrdinalIgnoreCase) ||
                fileNameOnly.Equals("javaw.exe", StringComparison.OrdinalIgnoreCase))
            {
                var javawPath = FindPreferredJavawOnSystem();
                if (!string.IsNullOrEmpty(javawPath))
                {
                    return (javawPath, true);
                }

                if (fileNameOnly.StartsWith("javaw", StringComparison.OrdinalIgnoreCase))
                {
                    return ("javaw.exe", true);
                }

                var javaPath = FindJavaOnSystem("java.exe");
                return !string.IsNullOrEmpty(javaPath) ? (javaPath, false) : (cleaned, false);
            }

            return (cleaned, false);
        }

        private static string? FindPreferredJavawOnSystem()
        {
            // First: match the same PATH directory that provides java.exe so we keep the same Java version
            var pathVar = Environment.GetEnvironmentVariable("PATH") ?? "";
            string? firstStandaloneJavaw = null;
            foreach (var rawDir in pathVar.Split(';', StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries))
            {
                var dir = rawDir.Trim('"');
                if (string.IsNullOrWhiteSpace(dir)) continue;
                try
                {
                    var javaw = Path.Combine(dir, "javaw.exe");
                    if (!File.Exists(javaw)) continue;

                    firstStandaloneJavaw ??= SafeFullPath(javaw);
                    if (File.Exists(Path.Combine(dir, "java.exe")))
                    {
                        return SafeFullPath(javaw);
                    }
                }
                catch
                {
                    // Skip malformed PATH entries
                }
            }

            if (!string.IsNullOrEmpty(firstStandaloneJavaw))
            {
                return firstStandaloneJavaw;
            }

            var javaHome = Environment.GetEnvironmentVariable("JAVA_HOME")?.Trim().Trim('"');
            if (!string.IsNullOrWhiteSpace(javaHome))
            {
                try
                {
                    var candidate = Path.Combine(javaHome, "bin", "javaw.exe");
                    if (File.Exists(candidate))
                    {
                        return SafeFullPath(candidate);
                    }
                }
                catch
                {
                    // Ignore invalid JAVA_HOME
                }
            }

            return null;
        }

        private static string? FindJavaOnSystem(string exeName)
        {
            var pathVar = Environment.GetEnvironmentVariable("PATH") ?? "";
            foreach (var rawDir in pathVar.Split(';', StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries))
            {
                var dir = rawDir.Trim('"');
                if (string.IsNullOrWhiteSpace(dir)) continue;
                try
                {
                    var candidate = Path.Combine(dir, exeName);
                    if (File.Exists(candidate))
                    {
                        return SafeFullPath(candidate);
                    }
                }
                catch
                {
                    // Skip malformed PATH entries
                }
            }

            var javaHome = Environment.GetEnvironmentVariable("JAVA_HOME")?.Trim().Trim('"');
            if (!string.IsNullOrWhiteSpace(javaHome))
            {
                try
                {
                    var candidate = Path.Combine(javaHome, "bin", exeName);
                    if (File.Exists(candidate))
                    {
                        return SafeFullPath(candidate);
                    }
                }
                catch
                {
                    // Ignore invalid JAVA_HOME
                }
            }

            return null;
        }

        private static void SanitizeChildEnvironment(ProcessStartInfo startInfo)
        {
            var keysToRemove = new List<string>();
            foreach (var key in startInfo.Environment.Keys)
            {
                if (SanitizedEnvNames.Contains(key) ||
                    SanitizedEnvPrefixes.Any(prefix => key.StartsWith(prefix, StringComparison.OrdinalIgnoreCase)))
                {
                    keysToRemove.Add(key);
                }
            }

            foreach (var key in keysToRemove)
            {
                startInfo.Environment.Remove(key);
            }
        }

        private static string SafeFullPath(string path)
        {
            try
            {
                return Path.GetFullPath(path);
            }
            catch
            {
                return path;
            }
        }

        private static List<string> ParseJvmArgs(string? raw)
        {
            var list = new List<string>();
            if (string.IsNullOrWhiteSpace(raw)) return list;

            foreach (Match m in Regex.Matches(raw, @"[\""].+?[\""]|[^ ]+"))
            {
                var token = m.Value.Trim().Trim('"');
                if (!string.IsNullOrEmpty(token)) list.Add(token);
            }
            return list;
        }

        private static string? FindCachedLoaderProfile(string versionsDir, string prefix, string mcVersion, string? loaderVersion)
        {
            if (!Directory.Exists(versionsDir)) return null;
            var suffix = "-" + mcVersion;
            return Directory.EnumerateDirectories(versionsDir)
                .Select(Path.GetFileName)
                .OfType<string>()
                .Where(name => name.StartsWith(prefix, StringComparison.OrdinalIgnoreCase) &&
                               name.EndsWith(suffix, StringComparison.OrdinalIgnoreCase) &&
                               File.Exists(Path.Combine(versionsDir, name, $"{name}.json")))
                .Where(name => string.IsNullOrWhiteSpace(loaderVersion) ||
                               name.Contains(loaderVersion, StringComparison.OrdinalIgnoreCase))
                .OrderByDescending(name => name, VersionDescComparer.Instance)
                .FirstOrDefault();
        }

        private sealed class VersionDescComparer : IComparer<string>
        {
            public static readonly VersionDescComparer Instance = new();

            public int Compare(string? x, string? y)
            {
                if (ReferenceEquals(x, y)) return 0;
                if (x is null) return -1;
                if (y is null) return 1;

                var ax = Regex.Split(x, @"[^0-9A-Za-z]+").Where(p => p.Length > 0).ToArray();
                var ay = Regex.Split(y, @"[^0-9A-Za-z]+").Where(p => p.Length > 0).ToArray();
                int len = Math.Max(ax.Length, ay.Length);

                for (int i = 0; i < len; i++)
                {
                    if (i >= ax.Length) return -1;
                    if (i >= ay.Length) return 1;

                    bool nx = long.TryParse(ax[i], out var ix);
                    bool ny = long.TryParse(ay[i], out var iy);

                    int cmp;
                    if (nx && ny) cmp = ix.CompareTo(iy);
                    else if (nx) cmp = 1;
                    else if (ny) cmp = -1;
                    else cmp = string.Compare(ax[i], ay[i], StringComparison.OrdinalIgnoreCase);

                    if (cmp != 0) return cmp;
                }

                return string.Compare(x, y, StringComparison.OrdinalIgnoreCase);
            }
        }

        public void Dispose()
        {
            // Do not kill a running Minecraft process when the launcher closes
            // (e.g., launch_behavior == "close" intentionally exits the launcher while the game stays running).
            _http.Dispose();
        }
    }
}
