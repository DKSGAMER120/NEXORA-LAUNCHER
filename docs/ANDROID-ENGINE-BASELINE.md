# Android engine baseline build

This workflow checks out a reviewed, immutable Amethyst-Android revision and builds its real Java launcher module. It is deliberately kept separate from the small NEXORA host-app prototype.

## Upstream source

- Project: https://github.com/AngelAuraMC/Amethyst-Android
- Revision: `b0c24f8b7646aeda6dba23bdbb1c71d778ef904f`
- Upstream license: GNU LGPLv3; review all bundled dependency licenses independently.
- Build task: `:app_pojavlauncher:assembleDebug`

The revision is pinned so a new upstream commit cannot silently change the contents of a build. Update the pin only after reviewing upstream changes, dependencies, native libraries and license notices.

## Workflow

Run **NEXORA Android Engine Baseline** from GitHub Actions, or push a change to one of the paths listed in `.github/workflows/android-engine-build.yml`.

The workflow:
1. Checks out NEXORA and the pinned Amethyst source, including recursive submodules.
2. Installs JDK 17, Android API 37 and the upstream NDK version.
3. Builds the upstream Java launcher.
4. Rejects missing/tiny APK output and checks the APK ZIP structure.
5. Publishes a 14-day Actions artifact with a SHA-256 checksum in the build log.

## Important release distinction

The generated artifact is an **Amethyst upstream debug baseline**, not a NEXORA-branded master launcher. It uses the upstream application identity and UI. It is useful to validate that the real engine compiles, but it is not yet the finished NEXORA app.

The NEXORA UI, engine adapter, profile-aware mod manager and in-game launch handoff must be integrated and tested before calling an artifact a NEXORA release. A successful CI build is not proof of compatibility with every Android phone.

## Device qualification

- Installation support and game-running support are separate.
- Runtime checks must consider Android API, ABI, memory class, free storage and renderer support.
- No root, overclocking, thermal-limit bypass or forced process killing.
- Test on physical devices, including low-memory devices, before release.
