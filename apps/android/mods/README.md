# NEXORA Mod Manager

This directory defines the NEXORA-owned mod-management feature. It does not contain third-party mod binaries.

## Planned features

- Detect the selected Minecraft version and active mod loader.
- Import a user-selected local `.jar` mod file using Android's Storage Access Framework.
- Show mod name, version, loader, Minecraft compatibility and file size when metadata is available.
- Enable/disable by moving a mod between the active and disabled profile folders; preserve the original file.
- Remove only after explicit confirmation.
- Warn about duplicate IDs, incompatible Minecraft versions, missing dependencies and unknown metadata.
- Keep separate mod sets per game profile.
- Provide a restore/backup option before changing a profile.

## Safety rules

- Never execute an imported file inside the launcher process.
- A mod is executable third-party code once loaded by Minecraft. Show a clear warning and require user confirmation before enabling it.
- Do not silently download mods from arbitrary URLs. Use user-initiated imports and reputable project release pages.
- Never claim that scanning metadata proves a mod is safe.
- Reject path traversal, archive bombs, oversized files and malformed metadata.
- Do not modify Android system files or request root access.

## Loader support plan

1. Fabric — first integration target.
2. Quilt — after compatibility tests.
3. Forge / NeoForge — only for versions supported by the selected engine.

The mod UI must show "unsupported" rather than guessing when loader/version metadata is unknown.
