using System;
using System.IO;
using System.Windows;
using System.Windows.Input;
using System.Windows.Media.Animation;
using System.Windows.Media.Imaging;

namespace TLauncher
{
    public partial class SplashWindow : Window
    {
        private bool _isClosed;
        private int _currentProgress = 12;

        public event Action? CloseRequested;

        public bool AllowSystemClose { get; set; }

        public SplashWindow()
        {
            InitializeComponent();
            LoadLogo();
            Loaded += SplashWindow_Loaded;
            Closed += SplashWindow_Closed;
        }

        private void LoadLogo()
        {
            try
            {
                var logoPath = Path.Combine(AppContext.BaseDirectory, "ui", "assets", "logo.png");
                if (!File.Exists(logoPath)) return;

                var bitmap = new BitmapImage();
                bitmap.BeginInit();
                bitmap.CacheOption = BitmapCacheOption.OnLoad;
                bitmap.DecodePixelWidth = 176;
                bitmap.UriSource = new Uri(logoPath, UriKind.Absolute);
                bitmap.EndInit();
                bitmap.Freeze();

                LogoImage.Source = bitmap;
            }
            catch
            {
                // Keep splash rendering cleanly even if logo asset is unavailable.
            }
        }

        private void SplashWindow_Loaded(object sender, RoutedEventArgs e)
        {
            ApplyProgressVisual(_currentProgress, animate: false);
        }

        private void ProgressTrack_SizeChanged(object sender, SizeChangedEventArgs e)
        {
            if (_isClosed) return;
            ApplyProgressVisual(_currentProgress, animate: false);
        }

        public void SetProgress(int percent)
        {
            var clamped = Math.Clamp(percent, 0, 100);
            _currentProgress = clamped;

            if (_isClosed) return;

            if (Dispatcher.CheckAccess())
            {
                ApplyProgressVisual(clamped, animate: true);
            }
            else
            {
                Dispatcher.BeginInvoke(() =>
                {
                    if (!_isClosed)
                    {
                        ApplyProgressVisual(clamped, animate: true);
                    }
                });
            }
        }

        private void ApplyProgressVisual(int percent, bool animate)
        {
            StatusText.Text = percent switch
            {
                >= 100 => "Hazır!",
                >= 75 => "Bileşenler yükleniyor...",
                >= 45 => "Arayüz hazırlanıyor...",
                _ => "Başlatılıyor..."
            };

            var trackWidth = ProgressTrack.ActualWidth;
            if (trackWidth <= 0) return;

            var targetWidth = trackWidth * (percent / 100.0);

            if (!animate)
            {
                ProgressFill.BeginAnimation(WidthProperty, null);
                ProgressFill.Width = targetWidth;
                return;
            }

            var currentWidth = double.IsNaN(ProgressFill.Width) ? ProgressFill.ActualWidth : ProgressFill.Width;
            var animation = new DoubleAnimation
            {
                From = currentWidth,
                To = targetWidth,
                Duration = TimeSpan.FromMilliseconds(240),
                EasingFunction = new CubicEase { EasingMode = EasingMode.EaseOut }
            };

            ProgressFill.BeginAnimation(WidthProperty, animation);
        }

        public void StartDrag()
        {
            if (_isClosed) return;

            Dispatcher.BeginInvoke(() =>
            {
                if (_isClosed || Mouse.LeftButton != MouseButtonState.Pressed) return;
                try
                {
                    DragMove();
                }
                catch
                {
                    // Ignore drag errors if mouse button was already released.
                }
            });
        }

        private void CardBorder_MouseLeftButtonDown(object sender, MouseButtonEventArgs e)
        {
            if (_isClosed || e.ButtonState != MouseButtonState.Pressed) return;

            try
            {
                DragMove();
            }
            catch
            {
                // Ignore drag errors on rapid clicks.
            }
        }

        private void CloseButton_Click(object sender, RoutedEventArgs e)
        {
            CloseRequested?.Invoke();
        }

        private void SplashWindow_Closed(object? sender, EventArgs e)
        {
            _isClosed = true;

            if (!AllowSystemClose)
            {
                CloseRequested?.Invoke();
            }
        }
    }
}
