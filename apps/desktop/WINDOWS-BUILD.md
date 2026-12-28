# NEXORA Windows desktop build

## Build artifact

GitHub Actions workflow: `.github/workflows/windows-desktop-build.yml`.

The workflow builds the existing React + Tauri desktop shell on a Windows x64 runner and publishes the NSIS `setup.exe` installer. NSIS is selected because its standard finish page includes a **Create desktop shortcut** checkbox. Users can leave it checked to create a desktop shortcut or uncheck it to skip the desktop shortcut. The Start Menu entry remains separate.

The workflow verifies that a non-trivial NSIS installer exists and prints its SHA-256 hash before uploading a 14-day Actions artifact.

## Download

1. Open the repository Actions page.
2. Select **NEXORA Windows Desktop Build**.
3. Open the latest successful run.
4. Under Artifacts, download `NEXORA-Windows-x64-Preview-...`.
5. Extract the ZIP and run the `.exe` installer.
6. On the final installer page, choose whether to create a desktop shortcut.

## Current product status

This build is the NEXORA desktop UI preview, not yet a complete Minecraft launcher. The Java engine adapter, official authentication flow, version installation, mod manager and Bedrock handoff remain integration work. Do not describe this preview as able to launch games until those functions have been implemented and tested.

## Target compatibility

The first CI target is Windows x64. The current project uses Tauri 2, so Windows WebView2 runtime support is required. No ARM64 Windows installer is produced by this workflow.
