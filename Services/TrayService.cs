using System;
using System.Diagnostics;
using System.IO;
using System.Threading.Tasks;
using System.Windows.Threading;
using TLauncher.Models;
using Drawing = System.Drawing;
using Drawing2D = System.Drawing.Drawing2D;
using WinForms = System.Windows.Forms;

namespace TLauncher.Services
{
    /// <summary>
    /// Native Windows System Tray icon and dark-glass context menu for TBLauncher.
    /// Provides quick window restore/hide, quick-launch profile submenu, game stop, and clean exit.
    /// </summary>
    public sealed class TrayService : IDisposable
    {
        private static readonly Drawing.Color MenuBg = Drawing.Color.FromArgb(11, 19, 36);
        private static readonly Drawing.Color MenuBorder = Drawing.Color.FromArgb(30, 58, 95);
        private static readonly Drawing.Color HoverBg = Drawing.Color.FromArgb(24, 48, 85);
        private static readonly Drawing.Color HoverBorder = Drawing.Color.FromArgb(56, 189, 248);
        private static readonly Drawing.Color DangerHoverBg = Drawing.Color.FromArgb(68, 22, 34);
        private static readonly Drawing.Color DangerHoverBorder = Drawing.Color.FromArgb(248, 113, 113);
        private static readonly Drawing.Color TextPrimary = Drawing.Color.FromArgb(226, 232, 240);
        private static readonly Drawing.Color TextBright = Drawing.Color.FromArgb(248, 250, 252);
        private static readonly Drawing.Color TextMuted = Drawing.Color.FromArgb(100, 116, 139);
        private static readonly Drawing.Color SeparatorColor = Drawing.Color.FromArgb(30, 41, 59);
        private static readonly Drawing.Color ArrowColor = Drawing.Color.FromArgb(148, 163, 184);

        private readonly Dispatcher _dispatcher;
        private readonly Func<bool> _isWindowVisibleAndNormal;
        private readonly Action _restoreWindow;
        private readonly Action _hideWindow;
        private readonly Action _exitApplication;
        private readonly StorageService _storage;
        private readonly MinecraftService _minecraft;
        private readonly Action<string, object?> _sendEvent;

        private readonly DarkGlassTrayRenderer _renderer;
        private readonly Drawing.Font _menuFont;
        private readonly Drawing.Font _menuBoldFont;
        private readonly Drawing.Icon _trayIcon;
        private readonly WinForms.ContextMenuStrip _contextMenu;
        private readonly WinForms.NotifyIcon _notifyIcon;

        private bool _disposed;

        public TrayService(
            Dispatcher dispatcher,
            Func<bool> isWindowVisibleAndNormal,
            Action restoreWindow,
            Action hideWindow,
            Action exitApplication,
            StorageService storage,
            MinecraftService minecraft,
            Action<string, object?> sendEvent)
        {
            _dispatcher = dispatcher ?? throw new ArgumentNullException(nameof(dispatcher));
            _isWindowVisibleAndNormal = isWindowVisibleAndNormal ?? throw new ArgumentNullException(nameof(isWindowVisibleAndNormal));
            _restoreWindow = restoreWindow ?? throw new ArgumentNullException(nameof(restoreWindow));
            _hideWindow = hideWindow ?? throw new ArgumentNullException(nameof(hideWindow));
            _exitApplication = exitApplication ?? throw new ArgumentNullException(nameof(exitApplication));
            _storage = storage ?? throw new ArgumentNullException(nameof(storage));
            _minecraft = minecraft ?? throw new ArgumentNullException(nameof(minecraft));
            _sendEvent = sendEvent ?? throw new ArgumentNullException(nameof(sendEvent));

            _renderer = new DarkGlassTrayRenderer();
            _menuFont = new Drawing.Font("Segoe UI", 9.5f, Drawing.FontStyle.Regular, Drawing.GraphicsUnit.Point);
            _menuBoldFont = new Drawing.Font("Segoe UI", 9.5f, Drawing.FontStyle.Bold, Drawing.GraphicsUnit.Point);
            _trayIcon = LoadTrayIcon();

            _contextMenu = new WinForms.ContextMenuStrip
            {
                Renderer = _renderer,
                BackColor = MenuBg,
                ForeColor = TextPrimary,
                Font = _menuFont,
                ShowImageMargin = false,
                ShowCheckMargin = false,
                DropShadowEnabled = true,
                Padding = new WinForms.Padding(4, 6, 4, 6)
            };
            _contextMenu.Opening += ContextMenu_Opening;

            _notifyIcon = new WinForms.NotifyIcon
            {
                Icon = _trayIcon,
                Text = "TBLauncher",
                ContextMenuStrip = _contextMenu,
                Visible = true
            };
            _notifyIcon.MouseClick += NotifyIcon_MouseClick;
            _notifyIcon.MouseDoubleClick += NotifyIcon_MouseDoubleClick;

            _minecraft.GameStateChanged += Minecraft_GameStateChanged;
        }

        public void ShowBalloon(
            string title,
            string message,
            int timeoutMs = 3000,
            WinForms.ToolTipIcon icon = WinForms.ToolTipIcon.Info)
        {
            if (_disposed || string.IsNullOrWhiteSpace(message)) return;

            RunOnUiThread(() =>
            {
                if (_disposed || !_notifyIcon.Visible) return;
                try
                {
                    _notifyIcon.BalloonTipTitle = string.IsNullOrWhiteSpace(title) ? "TBLauncher" : title;
                    _notifyIcon.BalloonTipText = message;
                    _notifyIcon.BalloonTipIcon = icon;
                    _notifyIcon.ShowBalloonTip(Math.Clamp(timeoutMs, 1000, 10000));
                }
                catch (Exception ex)
                {
                    Debug.WriteLine($"[Tray] ShowBalloon failed: {ex.Message}");
                }
            });
        }

        private void Minecraft_GameStateChanged(bool isRunning)
        {
            if (_disposed) return;

            RunOnUiThread(() =>
            {
                if (_disposed) return;
                try
                {
                    var tooltip = isRunning
                        ? "TBLauncher — Minecraft çalışıyor"
                        : "TBLauncher";
                    _notifyIcon.Text = tooltip.Length > 63 ? tooltip[..63] : tooltip;
                }
                catch
                {
                    // Ignore transient tooltip updates during teardown.
                }
            });
        }

        private void NotifyIcon_MouseClick(object? sender, WinForms.MouseEventArgs e)
        {
            if (_disposed) return;
            if (e.Button == WinForms.MouseButtons.Left)
            {
                _restoreWindow();
            }
        }

        private void NotifyIcon_MouseDoubleClick(object? sender, WinForms.MouseEventArgs e)
        {
            if (_disposed) return;
            if (e.Button == WinForms.MouseButtons.Left)
            {
                _restoreWindow();
            }
        }

        private void ContextMenu_Opening(object? sender, System.ComponentModel.CancelEventArgs e)
        {
            if (_disposed)
            {
                e.Cancel = true;
                return;
            }

            RebuildMenuItems();
        }

        private void RebuildMenuItems()
        {
            ClearAndDisposeItems(_contextMenu.Items);

            bool isVisibleAndNormal = false;
            try
            {
                isVisibleAndNormal = _isWindowVisibleAndNormal();
            }
            catch
            {
                // Default to showing "Göster" if window state cannot be queried.
            }

            var toggleItem = new WinForms.ToolStripMenuItem(
                isVisibleAndNormal ? "TBLauncher'ı Gizle" : "TBLauncher'ı Göster")
            {
                Font = _menuBoldFont,
                ForeColor = TextBright,
                Padding = new WinForms.Padding(8, 5, 12, 5)
            };
            toggleItem.Click += (_, _) =>
            {
                if (isVisibleAndNormal)
                    _hideWindow();
                else
                    _restoreWindow();
            };
            _contextMenu.Items.Add(toggleItem);

            _contextMenu.Items.Add(new WinForms.ToolStripSeparator());

            bool isGameRunning = _minecraft.IsGameRunning;
            string? runningId = _minecraft.RunningInstanceId;

            var quickLaunchMenu = new WinForms.ToolStripMenuItem("Hızlı Başlat (Profiller)")
            {
                Font = _menuFont,
                ForeColor = TextPrimary,
                Padding = new WinForms.Padding(8, 5, 12, 5)
            };

            if (quickLaunchMenu.DropDown is WinForms.ToolStripDropDownMenu subDropDown)
            {
                subDropDown.Renderer = _renderer;
                subDropDown.BackColor = MenuBg;
                subDropDown.ForeColor = TextPrimary;
                subDropDown.Font = _menuFont;
                subDropDown.ShowImageMargin = false;
                subDropDown.ShowCheckMargin = false;
                subDropDown.DropShadowEnabled = true;
                subDropDown.Padding = new WinForms.Padding(4, 6, 4, 6);
            }

            var instances = _storage.ListInstances();
            if (instances.Count == 0)
            {
                var emptyItem = new WinForms.ToolStripMenuItem("Kayıtlı profil yok")
                {
                    Enabled = false,
                    Font = _menuFont,
                    Padding = new WinForms.Padding(8, 4, 12, 4)
                };
                quickLaunchMenu.DropDownItems.Add(emptyItem);
            }
            else
            {
                foreach (var inst in instances)
                {
                    bool isThisRunning = isGameRunning &&
                        !string.IsNullOrEmpty(runningId) &&
                        string.Equals(inst.Id, runningId, StringComparison.OrdinalIgnoreCase);

                    var loaderTag = string.IsNullOrWhiteSpace(inst.Loader)
                        ? ""
                        : $" · {inst.Loader}";
                    var label = isThisRunning
                        ? $"● {inst.Name} ({inst.McVersion}{loaderTag}) — Çalışıyor"
                        : $"{inst.Name} ({inst.McVersion}{loaderTag})";

                    var profileCopy = inst;
                    var profileItem = new WinForms.ToolStripMenuItem(label)
                    {
                        Font = isThisRunning ? _menuBoldFont : _menuFont,
                        ForeColor = TextPrimary,
                        Enabled = !isGameRunning,
                        Padding = new WinForms.Padding(8, 5, 12, 5)
                    };
                    profileItem.Click += (_, _) => _ = QuickLaunchProfileAsync(profileCopy);
                    quickLaunchMenu.DropDownItems.Add(profileItem);
                }
            }

            _contextMenu.Items.Add(quickLaunchMenu);

            var stopGameItem = new WinForms.ToolStripMenuItem("Oyunu Durdur")
            {
                Font = _menuFont,
                ForeColor = TextPrimary,
                Enabled = isGameRunning,
                Tag = "danger",
                Padding = new WinForms.Padding(8, 5, 12, 5)
            };
            stopGameItem.Click += (_, _) =>
            {
                try
                {
                    _minecraft.KillGame();
                }
                catch (Exception ex)
                {
                    Debug.WriteLine($"[Tray] KillGame error: {ex.Message}");
                }
            };
            _contextMenu.Items.Add(stopGameItem);

            _contextMenu.Items.Add(new WinForms.ToolStripSeparator());

            var exitItem = new WinForms.ToolStripMenuItem("Çıkış")
            {
                Font = _menuFont,
                ForeColor = TextPrimary,
                Tag = "danger",
                Padding = new WinForms.Padding(8, 5, 12, 5)
            };
            exitItem.Click += (_, _) => _exitApplication();
            _contextMenu.Items.Add(exitItem);
        }

        private async Task QuickLaunchProfileAsync(InstanceProfile profile)
        {
            if (_disposed) return;

            try
            {
                _sendEvent("tray_quick_launch", new { instance_id = profile.Id, name = profile.Name });
                await _minecraft.LaunchInstanceAsync(profile.Id);
            }
            catch (Exception ex)
            {
                Debug.WriteLine($"[Tray] Quick launch failed for '{profile.Id}': {ex.Message}");
                ShowBalloon("TBLauncher", ex.Message, 4000, WinForms.ToolTipIcon.Warning);
                _restoreWindow();
            }
        }

        private void RunOnUiThread(Action action)
        {
            if (_dispatcher.HasShutdownStarted || _dispatcher.HasShutdownFinished) return;

            if (_dispatcher.CheckAccess())
            {
                action();
            }
            else
            {
                _dispatcher.BeginInvoke(action);
            }
        }

        private static void ClearAndDisposeItems(WinForms.ToolStripItemCollection items)
        {
            for (int i = items.Count - 1; i >= 0; i--)
            {
                var item = items[i];
                if (item is WinForms.ToolStripMenuItem menuItem && menuItem.HasDropDownItems)
                {
                    ClearAndDisposeItems(menuItem.DropDownItems);
                }
                items.RemoveAt(i);
                item.Dispose();
            }
        }

        private static Drawing.Icon LoadTrayIcon()
        {
            // 1. Embedded WPF pack resource (works in debug, release, single-file, and installed builds)
            try
            {
                var uri = new Uri("pack://application:,,,/assets/tblauncher.ico", UriKind.Absolute);
                var resourceInfo = System.Windows.Application.GetResourceStream(uri);
                if (resourceInfo?.Stream != null)
                {
                    using var stream = resourceInfo.Stream;
                    return new Drawing.Icon(stream);
                }
            }
            catch (Exception ex)
            {
                Debug.WriteLine($"[Tray] Pack icon load fallback: {ex.Message}");
            }

            // 2. File on disk under AppContext.BaseDirectory\assets\tblauncher.ico
            try
            {
                var diskPath = Path.Combine(AppContext.BaseDirectory, "assets", "tblauncher.ico");
                if (File.Exists(diskPath))
                {
                    return new Drawing.Icon(diskPath);
                }
            }
            catch (Exception ex)
            {
                Debug.WriteLine($"[Tray] Disk icon load fallback: {ex.Message}");
            }

            // 3. Extract icon from executable
            try
            {
                var exePath = Environment.ProcessPath;
                if (!string.IsNullOrWhiteSpace(exePath) && File.Exists(exePath))
                {
                    var extracted = Drawing.Icon.ExtractAssociatedIcon(exePath);
                    if (extracted != null)
                    {
                        return extracted;
                    }
                }
            }
            catch (Exception ex)
            {
                Debug.WriteLine($"[Tray] Exe icon extract fallback: {ex.Message}");
            }

            return (Drawing.Icon)Drawing.SystemIcons.Application.Clone();
        }

        public void Dispose()
        {
            if (_disposed) return;
            _disposed = true;

            _minecraft.GameStateChanged -= Minecraft_GameStateChanged;

            try
            {
                _notifyIcon.MouseClick -= NotifyIcon_MouseClick;
                _notifyIcon.MouseDoubleClick -= NotifyIcon_MouseDoubleClick;
                _notifyIcon.Visible = false;
                _notifyIcon.ContextMenuStrip = null;
                _notifyIcon.Dispose();
            }
            catch
            {
                // Ignore cleanup exceptions during shutdown.
            }

            try
            {
                _contextMenu.Opening -= ContextMenu_Opening;
                ClearAndDisposeItems(_contextMenu.Items);
                _contextMenu.Dispose();
            }
            catch
            {
                // Ignore cleanup exceptions during shutdown.
            }

            try { _trayIcon.Dispose(); } catch { }
            try { _menuFont.Dispose(); } catch { }
            try { _menuBoldFont.Dispose(); } catch { }
        }

        private sealed class DarkGlassTrayRenderer : WinForms.ToolStripProfessionalRenderer
        {
            public DarkGlassTrayRenderer() : base(new DarkGlassColorTable())
            {
                RoundedEdges = false;
            }

            protected override void OnRenderToolStripBackground(WinForms.ToolStripRenderEventArgs e)
            {
                using var bgBrush = new Drawing.SolidBrush(MenuBg);
                e.Graphics.FillRectangle(bgBrush, e.AffectedBounds);
            }

            protected override void OnRenderImageMargin(WinForms.ToolStripRenderEventArgs e)
            {
                using var bgBrush = new Drawing.SolidBrush(MenuBg);
                e.Graphics.FillRectangle(bgBrush, e.AffectedBounds);
            }

            protected override void OnRenderToolStripBorder(WinForms.ToolStripRenderEventArgs e)
            {
                var rect = new Drawing.Rectangle(0, 0, e.ToolStrip.Width - 1, e.ToolStrip.Height - 1);
                using var pen = new Drawing.Pen(MenuBorder, 1f);
                e.Graphics.DrawRectangle(pen, rect);
            }

            protected override void OnRenderMenuItemBackground(WinForms.ToolStripItemRenderEventArgs e)
            {
                var bounds = new Drawing.Rectangle(3, 1, e.Item.Width - 6, e.Item.Height - 2);
                if ((e.Item.Selected || e.Item.Pressed) && e.Item.Enabled)
                {
                    bool isDanger = string.Equals(e.Item.Tag as string, "danger", StringComparison.OrdinalIgnoreCase);
                    var fill = isDanger ? DangerHoverBg : HoverBg;
                    var border = isDanger ? DangerHoverBorder : HoverBorder;

                    e.Graphics.SmoothingMode = Drawing2D.SmoothingMode.AntiAlias;
                    using var path = CreateRoundedRectPath(bounds, 6);
                    using var fillBrush = new Drawing.SolidBrush(fill);
                    using var borderPen = new Drawing.Pen(Drawing.Color.FromArgb(140, border), 1f);
                    e.Graphics.FillPath(fillBrush, path);
                    e.Graphics.DrawPath(borderPen, path);
                }
            }

            protected override void OnRenderItemText(WinForms.ToolStripItemTextRenderEventArgs e)
            {
                if (!e.Item.Enabled)
                {
                    e.TextColor = TextMuted;
                }
                else if (e.Item.Selected)
                {
                    e.TextColor = TextBright;
                }
                else
                {
                    e.TextColor = TextPrimary;
                }

                base.OnRenderItemText(e);
            }

            protected override void OnRenderSeparator(WinForms.ToolStripSeparatorRenderEventArgs e)
            {
                int y = e.Item.Height / 2;
                using var pen = new Drawing.Pen(SeparatorColor, 1f);
                e.Graphics.DrawLine(pen, 10, y, e.Item.Width - 10, y);
            }

            protected override void OnRenderArrow(WinForms.ToolStripArrowRenderEventArgs e)
            {
                e.ArrowColor = e.Item?.Selected == true ? HoverBorder : ArrowColor;
                base.OnRenderArrow(e);
            }

            private static Drawing2D.GraphicsPath CreateRoundedRectPath(Drawing.Rectangle rect, int radius)
            {
                int diameter = radius * 2;
                var path = new Drawing2D.GraphicsPath();
                path.AddArc(rect.X, rect.Y, diameter, diameter, 180, 90);
                path.AddArc(rect.Right - diameter, rect.Y, diameter, diameter, 270, 90);
                path.AddArc(rect.Right - diameter, rect.Bottom - diameter, diameter, diameter, 0, 90);
                path.AddArc(rect.X, rect.Bottom - diameter, diameter, diameter, 90, 90);
                path.CloseFigure();
                return path;
            }
        }

        private sealed class DarkGlassColorTable : WinForms.ProfessionalColorTable
        {
            public override Drawing.Color ToolStripDropDownBackground => MenuBg;
            public override Drawing.Color MenuBorder => TrayService.MenuBorder;
            public override Drawing.Color MenuItemBorder => HoverBorder;
            public override Drawing.Color MenuItemSelected => HoverBg;
            public override Drawing.Color MenuItemSelectedGradientBegin => HoverBg;
            public override Drawing.Color MenuItemSelectedGradientEnd => HoverBg;
            public override Drawing.Color ImageMarginGradientBegin => MenuBg;
            public override Drawing.Color ImageMarginGradientMiddle => MenuBg;
            public override Drawing.Color ImageMarginGradientEnd => MenuBg;
            public override Drawing.Color SeparatorDark => SeparatorColor;
            public override Drawing.Color SeparatorLight => SeparatorColor;
        }
    }
}
