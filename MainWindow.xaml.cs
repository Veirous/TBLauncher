using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.IO;
using System.Runtime.InteropServices;
using System.Text.Json;
using System.Text.Json.Nodes;
using System.Threading.Tasks;
using System.Windows;
using System.Windows.Interop;
using System.Windows.Media;
using Microsoft.Web.WebView2.Core;
using Microsoft.Win32;
using TLauncher.Services;

namespace TLauncher
{
    public partial class MainWindow : Window, IWindowHost
    {
        private const string VirtualHostName = "app.tblauncher";
        private const int WmGetMinMaxInfo = 0x0024;
        private const int WmNcLButtonDown = 0x00A1;
        private const int HtCaption = 0x0002;
        private const int VkLButton = 0x01;
        private const uint MonitorDefaultToNearest = 0x00000002;

        private const string IpcShimScript =
            "if (!window.ipc && window.chrome && window.chrome.webview) { window.ipc = { postMessage: (msg) => window.chrome.webview.postMessage(msg), postMessageWithAdditionalObjects: (msg, objs) => window.chrome.webview.postMessageWithAdditionalObjects(msg, objs) }; }";

        private readonly IpcDispatcher _dispatcher;
        private readonly TrayService _trayService;
        private readonly TaskCompletionSource _navigationCompletedTcs =
            new(TaskCreationOptions.RunContinuationsAsynchronously);
        private readonly TaskCompletionSource _appReadyTcs =
            new(TaskCreationOptions.RunContinuationsAsynchronously);

        private SplashWindow? _splashWindow;
        private HwndSource? _hwndSource;
        private bool _isInitialized;
        private bool _isClosed;
        private bool _isRevealed;

        public MainWindow() : this(null)
        {
        }

        public MainWindow(SplashWindow? splashWindow)
        {
            InitializeComponent();
            _splashWindow = splashWindow;

            MainWebView.DefaultBackgroundColor = System.Drawing.Color.FromArgb(255, 4, 11, 22);
            _dispatcher = new IpcDispatcher(this, SendResponse, SendEvent);
            _trayService = new TrayService(
                Dispatcher,
                IsWindowVisibleAndNormal,
                RestoreFromTray,
                HideToTray,
                ExitApplication,
                _dispatcher.Storage,
                _dispatcher.Minecraft,
                SendEvent);

            Activated += (_, _) => SendEvent("window_focus", new { focused = true });
            Deactivated += (_, _) => SendEvent("window_focus", new { focused = false });
            StateChanged += MainWindow_StateChanged;
            Closed += MainWindow_Closed;
        }

        protected override void OnSourceInitialized(EventArgs e)
        {
            base.OnSourceInitialized(e);

            var hwnd = new WindowInteropHelper(this).Handle;
            if (hwnd != IntPtr.Zero)
            {
                _hwndSource = HwndSource.FromHwnd(hwnd);
                _hwndSource?.AddHook(WndProc);
            }
        }

        private IntPtr WndProc(IntPtr hwnd, int msg, IntPtr wParam, IntPtr lParam, ref bool handled)
        {
            if (msg == WmGetMinMaxInfo)
            {
                HandleGetMinMaxInfo(hwnd, lParam);
                handled = true;
            }

            return IntPtr.Zero;
        }

        private void HandleGetMinMaxInfo(IntPtr hwnd, IntPtr lParam)
        {
            var mmi = Marshal.PtrToStructure<MINMAXINFO>(lParam);

            var monitor = MonitorFromWindow(hwnd, MonitorDefaultToNearest);
            if (monitor != IntPtr.Zero)
            {
                var monitorInfo = new MONITORINFO
                {
                    cbSize = Marshal.SizeOf<MONITORINFO>()
                };

                if (GetMonitorInfo(monitor, ref monitorInfo))
                {
                    var rcWork = monitorInfo.rcWork;
                    var rcMonitor = monitorInfo.rcMonitor;

                    mmi.ptMaxPosition.X = Math.Abs(rcWork.Left - rcMonitor.Left);
                    mmi.ptMaxPosition.Y = Math.Abs(rcWork.Top - rcMonitor.Top);
                    mmi.ptMaxSize.X = Math.Abs(rcWork.Right - rcWork.Left);
                    mmi.ptMaxSize.Y = Math.Abs(rcWork.Bottom - rcWork.Top);

                    if (mmi.ptMaxTrackSize.X > 0 && mmi.ptMaxTrackSize.X < mmi.ptMaxSize.X)
                    {
                        mmi.ptMaxTrackSize.X = mmi.ptMaxSize.X;
                    }
                    if (mmi.ptMaxTrackSize.Y > 0 && mmi.ptMaxTrackSize.Y < mmi.ptMaxSize.Y)
                    {
                        mmi.ptMaxTrackSize.Y = mmi.ptMaxSize.Y;
                    }
                }
            }

            var dpi = VisualTreeHelper.GetDpi(this);
            if (MinWidth > 0 && !double.IsInfinity(MinWidth))
            {
                mmi.ptMinTrackSize.X = (int)Math.Ceiling(MinWidth * dpi.DpiScaleX);
            }
            if (MinHeight > 0 && !double.IsInfinity(MinHeight))
            {
                mmi.ptMinTrackSize.Y = (int)Math.Ceiling(MinHeight * dpi.DpiScaleY);
            }

            Marshal.StructureToPtr(mmi, lParam, true);
        }

        public Task WaitForNavigationCompletedAsync() => _navigationCompletedTcs.Task;

        public Task WaitForAppReadyAsync() => _appReadyTcs.Task;

        public void ClearSplashReference()
        {
            _splashWindow = null;
        }

        public void PrepareOffscreenForPreload()
        {
            WindowStartupLocation = WindowStartupLocation.Manual;
            Left = -32000;
            Top = -32000;
            ShowInTaskbar = false;
            ShowActivated = false;
        }

        public void RevealCentered()
        {
            if (_isRevealed || _isClosed) return;
            _isRevealed = true;

            var workArea = SystemParameters.WorkArea;
            double width = ActualWidth > 0 ? ActualWidth : Width;
            double height = ActualHeight > 0 ? ActualHeight : Height;

            if (width > workArea.Width)
            {
                width = Math.Max(MinWidth, workArea.Width - 24);
                Width = width;
            }

            if (height > workArea.Height)
            {
                height = Math.Max(MinHeight, workArea.Height - 24);
                Height = height;
            }

            Left = workArea.Left + Math.Max(0, (workArea.Width - width) / 2.0);
            Top = workArea.Top + Math.Max(0, (workArea.Height - height) / 2.0);
            ShowInTaskbar = true;
            ShowActivated = true;

            if (!IsVisible)
            {
                Show();
            }

            if (WindowState == WindowState.Minimized)
            {
                WindowState = WindowState.Normal;
            }

            Activate();
            Focus();
            SendEvent("window_focus", new { focused = IsActive });
        }

        public async Task InitializeWebViewAsync(CoreWebView2Environment environment)
        {
            if (_isInitialized || _isClosed) return;
            _isInitialized = true;

            await MainWebView.EnsureCoreWebView2Async(environment);
            if (_isClosed || MainWebView.CoreWebView2 == null) return;

            var core = MainWebView.CoreWebView2;
            MainWebView.AllowExternalDrop = true;
            core.Settings.AreDefaultContextMenusEnabled = false;
            core.Settings.IsStatusBarEnabled = false;
            core.Settings.IsZoomControlEnabled = false;
            core.Settings.AreBrowserAcceleratorKeysEnabled = false;
#if DEBUG
            core.Settings.AreDevToolsEnabled = true;
#else
            core.Settings.AreDevToolsEnabled = false;
#endif

            await core.AddScriptToExecuteOnDocumentCreatedAsync(IpcShimScript);

            var uiFolder = Path.Combine(AppContext.BaseDirectory, "ui");
            Directory.CreateDirectory(uiFolder);
            core.SetVirtualHostNameToFolderMapping(
                VirtualHostName,
                uiFolder,
                CoreWebView2HostResourceAccessKind.Allow);

            core.WebMessageReceived += Core_WebMessageReceived;
            core.NavigationStarting += Core_NavigationStarting;
            core.NavigationCompleted += Core_NavigationCompleted;
            core.NewWindowRequested += Core_NewWindowRequested;

            try
            {
                if (core.Profile != null)
                {
                    await core.Profile.ClearBrowsingDataAsync(CoreWebView2BrowsingDataKinds.DiskCache);
                }
            }
            catch (Exception ex)
            {
                Debug.WriteLine($"[WebView2] Disk cache clear skipped: {ex.Message}");
            }

            core.Navigate($"https://{VirtualHostName}/index.html");
        }

        private void Core_NavigationStarting(object? sender, CoreWebView2NavigationStartingEventArgs e)
        {
            if (!string.IsNullOrWhiteSpace(e.Uri) &&
                Uri.TryCreate(e.Uri, UriKind.Absolute, out var uri) &&
                uri.Scheme == Uri.UriSchemeFile)
            {
                // Prevent accidental browser navigation when external files are dropped onto WebView2.
                e.Cancel = true;
            }
        }

        private void Core_NavigationCompleted(object? sender, CoreWebView2NavigationCompletedEventArgs e)
        {
            _navigationCompletedTcs.TrySetResult();
        }

        private void Core_NewWindowRequested(object? sender, CoreWebView2NewWindowRequestedEventArgs e)
        {
            e.Handled = true;
            if (!string.IsNullOrWhiteSpace(e.Uri) &&
                Uri.TryCreate(e.Uri, UriKind.Absolute, out var uri) &&
                (uri.Scheme == Uri.UriSchemeHttp || uri.Scheme == Uri.UriSchemeHttps) &&
                !string.Equals(uri.Host, VirtualHostName, StringComparison.OrdinalIgnoreCase))
            {
                OpenUrl(e.Uri);
            }
        }

        private void Core_WebMessageReceived(object? sender, CoreWebView2WebMessageReceivedEventArgs e)
        {
            var rawJson = ExtractRawJson(e);
            if (string.IsNullOrWhiteSpace(rawJson)) return;

            var enrichedJson = EnrichWithDroppedFiles(rawJson, e);
            _ = DispatchMessageSafeAsync(enrichedJson);
        }

        private static string EnrichWithDroppedFiles(string rawJson, CoreWebView2WebMessageReceivedEventArgs e)
        {
            IReadOnlyList<object>? additionalObjects;
            try
            {
                additionalObjects = e.AdditionalObjects;
            }
            catch
            {
                return rawJson;
            }

            if (additionalObjects == null || additionalObjects.Count == 0)
            {
                return rawJson;
            }

            var droppedPaths = new List<string>();
            foreach (var obj in additionalObjects)
            {
                if (obj is CoreWebView2File file && !string.IsNullOrWhiteSpace(file.Path))
                {
                    droppedPaths.Add(file.Path);
                }
            }

            if (droppedPaths.Count == 0)
            {
                return rawJson;
            }

            try
            {
                var rootNode = JsonNode.Parse(rawJson);
                if (rootNode is not JsonObject rootObj)
                {
                    return rawJson;
                }

                if (rootObj["payload"] is not JsonObject payloadObj)
                {
                    payloadObj = new JsonObject();
                    rootObj["payload"] = payloadObj;
                }

                var filesArray = payloadObj["files"] as JsonArray ?? new JsonArray();
                var existing = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
                foreach (var item in filesArray)
                {
                    if (item is JsonValue jv && jv.TryGetValue<string>(out var val) && !string.IsNullOrWhiteSpace(val))
                    {
                        existing.Add(val);
                    }
                }

                foreach (var path in droppedPaths)
                {
                    if (existing.Add(path))
                    {
                        filesArray.Add(path);
                    }
                }

                payloadObj["files"] = filesArray;
                return rootObj.ToJsonString();
            }
            catch (Exception ex)
            {
                Debug.WriteLine($"[WebView2] Failed to enrich dropped files payload: {ex.Message}");
                return rawJson;
            }
        }

        private async Task DispatchMessageSafeAsync(string rawJson)
        {
            try
            {
                await _dispatcher.HandleMessageAsync(rawJson);
            }
            catch (Exception ex)
            {
                Debug.WriteLine($"[IPC] Unhandled dispatch error: {ex}");
            }
        }

        private static string? ExtractRawJson(CoreWebView2WebMessageReceivedEventArgs e)
        {
            try
            {
                return e.TryGetWebMessageAsString();
            }
            catch (ArgumentException)
            {
                return e.WebMessageAsJson;
            }
        }

        private void SendResponse(int id, bool ok, object? payload)
        {
            if (_isClosed) return;

            var payloadJson = JsonSerializer.Serialize(payload, IpcDispatcher.JsonOptions);
            var okLiteral = ok ? "true" : "false";
            var script = $"window.__veraxResolve && window.__veraxResolve({id}, {okLiteral}, {payloadJson});";
            ExecuteScriptSafe(script);
        }

        private void SendEvent(string eventName, object? data)
        {
            if (_isClosed) return;

            var eventJson = JsonSerializer.Serialize(eventName, IpcDispatcher.JsonOptions);
            var dataJson = JsonSerializer.Serialize(data, IpcDispatcher.JsonOptions);
            var script = $"window.__veraxEvent && window.__veraxEvent({eventJson}, {dataJson});";
            ExecuteScriptSafe(script);
        }

        private void ExecuteScriptSafe(string script)
        {
            if (_isClosed) return;

            Dispatcher.BeginInvoke(async () =>
            {
                if (_isClosed || MainWebView.CoreWebView2 == null) return;
                try
                {
                    await MainWebView.CoreWebView2.ExecuteScriptAsync(script);
                }
                catch
                {
                    // Ignore script execution errors while window is closing or reloading.
                }
            });
        }

        private void RunOnUiThread(Action action)
        {
            if (_isClosed) return;

            if (Dispatcher.CheckAccess())
            {
                action();
            }
            else
            {
                Dispatcher.BeginInvoke(() =>
                {
                    if (!_isClosed)
                    {
                        action();
                    }
                });
            }
        }

        private void MainWindow_StateChanged(object? sender, EventArgs e)
        {
            // WM_GETMINMAXINFO clamps the maximized window exactly to rcWork (above the taskbar),
            // so all 4 edges sit cleanly inside the working area without extra border inset.
            RootGrid.Margin = new Thickness(0);
        }

        private void MainWindow_Closed(object? sender, EventArgs e)
        {
            _isClosed = true;
            _navigationCompletedTcs.TrySetResult();
            _appReadyTcs.TrySetResult();

            if (_hwndSource != null)
            {
                _hwndSource.RemoveHook(WndProc);
                _hwndSource = null;
            }

            if (MainWebView.CoreWebView2 != null)
            {
                MainWebView.CoreWebView2.WebMessageReceived -= Core_WebMessageReceived;
                MainWebView.CoreWebView2.NavigationStarting -= Core_NavigationStarting;
                MainWebView.CoreWebView2.NavigationCompleted -= Core_NavigationCompleted;
                MainWebView.CoreWebView2.NewWindowRequested -= Core_NewWindowRequested;
            }

            _trayService.Dispose();
            _dispatcher.Dispose();
            MainWebView.Dispose();
        }

        public void DisposeTray()
        {
            _trayService.Dispose();
        }

        private bool IsWindowVisibleAndNormal()
        {
            if (_isClosed) return false;
            return IsVisible && WindowState != WindowState.Minimized && _isRevealed;
        }

        public void RestoreFromTray()
        {
            RunOnUiThread(() =>
            {
                if (_isClosed) return;

                if (!_isRevealed)
                {
                    RevealCentered();
                    return;
                }

                ShowInTaskbar = true;
                if (!IsVisible)
                {
                    Show();
                }

                if (WindowState == WindowState.Minimized)
                {
                    WindowState = WindowState.Normal;
                }

                var previousTopmost = Topmost;
                Topmost = true;
                Topmost = previousTopmost;

                Activate();
                Focus();
                SendEvent("window_focus", new { focused = true });
            });
        }

        public void HideToTray()
        {
            RunOnUiThread(() =>
            {
                if (_isClosed) return;
                Hide();
                SendEvent("window_focus", new { focused = false });
            });
        }

        public void ExitApplication()
        {
            RunOnUiThread(() =>
            {
                _trayService.Dispose();
                if (!_isClosed)
                {
                    base.Close();
                }
                System.Windows.Application.Current?.Shutdown();
            });
        }

        #region IWindowHost Implementation

        public void Minimize()
        {
            RunOnUiThread(() => WindowState = WindowState.Minimized);
        }

        public void ToggleMaximize()
        {
            RunOnUiThread(() =>
            {
                WindowState = WindowState == WindowState.Maximized
                    ? WindowState.Normal
                    : WindowState.Maximized;
            });
        }

        public new void Close()
        {
            RunOnUiThread(() => base.Close());
        }

        public new void DragMove()
        {
            RunOnUiThread(() =>
            {
                if ((GetAsyncKeyState(VkLButton) & 0x8000) == 0) return;

                var hwnd = new WindowInteropHelper(this).Handle;
                if (hwnd == IntPtr.Zero) return;

                ReleaseCapture();
                SendMessage(hwnd, WmNcLButtonDown, new IntPtr(HtCaption), IntPtr.Zero);
            });
        }

        public void SplashDragMove()
        {
            RunOnUiThread(() => _splashWindow?.StartDrag());
        }

        public Task<string?> BrowseFolderAsync(string? title = null)
        {
            if (_isClosed) return Task.FromResult<string?>(null);

            return Dispatcher.InvokeAsync(() =>
            {
                if (_isClosed) return null;

                var dialog = new Microsoft.Win32.OpenFolderDialog
                {
                    Title = string.IsNullOrWhiteSpace(title) ? "Klasör Seç" : title,
                    Multiselect = false
                };

                return dialog.ShowDialog(this) == true ? dialog.FolderName : null;
            }).Task;
        }

        public Task<string?> BrowseSkinFileAsync(string? title = null)
        {
            if (_isClosed) return Task.FromResult<string?>(null);

            return Dispatcher.InvokeAsync(() =>
            {
                if (_isClosed) return null;

                var dialog = new Microsoft.Win32.OpenFileDialog
                {
                    Title = string.IsNullOrWhiteSpace(title) ? "PNG Skin Seç" : title,
                    Filter = "PNG Skin (*.png)|*.png|All Files (*.*)|*.*",
                    CheckFileExists = true,
                    Multiselect = false
                };

                return dialog.ShowDialog(this) == true ? dialog.FileName : null;
            }).Task;
        }

        public void OpenFolder(string path)
        {
            if (string.IsNullOrWhiteSpace(path)) return;

            try
            {
                Directory.CreateDirectory(path);
                Process.Start(new ProcessStartInfo
                {
                    FileName = path,
                    UseShellExecute = true
                });
            }
            catch (Exception ex)
            {
                Debug.WriteLine($"[Host] Failed to open folder '{path}': {ex.Message}");
            }
        }

        public void OpenUrl(string url)
        {
            if (string.IsNullOrWhiteSpace(url)) return;

            if (!Uri.TryCreate(url, UriKind.Absolute, out var uri) ||
                (uri.Scheme != Uri.UriSchemeHttp && uri.Scheme != Uri.UriSchemeHttps))
            {
                return;
            }

            try
            {
                Process.Start(new ProcessStartInfo
                {
                    FileName = uri.AbsoluteUri,
                    UseShellExecute = true
                });
            }
            catch (Exception ex)
            {
                Debug.WriteLine($"[Host] Failed to open URL '{url}': {ex.Message}");
            }
        }

        public void ApplyLaunchBehavior(string behavior, bool gameStarted)
        {
            var normalized = (behavior ?? "keep_open").Trim().ToLowerInvariant();

            RunOnUiThread(() =>
            {
                if (gameStarted)
                {
                    if (normalized == "hide_restore")
                    {
                        Hide();
                        _trayService.ShowBalloon(
                            "TBLauncher",
                            "Minecraft başlatıldı. TBLauncher sistem tepsisinde çalışıyor.");
                    }
                    else if (normalized == "close")
                    {
                        _trayService.Dispose();
                        System.Windows.Application.Current.Shutdown();
                    }
                }
                else
                {
                    if (normalized == "hide_restore")
                    {
                        RestoreFromTray();
                    }
                }
            });
        }

        public void NotifyAppReady()
        {
            _appReadyTcs.TrySetResult();
        }

        #endregion

        [StructLayout(LayoutKind.Sequential)]
        private struct POINT
        {
            public int X;
            public int Y;
        }

        [StructLayout(LayoutKind.Sequential)]
        private struct MINMAXINFO
        {
            public POINT ptReserved;
            public POINT ptMaxSize;
            public POINT ptMaxPosition;
            public POINT ptMinTrackSize;
            public POINT ptMaxTrackSize;
        }

        [StructLayout(LayoutKind.Sequential)]
        private struct RECT
        {
            public int Left;
            public int Top;
            public int Right;
            public int Bottom;
        }

        [StructLayout(LayoutKind.Sequential, CharSet = CharSet.Auto)]
        private struct MONITORINFO
        {
            public int cbSize;
            public RECT rcMonitor;
            public RECT rcWork;
            public uint dwFlags;
        }

        [DllImport("user32.dll")]
        private static extern IntPtr MonitorFromWindow(IntPtr hwnd, uint dwFlags);

        [DllImport("user32.dll", CharSet = CharSet.Auto)]
        private static extern bool GetMonitorInfo(IntPtr hMonitor, ref MONITORINFO lpmi);

        [DllImport("user32.dll")]
        private static extern bool ReleaseCapture();

        [DllImport("user32.dll")]
        private static extern IntPtr SendMessage(IntPtr hWnd, int msg, IntPtr wParam, IntPtr lParam);

        [DllImport("user32.dll")]
        private static extern short GetAsyncKeyState(int vKey);
    }
}
