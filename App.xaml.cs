using System;
using System.IO;
using System.Threading.Tasks;
using System.Windows;
using System.Windows.Threading;
using Microsoft.Web.WebView2.Core;

namespace TLauncher
{
    public partial class App : System.Windows.Application
    {
        private bool _startupCancelled;
        private MainWindow? _activeMainWindow;

        protected override void OnExit(ExitEventArgs e)
        {
            try
            {
                _activeMainWindow?.DisposeTray();
            }
            catch
            {
                // Ensure shutdown never throws while cleaning up tray icon.
            }

            base.OnExit(e);
        }

        private async void App_Startup(object sender, StartupEventArgs e)
        {
            SplashWindow? splash = null;
            MainWindow? mainWindow = null;

            try
            {
                splash = new SplashWindow();
                splash.CloseRequested += () =>
                {
                    if (_startupCancelled) return;
                    _startupCancelled = true;
                    Dispatcher.BeginInvoke(() =>
                    {
                        try
                        {
                            mainWindow?.Close();
                        }
                        catch
                        {
                            // Ignore cleanup errors during cancelled startup.
                        }
                        Shutdown();
                    });
                };

                splash.Show();
                splash.SetProgress(20);

                // Let WPF paint the native splash frame immediately before starting WebView2 preload.
                await Dispatcher.Yield(DispatcherPriority.Render);

                if (_startupCancelled) return;

                var userDataFolder = Path.Combine(
                    Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),
                    "TBLauncher",
                    "WebView2");
                Directory.CreateDirectory(userDataFolder);

                var env = await CoreWebView2Environment.CreateAsync(
                    browserExecutableFolder: null,
                    userDataFolder: userDataFolder);

                if (_startupCancelled) return;

                splash.SetProgress(55);

                mainWindow = new MainWindow(splash);
                _activeMainWindow = mainWindow;
                MainWindow = mainWindow;
                mainWindow.PrepareOffscreenForPreload();
                mainWindow.Show();

                await mainWindow.InitializeWebViewAsync(env);

                if (_startupCancelled) return;

                await Task.WhenAny(
                    mainWindow.WaitForNavigationCompletedAsync(),
                    Task.Delay(TimeSpan.FromSeconds(10)));

                if (_startupCancelled) return;

                splash.SetProgress(85);

                await Task.WhenAny(
                    mainWindow.WaitForAppReadyAsync(),
                    Task.Delay(TimeSpan.FromSeconds(8)));

                if (_startupCancelled) return;

                splash.SetProgress(100);
                await Task.Delay(220);

                if (_startupCancelled) return;

                ShutdownMode = ShutdownMode.OnMainWindowClose;
                mainWindow.ClearSplashReference();
                mainWindow.RevealCentered();

                splash.AllowSystemClose = true;
                splash.Close();
            }
            catch (Exception ex)
            {
                System.Windows.MessageBox.Show(
                    $"TBLauncher başlatılırken hata oluştu:\n{ex.Message}",
                    "TBLauncher",
                    MessageBoxButton.OK,
                    MessageBoxImage.Error);

                if (splash != null)
                {
                    splash.AllowSystemClose = true;
                    splash.Close();
                }

                Shutdown(1);
            }
        }
    }
}
