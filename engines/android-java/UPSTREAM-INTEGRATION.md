# Android Java Engine — Upstream Integration

## Selected engine

NEXORA's Android Java runtime is based on **Amethyst-Android**:
https://github.com/AngelAuraMC/Amethyst-Android

The original PojavLauncher repository is archived. Amethyst identifies itself as its maintained successor and documents Java Edition support plus Forge/Fabric modding.

## Integration policy

- Keep upstream engine code in a separately identifiable component; do not copy it into the NEXORA UI package without preserving notices and source obligations.
- Pin an exact upstream commit before every release. Never build production APKs from an unpinned moving branch.
- Preserve the upstream LGPLv3 license, copyright notices, modifications, and corresponding-source availability. Review every bundled dependency separately; upstream lists components with different licenses, including entries marked unknown or all-rights-reserved.
- Do not bundle Minecraft game assets, paid game files, Microsoft credentials, or account tokens.
- Use official authentication and user-provided game entitlements.
- NEXORA branding must not imply that NEXORA owns Minecraft or the upstream project.

## Build baseline

The upstream README documents a recursive checkout and the Gradle task:

`./gradlew :app_pojavlauncher:assembleDebug`

The upstream build also depends on native components and JRE assets. A successful Kotlin-only NEXORA shell build is not evidence that the Java game engine is present.

## Integration boundary

NEXORA-owned screens:
- Home / game library
- Accounts and profile management
- Version selection
- Performance profile editor
- Mod manager and compatibility checks
- Downloads, storage, diagnostics and privacy controls

Engine-owned responsibilities:
- Java runtime and architecture selection
- Minecraft version installation and launch
- Renderer/native libraries
- Touch controls and in-game surface
- Mod-loader installation and game process lifecycle

The UI must call a narrow, validated engine adapter. It must not directly edit engine-private files or assume a particular internal directory layout.

## Release gate

Do not label an APK as a NEXORA Java launcher until:
1. The real upstream engine is included and its native/JRE assets are present.
2. A supported Minecraft version installs and launches on a physical test device.
3. A Fabric profile and a compatible mod can be installed and loaded.
4. The app survives low-storage, interrupted-download and process-restart tests.
5. The release contains required open-source notices and a corresponding-source offer.
