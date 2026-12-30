using CmlLib.Core.Auth;
using Microsoft.UI.Xaml;
using Microsoft.UI.Xaml.Controls;
using NEXORA.Launcher.Services;
using System.Diagnostics;

namespace NEXORA.Launcher.Views;

public sealed partial class DashboardPage : Page
{
    private readonly MinecraftVersionService versions = new();
    private readonly JavaRuntimeService java = new();
    private readonly MinecraftGameEngine gameEngine = new();
    private MSession? session;
    private Process? gameProcess;

    public DashboardPage()
    {
        InitializeComponent();
        Loaded += LoadedPage;
    }

    private async void LoadedPage(object sender, RoutedEventArgs e)
    {
        AppPaths.Initialize();
        await RefreshVersions();
        await RefreshJava();
    }

    private async void RefreshVersions_Click(object sender, RoutedEventArgs e)
        => await RefreshVersions();

    private async Task RefreshVersions()
    {
        VersionStatusText.Text = "Connecting to Mojang official manifest…";
        try
        {
            var manifest = await versions.GetManifestAsync();
            LatestReleaseText.Text = manifest.Latest.Release;
            LatestSnapshotText.Text = manifest.Latest.Snapshot;
            VersionInput.Text = manifest.Latest.Release;
            VersionStatusText.Text = $"Official manifest parsed · {manifest.Versions.Count:N0} versions discovered";
        }
        catch (Exception ex)
        {
            VersionStatusText.Text = $"Version discovery failed: {ex.Message}";
        }
    }

    private async Task RefreshJava()
    {
        try
        {
            var runtimes = await java.DetectAsync();
            JavaList.ItemsSource = runtimes;
            JavaCountText.Text = runtimes.Count == 0
                ? "No Java runtime detected. The engine will report if a compatible runtime is missing."
                : $"{runtimes.Count} Java runtime(s) detected";
        }
        catch (Exception ex)
        {
            JavaCountText.Text = $"Java detection failed: {ex.Message}";
        }
    }

    private async void SignIn_Click(object sender, RoutedEventArgs e)
    {
        EngineStatusText.Text = "Opening Microsoft sign-in…";
        try
        {
            session = await gameEngine.SignInMicrosoftAsync();
            EngineStatusText.Text = $"Signed in as {session.Username}. Minecraft: Java Edition entitlement will be validated by Microsoft/Minecraft authentication.";
        }
        catch (Exception ex)
        {
            EngineStatusText.Text = $"Microsoft sign-in failed: {ex.Message}";
        }
    }

    private async void Launch_Click(object sender, RoutedEventArgs e)
    {
        if (session is null)
        {
            EngineStatusText.Text = "Sign in with Microsoft first. A valid Minecraft: Java Edition session is required.";
            return;
        }

        var version = VersionInput.Text.Trim();
        if (version.Length == 0)
        {
            EngineStatusText.Text = "Enter a Minecraft version ID.";
            return;
        }

        try
        {
            EngineStatusText.Text = $"Installing Minecraft {version}: downloading version metadata, libraries and assets…";
            gameProcess = await gameEngine.InstallAndLaunchAsync(version, session, 2048);
            EngineStatusText.Text = $"Minecraft {version} launched. Game process ID: {gameProcess.Id}.";
        }
        catch (Exception ex)
        {
            EngineStatusText.Text = $"Launch failed: {ex.Message}";
        }
    }
}