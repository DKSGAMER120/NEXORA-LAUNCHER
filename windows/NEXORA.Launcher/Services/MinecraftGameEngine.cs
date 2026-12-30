using CmlLib.Core;
using CmlLib.Core.Auth;
using CmlLib.Core.Auth.Microsoft;
using CmlLib.Core.ProcessBuilder;
using System.Diagnostics;

namespace NEXORA.Launcher.Services;

/// <summary>
/// Real Java Edition install/authentication/launch pipeline backed by CmlLib.Core.
/// Microsoft authentication is required for online play.
/// </summary>
public sealed class MinecraftGameEngine
{
    private readonly JELoginHandler _loginHandler;

    public MinecraftGameEngine()
    {
        _loginHandler = new JELoginHandlerBuilder().Build();
    }

    public Task<MSession> SignInMicrosoftAsync()
        => _loginHandler.AuthenticateInteractively();

    public async Task<Process> InstallAndLaunchAsync(
        string minecraftVersion,
        MSession authenticatedSession,
        int maximumRamMb,
        CancellationToken cancellationToken = default)
    {
        if (string.IsNullOrWhiteSpace(minecraftVersion))
            throw new ArgumentException("Select a Minecraft version first.", nameof(minecraftVersion));

        if (authenticatedSession is null || !authenticatedSession.CheckIsValid())
            throw new InvalidOperationException("Sign in with a Microsoft account that owns Minecraft: Java Edition before launching.");

        if (maximumRamMb < 1024 || maximumRamMb > 32768)
            throw new ArgumentOutOfRangeException(nameof(maximumRamMb), "Memory allocation must be between 1024 MB and 32768 MB.");

        AppPaths.Initialize();
        var gamePath = new MinecraftPath(AppPaths.Root);
        var launcher = new MinecraftLauncher(gamePath);

        // CmlLib resolves Mojang metadata, libraries, assets and the selected version's files.
        await launcher.InstallAsync(minecraftVersion);

        cancellationToken.ThrowIfCancellationRequested();

        var options = new MLaunchOption
        {
            Session = authenticatedSession,
            MaximumRamMb = maximumRamMb
        };

        var process = await launcher.BuildProcessAsync(minecraftVersion, options);
        cancellationToken.ThrowIfCancellationRequested();

        if (!process.Start())
            throw new InvalidOperationException("Windows could not start the Minecraft Java process.");

        return process;
    }
}
