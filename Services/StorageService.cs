using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Runtime.InteropServices;
using System.Security.Cryptography;
using System.Text;
using System.Text.Json;
using System.Text.Json.Serialization.Metadata;
using System.Text.RegularExpressions;
using TLauncher.Models;

namespace TLauncher.Services
{
    public class StorageService
    {
        public const string LauncherVersion = "1.2.0";

        private static readonly string[] PaletteColors =
        {
            "#0ea5e9", "#1d63ff", "#06b6d4", "#2563eb", "#0d9488", "#10b981", "#f59e0b"
        };

        private static readonly JsonSerializerOptions StorageJsonOptions = new()
        {
            WriteIndented = true,
            PropertyNameCaseInsensitive = true,
            TypeInfoResolver = new DefaultJsonTypeInfoResolver
            {
                Modifiers =
                {
                    static typeInfo =>
                    {
                        if (typeInfo.Type == typeof(InstanceProfile))
                        {
                            foreach (var prop in typeInfo.Properties)
                            {
                                if (prop.Name == "mod_count")
                                {
                                    prop.ShouldSerialize = static (_, _) => false;
                                }
                            }
                        }
                    }
                }
            }
        };

        private readonly object _sync = new();

        public string DataDir { get; }
        public string DefaultMinecraftDir { get; }
        public string SharedMinecraftDir { get; }
        public string InstancesDir { get; }

        private string SettingsFilePath => Path.Combine(DataDir, "settings.json");
        private string InstancesFilePath => Path.Combine(DataDir, "instances.json");
        private string AccountsFilePath => Path.Combine(DataDir, "accounts.json");

        private LauncherSettings _settings;
        private List<InstanceProfile> _instances;
        private List<StoredAccount> _accounts;

        public StorageService()
        {
            var appData = Environment.GetFolderPath(Environment.SpecialFolder.ApplicationData);
            DataDir = Path.Combine(appData, ".tblauncher");
            DefaultMinecraftDir = Path.Combine(appData, ".minecraft");
            SharedMinecraftDir = Path.Combine(DataDir, "minecraft");
            InstancesDir = Path.Combine(DataDir, "instances");

            Directory.CreateDirectory(DataDir);
            Directory.CreateDirectory(SharedMinecraftDir);
            Directory.CreateDirectory(InstancesDir);

            _settings = LoadJson<LauncherSettings>(SettingsFilePath) ?? new LauncherSettings();
            NormalizeSettings(_settings);

            _instances = LoadJson<List<InstanceProfile>>(InstancesFilePath) ?? new List<InstanceProfile>();
            if (_instances.Count == 0)
            {
                var sysInfo = GetSystemInfo();
                var defaultInst = new InstanceProfile
                {
                    Id = "tblauncher-fabric-1-21-4",
                    Name = "TBLauncher Fabric 1.21.4",
                    McVersion = "1.21.4",
                    Loader = "fabric",
                    LoaderVersion = null,
                    MemoryMb = sysInfo.RecommendedRamMb,
                    JvmArgs = "",
                    GameDir = null,
                    IconColor = "#0ea5e9",
                    CreatedAt = DateTimeOffset.UtcNow.ToString("O")
                };
                _instances.Add(defaultInst);
                Directory.CreateDirectory(GetInstanceGameDir(defaultInst));
                SaveJson(InstancesFilePath, _instances);
            }

            _accounts = LoadJson<List<StoredAccount>>(AccountsFilePath) ?? new List<StoredAccount>();
            if (_accounts.Count > 0 && !_accounts.Any(a => a.IsActive))
            {
                _accounts[0].IsActive = true;
                SaveJson(AccountsFilePath, _accounts);
            }
        }

        public SystemInfo GetSystemInfo()
        {
            int totalMb = GetTotalPhysicalMemoryMb();
            int recommendedMb = totalMb switch
            {
                >= 16000 => 4096,
                >= 8000 => 4096,
                >= 6000 => 3072,
                _ => 2048
            };

            return new SystemInfo
            {
                TotalRamMb = totalMb,
                RecommendedRamMb = recommendedMb,
                DataDir = DataDir,
                DefaultMinecraftDir = DefaultMinecraftDir
            };
        }

        public LauncherSettings GetSettings()
        {
            lock (_sync)
            {
                return CloneJson(_settings);
            }
        }

        public LauncherSettings SaveSettings(LauncherSettings updated)
        {
            lock (_sync)
            {
                NormalizeSettings(updated);
                _settings = updated;
                SaveJson(SettingsFilePath, _settings);
                return CloneJson(_settings);
            }
        }

        private static void NormalizeSettings(LauncherSettings s)
        {
            s.Language = s.Language == "en" ? "en" : "tr";
            s.Theme = s.Theme?.ToLowerInvariant() switch
            {
                "night" => "night",
                "lava" => "lava",
                _ => "ocean"
            };
            s.AnimationMode = s.AnimationMode?.ToLowerInvariant() switch
            {
                "full" => "full",
                "static" => "static",
                _ => "subtle"
            };
            s.LaunchBehavior = s.LaunchBehavior?.ToLowerInvariant() switch
            {
                "keep_open" => "keep_open",
                "close" => "close",
                _ => "hide_restore"
            };
            s.KeepLauncherOpen = s.LaunchBehavior == "keep_open";
            s.MaxConcurrentDownloads = Math.Clamp(s.MaxConcurrentDownloads <= 0 ? 16 : s.MaxConcurrentDownloads, 1, 64);
            s.DefaultMemoryMb = Math.Clamp(s.DefaultMemoryMb <= 0 ? 4096 : s.DefaultMemoryMb, 1024, 65536);
            s.MicrosoftClientId ??= "";
            s.DiscordAppId ??= "";
            s.UpdateRepo ??= "";
        }

        // --- Instances ---

        public List<InstanceProfile> ListInstances()
        {
            List<InstanceProfile> snapshot;
            lock (_sync)
            {
                snapshot = CloneJson(_instances);
            }

            foreach (var inst in snapshot)
            {
                inst.ModCount = CountEnabledMods(inst);
            }
            return snapshot;
        }

        public InstanceProfile? GetInstance(string instanceId)
        {
            InstanceProfile? snapshot;
            lock (_sync)
            {
                var found = _instances.FirstOrDefault(i => i.Id == instanceId);
                snapshot = found is null ? null : CloneJson(found);
            }

            return snapshot is null ? null : PopulateModCount(snapshot);
        }

        public string GetInstanceGameDir(InstanceProfile inst)
        {
            if (!string.IsNullOrWhiteSpace(inst.GameDir))
            {
                return inst.GameDir.Trim();
            }

            var safeId = SanitizeSlug(inst.Id);
            return Path.Combine(InstancesDir, safeId);
        }

        public int CountEnabledMods(InstanceProfile? instance)
        {
            if (instance is null) return 0;

            try
            {
                var gameDir = GetInstanceGameDir(instance);
                var modsDir = Path.Combine(gameDir, "mods");
                if (!Directory.Exists(modsDir)) return 0;

                int count = 0;
                foreach (var filePath in Directory.EnumerateFiles(modsDir))
                {
                    var name = Path.GetFileName(filePath);
                    if (name.EndsWith(".jar", StringComparison.OrdinalIgnoreCase) &&
                        !name.EndsWith(".disabled", StringComparison.OrdinalIgnoreCase))
                    {
                        count++;
                    }
                }
                return count;
            }
            catch
            {
                return 0;
            }
        }

        private InstanceProfile PopulateModCount(InstanceProfile instance)
        {
            instance.ModCount = CountEnabledMods(instance);
            return instance;
        }

        public InstanceProfile CreateInstance(
            string name,
            string mcVersion,
            string loader,
            string? loaderVersion,
            int memoryMb,
            string? gameDir)
        {
            InstanceProfile snapshot;
            lock (_sync)
            {
                var cleanName = string.IsNullOrWhiteSpace(name) ? "TBLauncher Instance" : name.Trim();
                var cleanMc = string.IsNullOrWhiteSpace(mcVersion) ? "1.21.4" : mcVersion.Trim();
                var cleanLoader = (loader ?? "vanilla").Trim().ToLowerInvariant();
                if (cleanLoader is not ("vanilla" or "fabric" or "forge" or "neoforge" or "quilt"))
                {
                    cleanLoader = "vanilla";
                }

                var id = $"{SanitizeSlug(cleanName)}-{Guid.NewGuid().ToString("N")[..6]}";
                var color = PaletteColors[_instances.Count % PaletteColors.Length];
                var inst = new InstanceProfile
                {
                    Id = id,
                    Name = cleanName,
                    McVersion = cleanMc,
                    Loader = cleanLoader,
                    LoaderVersion = string.IsNullOrWhiteSpace(loaderVersion) ? null : loaderVersion.Trim(),
                    MemoryMb = Math.Clamp(memoryMb <= 0 ? _settings.DefaultMemoryMb : memoryMb, 1024, 65536),
                    JvmArgs = "",
                    GameDir = string.IsNullOrWhiteSpace(gameDir) ? null : gameDir.Trim(),
                    IconColor = color,
                    CreatedAt = DateTimeOffset.UtcNow.ToString("O")
                };

                _instances.Add(inst);
                Directory.CreateDirectory(GetInstanceGameDir(inst));
                SaveJson(InstancesFilePath, _instances);
                snapshot = CloneJson(inst);
            }

            return PopulateModCount(snapshot);
        }

        public InstanceProfile UpdateInstance(
            string id,
            string name,
            int memoryMb,
            string? jvmArgs,
            int? width,
            int? height,
            string? gameDir)
        {
            InstanceProfile snapshot;
            lock (_sync)
            {
                var inst = _instances.FirstOrDefault(i => i.Id == id)
                    ?? throw new InvalidOperationException("Profil bulunamadı.");

                if (!string.IsNullOrWhiteSpace(name))
                    inst.Name = name.Trim();

                inst.MemoryMb = Math.Clamp(memoryMb <= 0 ? inst.MemoryMb : memoryMb, 1024, 65536);
                inst.JvmArgs = jvmArgs?.Trim() ?? "";
                inst.Width = width is > 0 ? width : null;
                inst.Height = height is > 0 ? height : null;
                inst.GameDir = string.IsNullOrWhiteSpace(gameDir) ? null : gameDir.Trim();

                Directory.CreateDirectory(GetInstanceGameDir(inst));
                SaveJson(InstancesFilePath, _instances);
                snapshot = CloneJson(inst);
            }

            return PopulateModCount(snapshot);
        }

        public void TouchInstanceLastPlayed(string id)
        {
            lock (_sync)
            {
                var inst = _instances.FirstOrDefault(i => i.Id == id);
                if (inst is null) return;
                inst.LastPlayed = DateTimeOffset.UtcNow.ToString("O");
                SaveJson(InstancesFilePath, _instances);
            }
        }

        public void DeleteInstance(string instanceId)
        {
            lock (_sync)
            {
                if (_instances.Count <= 1)
                {
                    throw new InvalidOperationException("En az 1 profil kalmalıdır.");
                }

                var removed = _instances.RemoveAll(i => i.Id == instanceId);
                if (removed == 0)
                {
                    throw new InvalidOperationException("Profil bulunamadı.");
                }

                SaveJson(InstancesFilePath, _instances);
            }
        }

        // --- Accounts ---

        public AccountsResponse GetAccountsResponse()
        {
            lock (_sync)
            {
                return new AccountsResponse
                {
                    Accounts = _accounts.Select(a => a.ToPublic()).ToList(),
                    HasVerifiedOwner = _accounts.Any(a => a.AccountType == "microsoft")
                };
            }
        }

        public List<PublicAccount> GetPublicAccounts()
        {
            lock (_sync)
            {
                return _accounts.Select(a => a.ToPublic()).ToList();
            }
        }

        public StoredAccount? GetActiveAccount()
        {
            lock (_sync)
            {
                var active = _accounts.FirstOrDefault(a => a.IsActive) ?? _accounts.FirstOrDefault();
                return active is null ? null : CloneJson(active);
            }
        }

        public StoredAccount? GetAccountById(string accountId)
        {
            lock (_sync)
            {
                var acc = _accounts.FirstOrDefault(a => a.Id == accountId);
                return acc is null ? null : CloneJson(acc);
            }
        }

        public List<PublicAccount> AddOfflineAccount(string username)
        {
            var trimmed = (username ?? "").Trim();
            if (trimmed.Length < 3 || trimmed.Length > 16 || !Regex.IsMatch(trimmed, "^[A-Za-z0-9_]+$"))
            {
                throw new InvalidOperationException("Oyuncu adı 3-16 karakter olmalı ve sadece harf, rakam veya alt çizgi içermelidir.");
            }

            lock (_sync)
            {
                var existing = _accounts.FirstOrDefault(a =>
                    a.AccountType == "offline" &&
                    string.Equals(a.Username, trimmed, StringComparison.OrdinalIgnoreCase));

                foreach (var a in _accounts) a.IsActive = false;

                if (existing is not null)
                {
                    existing.Username = trimmed;
                    existing.IsActive = true;
                }
                else
                {
                    _accounts.Add(new StoredAccount
                    {
                        Id = $"offline-{Guid.NewGuid():N}",
                        Username = trimmed,
                        Uuid = CreateOfflineUuid(trimmed),
                        AccountType = "offline",
                        IsActive = true,
                        SkinVariant = "classic"
                    });
                }

                SaveJson(AccountsFilePath, _accounts);
                return _accounts.Select(a => a.ToPublic()).ToList();
            }
        }

        public List<PublicAccount> UpsertMicrosoftAccount(
            string username,
            string uuid,
            string accessToken,
            string? refreshToken,
            string? xuid)
        {
            lock (_sync)
            {
                foreach (var a in _accounts) a.IsActive = false;

                var existing = _accounts.FirstOrDefault(a =>
                    a.AccountType == "microsoft" &&
                    string.Equals(a.Uuid, uuid, StringComparison.OrdinalIgnoreCase));

                if (existing is not null)
                {
                    existing.Username = username;
                    existing.AccessToken = accessToken;
                    if (!string.IsNullOrEmpty(refreshToken)) existing.RefreshToken = refreshToken;
                    existing.Xuid = xuid;
                    existing.IsActive = true;
                }
                else
                {
                    _accounts.Add(new StoredAccount
                    {
                        Id = $"ms-{uuid}",
                        Username = username,
                        Uuid = uuid,
                        AccountType = "microsoft",
                        IsActive = true,
                        SkinVariant = "classic",
                        AccessToken = accessToken,
                        RefreshToken = refreshToken,
                        Xuid = xuid
                    });
                }

                SaveJson(AccountsFilePath, _accounts);
                return _accounts.Select(a => a.ToPublic()).ToList();
            }
        }

        public List<PublicAccount> SetActiveAccount(string accountId)
        {
            lock (_sync)
            {
                var target = _accounts.FirstOrDefault(a => a.Id == accountId)
                    ?? throw new InvalidOperationException("Hesap bulunamadı.");

                foreach (var a in _accounts) a.IsActive = false;
                target.IsActive = true;

                SaveJson(AccountsFilePath, _accounts);
                return _accounts.Select(a => a.ToPublic()).ToList();
            }
        }

        public List<PublicAccount> RemoveAccount(string accountId)
        {
            lock (_sync)
            {
                var wasActive = _accounts.FirstOrDefault(a => a.Id == accountId)?.IsActive ?? false;
                _accounts.RemoveAll(a => a.Id == accountId);
                if (wasActive && _accounts.Count > 0)
                {
                    _accounts[0].IsActive = true;
                }

                SaveJson(AccountsFilePath, _accounts);
                return _accounts.Select(a => a.ToPublic()).ToList();
            }
        }

        public List<PublicAccount> UpdateAccountSkin(string accountId, string dataUri, string variant)
        {
            lock (_sync)
            {
                var acc = _accounts.FirstOrDefault(a => a.Id == accountId)
                    ?? throw new InvalidOperationException("Hesap bulunamadı.");

                acc.LocalSkinData = dataUri;
                acc.SkinVariant = variant == "slim" ? "slim" : "classic";
                SaveJson(AccountsFilePath, _accounts);
                return _accounts.Select(a => a.ToPublic()).ToList();
            }
        }

        // --- Helpers ---

        private static string CreateOfflineUuid(string username)
        {
            var bytes = MD5.HashData(Encoding.UTF8.GetBytes("OfflinePlayer:" + username));
            bytes[6] = (byte)((bytes[6] & 0x0F) | 0x30); // version 3
            bytes[8] = (byte)((bytes[8] & 0x3F) | 0x80); // RFC 4122 variant
            return Convert.ToHexString(bytes).ToLowerInvariant();
        }

        private static string SanitizeSlug(string raw)
        {
            var lower = (raw ?? "instance").ToLowerInvariant();
            var sb = new StringBuilder(lower.Length);
            foreach (var ch in lower)
            {
                if ((ch >= 'a' && ch <= 'z') || (ch >= '0' && ch <= '9') || ch == '-' || ch == '_')
                    sb.Append(ch);
                else if (ch == ' ' || ch == '.')
                    sb.Append('-');
            }
            var res = sb.ToString().Trim('-');
            return string.IsNullOrEmpty(res) ? "instance" : res;
        }

        private static T? LoadJson<T>(string path) where T : class
        {
            try
            {
                if (!File.Exists(path)) return null;
                var json = File.ReadAllText(path, Encoding.UTF8);
                return JsonSerializer.Deserialize<T>(json, StorageJsonOptions);
            }
            catch
            {
                return null;
            }
        }

        private static void SaveJson<T>(string path, T value)
        {
            var dir = Path.GetDirectoryName(path);
            if (!string.IsNullOrEmpty(dir)) Directory.CreateDirectory(dir);
            var tmp = path + ".tmp";
            var json = JsonSerializer.Serialize(value, StorageJsonOptions);
            File.WriteAllText(tmp, json, Encoding.UTF8);
            File.Move(tmp, path, overwrite: true);
        }

        private static T CloneJson<T>(T value)
        {
            var json = JsonSerializer.Serialize(value, StorageJsonOptions);
            return JsonSerializer.Deserialize<T>(json, StorageJsonOptions)!;
        }

        [StructLayout(LayoutKind.Sequential, CharSet = CharSet.Auto)]
        private struct MemoryStatusEx
        {
            public uint dwLength;
            public uint dwMemoryLoad;
            public ulong ullTotalPhys;
            public ulong ullAvailPhys;
            public ulong ullTotalPageFile;
            public ulong ullAvailPageFile;
            public ulong ullTotalVirtual;
            public ulong ullAvailVirtual;
            public ulong ullAvailExtendedVirtual;
        }

        [DllImport("kernel32.dll", CharSet = CharSet.Auto, SetLastError = true)]
        [return: MarshalAs(UnmanagedType.Bool)]
        private static extern bool GlobalMemoryStatusEx(ref MemoryStatusEx lpBuffer);

        private static int GetTotalPhysicalMemoryMb()
        {
            try
            {
                var mem = new MemoryStatusEx { dwLength = (uint)Marshal.SizeOf<MemoryStatusEx>() };
                if (GlobalMemoryStatusEx(ref mem) && mem.ullTotalPhys > 0)
                {
                    return (int)Math.Clamp(mem.ullTotalPhys / (1024UL * 1024UL), 2048UL, 262144UL);
                }
            }
            catch
            {
                // Fallback below
            }

            try
            {
                var totalBytes = GC.GetGCMemoryInfo().TotalAvailableMemoryBytes;
                if (totalBytes > 0)
                {
                    return (int)Math.Clamp(totalBytes / (1024L * 1024L), 2048L, 262144L);
                }
            }
            catch
            {
                // Fallback below
            }

            return 16384;
        }
    }
}
