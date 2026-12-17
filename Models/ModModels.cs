using System.Collections.Generic;
using System.Text.Json.Serialization;

namespace TLauncher.Models
{
    public class InstalledModInfo
    {
        [JsonPropertyName("file_name")]
        public string FileName { get; set; } = "";

        [JsonPropertyName("title")]
        public string? Title { get; set; }

        [JsonPropertyName("version_number")]
        public string? VersionNumber { get; set; }

        [JsonPropertyName("size_bytes")]
        public long SizeBytes { get; set; }

        [JsonPropertyName("enabled")]
        public bool Enabled { get; set; } = true;

        [JsonPropertyName("project_id")]
        public string? ProjectId { get; set; }

        [JsonPropertyName("version_id")]
        public string? VersionId { get; set; }
    }

    public class ModUpdateInfo
    {
        [JsonPropertyName("file_name")]
        public string FileName { get; set; } = "";

        [JsonPropertyName("current_version")]
        public string CurrentVersion { get; set; } = "";

        [JsonPropertyName("latest_version_number")]
        public string LatestVersionNumber { get; set; } = "";

        [JsonPropertyName("latest_version_id")]
        public string LatestVersionId { get; set; } = "";

        [JsonPropertyName("project_id")]
        public string ProjectId { get; set; } = "";
    }

    public class ModUpdateResult
    {
        [JsonPropertyName("updated_mods")]
        public List<string> UpdatedMods { get; set; } = new();
    }

    public class ModrinthSearchResponse
    {
        [JsonPropertyName("total_hits")]
        public int TotalHits { get; set; }

        [JsonPropertyName("offset")]
        public int Offset { get; set; }

        [JsonPropertyName("limit")]
        public int Limit { get; set; }

        [JsonPropertyName("hits")]
        public List<ModrinthSearchHit> Hits { get; set; } = new();
    }

    public class ModrinthSearchHit
    {
        [JsonPropertyName("project_id")]
        public string ProjectId { get; set; } = "";

        [JsonPropertyName("slug")]
        public string Slug { get; set; } = "";

        [JsonPropertyName("title")]
        public string Title { get; set; } = "";

        [JsonPropertyName("author")]
        public string Author { get; set; } = "";

        [JsonPropertyName("description")]
        public string Description { get; set; } = "";

        [JsonPropertyName("downloads")]
        public long Downloads { get; set; }

        [JsonPropertyName("project_type")]
        public string ProjectType { get; set; } = "mod";

        [JsonPropertyName("icon_url")]
        public string? IconUrl { get; set; }

        [JsonPropertyName("versions")]
        public List<string> Versions { get; set; } = new();

        [JsonPropertyName("min_version")]
        public string? MinVersion { get; set; }

        [JsonPropertyName("max_version")]
        public string? MaxVersion { get; set; }

        [JsonPropertyName("supports_target_mc")]
        public bool SupportsTargetMc { get; set; } = true;
    }

    public class ModrinthVersionInfo
    {
        [JsonPropertyName("id")]
        public string Id { get; set; } = "";

        [JsonPropertyName("project_id")]
        public string ProjectId { get; set; } = "";

        [JsonPropertyName("name")]
        public string Name { get; set; } = "";

        [JsonPropertyName("version_number")]
        public string VersionNumber { get; set; } = "";

        [JsonPropertyName("version_type")]
        public string VersionType { get; set; } = "release";

        [JsonPropertyName("game_versions")]
        public List<string> GameVersions { get; set; } = new();

        [JsonPropertyName("loaders")]
        public List<string> Loaders { get; set; } = new();

        [JsonPropertyName("file_size")]
        public long FileSize { get; set; }

        [JsonPropertyName("file_name")]
        public string FileName { get; set; } = "";

        [JsonPropertyName("download_url")]
        public string DownloadUrl { get; set; } = "";

        [JsonPropertyName("date_published")]
        public string? DatePublished { get; set; }
    }

    public class ModrinthInstallResult
    {
        [JsonPropertyName("primary_file")]
        public string PrimaryFile { get; set; } = "";

        [JsonPropertyName("dependencies_installed")]
        public List<string> DependenciesInstalled { get; set; } = new();

        [JsonPropertyName("project_type")]
        public string ProjectType { get; set; } = "mod";

        [JsonPropertyName("target_folder")]
        public string TargetFolder { get; set; } = "mods";
    }

    public class TrackedModEntry
    {
        [JsonPropertyName("file_name")]
        public string FileName { get; set; } = "";

        [JsonPropertyName("project_id")]
        public string ProjectId { get; set; } = "";

        [JsonPropertyName("version_id")]
        public string VersionId { get; set; } = "";

        [JsonPropertyName("title")]
        public string Title { get; set; } = "";

        [JsonPropertyName("version_number")]
        public string VersionNumber { get; set; } = "";

        [JsonPropertyName("project_type")]
        public string ProjectType { get; set; } = "mod";

        [JsonPropertyName("sha1")]
        public string? Sha1 { get; set; }
    }

    public class MclogsUploadResult
    {
        [JsonPropertyName("success")]
        public bool Success { get; set; }

        [JsonPropertyName("id")]
        public string Id { get; set; } = "";

        [JsonPropertyName("url")]
        public string Url { get; set; } = "";

        [JsonPropertyName("raw")]
        public string Raw { get; set; } = "";
    }

    public class DropInstalledItem
    {
        [JsonPropertyName("file_name")]
        public string FileName { get; set; } = "";

        [JsonPropertyName("kind")]
        public string Kind { get; set; } = "";

        [JsonPropertyName("target_dir")]
        public string TargetDir { get; set; } = "";
    }

    public class DropInstallError
    {
        [JsonPropertyName("file_name")]
        public string FileName { get; set; } = "";

        [JsonPropertyName("message")]
        public string Message { get; set; } = "";
    }

    public class DropInstallResult
    {
        [JsonPropertyName("installed")]
        public List<DropInstalledItem> Installed { get; set; } = new();

        [JsonPropertyName("errors")]
        public List<DropInstallError> Errors { get; set; } = new();
    }

    public class DroppedFileBlob
    {
        [JsonPropertyName("name")]
        public string Name { get; set; } = "";

        [JsonPropertyName("base64")]
        public string Base64 { get; set; } = "";
    }
}
