using System.Text.Json;
using System.Text.Json.Serialization;

namespace TLauncher.Models
{
    public class IpcRequest
    {
        [JsonPropertyName("id")]
        public int Id { get; set; }

        [JsonPropertyName("cmd")]
        public string Cmd { get; set; } = "";

        [JsonPropertyName("payload")]
        public JsonElement? Payload { get; set; }
    }

    public class DownloadProgressEvent
    {
        [JsonPropertyName("stage")]
        public string Stage { get; set; } = "";

        [JsonPropertyName("percent")]
        public double Percent { get; set; }

        [JsonPropertyName("message")]
        public string Message { get; set; } = "";

        [JsonPropertyName("completed")]
        public int? Completed { get; set; }

        [JsonPropertyName("total")]
        public int? Total { get; set; }
    }

    public class GameLogLine
    {
        [JsonPropertyName("stream")]
        public string Stream { get; set; } = "stdout";

        [JsonPropertyName("line")]
        public string Line { get; set; } = "";
    }

    public class GameStateEvent
    {
        [JsonPropertyName("running")]
        public bool Running { get; set; }

        [JsonPropertyName("instance_id")]
        public string InstanceId { get; set; } = "";

        [JsonPropertyName("pid")]
        public int? Pid { get; set; }

        [JsonPropertyName("exit_code")]
        public int? ExitCode { get; set; }

        [JsonPropertyName("crash_report")]
        public CrashReport? CrashReport { get; set; }
    }

    public class AuthCompleteEvent
    {
        [JsonPropertyName("ok")]
        public bool Ok { get; set; }

        [JsonPropertyName("username")]
        public string? Username { get; set; }

        [JsonPropertyName("error")]
        public string? Error { get; set; }
    }
}
