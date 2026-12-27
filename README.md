# NEXORA LAUNCHER

**ENTER THE NEXT REALM**

NEXORA is a multi-platform Minecraft launcher project focused on a custom VOID interface, adaptive performance controls and legally compliant engine integration.

## Platform plan

- **Android:** Java Edition through the Amethyst-Android engine project, with NEXORA-owned UI and mod-management layers planned.
- **Windows:** Java Edition management plus handoff to an officially installed Bedrock Edition.

## Current Android status

The earlier tiny APK was only a UI scaffold, not a functioning Minecraft launcher. The repository now includes:
- An Amethyst upstream baseline build workflow for engine integration testing.
- Android device compatibility and conservative memory-profile configuration.
- Mod-manager behavior and safety requirements.
- Legal, licensing and release-safety policy.
- A staged Android integration roadmap.

**Important:** The upstream baseline artifact is not a NEXORA-branded release. The NEXORA UI-to-engine adapter still needs implementation, followed by physical-device tests.

## Repository layout

- `apps/android` — Android host app, device policy and mod-manager design
- `apps/desktop` — React + TypeScript + Tauri desktop app
- `engines/android-java` — Android Java engine integration notes
- `engines/java-desktop` — Windows Java engine plan
- `engines/bedrock` — Windows Bedrock handoff plan
- `performance/profiles` — adaptive performance presets
- `docs` — architecture, legal policy and roadmap

## Legal and safety

NEXORA does not bundle Minecraft game files, proprietary assets or account credentials. Users must obtain the game through official channels. Third-party engine and mod licenses must be preserved. See [Legal and Safety](docs/LEGAL-AND-SAFETY.md).

No universal Android compatibility or fixed FPS guarantee is made. Actual support depends on Android API level, CPU architecture, GPU/renderer, available memory, game version and thermal conditions.
