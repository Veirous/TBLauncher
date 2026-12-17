using System;
using System.Collections.Generic;
using System.IO;
using System.Text.Json;
using System.Threading.Tasks;
using TLauncher.Models;

namespace TLauncher.Services
{
    public class IpcDispatcher : IDisposable
    {
        public static readonly JsonSerializerOptions JsonOptions = new()
        {
            PropertyNameCaseInsensitive = true
        };

        private readonly IWindowHost _windowHost;
        private readonly Action<int, bool, object?> _sendResponse;
        private readonly Action<string, object?> _sendEvent;

        private readonly StorageService _storage;
        private readonly JavaService _java;
        private readonly ModrinthService _modrinth;
        private readonly MinecraftService _minecraft;
        private readonly AuthAndUpdaterService _authUpdater;
        private readonly MclogsService _mclogs;
        private readonly DropInstallService _dropInstall;

        public StorageService Storage => _storage;
        public MinecraftService Minecraft => _minecraft;

        public IpcDispatcher(
            IWindowHost windowHost,
            Action<int, bool, object?> sendResponse,
            Action<string, object?> sendEvent)
        {
            _windowHost = windowHost ?? throw new ArgumentNullException(nameof(windowHost));
            _sendResponse = sendResponse ?? throw new ArgumentNullException(nameof(sendResponse));
            _sendEvent = sendEvent ?? throw new ArgumentNullException(nameof(sendEvent));

            _storage = new StorageService();
            _java = new JavaService(_storage);
            _modrinth = new ModrinthService(_storage);
            _minecraft = new MinecraftService(_storage, _windowHost, _sendEvent, _modrinth);
            _authUpdater = new AuthAndUpdaterService(_storage, _sendEvent);
            _mclogs = new MclogsService();
            _dropInstall = new DropInstallService(_storage, _authUpdater);
        }

        public async Task HandleMessageAsync(string rawJson)
        {
            if (string.IsNullOrWhiteSpace(rawJson)) return;

            IpcRequest? req;
            try
            {
                req = JsonSerializer.Deserialize<IpcRequest>(rawJson, JsonOptions);
            }
            catch
            {
                return;
            }

            if (req is null || string.IsNullOrWhiteSpace(req.Cmd)) return;

            try
            {
                var payload = req.Payload;
                object? result = await DispatchAsync(req.Cmd.Trim(), payload);
                _sendResponse(req.Id, true, result);
            }
            catch (Exception ex)
            {
                _sendResponse(req.Id, false, ex.Message);
            }
        }

        private async Task<object?> DispatchAsync(string cmd, JsonElement? payload)
        {
            switch (cmd)
            {
                // --- Window & Lifecycle ---
                case "app_ready":
                    _windowHost.NotifyAppReady();
                    return true;

                case "window_drag":
                    _windowHost.DragMove();
                    return true;

                case "splash_drag":
                    _windowHost.SplashDragMove();
                    return true;

                case "window_minimize":
                    _windowHost.Minimize();
                    return true;

                case "window_toggle_maximize":
                    _windowHost.ToggleMaximize();
                    return true;

                case "window_close":
                    _windowHost.Close();
                    return true;

                case "pick_folder":
                    return await _windowHost.BrowseFolderAsync(GetString(payload, "title"));

                case "pick_skin_png":
                    return await _windowHost.BrowseSkinFileAsync(GetString(payload, "title"));

                case "open_url":
                {
                    var url = GetString(payload, "url");
                    if (!string.IsNullOrWhiteSpace(url)) _windowHost.OpenUrl(url);
                    return true;
                }

                case "open_data_folder":
                    Directory.CreateDirectory(_storage.DataDir);
                    _windowHost.OpenFolder(_storage.DataDir);
                    return true;

                case "open_instance_folder":
                {
                    var instId = GetRequiredString(payload, "instance_id");
                    var inst = _storage.GetInstance(instId)
                        ?? throw new InvalidOperationException("Profil bulunamadı.");
                    var dir = _storage.GetInstanceGameDir(inst);
                    Directory.CreateDirectory(dir);
                    _windowHost.OpenFolder(dir);
                    return true;
                }

                // --- Bootstrap, Settings & Runtimes ---
                case "get_bootstrap":
                {
                    var accResp = _storage.GetAccountsResponse();
                    return new BootstrapData
                    {
                        LauncherVersion = StorageService.LauncherVersion,
                        Settings = _storage.GetSettings(),
                        SystemInfo = _storage.GetSystemInfo(),
                        Instances = _storage.ListInstances(),
                        Accounts = accResp.Accounts,
                        HasVerifiedOwner = accResp.HasVerifiedOwner,
                        Runtimes = new List<JavaRuntimeInfo>() // Loaded lazily on Settings tab via list_runtimes
                    };
                }

                case "save_settings":
                {
                    var incoming = payload.HasValue
                        ? JsonSerializer.Deserialize<LauncherSettings>(payload.Value.GetRawText(), JsonOptions)
                        : new LauncherSettings();
                    return _storage.SaveSettings(incoming ?? new LauncherSettings());
                }

                case "list_runtimes":
                    return await _java.ScanRuntimesAsync();

                // --- Versions & Instances ---
                case "fetch_mc_versions":
                    return await _minecraft.FetchMcVersionsAsync();

                case "fetch_loader_versions":
                    return await _minecraft.FetchLoaderVersionsAsync(
                        GetString(payload, "mc_version") ?? "",
                        GetString(payload, "loader") ?? "vanilla");

                case "list_instances":
                    return _storage.ListInstances();

                case "create_instance":
                    return _storage.CreateInstance(
                        GetString(payload, "name") ?? "TBLauncher Instance",
                        GetString(payload, "mc_version") ?? "1.21.4",
                        GetString(payload, "loader") ?? "vanilla",
                        GetString(payload, "loader_version"),
                        GetInt(payload, "memory_mb") ?? _storage.GetSettings().DefaultMemoryMb,
                        GetString(payload, "game_dir"));

                case "update_instance":
                    return _storage.UpdateInstance(
                        GetRequiredString(payload, "id"),
                        GetString(payload, "name") ?? "",
                        GetInt(payload, "memory_mb") ?? 4096,
                        GetString(payload, "jvm_args"),
                        GetInt(payload, "width"),
                        GetInt(payload, "height"),
                        GetString(payload, "game_dir"));

                case "delete_instance":
                    _storage.DeleteInstance(GetRequiredString(payload, "instance_id"));
                    return true;

                // --- Launch & Process Control ---
                case "launch_instance":
                    await _minecraft.LaunchInstanceAsync(GetRequiredString(payload, "instance_id"));
                    return true;

                case "kill_game":
                    _minecraft.KillGame();
                    return true;

                // --- Instance Mods ---
                case "list_instance_mods":
                {
                    var inst = _storage.GetInstance(GetRequiredString(payload, "instance_id"))
                        ?? throw new InvalidOperationException("Profil bulunamadı.");
                    return _modrinth.ListInstalledMods(inst);
                }

                case "toggle_instance_mod":
                {
                    var inst = _storage.GetInstance(GetRequiredString(payload, "instance_id"))
                        ?? throw new InvalidOperationException("Profil bulunamadı.");
                    return _modrinth.ToggleMod(inst, GetRequiredString(payload, "file_name"));
                }

                case "delete_instance_mod":
                {
                    var inst = _storage.GetInstance(GetRequiredString(payload, "instance_id"))
                        ?? throw new InvalidOperationException("Profil bulunamadı.");
                    _modrinth.DeleteMod(inst, GetRequiredString(payload, "file_name"));
                    return true;
                }

                case "check_mod_updates":
                {
                    var inst = _storage.GetInstance(GetRequiredString(payload, "instance_id"))
                        ?? throw new InvalidOperationException("Profil bulunamadı.");
                    return await _modrinth.CheckModUpdatesAsync(inst);
                }

                case "update_instance_mods":
                {
                    var inst = _storage.GetInstance(GetRequiredString(payload, "instance_id"))
                        ?? throw new InvalidOperationException("Profil bulunamadı.");
                    return await _modrinth.UpdateInstanceModsAsync(inst, GetString(payload, "file_name"));
                }

                // --- Modrinth Store ---
                case "modrinth_search":
                    return await _modrinth.SearchAsync(
                        GetString(payload, "query") ?? "",
                        GetString(payload, "project_type") ?? "mod",
                        GetString(payload, "mc_version"),
                        GetString(payload, "loader"),
                        GetString(payload, "category"),
                        GetString(payload, "sort_index") ?? "downloads",
                        GetInt(payload, "limit") ?? 24,
                        GetInt(payload, "offset") ?? 0,
                        GetBool(payload, "show_snapshots") ?? false);

                case "modrinth_versions":
                    return await _modrinth.GetProjectVersionsAsync(GetRequiredString(payload, "project_id"));

                case "modrinth_install":
                {
                    var inst = _storage.GetInstance(GetRequiredString(payload, "instance_id"))
                        ?? throw new InvalidOperationException("Profil bulunamadı.");
                    return await _modrinth.InstallAsync(
                        inst,
                        GetRequiredString(payload, "project_id"),
                        GetString(payload, "version_id"));
                }

                // --- Accounts & Skins ---
                case "list_accounts":
                    return _storage.GetAccountsResponse();

                case "add_offline_account":
                    return _storage.AddOfflineAccount(GetRequiredString(payload, "username"));

                case "set_active_account":
                    return _storage.SetActiveAccount(GetRequiredString(payload, "account_id"));

                case "remove_account":
                    return _storage.RemoveAccount(GetRequiredString(payload, "account_id"));

                case "start_microsoft_login":
                    return await _authUpdater.StartMicrosoftLoginAsync();

                case "cancel_microsoft_login":
                    _authUpdater.CancelMicrosoftLogin();
                    return true;

                case "get_account_skin":
                    return await _authUpdater.GetAccountSkinAsync(GetRequiredString(payload, "account_id"));

                case "upload_account_skin":
                    return await _authUpdater.UploadAccountSkinAsync(
                        GetRequiredString(payload, "account_id"),
                        GetRequiredString(payload, "png_path"),
                        GetString(payload, "variant") ?? "classic");

                // --- Auto-Updater ---
                case "check_launcher_update":
                    return await _authUpdater.CheckLauncherUpdateAsync();

                case "apply_launcher_update":
                    return await _authUpdater.ApplyLauncherUpdateAsync(GetRequiredString(payload, "download_url"));

                // --- Logs & Drag-and-Drop Auto-Install ---
                case "upload_mclogs":
                    return await _mclogs.UploadLogAsync(GetRequiredString(payload, "content"));

                case "install_dropped_files":
                {
                    var instanceId = GetString(payload, "instance_id");
                    var (paths, blobs) = ExtractDroppedFiles(payload);
                    return await _dropInstall.InstallDroppedFilesAsync(instanceId, paths, blobs);
                }

                default:
                    throw new NotSupportedException($"Bilinmeyen IPC komutu: {cmd}");
            }
        }

        private static string? GetString(JsonElement? payload, string key)
        {
            if (!payload.HasValue || payload.Value.ValueKind != JsonValueKind.Object) return null;
            if (!payload.Value.TryGetProperty(key, out var prop)) return null;
            return prop.ValueKind switch
            {
                JsonValueKind.String => prop.GetString(),
                JsonValueKind.Null or JsonValueKind.Undefined => null,
                _ => prop.ToString()
            };
        }

        private static string GetRequiredString(JsonElement? payload, string key)
        {
            var val = GetString(payload, key);
            if (string.IsNullOrWhiteSpace(val))
                throw new ArgumentException($"Eksik parametre: {key}");
            return val;
        }

        private static int? GetInt(JsonElement? payload, string key)
        {
            if (!payload.HasValue || payload.Value.ValueKind != JsonValueKind.Object) return null;
            if (!payload.Value.TryGetProperty(key, out var prop)) return null;
            if (prop.ValueKind == JsonValueKind.Number && prop.TryGetInt32(out var i)) return i;
            if (prop.ValueKind == JsonValueKind.String && int.TryParse(prop.GetString(), out var parsed)) return parsed;
            return null;
        }

        private static bool? GetBool(JsonElement? payload, string key)
        {
            if (!payload.HasValue || payload.Value.ValueKind != JsonValueKind.Object) return null;
            if (!payload.Value.TryGetProperty(key, out var prop)) return null;
            if (prop.ValueKind == JsonValueKind.True) return true;
            if (prop.ValueKind == JsonValueKind.False) return false;
            if (prop.ValueKind == JsonValueKind.String && bool.TryParse(prop.GetString(), out var parsed)) return parsed;
            return null;
        }

        private static (List<string> Paths, List<DroppedFileBlob> Blobs) ExtractDroppedFiles(JsonElement? payload)
        {
            var paths = new List<string>();
            var blobs = new List<DroppedFileBlob>();

            if (!payload.HasValue || payload.Value.ValueKind != JsonValueKind.Object)
                return (paths, blobs);

            if (payload.Value.TryGetProperty("files", out var filesEl) && filesEl.ValueKind == JsonValueKind.Array)
            {
                foreach (var item in filesEl.EnumerateArray())
                {
                    if (item.ValueKind == JsonValueKind.String)
                    {
                        var p = item.GetString();
                        if (!string.IsNullOrWhiteSpace(p)) paths.Add(p);
                    }
                    else if (item.ValueKind == JsonValueKind.Object)
                    {
                        var name = item.TryGetProperty("name", out var nEl) && nEl.ValueKind == JsonValueKind.String ? nEl.GetString() : null;
                        var b64 = item.TryGetProperty("base64", out var bEl) && bEl.ValueKind == JsonValueKind.String ? bEl.GetString() : null;
                        if (!string.IsNullOrWhiteSpace(name) && !string.IsNullOrWhiteSpace(b64))
                        {
                            blobs.Add(new DroppedFileBlob { Name = name, Base64 = b64 });
                        }
                    }
                }
            }

            if (payload.Value.TryGetProperty("file_blobs", out var blobsEl) && blobsEl.ValueKind == JsonValueKind.Array)
            {
                foreach (var item in blobsEl.EnumerateArray())
                {
                    if (item.ValueKind != JsonValueKind.Object) continue;
                    var name = item.TryGetProperty("name", out var nEl) && nEl.ValueKind == JsonValueKind.String ? nEl.GetString() : null;
                    var b64 = item.TryGetProperty("base64", out var bEl) && bEl.ValueKind == JsonValueKind.String ? bEl.GetString() : null;
                    if (!string.IsNullOrWhiteSpace(name) && !string.IsNullOrWhiteSpace(b64))
                    {
                        blobs.Add(new DroppedFileBlob { Name = name, Base64 = b64 });
                    }
                }
            }

            return (paths, blobs);
        }

        public void Dispose()
        {
            _minecraft.Dispose();
            _modrinth.Dispose();
            _authUpdater.Dispose();
            _mclogs.Dispose();
        }
    }
}
