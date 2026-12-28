# NEXORA Architecture
Windows: C# / .NET 8 / WinUI 3 / XAML. React, Tauri and Electron are not used in the primary Windows launcher.
Android: Kotlin / Android SDK. Minecraft Java execution uses a compatible backend only after real compatibility checks.
Minecraft client: Java with version-specific loader adapters.
Shared settings and profiles: versioned JSON schemas.

## Windows foundation milestone
The initial native milestone includes the WinUI shell, live Mojang version-manifest parsing, release/snapshot/historical catalog filtering, Java executable discovery and the isolated %APPDATA%/.nexora_minecraft directory layout.

Not implemented yet: Microsoft account authentication, game asset/library installation, JVM argument generation, game launch, mod repository operations, NEXORA Client runtime modules and PvP HUD. Do not represent these as working until tested.

## Security
Do not bundle proprietary Minecraft game files, assets, credentials or official branding. Use authorized metadata and downloads, preserve upstream licenses, verify trusted hashes and never disable platform security.