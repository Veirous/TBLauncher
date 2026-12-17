using System;
using System.Net.Http;
using System.Net.Http.Headers;
using System.Text;
using System.Text.Json;
using System.Threading.Tasks;
using TLauncher.Models;

namespace TLauncher.Services
{
    public class MclogsService : IDisposable
    {
        private const string UploadEndpoint = "https://api.mclo.gs/1/log";
        private const int MaxBytesUtf8 = 8 * 1024 * 1024; // Keep comfortably under mclo.gs 10 MiB limit
        private const int HeadKeepChars = 128 * 1024;
        private const int EscapeChunkSize = 32768;

        private readonly HttpClient _http;

        public MclogsService()
        {
            _http = new HttpClient { Timeout = TimeSpan.FromSeconds(30) };
            _http.DefaultRequestHeaders.UserAgent.ParseAdd($"TBLauncher/{StorageService.LauncherVersion}");
            _http.DefaultRequestHeaders.Accept.Add(new MediaTypeWithQualityHeaderValue("application/json"));
        }

        public async Task<MclogsUploadResult> UploadLogAsync(string content)
        {
            if (string.IsNullOrWhiteSpace(content))
            {
                throw new ArgumentException("Yüklenecek log içeriği boş. / Log content is empty.");
            }

            var trimmed = TrimLogIfOversized(content);
            var formBody = BuildFormEncodedBody("content", trimmed);

            using var reqContent = new StringContent(formBody, Encoding.UTF8, "application/x-www-form-urlencoded");
            using var resp = await _http.PostAsync(UploadEndpoint, reqContent);
            var body = await resp.Content.ReadAsStringAsync();

            if (!resp.IsSuccessStatusCode)
            {
                var err = TryExtractError(body);
                throw new InvalidOperationException(
                    string.IsNullOrWhiteSpace(err)
                        ? $"mclo.gs yüklemesi başarısız oldu (HTTP {(int)resp.StatusCode})."
                        : $"mclo.gs hatası: {err}");
            }

            using var doc = JsonDocument.Parse(body);
            var root = doc.RootElement;
            var success = root.TryGetProperty("success", out var succEl) && succEl.ValueKind == JsonValueKind.True;
            if (!success)
            {
                var err = root.TryGetProperty("error", out var errEl) ? errEl.GetString() : null;
                throw new InvalidOperationException(
                    string.IsNullOrWhiteSpace(err)
                        ? "mclo.gs log yüklemesi başarısız oldu."
                        : $"mclo.gs hatası: {err}");
            }

            var id = root.TryGetProperty("id", out var idEl) ? idEl.GetString() ?? "" : "";
            var url = root.TryGetProperty("url", out var urlEl) ? urlEl.GetString() ?? "" : "";
            var raw = root.TryGetProperty("raw", out var rawEl) ? rawEl.GetString() ?? "" : "";

            if (string.IsNullOrWhiteSpace(url) && !string.IsNullOrWhiteSpace(id))
            {
                url = $"https://mclo.gs/{id}";
            }
            if (string.IsNullOrWhiteSpace(raw) && !string.IsNullOrWhiteSpace(id))
            {
                raw = $"https://api.mclo.gs/1/raw/{id}";
            }

            return new MclogsUploadResult
            {
                Success = true,
                Id = id,
                Url = url,
                Raw = raw
            };
        }

        private static string TrimLogIfOversized(string text)
        {
            if (Encoding.UTF8.GetByteCount(text) <= MaxBytesUtf8)
            {
                return text;
            }

            const string notice = "\n\n[... TBLauncher: Log 8 MB sınırını aştığı için orta bölüm kısaltıldı / Middle section truncated ...]\n\n";
            var maxChars = Math.Max(HeadKeepChars * 2, MaxBytesUtf8 / 2);
            if (text.Length <= maxChars)
            {
                // Multi-byte characters pushed UTF-8 byte count over limit; trim tail conservatively
                var safeLen = Math.Max(4096, text.Length / 2);
                return text[..Math.Min(HeadKeepChars, safeLen / 4)] + notice + text[^(safeLen * 3 / 4)..];
            }

            var headLen = Math.Min(HeadKeepChars, text.Length / 5);
            var tailLen = Math.Max(1024, maxChars - headLen - notice.Length);
            if (headLen + tailLen >= text.Length)
            {
                return text;
            }

            return text[..headLen] + notice + text[^tailLen..];
        }

        private static string BuildFormEncodedBody(string key, string value)
        {
            var sb = new StringBuilder(value.Length + 64);
            sb.Append(Uri.EscapeDataString(key));
            sb.Append('=');

            for (int offset = 0; offset < value.Length; offset += EscapeChunkSize)
            {
                var len = Math.Min(EscapeChunkSize, value.Length - offset);
                // Avoid splitting a UTF-16 surrogate pair across chunk boundaries
                if (offset + len < value.Length && char.IsHighSurrogate(value[offset + len - 1]))
                {
                    len--;
                }
                if (len <= 0) len = 1;

                var escaped = Uri.EscapeDataString(value.Substring(offset, len));
                sb.Append(escaped);
            }

            return sb.ToString();
        }

        private static string? TryExtractError(string body)
        {
            try
            {
                using var doc = JsonDocument.Parse(body);
                if (doc.RootElement.TryGetProperty("error", out var err) && err.ValueKind == JsonValueKind.String)
                {
                    return err.GetString();
                }
            }
            catch
            {
                // Ignore non-JSON error bodies
            }
            return null;
        }

        public void Dispose()
        {
            _http.Dispose();
        }
    }
}
