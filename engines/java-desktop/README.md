# NEXORA Windows Java Game Engine

## Integrated runtime

The Windows native launcher now uses **CmlLib.Core 4.1.0** as its Java Edition installation and launch backend (MIT licensed).

Implemented in `windows/NEXORA.Launcher/Services/MinecraftGameEngine.cs`:

- Microsoft Java Edition account sign-in through `CmlLib.Core.Auth.Microsoft`
- Official Minecraft version installation through CmlLib
- Game library and asset resolution handled by the engine
- JVM process construction and launch
- Per-launch memory allocation
- Isolated game root at `%APPDATA%\\.nexora_minecraft`

## Security and licensing

- Online play requires a Microsoft account with Minecraft: Java Edition entitlement.
- NEXORA does not bundle Minecraft game assets or proprietary game files.
- CmlLib.Core is a third-party dependency; its MIT license and upstream notices must be preserved.
- Account tokens are managed by the authentication library; do not log tokens or include them in diagnostics.

## Current scope

Working code path: Microsoft sign-in -> selected vanilla version install -> game process launch.

Not yet integrated: automated Fabric/Forge/NeoForge installer orchestration, NEXORA Client Java adapters, Microsoft account UI management, Android runtime bridge, Bedrock handoff, mod repository providers, and full end-to-end test against a licensed account. These remain visibly incomplete rather than simulated.
