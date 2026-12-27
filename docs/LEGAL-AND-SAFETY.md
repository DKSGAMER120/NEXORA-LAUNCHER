# NEXORA Legal, Licensing and Device-Safety Policy

## Open-source engine

The Android Java engine candidate is Amethyst-Android, licensed by its project as GNU LGPLv3. NEXORA must preserve copyright and license notices, identify modifications, provide required corresponding source, and follow LGPL requirements when distributing modified or linked builds.

The upstream dependency list includes components with distinct licenses and entries marked unknown or all-rights-reserved. This requires a dependency-by-dependency review before redistribution. Do not assume the main project's license covers every asset.

## Minecraft and accounts

- NEXORA is an independent community project and is not affiliated with Mojang or Microsoft.
- Do not bundle, mirror or redistribute Minecraft game files, proprietary assets, account credentials or session tokens.
- Users must obtain the game and sign in through legitimate official flows.
- Do not bypass account checks, purchase requirements or platform protections.

## Android safety

- No root requirement.
- No overclocking, voltage changes, thermal-limit bypass or forced background-process killing.
- Detect unsupported ABI/API combinations before launch.
- Respect Android memory limits and storage permissions.
- Use scoped storage / Storage Access Framework where possible.
- Keep downloads in app-specific storage and validate size, checksum where available, and destination paths.
- Handle cancellation, low storage, corrupted archives and interrupted downloads without deleting user worlds or profiles.
- Ask before deleting mods, versions, logs or worlds.
- Do not promise compatibility with every Android device or a fixed FPS.

## Release checklist

- [ ] License and third-party notices included.
- [ ] Corresponding source and build instructions published for LGPL-covered modifications.
- [ ] No proprietary Minecraft files or credentials bundled.
- [ ] APK signed with a controlled release key; debug builds are not production releases.
- [ ] APK size, package ID, manifest, ABI splits and minimum API verified.
- [ ] Install/upgrade/uninstall tested on physical devices.
- [ ] Worlds and profiles preserved across app updates.
- [ ] Crash, low-storage, interrupted-download and thermal behavior tested.
