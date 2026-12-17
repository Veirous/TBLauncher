using System;
using System.Buffers.Binary;
using System.Collections.Generic;
using System.IO;
using System.IO.Compression;
using System.Linq;
using System.Threading.Tasks;
using TLauncher.Models;

namespace TLauncher.Services
{
    public class DropInstallService
    {
        private readonly StorageService _storage;
        private readonly AuthAndUpdaterService _authUpdater;

        public DropInstallService(StorageService storage, AuthAndUpdaterService authUpdater)
        {
            _storage = storage;
            _authUpdater = authUpdater;
        }

        public async Task<DropInstallResult> InstallDroppedFilesAsync(
            string? instanceId,
            IReadOnlyList<string>? filePaths,
            IReadOnlyList<DroppedFileBlob>? fileBlobs)
        {
            var result = new DropInstallResult();

            InstanceProfile? instance = null;
            if (!string.IsNullOrWhiteSpace(instanceId))
            {
                instance = _storage.GetInstance(instanceId.Trim());
            }
            instance ??= _storage.ListInstances().FirstOrDefault();

            var seenPaths = new HashSet<string>(StringComparer.OrdinalIgnoreCase);

            if (filePaths is not null)
            {
                foreach (var rawPath in filePaths)
                {
                    if (string.IsNullOrWhiteSpace(rawPath)) continue;
                    var path = rawPath.Trim();
                    if (!seenPaths.Add(path)) continue;

                    var fileName = Path.GetFileName(path);
                    if (string.IsNullOrWhiteSpace(fileName)) fileName = path;

                    try
                    {
                        if (!File.Exists(path))
                        {
                            result.Errors.Add(new DropInstallError
                            {
                                FileName = fileName,
                                Message = "Dosya bulunamadı veya okunamadı. / File not found."
                            });
                            continue;
                        }

                        var installed = await InstallSingleDiskFileAsync(instance, path, fileName);
                        result.Installed.Add(installed);
                    }
                    catch (Exception ex)
                    {
                        result.Errors.Add(new DropInstallError
                        {
                            FileName = fileName,
                            Message = ex.Message
                        });
                    }
                }
            }

            if (fileBlobs is not null)
            {
                foreach (var blob in fileBlobs)
                {
                    if (blob is null || string.IsNullOrWhiteSpace(blob.Name) || string.IsNullOrWhiteSpace(blob.Base64))
                        continue;

                    var safeName = SanitizeFileName(blob.Name);
                    try
                    {
                        var bytes = DecodeBase64Payload(blob.Base64);
                        var installed = await InstallSingleBlobAsync(instance, safeName, bytes);
                        result.Installed.Add(installed);
                    }
                    catch (Exception ex)
                    {
                        result.Errors.Add(new DropInstallError
                        {
                            FileName = safeName,
                            Message = ex.Message
                        });
                    }
                }
            }

            if (result.Installed.Count == 0 && result.Errors.Count == 0)
            {
                result.Errors.Add(new DropInstallError
                {
                    FileName = "",
                    Message = "Kurulacak geçerli dosya alınamadı. / No dropped files were received."
                });
            }

            return result;
        }

        private async Task<DropInstalledItem> InstallSingleDiskFileAsync(
            InstanceProfile? instance,
            string sourcePath,
            string originalFileName)
        {
            var safeName = SanitizeFileName(originalFileName);
            var ext = Path.GetExtension(safeName).ToLowerInvariant();

            switch (ext)
            {
                case ".jar":
                {
                    var inst = RequireInstance(instance);
                    var modsDir = Path.Combine(_storage.GetInstanceGameDir(inst), "mods");
                    Directory.CreateDirectory(modsDir);
                    var destPath = Path.Combine(modsDir, safeName);
                    CopyFileSafely(sourcePath, destPath);
                    return new DropInstalledItem
                    {
                        FileName = safeName,
                        Kind = "mod",
                        TargetDir = modsDir
                    };
                }

                case ".zip":
                {
                    var inst = RequireInstance(instance);
                    var zipKind = InspectZipKindFromFile(sourcePath);
                    var subFolder = zipKind == "shader" ? "shaderpacks" : "resourcepacks";
                    var targetDir = Path.Combine(_storage.GetInstanceGameDir(inst), subFolder);
                    Directory.CreateDirectory(targetDir);
                    var destPath = Path.Combine(targetDir, safeName);
                    CopyFileSafely(sourcePath, destPath);
                    return new DropInstalledItem
                    {
                        FileName = safeName,
                        Kind = zipKind,
                        TargetDir = targetDir
                    };
                }

                case ".png":
                {
                    var bytes = await File.ReadAllBytesAsync(sourcePath);
                    ValidateMinecraftSkinPng(bytes);
                    var account = _storage.GetActiveAccount()
                        ?? throw new InvalidOperationException("Skin uygulamak için önce bir hesap seçin. / Select an account before applying a skin.");

                    await _authUpdater.UploadAccountSkinAsync(account.Id, sourcePath, account.SkinVariant ?? "classic");
                    return new DropInstalledItem
                    {
                        FileName = safeName,
                        Kind = "skin",
                        TargetDir = account.Username
                    };
                }

                default:
                    throw new InvalidOperationException(
                        $"Desteklenmeyen dosya türü ({(string.IsNullOrEmpty(ext) ? "?" : ext)}). Sadece .jar (mod), .zip (shader/kaynak paketi) veya .png (skin) bırakabilirsiniz.");
            }
        }

        private async Task<DropInstalledItem> InstallSingleBlobAsync(
            InstanceProfile? instance,
            string safeName,
            byte[] bytes)
        {
            var ext = Path.GetExtension(safeName).ToLowerInvariant();

            switch (ext)
            {
                case ".jar":
                {
                    var inst = RequireInstance(instance);
                    var modsDir = Path.Combine(_storage.GetInstanceGameDir(inst), "mods");
                    Directory.CreateDirectory(modsDir);
                    var destPath = Path.Combine(modsDir, safeName);
                    await File.WriteAllBytesAsync(destPath, bytes);
                    return new DropInstalledItem
                    {
                        FileName = safeName,
                        Kind = "mod",
                        TargetDir = modsDir
                    };
                }

                case ".zip":
                {
                    var inst = RequireInstance(instance);
                    string zipKind;
                    using (var ms = new MemoryStream(bytes, writable: false))
                    {
                        zipKind = InspectZipKindFromStream(ms);
                    }

                    var subFolder = zipKind == "shader" ? "shaderpacks" : "resourcepacks";
                    var targetDir = Path.Combine(_storage.GetInstanceGameDir(inst), subFolder);
                    Directory.CreateDirectory(targetDir);
                    var destPath = Path.Combine(targetDir, safeName);
                    await File.WriteAllBytesAsync(destPath, bytes);
                    return new DropInstalledItem
                    {
                        FileName = safeName,
                        Kind = zipKind,
                        TargetDir = targetDir
                    };
                }

                case ".png":
                {
                    ValidateMinecraftSkinPng(bytes);
                    var account = _storage.GetActiveAccount()
                        ?? throw new InvalidOperationException("Skin uygulamak için önce bir hesap seçin. / Select an account before applying a skin.");

                    var tempPath = Path.Combine(Path.GetTempPath(), $"tblauncher-skin-{Guid.NewGuid():N}.png");
                    try
                    {
                        await File.WriteAllBytesAsync(tempPath, bytes);
                        await _authUpdater.UploadAccountSkinAsync(account.Id, tempPath, account.SkinVariant ?? "classic");
                    }
                    finally
                    {
                        try { if (File.Exists(tempPath)) File.Delete(tempPath); } catch { }
                    }

                    return new DropInstalledItem
                    {
                        FileName = safeName,
                        Kind = "skin",
                        TargetDir = account.Username
                    };
                }

                default:
                    throw new InvalidOperationException(
                        $"Desteklenmeyen dosya türü ({(string.IsNullOrEmpty(ext) ? "?" : ext)}). Sadece .jar (mod), .zip (shader/kaynak paketi) veya .png (skin) bırakabilirsiniz.");
            }
        }

        private static InstanceProfile RequireInstance(InstanceProfile? instance)
        {
            return instance ?? throw new InvalidOperationException("Hedef profil bulunamadı. / Target profile not found.");
        }

        private static void CopyFileSafely(string sourcePath, string destPath)
        {
            var fullSrc = Path.GetFullPath(sourcePath);
            var fullDest = Path.GetFullPath(destPath);
            if (string.Equals(fullSrc, fullDest, StringComparison.OrdinalIgnoreCase))
            {
                return;
            }
            File.Copy(fullSrc, fullDest, overwrite: true);
        }

        private static string InspectZipKindFromFile(string zipPath)
        {
            using var fs = new FileStream(zipPath, FileMode.Open, FileAccess.Read, FileShare.ReadWrite);
            return InspectZipKindFromStream(fs);
        }

        private static string InspectZipKindFromStream(Stream stream)
        {
            bool hasShader = false;
            bool hasPackMcmeta = false;

            try
            {
                using var archive = new ZipArchive(stream, ZipArchiveMode.Read, leaveOpen: true);
                foreach (var entry in archive.Entries)
                {
                    var normalized = (entry.FullName ?? "").Replace('\\', '/').TrimStart('/');
                    if (string.IsNullOrEmpty(normalized)) continue;

                    if (normalized.StartsWith("shaders/", StringComparison.OrdinalIgnoreCase) ||
                        normalized.Contains("/shaders/", StringComparison.OrdinalIgnoreCase) ||
                        string.Equals(normalized, "shaders.properties", StringComparison.OrdinalIgnoreCase) ||
                        normalized.EndsWith("/shaders.properties", StringComparison.OrdinalIgnoreCase))
                    {
                        hasShader = true;
                        break;
                    }

                    if (string.Equals(normalized, "pack.mcmeta", StringComparison.OrdinalIgnoreCase) ||
                        normalized.EndsWith("/pack.mcmeta", StringComparison.OrdinalIgnoreCase))
                    {
                        hasPackMcmeta = true;
                    }
                }
            }
            catch (InvalidDataException)
            {
                throw new InvalidOperationException("Geçersiz veya bozuk .zip arşivi. / Invalid or corrupted .zip archive.");
            }

            if (hasShader) return "shader";
            if (hasPackMcmeta) return "resourcepack";

            throw new InvalidOperationException(
                "Bu .zip dosyası geçerli bir shader paketi (shaders/) veya kaynak paketi (pack.mcmeta) içermiyor. / Zip is neither a shader pack nor a resource pack.");
        }

        private static void ValidateMinecraftSkinPng(byte[] bytes)
        {
            // PNG signature (8 bytes) + IHDR length (4) + "IHDR" (4) + width (4) + height (4) = 24 bytes minimum
            if (bytes.Length < 24 ||
                bytes[0] != 0x89 || bytes[1] != 0x50 || bytes[2] != 0x4E || bytes[3] != 0x47 ||
                bytes[4] != 0x0D || bytes[5] != 0x0A || bytes[6] != 0x1A || bytes[7] != 0x0A)
            {
                throw new InvalidOperationException("Geçerli bir PNG dosyası değil. / Not a valid PNG file.");
            }

            if (bytes[12] != (byte)'I' || bytes[13] != (byte)'H' || bytes[14] != (byte)'D' || bytes[15] != (byte)'R')
            {
                throw new InvalidOperationException("PNG başlığı (IHDR) okunamadı. / Invalid PNG header.");
            }

            uint width = BinaryPrimitives.ReadUInt32BigEndian(bytes.AsSpan(16, 4));
            uint height = BinaryPrimitives.ReadUInt32BigEndian(bytes.AsSpan(20, 4));

            bool validDims = (width == 64 && height == 64) || (width == 64 && height == 32);
            if (!validDims)
            {
                throw new InvalidOperationException(
                    $"Minecraft skini 64x64 veya 64x32 piksel olmalıdır (bu dosya: {width}x{height}). / Minecraft skin must be 64x64 or 64x32 (got {width}x{height}).");
            }
        }

        private static byte[] DecodeBase64Payload(string rawBase64)
        {
            var trimmed = rawBase64.Trim();
            var commaIdx = trimmed.IndexOf(',');
            if (trimmed.StartsWith("data:", StringComparison.OrdinalIgnoreCase) && commaIdx >= 0)
            {
                trimmed = trimmed[(commaIdx + 1)..];
            }
            return Convert.FromBase64String(trimmed);
        }

        private static string SanitizeFileName(string rawName)
        {
            var name = Path.GetFileName(rawName ?? "").Trim();
            foreach (var ch in Path.GetInvalidFileNameChars())
            {
                name = name.Replace(ch, '_');
            }
            if (string.IsNullOrWhiteSpace(name) || name == "." || name == "..")
            {
                throw new InvalidOperationException("Geçersiz dosya adı.");
            }
            return name;
        }
    }
}
