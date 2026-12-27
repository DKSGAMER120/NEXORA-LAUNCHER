# Windows Java Engine

## Architecture

NEXORA owns the interface and orchestration layer. The Java game engine is an adapter behind a stable interface.

Responsibilities:
- Microsoft account authentication using an approved flow
- Minecraft version metadata and asset/library resolution
- Java runtime detection
- Fabric, Forge and NeoForge compatibility
- Instance and profile management
- Launch process and log collection
- Performance configuration and diagnostics

## Candidate evaluation

Evaluate Prism Launcher and other compatible open-source components before reuse. Review current licenses, notices, trademark rules and distribution obligations. Do not copy code until the review is complete.

## Current status

Architecture documentation only. Game launching is not connected.
