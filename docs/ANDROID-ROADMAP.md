# NEXORA Android — Master Launcher Roadmap

## Phase 1 — Real engine baseline
- Build and verify the Amethyst-Android upstream engine.
- Pin the exact upstream revision.
- Audit licenses, native binaries, JRE assets and build toolchain.
- Run physical-device smoke tests.

## Phase 2 — NEXORA VOID interface
- Replace the placeholder Kotlin screen with NEXORA-owned Home, Library, Versions, Profiles, Mods, Downloads, Settings and Diagnostics screens.
- Keep the game surface and native engine lifecycle owned by the engine adapter.
- Add accessibility, small-screen layouts and Hindi/English strings.

## Phase 3 — Game and mod management
- Version installation and profile isolation.
- Fabric-first mod installation and mod enable/disable controls.
- Dependency and version compatibility warnings.
- Backups before profile mutations.

## Phase 4 — Adaptive performance
- Detect memory class, ABI, API level, storage and renderer capabilities.
- Offer LOW RAM / BALANCED / PERFORMANCE presets.
- Apply only settings supported by the selected game version and engine.
- Never override thermal controls or promise a fixed FPS.

## Phase 5 — Release qualification
- Test Android 8 through current supported Android releases, across 32-bit and 64-bit devices where upstream supports them.
- Test low-memory devices separately; a device can install the UI but still be unable to run a particular Minecraft version.
- Publish signed release APKs, checksums, license notices and source corresponding to LGPL-covered changes.

## Current truth

The existing NEXORA Android activity is only a small UI prototype. The Amethyst workflow builds an upstream engine baseline for integration testing; that artifact is not yet a NEXORA-branded release. The NEXORA UI and engine adapter still need to be integrated and tested.
