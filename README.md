# NEXORA Launcher
**ENTER THE NEXT REALM**

A native Windows and Android Minecraft launcher ecosystem.
- Windows: C# / .NET 8 / WinUI 3 / XAML.
- Android: Kotlin / Android SDK.
- Minecraft client: Java with version-specific adapters.
- Shared settings: versioned JSON schemas.

The primary Windows launcher is not built with React, Tauri or Electron.

## Current native Windows milestone
The WinUI shell, live Mojang version manifest parsing, version search/filtering, Java runtime discovery and dedicated %APPDATA%/.nexora_minecraft layout are implemented in source. Game installation, Microsoft account authentication, game launching, full mod management, NEXORA Client adapters, Performance Engine and PvP HUD are not yet complete. Disabled navigation items are not implemented features.

## Build
On Windows with .NET 8 SDK and Windows App SDK support, run scripts/build-windows.ps1. CI builds the native app and packages an Inno Setup installer with an optional unchecked desktop-shortcut task.

## Legal
NEXORA is independent and is not affiliated with Mojang or Microsoft. Users must use legitimate game access and authentication. Do not redistribute proprietary Minecraft assets, game files, official logos or user credentials. Respect third-party licenses and attribution.