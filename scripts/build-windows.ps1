param([ValidateSet("Debug","Release")][string]$Configuration="Release")
$ErrorActionPreference="Stop"
$root=Split-Path -Parent $PSScriptRoot
$project=Join-Path $root "windows/NEXORA.Launcher/NEXORA.Launcher.csproj"
dotnet restore $project
if($LASTEXITCODE -ne 0){throw "dotnet restore failed."}
dotnet build $project -c $Configuration -p:Platform=x64
if($LASTEXITCODE -ne 0){throw "dotnet build failed."}
dotnet publish $project -c $Configuration -r win-x64 --self-contained true -p:Platform=x64 -p:WindowsPackageType=None -p:WindowsAppSDKSelfContained=true
if($LASTEXITCODE -ne 0){throw "dotnet publish failed."}
$exe=Join-Path $root "windows/NEXORA.Launcher/bin/$Configuration/net8.0-windows10.0.19041.0/win-x64/publish/NEXORA.Launcher.exe"
if(!(Test-Path $exe)){throw "Published launcher executable not found: $exe"}
Write-Host "Published application: $exe"