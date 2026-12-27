# NEXORA Android VOID UI specification

This is the implementation contract for the NEXORA-owned shell around the Amethyst engine. It is not a claim that these screens are already implemented.

## Navigation

Use a compact bottom navigation on phones and a navigation rail on larger screens:

1. **Home** — NEXORA identity, selected game profile, selected Minecraft version, last launch result and one primary Play action.
2. **Library** — locally installed game profiles, create/duplicate/import profile actions and per-profile storage usage.
3. **Versions** — game version and loader selection. Show only combinations the engine reports as supported.
4. **Mods** — profile-scoped mod list, import via Android Storage Access Framework, compatibility status, enable/disable, backup and confirmed removal.
5. **Downloads** — active, paused, failed and completed tasks with retry/cancel controls.
6. **Performance** — LOW RAM, BALANCED and PERFORMANCE presets plus a read-only device capability summary.
7. **Settings / Diagnostics** — language, controls, storage, privacy, renderer/ABI/API diagnostics and exportable logs.

## Visual system

- VOID background: #08090D and midnight panels: #171821.
- Electric accent: #67D5FF; secondary violet: #8B5CF6.
- Space Grotesk-style display typography with a readable system sans-serif fallback.
- Large touch targets, clear focus states, high contrast, scalable text and layouts that work on narrow Android screens.
- Keep animations optional and disabled/reduced in LOW RAM mode.

## Engine boundary

The UI communicates through a versioned adapter interface. The adapter owns engine lifecycle, Java runtime, native libraries, game installation, authentication handoff and in-game rendering. UI code must not call private engine internals or assume filesystem paths.

The adapter must report capabilities before enabling actions. Unsupported actions remain visible with a clear reason rather than silently failing.

## Mod workflow

1. User chooses a local JAR using the Storage Access Framework.
2. Copy to a profile-scoped app directory; do not modify the source file.
3. Validate file size, archive structure, path entries and SHA-256.
4. Read metadata when available and compare Minecraft/loader/dependency requirements.
5. Keep unknown or incompatible mods disabled and show a warning.
6. Back up the profile before changing its active mod set.
7. Require explicit confirmation before enabling or removing a mod.
8. The UI must explain that enabled mods are third-party code executed by Minecraft; metadata checks are not a safety guarantee.

See `../mods/mod-profile.schema.json` and `../config/mod-import-policy.json`.

## Performance behavior

- Read Android memory class, ABI, API level, free storage and renderer support.
- Derive the game heap cap from both device memory class and engine limits.
- Never apply desktop JVM flags to Android.
- Never request root, overclock the GPU/CPU, disable thermal protections or kill unrelated apps.
- Pause downloads safely when storage is insufficient.
- Preserve worlds and profiles on all errors and upgrades.

## Release gate

The UI is not considered complete until it is connected to the real engine adapter, exercised on physical Android devices, and tested for accessibility, interrupted downloads, low storage, app process recreation, profile backup/restore and mod-loader compatibility.
