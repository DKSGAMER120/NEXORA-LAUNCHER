[Setup]
AppId={{E90E0A77-6F6B-4F17-93D8-9A5EBC4A1B30}
AppName=NEXORA Launcher
AppVersion=0.2.0
AppPublisher=NEXORA
DefaultDirName={localappdata}\Programs\NEXORA Launcher
DefaultGroupName=NEXORA Launcher
OutputDir=..\..\artifacts
OutputBaseFilename=NEXORA-Launcher-Setup-Windows-x64-v1.0.0
ArchitecturesInstallIn64BitMode=x64
PrivilegesRequired=lowest
Compression=lzma2
SolidCompression=yes
WizardStyle=modern
UninstallDisplayIcon={app}\NEXORA.Launcher.exe

[Tasks]
Name: "desktopicon"; Description: "Create Desktop Shortcut"; GroupDescription: "Additional shortcuts:"; Flags: unchecked

[Files]
Source: "..\..\windows\NEXORA.Launcher\bin\Release\net8.0-windows10.0.19041.0\win-x64\publish\*"; DestDir: "{app}"; Flags: ignoreversion recursesubdirs createallsubdirs

[Icons]
Name: "{group}\NEXORA Launcher"; Filename: "{app}\NEXORA.Launcher.exe"
Name: "{autodesktop}\NEXORA Launcher"; Filename: "{app}\NEXORA.Launcher.exe"; Tasks: desktopicon

[Run]
Filename: "{app}\NEXORA.Launcher.exe"; Description: "Launch NEXORA Launcher"; Flags: postinstall nowait skipifsilent