# TBLauncher

A modern, lightweight Minecraft launcher for Windows built with **.NET 8 (WPF + WebView2)** and **CmlLib.Core**.

## Features

- **Multi-Loader Support:** Vanilla, Fabric, Quilt, Forge, and NeoForge
- **Isolated Profiles:** Per-profile game directory, RAM allocation, JVM arguments, and window resolution
- **Modrinth Integration:** Browse and install Mods, Shaders, and Resource Packs with real loader-verified version filtering, automatic dependency resolution, and SHA-1 mod updates
- **Drag & Drop Installer:** Drop `.jar` mods, `.zip` shaders/resource packs, or `.png` skins directly onto the launcher
- **Accounts & 3D Skin Studio:** Microsoft OAuth (Device Code) and offline accounts with an interactive 3D skin preview
- **Live Console & Smart Crash Analyzer:** Real-time log filtering (`INFO`/`WARN`/`ERROR`), search, culprit-mod detection, and one-click `mclo.gs` log sharing
- **System Tray & Custom Themes:** Quick-launch tray menu and 3 interactive themes (`Ocean`, `Night`, `Lava`)

## Building from Source

### Prerequisites
- Windows 10 / 11 (x64)
- [.NET 8.0 SDK](https://dotnet.microsoft.com/download/dotnet/8.0)
- (Optional) [Inno Setup 6](https://jrsoftware.org/isinfo.php) to compile `installer/TBLauncher.iss`

### Build Commands
```powershell
dotnet restore TLauncher.csproj
dotnet build TLauncher.csproj -c Release
dotnet publish TLauncher.csproj -c Release -r win-x64 --self-contained true -o installer/publish
```

## Privacy Policy

TBLauncher does **not** collect, store, or transmit personal data, analytics, or telemetry to any developer-operated server.  
See [PRIVACY.md](PRIVACY.md) for full details.

## Code Signing Policy

Free code signing provided by [SignPath.io](https://signpath.io), certificate by [SignPath Foundation](https://signpath.org).

- **Committers & Reviewers:** Repository maintainers (`Veirous`)
- **Approvers:** Repository maintainers (`Veirous`)
- **Build Integrity:** Release binaries are built reproducibly via GitHub Actions from public source in this repository.
