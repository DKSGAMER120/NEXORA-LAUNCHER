# NEXORA LAUNCHER

**ENTER THE NEXT REALM**

NEXORA Launcher is a multi-platform Minecraft launcher project.

## Platform plan

- **Windows:** NEXORA desktop interface, Java Edition management, and integration with an officially installed Bedrock Edition.
- **Android:** Java Edition launcher experience based on a compatible, maintained Pojav-derived upstream project. The current candidate is [Amethyst-Android](https://github.com/AngelAuraMC/Amethyst-Android), subject to compatibility and license review.

## Project status

**v0.1.0 — Foundation**

The repository currently contains the desktop UI starter, performance profile examples, and engine integration documentation. Game launching is not connected yet.

## Repository layout

- `apps/desktop` — React + TypeScript + Tauri 2 desktop app
- `apps/android` — Android integration planning and future Kotlin host app
- `engines/` — platform-specific Minecraft engine adapters
- `performance/profiles/` — example device profiles
- `docs/` — architecture, licensing and development notes

## Development

Requirements for the Windows desktop app:
- Node.js LTS and npm
- Rust toolchain
- Microsoft C++ Build Tools
- WebView2 Runtime

From `apps/desktop`:

```powershell
npm install
npm run tauri dev
```

For a frontend-only preview:

```powershell
npm run dev
```

## Important

NEXORA does not bundle or redistribute paid Minecraft game files, Microsoft account credentials, or proprietary game assets. Users must obtain and install games through official channels. Authentication and game-engine integrations must follow the relevant upstream licenses and platform terms.

No FPS guarantee is made. Performance depends on the device, game version, graphics driver, thermal conditions and display refresh rate.
