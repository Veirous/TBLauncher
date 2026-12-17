using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.IO;
using System.Linq;
using System.Text.RegularExpressions;
using System.Threading.Tasks;
using TLauncher.Models;

namespace TLauncher.Services
{
    public class JavaService
    {
        private readonly StorageService _storage;

        public JavaService(StorageService storage)
        {
            _storage = storage;
        }

        public Task<List<JavaRuntimeInfo>> ScanRuntimesAsync()
        {
            return Task.Run(ScanRuntimes);
        }

        public List<JavaRuntimeInfo> ScanRuntimes()
        {
            var candidates = new List<(string ExePath, string Source)>();

            // 1. JAVA_HOME
            var javaHome = Environment.GetEnvironmentVariable("JAVA_HOME");
            if (!string.IsNullOrWhiteSpace(javaHome))
            {
                AddIfExists(candidates, Path.Combine(javaHome, "bin", "javaw.exe"), "JAVA_HOME");
                AddIfExists(candidates, Path.Combine(javaHome, "bin", "java.exe"), "JAVA_HOME");
            }

            // 2. PATH
            var pathVar = Environment.GetEnvironmentVariable("PATH") ?? "";
            foreach (var dir in pathVar.Split(';', StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries))
            {
                if (dir.Length == 0) continue;
                AddIfExists(candidates, Path.Combine(dir, "javaw.exe"), "System PATH");
                AddIfExists(candidates, Path.Combine(dir, "java.exe"), "System PATH");
            }

            // 3. Common Windows JDK/JRE roots
            var programFiles = Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles);
            var programFilesX86 = Environment.GetFolderPath(Environment.SpecialFolder.ProgramFilesX86);
            var commonRoots = new (string Root, string Label)[]
            {
                (Path.Combine(programFiles, "Java"), "Program Files / Java"),
                (Path.Combine(programFiles, "Eclipse Adoptium"), "Eclipse Adoptium"),
                (Path.Combine(programFiles, "AdoptOpenJDK"), "AdoptOpenJDK"),
                (Path.Combine(programFiles, "Microsoft"), "Microsoft OpenJDK"),
                (Path.Combine(programFiles, "Zulu"), "Azul Zulu"),
                (Path.Combine(programFiles, "BellSoft"), "BellSoft Liberica"),
                (Path.Combine(programFiles, "Amazon Corretto"), "Amazon Corretto"),
                (Path.Combine(programFiles, "Semeru"), "IBM Semeru"),
                (Path.Combine(programFilesX86, "Java"), "Program Files (x86)"),
                (Path.Combine(_storage.DefaultMinecraftDir, "runtime"), ".minecraft Runtime"),
                (Path.Combine(_storage.SharedMinecraftDir, "runtime"), "TBLauncher Runtime"),
            };

            foreach (var (root, label) in commonRoots)
            {
                ScanDirectoryForJava(root, label, candidates, maxDepth: 4);
            }

            // Deduplicate by normalized directory (prefer javaw.exe over java.exe in same bin folder)
            var seenDirs = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
            var results = new List<JavaRuntimeInfo>();

            foreach (var (exePath, source) in candidates)
            {
                try
                {
                    var fullPath = Path.GetFullPath(exePath);
                    var binDir = Path.GetDirectoryName(fullPath);
                    if (string.IsNullOrEmpty(binDir) || !seenDirs.Add(binDir)) continue;

                    var (major, fullVer) = ProbeJavaVersion(fullPath);
                    if (major <= 0) continue;

                    results.Add(new JavaRuntimeInfo
                    {
                        MajorVersion = major,
                        Version = fullVer,
                        Path = fullPath,
                        Source = source
                    });
                }
                catch
                {
                    // Skip unreadable / broken runtime
                }
            }

            return results
                .OrderByDescending(r => r.MajorVersion)
                .ThenBy(r => r.Source, StringComparer.OrdinalIgnoreCase)
                .ToList();
        }

        private static void AddIfExists(List<(string ExePath, string Source)> list, string path, string source)
        {
            try
            {
                if (File.Exists(path))
                {
                    list.Add((path, source));
                }
            }
            catch
            {
                // Ignore invalid path characters
            }
        }

        private static void ScanDirectoryForJava(string dir, string label, List<(string ExePath, string Source)> list, int maxDepth)
        {
            if (maxDepth < 0 || string.IsNullOrWhiteSpace(dir) || !Directory.Exists(dir)) return;

            try
            {
                var javaw = Path.Combine(dir, "bin", "javaw.exe");
                var java = Path.Combine(dir, "bin", "java.exe");
                if (File.Exists(javaw))
                {
                    list.Add((javaw, label));
                    return;
                }
                if (File.Exists(java))
                {
                    list.Add((java, label));
                    return;
                }

                if (maxDepth == 0) return;
                foreach (var sub in Directory.EnumerateDirectories(dir))
                {
                    ScanDirectoryForJava(sub, label, list, maxDepth - 1);
                }
            }
            catch
            {
                // Ignore unauthorized folders
            }
        }

        private static (int Major, string Version) ProbeJavaVersion(string exePath)
        {
            // Fast path: inspect JDK/JRE "release" file next to bin/
            try
            {
                var binDir = Path.GetDirectoryName(exePath);
                var homeDir = binDir is not null ? Path.GetDirectoryName(binDir) : null;
                if (!string.IsNullOrEmpty(homeDir))
                {
                    var releaseFile = Path.Combine(homeDir, "release");
                    if (File.Exists(releaseFile))
                    {
                        foreach (var line in File.ReadLines(releaseFile))
                        {
                            if (line.StartsWith("JAVA_VERSION=", StringComparison.OrdinalIgnoreCase))
                            {
                                var raw = line["JAVA_VERSION=".Length..].Trim().Trim('"');
                                var major = ParseMajorVersion(raw);
                                if (major > 0) return (major, raw);
                            }
                        }
                    }
                }
            }
            catch
            {
                // Fall back to executing java -version
            }

            // Slow path: run java.exe -version (replace javaw.exe with java.exe so stderr captures output)
            try
            {
                var javaCli = exePath.EndsWith("javaw.exe", StringComparison.OrdinalIgnoreCase)
                    ? Path.Combine(Path.GetDirectoryName(exePath) ?? "", "java.exe")
                    : exePath;

                if (!File.Exists(javaCli)) return (0, "");

                var psi = new ProcessStartInfo
                {
                    FileName = javaCli,
                    Arguments = "-version",
                    UseShellExecute = false,
                    CreateNoWindow = true,
                    RedirectStandardError = true,
                    RedirectStandardOutput = true
                };

                using var proc = Process.Start(psi);
                if (proc is null) return (0, "");

                var stderr = proc.StandardError.ReadToEnd();
                if (!proc.WaitForExit(2000))
                {
                    try { proc.Kill(); } catch { }
                    return (0, "");
                }

                var match = Regex.Match(stderr, @"version\s+""([^""]+)""");
                if (match.Success)
                {
                    var raw = match.Groups[1].Value;
                    return (ParseMajorVersion(raw), raw);
                }
            }
            catch
            {
                // Ignore probe failure
            }

            return (0, "");
        }

        private static int ParseMajorVersion(string raw)
        {
            if (string.IsNullOrWhiteSpace(raw)) return 0;
            var match = Regex.Match(raw, @"^(\d+)(?:\.(\d+))?");
            if (!match.Success) return 0;
            if (!int.TryParse(match.Groups[1].Value, out var first)) return 0;
            if (first == 1 && match.Groups[2].Success && int.TryParse(match.Groups[2].Value, out var second))
            {
                return second; // Java 1.8 -> 8
            }
            return first;
        }
    }
}
