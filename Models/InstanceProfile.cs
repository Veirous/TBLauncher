using System.Collections.Generic;
using System.Text.Json.Serialization;

namespace TLauncher.Models
{
    public class InstanceProfile
    {
        [JsonPropertyName("id")]
        public string Id { get; set; } = "";

        [JsonPropertyName("name")]
        public string Name { get; set; } = "";

        [JsonPropertyName("mc_version")]
        public string McVersion { get; set; } = "1.21.4";

        [JsonPropertyName("loader")]
        public string Loader { get; set; } = "fabric";

        [JsonPropertyName("loader_version")]
        public string? LoaderVersion { get; set; }

        [JsonPropertyName("memory_mb")]
        public int MemoryMb { get; set; } = 4096;

        [JsonPropertyName("jvm_args")]
        public string JvmArgs { get; set; } = "";

        [JsonPropertyName("width")]
        public int? Width { get; set; }

        [JsonPropertyName("height")]
        public int? Height { get; set; }

        [JsonPropertyName("game_dir")]
        public string? GameDir { get; set; }

        [JsonPropertyName("icon_color")]
        public string IconColor { get; set; } = "#0ea5e9";

        [JsonPropertyName("created_at")]
        public string CreatedAt { get; set; } = "";

        [JsonPropertyName("last_played")]
        public string? LastPlayed { get; set; }

        [JsonPropertyName("mod_count")]
        public int ModCount { get; set; }
    }

    public class McVersionItem
    {
        [JsonPropertyName("id")]
        public string Id { get; set; } = "";

        [JsonPropertyName("type")]
        public string Type { get; set; } = "release";
    }

    public class McVersionsManifest
    {
        [JsonPropertyName("versions")]
        public List<McVersionItem> Versions { get; set; } = new();
    }

    public class LoaderVersionInfo
    {
        [JsonPropertyName("version")]
        public string Version { get; set; } = "";

        [JsonPropertyName("stable")]
        public bool Stable { get; set; } = true;
    }

    public class CrashReport
    {
        [JsonPropertyName("instance_id")]
        public string InstanceId { get; set; } = "";

        [JsonPropertyName("instance_name")]
        public string InstanceName { get; set; } = "";

        [JsonPropertyName("exit_code")]
        public int ExitCode { get; set; }

        [JsonPropertyName("title_tr")]
        public string TitleTr { get; set; } = "";

        [JsonPropertyName("title_en")]
        public string TitleEn { get; set; } = "";

        [JsonPropertyName("summary_tr")]
        public string SummaryTr { get; set; } = "";

        [JsonPropertyName("summary_en")]
        public string SummaryEn { get; set; } = "";

        [JsonPropertyName("snippet")]
        public string Snippet { get; set; } = "";

        [JsonPropertyName("full_log")]
        public string FullLog { get; set; } = "";

        [JsonPropertyName("action_kind")]
        public string? ActionKind { get; set; }

        [JsonPropertyName("action_payload")]
        public string? ActionPayload { get; set; }
    }
}
