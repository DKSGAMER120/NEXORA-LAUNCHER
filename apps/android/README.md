# NEXORA Android

## Product target

A full Java Edition launcher for Android with NEXORA-owned VOID screens and a maintained Pojav-derived game engine.

## Engine baseline

The selected upstream candidate is [Amethyst-Android](https://github.com/AngelAuraMC/Amethyst-Android). The original PojavLauncher project is archived; Amethyst describes itself as its successor and documents Forge/Fabric modding support.

The repository workflow `.github/workflows/android-engine-build.yml` checks out the upstream source recursively and attempts its documented debug build. Its artifact is an **upstream baseline for integration testing only**, not a NEXORA release.

## NEXORA features being developed

- Home, Library, Accounts, Versions and Downloads.
- Low-RAM, Balanced and Performance profiles.
- Mod manager with import, per-profile enable/disable, compatibility warnings and backups.
- Device diagnostics for Android API, ABI, memory class, storage and renderer.
- Safe defaults and recovery from interrupted downloads or failed profile changes.

## Compatibility

The host configuration currently targets Android 8.0 / API 26 and checks common ARM and x86_64 ABIs. This is a project target, not a guarantee that every device or Minecraft version can run. The actual engine may impose stricter requirements.

## Build and release gates

A Kotlin UI build alone is not a functioning Java launcher. A release is blocked until the real engine, native libraries and JRE assets are integrated; a physical device can install and launch a game; mod-loader behavior is tested; and license notices/source obligations are met.

See:
- [Upstream integration](../../engines/android-java/UPSTREAM-INTEGRATION.md)
- [Mod manager requirements](mods/README.md)
- [Device policy](config/device-compatibility.json)
- [Legal and safety policy](../../docs/LEGAL-AND-SAFETY.md)
- [Android roadmap](../../docs/ANDROID-ROADMAP.md)
