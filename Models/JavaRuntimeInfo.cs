using System.Text.Json.Serialization;

namespace TLauncher.Models
{
    public class JavaRuntimeInfo
    {
        [JsonPropertyName("major_version")]
        public int MajorVersion { get; set; }

        [JsonPropertyName("version")]
        public string Version { get; set; } = "";

        [JsonPropertyName("path")]
        public string Path { get; set; } = "";

        [JsonPropertyName("source")]
        public string Source { get; set; } = "";
    }
}
