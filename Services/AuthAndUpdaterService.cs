using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.IO;
using System.Linq;
using System.Net.Http;
using System.Net.Http.Headers;
using System.Text;
using System.Text.Json;
using System.Threading;
using System.Threading.Tasks;
using TLauncher.Models;

namespace TLauncher.Services
{
    public class AuthAndUpdaterService : IDisposable
    {
        private readonly StorageService _storage;
        private readonly Action<string, object?> _sendEvent;
        private readonly HttpClient _http;
        private CancellationTokenSource? _msAuthCts;

        public AuthAndUpdaterService(StorageService storage, Action<string, object?> sendEvent)
        {
            _storage = storage;
            _sendEvent = sendEvent;
            _http = new HttpClient { Timeout = TimeSpan.FromSeconds(25) };
            _http.DefaultRequestHeaders.UserAgent.ParseAdd($"TBLauncher/{StorageService.LauncherVersion}");
        }

        // --- Microsoft Device Code OAuth2 ---

        public async Task<DeviceCodeChallenge> StartMicrosoftLoginAsync()
        {
            CancelMicrosoftLogin();

            var settings = _storage.GetSettings();
            var clientId = settings.MicrosoftClientId?.Trim() ?? "";
            if (string.IsNullOrEmpty(clientId))
            {
                throw new InvalidOperationException(
                    "Microsoft girişi için Ayarlar sekmesinde bir Microsoft OAuth Client ID (Azure App Registration) tanımlamanız gerekir.");
            }

            var form = new FormUrlEncodedContent(new Dictionary<string, string>
            {
                ["client_id"] = clientId,
                ["scope"] = "XboxLive.signin offline_access"
            });

            using var resp = await _http.PostAsync("https://login.microsoftonline.com/consumers/oauth2/v2.0/devicecode", form);
            var body = await resp.Content.ReadAsStringAsync();
            if (!resp.IsSuccessStatusCode)
            {
                throw new InvalidOperationException($"Microsoft device code hatası ({(int)resp.StatusCode}): {ExtractErrorDescription(body)}");
            }

            using var doc = JsonDocument.Parse(body);
            var root = doc.RootElement;
            var deviceCode = root.GetProperty("device_code").GetString() ?? "";
            var userCode = root.GetProperty("user_code").GetString() ?? "";
            var verifyUri = root.TryGetProperty("verification_uri", out var vu) ? vu.GetString() ?? "https://www.microsoft.com/link" : "https://www.microsoft.com/link";
            var message = root.TryGetProperty("message", out var msg) ? msg.GetString() ?? "" : "";
            var expiresIn = root.TryGetProperty("expires_in", out var ex) ? ex.GetInt32() : 900;
            var interval = root.TryGetProperty("interval", out var iv) ? iv.GetInt32() : 5;

            var cts = new CancellationTokenSource(TimeSpan.FromSeconds(Math.Clamp(expiresIn, 60, 1800)));
            _msAuthCts = cts;

            _ = Task.Run(() => PollMicrosoftLoginAsync(clientId, deviceCode, Math.Max(3, interval), cts.Token));

            return new DeviceCodeChallenge
            {
                UserCode = userCode,
                VerificationUri = verifyUri,
                Message = message,
                ExpiresIn = expiresIn
            };
        }

        public void CancelMicrosoftLogin()
        {
            try
            {
                _msAuthCts?.Cancel();
                _msAuthCts?.Dispose();
            }
            catch
            {
                // Ignore cancellation cleanup errors
            }
            finally
            {
                _msAuthCts = null;
            }
        }

        private async Task PollMicrosoftLoginAsync(string clientId, string deviceCode, int intervalSec, CancellationToken ct)
        {
            try
            {
                while (!ct.IsCancellationRequested)
                {
                    await Task.Delay(TimeSpan.FromSeconds(intervalSec), ct);

                    var tokenForm = new FormUrlEncodedContent(new Dictionary<string, string>
                    {
                        ["grant_type"] = "urn:ietf:params:oauth:grant-type:device_code",
                        ["client_id"] = clientId,
                        ["device_code"] = deviceCode
                    });

                    using var tokenResp = await _http.PostAsync("https://login.microsoftonline.com/consumers/oauth2/v2.0/token", tokenForm, ct);
                    var tokenBody = await tokenResp.Content.ReadAsStringAsync(ct);

                    if (!tokenResp.IsSuccessStatusCode)
                    {
                        using var errDoc = JsonDocument.Parse(tokenBody);
                        var errCode = errDoc.RootElement.TryGetProperty("error", out var e) ? e.GetString() : "";
                        if (errCode == "authorization_pending") continue;
                        if (errCode == "slow_down") { intervalSec += 2; continue; }

                        _sendEvent("auth_complete", new AuthCompleteEvent
                        {
                            Ok = false,
                            Error = ExtractErrorDescription(tokenBody)
                        });
                        return;
                    }

                    using var tokenDoc = JsonDocument.Parse(tokenBody);
                    var msAccess = tokenDoc.RootElement.GetProperty("access_token").GetString() ?? "";
                    var msRefresh = tokenDoc.RootElement.TryGetProperty("refresh_token", out var rt) ? rt.GetString() : null;

                    var (username, uuid, mcToken, xuid) = await ExchangeMicrosoftTokenForMinecraftAsync(msAccess, ct);
                    _storage.UpsertMicrosoftAccount(username, uuid, mcToken, msRefresh, xuid);

                    _sendEvent("auth_complete", new AuthCompleteEvent
                    {
                        Ok = true,
                        Username = username
                    });
                    return;
                }
            }
            catch (OperationCanceledException)
            {
                // Cancelled by user
            }
            catch (Exception ex)
            {
                _sendEvent("auth_complete", new AuthCompleteEvent
                {
                    Ok = false,
                    Error = ex.Message
                });
            }
        }

        private async Task<(string Username, string Uuid, string McToken, string? Xuid)> ExchangeMicrosoftTokenForMinecraftAsync(
            string msAccessToken,
            CancellationToken ct)
        {
            // 1. Xbox Live
            var xblPayload = new
            {
                Properties = new
                {
                    AuthMethod = "RPS",
                    SiteName = "user.auth.xboxlive.com",
                    RpsTicket = $"d={msAccessToken}"
                },
                RelyingParty = "http://auth.xboxlive.com",
                TokenType = "JWT"
            };
            using var xblResp = await _http.PostAsync(
                "https://user.auth.xboxlive.com/user/authenticate",
                new StringContent(JsonSerializer.Serialize(xblPayload), Encoding.UTF8, "application/json"),
                ct);
            xblResp.EnsureSuccessStatusCode();
            using var xblDoc = JsonDocument.Parse(await xblResp.Content.ReadAsStringAsync(ct));
            var xblToken = xblDoc.RootElement.GetProperty("Token").GetString() ?? "";
            var uhs = xblDoc.RootElement.GetProperty("DisplayClaims").GetProperty("xui")[0].GetProperty("uhs").GetString() ?? "";

            // 2. XSTS
            var xstsPayload = new
            {
                Properties = new
                {
                    SandboxId = "RETAIL",
                    UserTokens = new[] { xblToken }
                },
                RelyingParty = "rp://api.minecraftservices.com/",
                TokenType = "JWT"
            };
            using var xstsResp = await _http.PostAsync(
                "https://xsts.auth.xboxlive.com/xsts/authorize",
                new StringContent(JsonSerializer.Serialize(xstsPayload), Encoding.UTF8, "application/json"),
                ct);
            xstsResp.EnsureSuccessStatusCode();
            using var xstsDoc = JsonDocument.Parse(await xstsResp.Content.ReadAsStringAsync(ct));
            var xstsToken = xstsDoc.RootElement.GetProperty("Token").GetString() ?? "";
            string? xuid = null;
            if (xstsDoc.RootElement.TryGetProperty("DisplayClaims", out var dc) &&
                dc.TryGetProperty("xui", out var xuiArr) &&
                xuiArr.GetArrayLength() > 0 &&
                xuiArr[0].TryGetProperty("xid", out var xidEl))
            {
                xuid = xidEl.GetString();
            }

            // 3. Minecraft Services Login
            var mcPayload = new { identityToken = $"XBL3.0 x={uhs};{xstsToken}" };
            using var mcResp = await _http.PostAsync(
                "https://api.minecraftservices.com/authentication/login_with_xbox",
                new StringContent(JsonSerializer.Serialize(mcPayload), Encoding.UTF8, "application/json"),
                ct);
            mcResp.EnsureSuccessStatusCode();
            using var mcDoc = JsonDocument.Parse(await mcResp.Content.ReadAsStringAsync(ct));
            var mcAccessToken = mcDoc.RootElement.GetProperty("access_token").GetString() ?? "";

            // 4. Minecraft Profile
            using var profReq = new HttpRequestMessage(HttpMethod.Get, "https://api.minecraftservices.com/minecraft/profile");
            profReq.Headers.Authorization = new AuthenticationHeaderValue("Bearer", mcAccessToken);
            using var profResp = await _http.SendAsync(profReq, ct);
            if (!profResp.IsSuccessStatusCode)
            {
                throw new InvalidOperationException("Bu Microsoft hesabında aktif bir Minecraft: Java Edition profili bulunamadı.");
            }

            using var profDoc = JsonDocument.Parse(await profResp.Content.ReadAsStringAsync(ct));
            var uuid = profDoc.RootElement.GetProperty("id").GetString() ?? "";
            var username = profDoc.RootElement.GetProperty("name").GetString() ?? "";

            return (username, uuid, mcAccessToken, xuid);
        }

        // --- Skins ---

        public async Task<SkinDataResponse> GetAccountSkinAsync(string accountId)
        {
            var acc = _storage.GetAccountById(accountId);
            if (acc is null) return new SkinDataResponse { DataUri = null };

            if (!string.IsNullOrWhiteSpace(acc.LocalSkinData))
            {
                return new SkinDataResponse { DataUri = acc.LocalSkinData };
            }

            var key = acc.AccountType == "microsoft" ? acc.Uuid : acc.Username;
            var urls = new[]
            {
                $"https://mc-heads.net/skin/{Uri.EscapeDataString(key)}",
                $"https://minotar.net/skin/{Uri.EscapeDataString(acc.Username)}"
            };

            foreach (var url in urls)
            {
                try
                {
                    using var resp = await _http.GetAsync(url);
                    if (!resp.IsSuccessStatusCode) continue;
                    var bytes = await resp.Content.ReadAsByteArrayAsync();
                    if (bytes.Length < 100) continue;
                    return new SkinDataResponse
                    {
                        DataUri = "data:image/png;base64," + Convert.ToBase64String(bytes)
                    };
                }
                catch
                {
                    // Try next fallback
                }
            }

            return new SkinDataResponse { DataUri = null };
        }

        public async Task<List<PublicAccount>> UploadAccountSkinAsync(string accountId, string pngPath, string variant)
        {
            var acc = _storage.GetAccountById(accountId)
                ?? throw new InvalidOperationException("Hesap bulunamadı.");

            if (string.IsNullOrWhiteSpace(pngPath) || !File.Exists(pngPath))
                throw new FileNotFoundException("PNG skin dosyası bulunamadı.", pngPath);

            var bytes = await File.ReadAllBytesAsync(pngPath);
            if (bytes.Length < 24 || bytes.Length > 1024 * 1024 ||
                bytes[0] != 0x89 || bytes[1] != 0x50 || bytes[2] != 0x4E || bytes[3] != 0x47)
            {
                throw new InvalidOperationException("Geçerli bir PNG skin dosyası seçin.");
            }

            var normVariant = variant == "slim" ? "slim" : "classic";

            // Attempt Mojang API upload if Microsoft account has a bearer token
            if (acc.AccountType == "microsoft" && !string.IsNullOrWhiteSpace(acc.AccessToken))
            {
                try
                {
                    using var form = new MultipartFormDataContent();
                    form.Add(new StringContent(normVariant), "variant");
                    var fileContent = new ByteArrayContent(bytes);
                    fileContent.Headers.ContentType = new MediaTypeHeaderValue("image/png");
                    form.Add(fileContent, "file", "skin.png");

                    using var req = new HttpRequestMessage(HttpMethod.Post, "https://api.minecraftservices.com/minecraft/profile/skins");
                    req.Headers.Authorization = new AuthenticationHeaderValue("Bearer", acc.AccessToken);
                    req.Content = form;
                    using var resp = await _http.SendAsync(req);
                    // Non-fatal if expired token; still persist locally so preview updates
                }
                catch
                {
                    // Persist locally anyway
                }
            }

            var dataUri = "data:image/png;base64," + Convert.ToBase64String(bytes);
            return _storage.UpdateAccountSkin(accountId, dataUri, normVariant);
        }

        // --- GitHub Releases Auto-Updater ---

        public async Task<UpdaterStatus> CheckLauncherUpdateAsync()
        {
            var settings = _storage.GetSettings();
            var repo = (settings.UpdateRepo ?? "").Trim().Trim('/');
            if (string.IsNullOrEmpty(repo) || !repo.Contains('/'))
            {
                return new UpdaterStatus
                {
                    RepoConfigured = false,
                    CurrentVersion = StorageService.LauncherVersion,
                    UpdateAvailable = false
                };
            }

            using var resp = await _http.GetAsync($"https://api.github.com/repos/{repo}/releases/latest");
            if (!resp.IsSuccessStatusCode)
            {
                return new UpdaterStatus
                {
                    RepoConfigured = true,
                    CurrentVersion = StorageService.LauncherVersion,
                    UpdateAvailable = false
                };
            }

            using var doc = JsonDocument.Parse(await resp.Content.ReadAsStringAsync());
            var root = doc.RootElement;
            var tag = (root.TryGetProperty("tag_name", out var tn) ? tn.GetString() : "") ?? "";
            var latestVer = tag.TrimStart('v', 'V');
            var htmlUrl = root.TryGetProperty("html_url", out var hu) ? hu.GetString() : null;

            string? installerUrl = null;
            if (root.TryGetProperty("assets", out var assets) && assets.ValueKind == JsonValueKind.Array)
            {
                foreach (var a in assets.EnumerateArray())
                {
                    var name = a.TryGetProperty("name", out var n) ? n.GetString() ?? "" : "";
                    if (name.EndsWith(".exe", StringComparison.OrdinalIgnoreCase) ||
                        name.EndsWith(".msi", StringComparison.OrdinalIgnoreCase))
                    {
                        installerUrl = a.TryGetProperty("browser_download_url", out var u) ? u.GetString() : null;
                        break;
                    }
                }
            }

            var updateAvailable = IsNewerVersion(latestVer, StorageService.LauncherVersion);
            return new UpdaterStatus
            {
                RepoConfigured = true,
                CurrentVersion = StorageService.LauncherVersion,
                UpdateAvailable = updateAvailable,
                LatestVersion = latestVer,
                HtmlUrl = htmlUrl,
                InstallerDownloadUrl = installerUrl
            };
        }

        public async Task<ApplyUpdateResult> ApplyLauncherUpdateAsync(string downloadUrl)
        {
            if (string.IsNullOrWhiteSpace(downloadUrl) || !Uri.TryCreate(downloadUrl, UriKind.Absolute, out var uri) ||
                (uri.Scheme != Uri.UriSchemeHttps && uri.Scheme != Uri.UriSchemeHttp))
            {
                throw new ArgumentException("Geçersiz güncelleme bağlantısı.");
            }

            var fileName = Path.GetFileName(uri.LocalPath);
            if (string.IsNullOrWhiteSpace(fileName) || (!fileName.EndsWith(".exe", StringComparison.OrdinalIgnoreCase) && !fileName.EndsWith(".msi", StringComparison.OrdinalIgnoreCase)))
            {
                fileName = "TBLauncher-Update.exe";
            }

            var destPath = Path.Combine(Path.GetTempPath(), fileName);
            using (var resp = await _http.GetAsync(uri, HttpCompletionOption.ResponseHeadersRead))
            {
                resp.EnsureSuccessStatusCode();
                await using var fs = File.Create(destPath);
                await resp.Content.CopyToAsync(fs);
            }

            Process.Start(new ProcessStartInfo
            {
                FileName = destPath,
                UseShellExecute = true
            });

            return new ApplyUpdateResult
            {
                Started = true,
                Installer = destPath
            };
        }

        private static bool IsNewerVersion(string latest, string current)
        {
            if (Version.TryParse(latest, out var lv) && Version.TryParse(current, out var cv))
            {
                return lv > cv;
            }
            return !string.IsNullOrWhiteSpace(latest) && !string.Equals(latest, current, StringComparison.OrdinalIgnoreCase);
        }

        private static string ExtractErrorDescription(string body)
        {
            try
            {
                using var doc = JsonDocument.Parse(body);
                if (doc.RootElement.TryGetProperty("error_description", out var desc))
                    return desc.GetString() ?? body;
                if (doc.RootElement.TryGetProperty("error", out var err))
                    return err.GetString() ?? body;
            }
            catch
            {
                // Ignore parse error
            }
            return body;
        }

        public void Dispose()
        {
            CancelMicrosoftLogin();
            _http.Dispose();
        }
    }
}
