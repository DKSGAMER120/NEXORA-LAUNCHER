# NEXORA Launcher Architecture

## Product targets

| Platform | Edition target | Engine direction |
| --- | --- | --- |
| Windows | Java + Bedrock | NEXORA desktop UI + Java adapter + official Bedrock handoff |
| Android | Java | Kotlin host app + maintained Pojav-derived upstream integration |

## Separation of concerns

1. **Presentation:** React on Windows; native Android UI for the Android host.
2. **Orchestration:** account state, profiles, version selection and launch requests.
3. **Engine adapters:** platform-specific game installation and launch behavior.
4. **Performance:** device detection, configuration recommendations and monitoring.
5. **Backend:** optional NEXORA news, server status and shared non-secret preferences.

## Security

- Never store Microsoft passwords.
- Use official authentication flows and secure token storage.
- Do not put secrets in the frontend bundle or repository.
- Do not download or redistribute proprietary game assets outside permitted official mechanisms.
- Treat server status and news as untrusted remote data.

## Performance policy

- Measure frame time, average FPS, 1% lows, memory pressure and thermal status.
- Do not claim that a launcher can force a device to reach 120 FPS.
- Do not kill operating-system services, overclock hardware or disable thermal protections.
- Keep the launcher lightweight while a game is running.
