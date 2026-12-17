using System.Collections.Generic;
using System.Text.Json.Serialization;

namespace TLauncher.Models
{
    public class LauncherSettings
    {
        [JsonPropertyName("language")]
        public string Language { get; set; } = "tr";

        [JsonPropertyName("theme")]
        public string Theme { get; set; } = "ocean";

        [JsonPropertyName("animation_mode")]
        public string AnimationMode { get; set; } = "subtle";

        [JsonPropertyName("max_concurrent_downloads")]
        public int MaxConcurrentDownloads { get; set; } = 16;

        [JsonPropertyName("default_memory_mb")]
        public int DefaultMemoryMb { get; set; } = 4096;

        [JsonPropertyName("microsoft_client_id")]
        public string MicrosoftClientId { get; set; } = "";

        [JsonPropertyName("keep_launcher_open")]
        public bool KeepLauncherOpen { get; set; } = false;

        [JsonPropertyName("launch_behavior")]
        public string LaunchBehavior { get; set; } = "hide_restore";

        [JsonPropertyName("show_snapshots")]
        public bool ShowSnapshots { get; set; } = false;

        [JsonPropertyName("discord_safe_mode")]
        public bool DiscordSafeMode { get; set; } = true;

        [JsonPropertyName("discord_rpc_enabled")]
        public bool DiscordRpcEnabled { get; set; } = false;

        [JsonPropertyName("discord_app_id")]
        public string DiscordAppId { get; set; } = "";

        [JsonPropertyName("update_repo")]
        public string UpdateRepo { get; set; } = "";
    }

    public class SystemInfo
    {
        [JsonPropertyName("total_ram_mb")]
        public int TotalRamMb { get; set; }

        [JsonPropertyName("recommended_ram_mb")]
        public int RecommendedRamMb { get; set; }

        [JsonPropertyName("data_dir")]
        public string DataDir { get; set; } = "";

        [JsonPropertyName("default_minecraft_dir")]
        public string DefaultMinecraftDir { get; set; } = "";
    }

    public class BootstrapData
    {
        [JsonPropertyName("launcher_version")]
        public string LauncherVersion { get; set; } = "1.2.0";

        [JsonPropertyName("settings")]
        public LauncherSettings Settings { get; set; } = new();

        [JsonPropertyName("system_info")]
        public SystemInfo SystemInfo { get; set; } = new();

        [JsonPropertyName("instances")]
        public List<InstanceProfile> Instances { get; set; } = new();

        [JsonPropertyName("accounts")]
        public List<PublicAccount> Accounts { get; set; } = new();

        [JsonPropertyName("has_verified_owner")]
        public bool HasVerifiedOwner { get; set; }

        [JsonPropertyName("runtimes")]
        public List<JavaRuntimeInfo> Runtimes { get; set; } = new();
    }

    public class UpdaterStatus
    {
        [JsonPropertyName("repo_configured")]
        public bool RepoConfigured { get; set; }

        [JsonPropertyName("current_version")]
        public string CurrentVersion { get; set; } = "1.2.0";

        [JsonPropertyName("update_available")]
        public bool UpdateAvailable { get; set; }

        [JsonPropertyName("latest_version")]
        public string? LatestVersion { get; set; }

        [JsonPropertyName("installer_download_url")]
        public string? InstallerDownloadUrl { get; set; }

        [JsonPropertyName("html_url")]
        public string? HtmlUrl { get; set; }
    }

    public class ApplyUpdateResult
    {
        [JsonPropertyName("started")]
        public bool Started { get; set; }

        [JsonPropertyName("installer")]
        public string Installer { get; set; } = "";
    }
}
