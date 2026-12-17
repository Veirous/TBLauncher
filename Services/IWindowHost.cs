using System.Threading.Tasks;

namespace TLauncher.Services
{
    /// <summary>
    /// Host window &amp; OS shell abstraction implemented by MainWindow so backend services
    /// remain decoupled from WPF UI controls.
    /// </summary>
    public interface IWindowHost
    {
        void Minimize();
        void ToggleMaximize();
        void Close();
        void DragMove();
        void SplashDragMove();
        Task<string?> BrowseFolderAsync(string? title = null);
        Task<string?> BrowseSkinFileAsync(string? title = null);
        void OpenFolder(string path);
        void OpenUrl(string url);
        void ApplyLaunchBehavior(string behavior, bool gameStarted);
        void NotifyAppReady();
    }
}
