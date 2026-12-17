// TBLauncher Frontend v1.2 (Deep Ocean Glass UI, Fixed Left Rail, Animated Theme Canvases, Batched IPC/DOM)

const I18N = {
  tr: {
    nav_group_main: "MENÜ",
    nav_group_system: "SİSTEM",
    nav_play: "Oyna",
    nav_modrinth: "Modrinth",
    nav_instances: "Yüklemeler",
    nav_accounts: "Hesaplar",
    nav_console: "Konsol",
    nav_settings: "Ayarlar",
    no_account: "Hesap Seçilmedi",
    click_to_signin: "Giriş yap",
    selected_profile_label: "SEÇİLİ PROFİL",
    hero_ready: "Başlatmaya hazır.",
    hero_running: "Oyun çalışıyor...",
    play_now: "OYNA",
    stop_game: "DURDUR",
    new_instance: "+ Yeni Profil",
    your_instances: "Profiller",
    instances_hint: "Her profil için sürüm ve başlatma klasörünü ayrı belirleyebilirsin.",
    instances_subtitle: "Başlatma klasörünü, RAM miktarını ve yüklü modları düzenle.",
    mods: "Modlar",
    shaders: "Shaderlar",
    resourcepacks: "Kaynak Paketleri",
    target_instance: "Hedef Profil:",
    modrinth_subtitle: "Sürüm ve loader filtresiyle doğrudan seçili profile kur.",
    search_modrinth: "Modrinth'te ara (Sodium, Iris, Fabric API)...",
    cat_all: "Tüm Kategoriler",
    sort_downloads: "En Çok İndirilen",
    sort_relevance: "Alaka Düzeyi",
    sort_updated: "Son Güncellenen",
    sort_follows: "Popüler",
    search_btn: "Ara",
    choose_version_btn: "Sürüm Seç",
    install_btn: "Kur",
    installing_btn: "Kuruluyor...",
    installed_btn: "Kuruldu ✓",
    incompatible_version_badge: "Uyumsuz",
    max_ver_short: "Maks",
    mv_unsupported_notice: "Bu içerik seçili profilin sürümünü ({mc}) desteklemiyor. Gerçek desteklenen en yeni sürüm: {max}.",
    mv_unsupported_notice_none: "Bu içerik seçili profilin sürümünü ({mc}) desteklemiyor.",
    instance_settings: "Profil Ayarları",
    instance_name: "Profil Adı",
    launch_folder_label: "Başlatma Klasörü",
    launch_folder_placeholder: "Varsayılan izole klasör (.tblauncher/instances/...)",
    browse_btn: "Gözat...",
    preset_isolated: "İzole Klasör",
    preset_minecraft: ".minecraft Kullan",
    allocated_ram: "Ayrılan RAM",
    jvm_args: "JVM Argümanları",
    win_width: "Genişlik",
    win_height: "Yükseklik",
    save_changes: "Kaydet",
    open_folder: "Klasörü Aç",
    delete_instance: "Profili Sil",
    installed_mods: "Yüklü Modlar",
    add_from_modrinth: "+ Modrinth'ten Ekle",
    refresh: "Yenile",
    accounts_title: "Hesaplar",
    accounts_subtitle: "Çevrimdışı veya Microsoft hesaplarını yönet ve tek tıkla geçiş yap.",
    add_offline_title: "Çevrimdışı Hesap",
    offline_desc: "LAN veya çevrimdışı oturum için oyuncu adı ekle.",
    offline_placeholder: "Oyuncu adı (3-16 karakter)...",
    create_offline: "Hesap Ekle",
    microsoft_title: "Microsoft Hesabı",
    microsoft_desc: "Resmi sunucular ve skin desteği için Microsoft oturumu aç.",
    add_microsoft: "+ Microsoft ile Giriş",
    saved_accounts: "Kayıtlı Hesaplar",
    live_console: "Oyun Konsolu",
    copy_logs: "Kopyala",
    clear_logs: "Temizle",
    kill_game: "Oyunu Durdur",
    general_settings: "Ayarlar",
    settings_subtitle: "Başlatma davranışı, veri klasörü, görünüm ve indirme ayarları.",
    behavior_card_title: "Başlatma & Klasör",
    launch_behavior_label: "Oyun Başladığında Launcher",
    lb_keep_open: "Açık Kalsın",
    lb_hide_restore: "Gizlensin (Kapanınca Geri Açılsın)",
    lb_close: "Tamamen Kapansın",
    data_dir_label: "Veri Klasörü (.tblauncher)",
    default_ram_label: "Varsayılan RAM",
    appearance_card_title: "Görünüm, Dil & İndirme",
    language_label: "Dil / Language",
    theme_label: "Tema / Theme",
    theme_ocean: "Okyanus (Ocean)",
    theme_night: "Gece (Night)",
    theme_lava: "Lav (Lava)",
    anim_mode_label: "Arayüz & Arka Plan Animasyonu",
    anim_full: "Akıcı (Tam Animasyon)",
    anim_subtle: "Dengeli (Önerilen)",
    anim_static: "Durgun (Maks. Performans)",
    concurrency_label: "Paralel İndirme Sayısı",
    show_snapshots: "Snapshot sürümlerini göster",
    save_settings: "Ayarları Kaydet",
    azure_title: "Microsoft OAuth Client ID",
    azure_desc: "Microsoft girişi için kendi Azure (Microsoft Entra) Uygulama Kimliğinizi girebilirsiniz.",
    azure_step1: "portal.azure.com → App registrations → New registration açın.",
    azure_step2: '"Personal Microsoft accounts only" seçin ve Public client flows\'u aktif edin.',
    azure_step3: "Application (client) ID değerini yukarıya yapıştırıp kaydedin.",
    java_runtimes_title: "Algılanan Java Sürümleri",
    create_instance_title: "Yeni Profil Oluştur",
    mod_loader: "Mod Loader",
    mc_version: "Minecraft Sürümü",
    loader_version: "Loader Sürümü",
    channel_label: "Kanal",
    all_option: "Tümü",
    create_btn: "Oluştur",
    ms_login_title: "Microsoft Hesabı ile Giriş",
    ms_login_instructions: "Aşağıdaki kodu kopyalayın ve açılan Microsoft doğrulama sayfasına girin:",
    copy_code: "Kodu Kopyala",
    open_browser: "Tarayıcıda Aç",
    ms_waiting: "Microsoft doğrulaması bekleniyor...",
    no_mods: "Bu profilin mods klasöründe henüz mod yok.",
    active_badge: "Aktif",
    switch_btn: "Seç",
    remove_btn: "Kaldır",
    ms_badge: "Microsoft",
    offline_badge: "Çevrimdışı",
    isolated_label: "İzole Klasör",
    select_btn: "Seç",
    manage_btn: "Düzenle",
    no_java_detected: "Yerel Java algılanmadı — başlatmada otomatik indirilir.",
    detecting_java: "Java sürümleri taranıyor...",
    loader_init: "Okyanus arayüzü hazırlanıyor...",
    loader_sync: "Profiller ve hesaplar yükleniyor...",
    loader_ready: "Hazır!",
    launching_prep: "BAŞLATILIYOR",
    launching_prep_detail: "Oyun dosyaları ve oturum kontrol ediliyor...",
    discord_safe_label: "Discord & Ekran Paylaşımı Uyumluluğu (Sıfır Takılma / Siyah Ekran Koruması)",
    page_prev: "‹ Önceki",
    page_next: "Sonraki ›",
    page_label: "Sayfa",
    results_label: "sonuç",
    no_modrinth_results: "Sonuç bulunamadı.",
    update_all_mods: "Tümünü Güncelle",
    updating_mods: "Güncelleniyor...",
    mods_up_to_date: "Tüm modlar güncel ✓",
    skin_studio_title: "3D Skin Yöneticisi",
    skin_studio_hint: "Modeli fareyle sürükleyerek 360° döndürün.",
    upload_skin_btn: "PNG Skin Seç & Uygula",
    toggle_walk_btn: "Yürüyüş",
    discord_rpc_label: "Discord Rich Presence (Oynadığın profili Discord durumunda göster)",
    updater_card_title: "Discord RPC & Otomatik Güncelleyici",
    discord_appid_label: "Discord Application ID (İsteğe Bağlı)",
    update_repo_label: "GitHub Güncelleme Deposu (kullanici/repo)",
    check_update_btn: "Güncelleme Kontrol Et",
    view_full_console: "Tam Konsolu Aç",
    crash_fix_ram: "RAM'i Artır",
    crash_fix_install_mod: "Eksik Modu Kur",
    crash_fix_open_mods: "Modları Düzenle",
    crash_fix_disable_mod: "Şu Modu Devre Dışı Bırak",
    mod_disabled_toast: "devre dışı bırakıldı ✓",
    upload_mclogs_btn: "mclo.gs'ye Yükle",
    uploading_mclogs: "Yükleniyor...",
    mclogs_empty: "Yüklenecek log bulunamadı.",
    mclogs_copied: "mclo.gs bağlantısı kopyalandı ✓",
    mclogs_uploaded_label: "Paylaşım Bağlantısı:",
    console_search_placeholder: "Loglarda ara...",
    crash_upload_mclogs: "mclo.gs'ye Yükle & Kopyala",
    drop_install_title: "Bırak ve Kur",
    drop_install_desc: "Mod (.jar), Shader / Kaynak Paketi (.zip) veya Skin (.png)",
    drop_target_prefix: "Hedef:",
    drop_kind_mod: "Mod",
    drop_kind_shader: "Shader",
    drop_kind_resourcepack: "Kaynak Paketi",
    drop_kind_skin: "Skin",
    drop_installed_suffix: "kuruldu ✓",
    drop_skin_applied: "Skin uygulandı ✓",
  },
  en: {
    nav_group_main: "MENU",
    nav_group_system: "SYSTEM",
    nav_play: "Play",
    nav_modrinth: "Modrinth",
    nav_instances: "Installations",
    nav_accounts: "Accounts",
    nav_console: "Console",
    nav_settings: "Settings",
    no_account: "No Account Selected",
    click_to_signin: "Sign in",
    selected_profile_label: "SELECTED PROFILE",
    hero_ready: "Ready to launch.",
    hero_running: "Minecraft is running...",
    play_now: "PLAY",
    stop_game: "STOP",
    new_instance: "+ New Profile",
    your_instances: "Profiles",
    instances_hint: "Set Minecraft version and launch folder per profile.",
    instances_subtitle: "Configure game directory, RAM allocation, and installed mods.",
    mods: "Mods",
    shaders: "Shaders",
    resourcepacks: "Resource Packs",
    target_instance: "Target Profile:",
    modrinth_subtitle: "Filter by version & loader and install directly to a profile.",
    search_modrinth: "Search Modrinth (Sodium, Iris, Fabric API)...",
    cat_all: "All Categories",
    sort_downloads: "Most Downloaded",
    sort_relevance: "Relevance",
    sort_updated: "Recently Updated",
    sort_follows: "Most Followed",
    search_btn: "Search",
    choose_version_btn: "Versions",
    install_btn: "Install",
    installing_btn: "Installing...",
    installed_btn: "Installed ✓",
    incompatible_version_badge: "Incompatible",
    max_ver_short: "Max",
    mv_unsupported_notice: "This project does not support your selected profile's version ({mc}). Highest actually supported version: {max}.",
    mv_unsupported_notice_none: "This project does not support your selected profile's version ({mc}).",
    instance_settings: "Profile Settings",
    instance_name: "Profile Name",
    launch_folder_label: "Game Directory",
    launch_folder_placeholder: "Default isolated folder (.tblauncher/instances/...)",
    browse_btn: "Browse...",
    preset_isolated: "Isolated Folder",
    preset_minecraft: "Use .minecraft",
    allocated_ram: "Allocated RAM",
    jvm_args: "JVM Arguments",
    win_width: "Width",
    win_height: "Height",
    save_changes: "Save Changes",
    open_folder: "Open Folder",
    delete_instance: "Delete Profile",
    installed_mods: "Installed Mods",
    add_from_modrinth: "+ Add from Modrinth",
    refresh: "Refresh",
    accounts_title: "Accounts",
    accounts_subtitle: "Manage offline and Microsoft accounts and switch anytime.",
    add_offline_title: "Offline Account",
    offline_desc: "Enter a username for offline or LAN play.",
    offline_placeholder: "Player name (3-16 chars)...",
    create_offline: "Add Account",
    microsoft_title: "Microsoft Account",
    microsoft_desc: "Sign in with Microsoft for official servers and skins.",
    add_microsoft: "+ Sign in with Microsoft",
    saved_accounts: "Saved Accounts",
    live_console: "Game Console",
    copy_logs: "Copy",
    clear_logs: "Clear",
    kill_game: "Stop Game",
    general_settings: "Settings",
    settings_subtitle: "Launch behavior, data directory, UI transitions, and downloads.",
    behavior_card_title: "Launch & Directory",
    launch_behavior_label: "When Game Starts",
    lb_keep_open: "Keep Launcher Open",
    lb_hide_restore: "Hide Launcher (Restore on Exit)",
    lb_close: "Close Launcher",
    data_dir_label: "Data Folder (.tblauncher)",
    default_ram_label: "Default RAM",
    appearance_card_title: "Appearance, Language & Downloads",
    language_label: "Language / Dil",
    theme_label: "Theme / Tema",
    theme_ocean: "Ocean",
    theme_night: "Night",
    theme_lava: "Lava",
    anim_mode_label: "UI & Background Animation",
    anim_full: "Smooth (Full Animation)",
    anim_subtle: "Balanced (Recommended)",
    anim_static: "Static (Max Performance)",
    concurrency_label: "Concurrent Downloads",
    show_snapshots: "Show snapshot versions",
    save_settings: "Save Settings",
    azure_title: "Microsoft OAuth Client ID",
    azure_desc: "Optional Azure (Microsoft Entra) App Client ID for Microsoft login.",
    azure_step1: "Open portal.azure.com → App registrations → New registration.",
    azure_step2: 'Select "Personal Microsoft accounts only" and enable Public client flows.',
    azure_step3: "Paste the Application (client) ID above and save.",
    java_runtimes_title: "Detected Java Runtimes",
    create_instance_title: "Create New Profile",
    mod_loader: "Mod Loader",
    mc_version: "Minecraft Version",
    loader_version: "Loader Version",
    channel_label: "Channel",
    all_option: "All",
    create_btn: "Create",
    ms_login_title: "Sign in with Microsoft",
    ms_login_instructions: "Copy the code below and enter it on the Microsoft verification page:",
    copy_code: "Copy Code",
    open_browser: "Open Browser",
    ms_waiting: "Waiting for Microsoft verification...",
    no_mods: "No mods in this profile yet.",
    active_badge: "Active",
    switch_btn: "Select",
    remove_btn: "Remove",
    ms_badge: "Microsoft",
    offline_badge: "Offline",
    isolated_label: "Isolated Folder",
    select_btn: "Select",
    manage_btn: "Edit",
    no_java_detected: "No local Java detected — downloaded automatically on launch.",
    detecting_java: "Scanning Java runtimes...",
    loader_init: "Initializing ocean interface...",
    loader_sync: "Loading profiles and accounts...",
    loader_ready: "Ready!",
    launching_prep: "LAUNCHING",
    launching_prep_detail: "Checking game files and session...",
    discord_safe_label: "Discord & Screen Share Compatibility (Zero Stutter / Capture Safe)",
    page_prev: "‹ Prev",
    page_next: "Next ›",
    page_label: "Page",
    results_label: "results",
    no_modrinth_results: "No results found.",
    update_all_mods: "Update All",
    updating_mods: "Updating...",
    mods_up_to_date: "All mods are up to date ✓",
    skin_studio_title: "3D Skin Studio",
    skin_studio_hint: "Drag with mouse to rotate 360°.",
    upload_skin_btn: "Choose & Apply PNG Skin",
    toggle_walk_btn: "Walk",
    discord_rpc_label: "Discord Rich Presence (Show active profile on Discord)",
    updater_card_title: "Discord RPC & Auto Updater",
    discord_appid_label: "Discord Application ID (Optional)",
    update_repo_label: "GitHub Update Repo (owner/repo)",
    check_update_btn: "Check Updates",
    view_full_console: "Open Full Console",
    crash_fix_ram: "Increase RAM",
    crash_fix_install_mod: "Install Missing Mod",
    crash_fix_open_mods: "Manage Mods",
    crash_fix_disable_mod: "Disable Mod",
    mod_disabled_toast: "disabled ✓",
    upload_mclogs_btn: "Upload to mclo.gs",
    uploading_mclogs: "Uploading...",
    mclogs_empty: "No logs available to upload.",
    mclogs_copied: "mclo.gs link copied ✓",
    mclogs_uploaded_label: "Shareable Link:",
    console_search_placeholder: "Search logs...",
    crash_upload_mclogs: "Upload to mclo.gs & Copy",
    drop_install_title: "Drop to Install",
    drop_install_desc: "Mod (.jar), Shader / Resource Pack (.zip) or Skin (.png)",
    drop_target_prefix: "Target:",
    drop_kind_mod: "Mod",
    drop_kind_shader: "Shader",
    drop_kind_resourcepack: "Resource Pack",
    drop_kind_skin: "Skin",
    drop_installed_suffix: "installed ✓",
    drop_skin_applied: "Skin applied ✓",
  },
};

const FOLDER_SVG = `<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1.75 4.25c0-.69.56-1.25 1.25-1.25h3.1l1.3 1.5H13c.69 0 1.25.56 1.25 1.25v6c0 .69-.56 1.25-1.25 1.25H3c-.69 0-1.25-.56-1.25-1.25z"/></svg>`;
const MANAGE_ICON_SVG = `<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="2.5" y1="4.5" x2="13.5" y2="4.5"/><line x1="2.5" y1="8" x2="13.5" y2="8"/><line x1="2.5" y1="11.5" x2="13.5" y2="11.5"/><circle cx="5.5" cy="4.5" r="1.4" fill="var(--bg-base)"/><circle cx="10.5" cy="8" r="1.4" fill="var(--bg-base)"/><circle cx="6.5" cy="11.5" r="1.4" fill="var(--bg-base)"/></svg>`;
const PLAY_ICON_SVG = `<svg viewBox="0 0 18 18" width="16" height="16" fill="currentColor"><polygon points="4.5,3 15,9 4.5,15"/></svg>`;
const STOP_ICON_SVG = `<svg viewBox="0 0 18 18" width="15" height="15" fill="currentColor"><rect x="4" y="4" width="10" height="10" rx="1.8"/></svg>`;

const state = {
  lang: "tr",
  settings: null,
  systemInfo: null,
  instances: [],
  selectedInstanceId: null,
  accounts: [],
  mcVersions: [],
  mcVersionsLoaded: false,
  mcVersionsSnapshotFlag: false,
  modrinthLoaded: false,
  runtimesLoaded: false,
  gameRunning: false,
  launchPreparing: false,
  storeProjectType: "mod",
  storePage: 1,
  storePageSize: 24,
  storeTotalHits: 0,
  deviceChallenge: null,
  activeModProject: null,
  activeModVersions: [],
  modUpdatesByFile: {},
  latestLauncherUpdate: null,
  lastCrashReport: null,
};

// --- IPC Bridge ---
if (!window.ipc && window.chrome?.webview) {
  window.ipc = {
    postMessage: (msg) => window.chrome.webview.postMessage(msg),
  };
}

const pendingIpc = new Map();
let nextIpcId = 1;
let modrinthReqSeq = 0;

window.__veraxResolve = (id, ok, payload) => {
  const entry = pendingIpc.get(id);
  if (!entry) return;
  pendingIpc.delete(id);
  if (ok) entry.resolve(payload);
  else entry.reject(new Error(typeof payload === "string" ? payload : JSON.stringify(payload)));
};

window.veraxInvoke = (cmd, payload = {}) => {
  const id = nextIpcId++;
  return new Promise((resolve, reject) => {
    if (!window.ipc || typeof window.ipc.postMessage !== "function") {
      reject(new Error("IPC bridge is not available"));
      return;
    }
    pendingIpc.set(id, { resolve, reject });
    window.ipc.postMessage(JSON.stringify({ id, cmd, payload }));
  });
};

// --- Batched Console Flushing, Level Classification & Live Filtering ---
const pendingConsoleLogs = [];
const consoleEntries = [];
const CONSOLE_MAX_ENTRIES = 1500;
const consoleFilter = {
  level: "all",
  query: "",
};
const consoleCounts = {
  all: 0,
  info: 0,
  warn: 0,
  error: 0,
};
let consoleFlushScheduled = false;

const LOG_ERROR_RE = /(\[(?:[^\]/]+\/)?(?:ERROR|FATAL|SEVERE)\b|\b(?:ERROR|FATAL|SEVERE)\b|Exception\b|Error:|Caused by:|\bat\s+[\w.$]+\([^)]*\))/i;
const LOG_WARN_RE = /(\[(?:[^\]/]+\/)?WARN(?:ING)?\b|\bWARN(?:ING)?\b)/i;

function classifyLogLine(stream, line) {
  const txt = String(line || "");
  if (stream === "stderr" || LOG_ERROR_RE.test(txt)) return "error";
  if (LOG_WARN_RE.test(txt)) return "warn";
  return "info";
}

function matchesConsoleFilter(entry) {
  if (consoleFilter.level !== "all" && entry.level !== consoleFilter.level) return false;
  if (consoleFilter.query) {
    return entry.lineLower.includes(consoleFilter.query);
  }
  return true;
}

function createConsoleLineNode(entry) {
  const div = document.createElement("div");
  const isLauncherInfo = entry.level === "info" && (entry.stream === "info" || entry.line.includes("[TBLauncher]"));
  div.className = `log-line log-level-${entry.level}${isLauncherInfo ? " log-info" : ""}`;
  div.textContent = entry.line;
  return div;
}

function updateConsoleFilterCounts() {
  const elAll = document.getElementById("console-count-all");
  const elInfo = document.getElementById("console-count-info");
  const elWarn = document.getElementById("console-count-warn");
  const elError = document.getElementById("console-count-error");
  if (elAll) elAll.textContent = String(consoleCounts.all);
  if (elInfo) elInfo.textContent = String(consoleCounts.info);
  if (elWarn) elWarn.textContent = String(consoleCounts.warn);
  if (elError) elError.textContent = String(consoleCounts.error);
}

function renderFilteredConsole() {
  const out = document.getElementById("console-output");
  if (!out) return;
  const frag = document.createDocumentFragment();
  for (let i = 0; i < consoleEntries.length; i++) {
    const entry = consoleEntries[i];
    if (matchesConsoleFilter(entry)) {
      frag.appendChild(createConsoleLineNode(entry));
    }
  }
  out.innerHTML = "";
  out.appendChild(frag);
  out.scrollTop = out.scrollHeight;
}

function queueConsoleLine(stream, line) {
  pendingConsoleLogs.push({ stream, line });
  if (!consoleFlushScheduled) {
    consoleFlushScheduled = true;
    requestAnimationFrame(flushConsoleLogs);
  }
}

function flushConsoleLogs() {
  consoleFlushScheduled = false;
  if (pendingConsoleLogs.length === 0) return;

  const out = document.getElementById("console-output");
  const nearBottom = out ? out.scrollHeight - out.scrollTop - out.clientHeight < 64 : false;
  const frag = document.createDocumentFragment();
  let appended = 0;

  for (let i = 0; i < pendingConsoleLogs.length; i++) {
    const item = pendingConsoleLogs[i];
    const lineStr = String(item.line ?? "");
    const level = classifyLogLine(item.stream, lineStr);
    const entry = {
      stream: item.stream || "stdout",
      line: lineStr,
      lineLower: lineStr.toLowerCase(),
      level,
    };
    consoleEntries.push(entry);
    consoleCounts.all += 1;
    consoleCounts[level] += 1;

    if (out && matchesConsoleFilter(entry)) {
      frag.appendChild(createConsoleLineNode(entry));
      appended += 1;
    }
  }
  pendingConsoleLogs.length = 0;

  while (consoleEntries.length > CONSOLE_MAX_ENTRIES) {
    const dropped = consoleEntries.shift();
    if (dropped) {
      consoleCounts.all = Math.max(0, consoleCounts.all - 1);
      consoleCounts[dropped.level] = Math.max(0, consoleCounts[dropped.level] - 1);
    }
  }

  updateConsoleFilterCounts();

  if (out && appended > 0) {
    out.appendChild(frag);
    while (out.childElementCount > CONSOLE_MAX_ENTRIES) {
      out.removeChild(out.firstChild);
    }
    if (nearBottom) {
      out.scrollTop = out.scrollHeight;
    }
  }
}

window.__veraxEvent = (event, data) => {
  if (event === "download_progress") {
    const card = document.getElementById("launch-progress-card");
    card.classList.remove("hidden");
    document.getElementById("progress-stage-label").textContent = (data.stage || "").toUpperCase();
    document.getElementById("progress-percent-label").textContent = `${Math.round(data.percent || 0)}%`;
    document.getElementById("progress-fill").style.width = `${Math.min(100, Math.max(0, data.percent || 0))}%`;
    document.getElementById("progress-detail-label").textContent = data.message || "";
  } else if (event === "game_log_batch" && Array.isArray(data)) {
    for (let i = 0; i < data.length; i++) {
      pendingConsoleLogs.push(data[i]);
    }
    if (!consoleFlushScheduled) {
      consoleFlushScheduled = true;
      requestAnimationFrame(flushConsoleLogs);
    }
  } else if (event === "game_log") {
    queueConsoleLine(data.stream, data.line);
  } else if (event === "game_state") {
    state.launchPreparing = false;
    state.gameRunning = !!data.running;
    document.body.classList.toggle("game-running", state.gameRunning);
    document.getElementById("btn-launch")?.classList.remove("preparing");
    updatePlayButtonState();
    updateOceanAnimationMode();
    if (!state.gameRunning) {
      document.getElementById("launch-progress-card").classList.add("hidden");
      refreshInstances();
      if (data.crash_report) {
        openCrashReportModal(data.crash_report);
      }
    }
  } else if (event === "window_focus") {
    oceanState.windowFocused = !!data?.focused;
    updateOceanAnimationMode();
  } else if (event === "auth_complete") {
    document.getElementById("modal-ms-auth").classList.add("hidden");
    if (data.ok) {
      toast(`${data.username} ✓`);
      refreshAccounts();
    } else if (data.error) {
      toast(data.error, true);
    }
  }
};

function t(key) {
  return (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;
}

function applyTranslations() {
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const k = el.getAttribute("data-i18n");
    if (k) el.textContent = t(k);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const k = el.getAttribute("data-i18n-placeholder");
    if (k) el.setAttribute("placeholder", t(k));
  });
  document.getElementById("btn-lang-toggle").textContent = state.lang.toUpperCase();
  syncAllCustomSelects();
}

function toast(msg, isError = false) {
  const box = document.getElementById("toast-container");
  const item = document.createElement("div");
  item.className = `toast ${isError ? "error" : ""}`;
  item.textContent = msg;
  box.appendChild(item);
  setTimeout(() => item.remove(), 4200);
}

const VALID_THEMES = ["ocean", "night", "lava"];

function normalizeTheme(raw) {
  const val = String(raw || "").trim().toLowerCase();
  return VALID_THEMES.includes(val) ? val : "ocean";
}

function getActiveTheme() {
  return normalizeTheme(state.settings?.theme || document.body?.dataset?.theme || "ocean");
}

// --- Minecraft Update Aquatic 2D Pixel-Art Underwater Sea, Plants & Dolphins ---
const oceanState = {
  canvas: null,
  ctx: null,
  width: 0,
  height: 0,
  dpr: 1,
  rafId: null,
  lastDrawMs: 0,
  simTime: 0,
  lastTickMs: 0,
  windowFocused: true,
  mouseX: 0,
  mouseY: 0,
  targetMouseX: 0,
  targetMouseY: 0,
  sprites: null,
  sunbeams: [],
  terrainCols: [],
  backCols: [],
  kelps: [],
  flora: [],
  bubbleCols: [],
  dolphins: [],
  tridents: [],
  tridentParticles: [],
};

const nightState = {
  sprites: null,
  stars: [],
  clouds: [],
  hillCols: [],
  mountainCols: [],
  trees: [],
  lanterns: [],
  flora: [],
  fireflies: [],
  phantoms: [],
  shootingStars: [],
  nextStarTimer: 2.2,
  moonBats: [],
  batSpawnCooldown: 0,
  enderPearls: [],
  endermen: [],
  groundMobs: [],
  enderParticles: [],
};

const lavaState = {
  sprites: null,
  terrainCols: [],
  backRidgeCols: [],
  basaltPillars: [],
  ceilingSpikes: [],
  lavaFalls: [],
  shroomlights: [],
  flora: [],
  striders: [],
  ghasts: [],
  bubbles: [],
  embers: [],
  fireballs: [],
  fireballParticles: [],
};

const PLAY_WIPE_ENTER_MS = 560;
const PLAY_WIPE_LEAVE_MS = 520;

const playBtnAnim = {
  btn: null,
  canvas: null,
  ctx: null,
  shine: null,
  hovering: false,
  canvasActive: false,
  revealProgress: 0,
  targetProgress: 0,
  lastAppliedProgress: -1,
  rafId: null,
  lastTs: 0,
  simT: 0,
  dolphinX: -12,
  striderX: 18,
  btnBats: [],
};

function applyTheme(themeName) {
  const theme = normalizeTheme(themeName);
  if (document.body) {
    document.body.dataset.theme = theme;
  }
  const pill = document.getElementById("btn-theme-pill");
  if (pill) {
    pill.textContent = theme.toUpperCase();
  }
  const select = document.getElementById("set-theme");
  if (select && select.value !== theme) {
    select.value = theme;
  }

  oceanState.tridents = [];
  oceanState.tridentParticles = [];
  nightState.moonBats = [];
  nightState.shootingStars = [];
  nightState.enderPearls = [];
  nightState.enderParticles = [];
  lavaState.fireballs = [];
  lavaState.fireballParticles = [];
  playBtnAnim.btnBats = [];

  if (playBtnAnim.targetProgress === 0 && playBtnAnim.revealProgress > 0) {
    resetPlayButtonAnimation();
  } else if (playBtnAnim.canvasActive && !state.gameRunning) {
    initPlayButtonThemeEntities(theme);
  }

  renderActiveThemeFrame(oceanState.simTime);
  if (playBtnAnim.canvasActive || playBtnAnim.revealProgress > 0) {
    playBtnAnim.lastAppliedProgress = -1;
    applyPlayButtonWipeVisuals();
  }
  drawPlayButtonFrame();
  updateOceanAnimationMode();
}

function isDiscordSafe() {
  return state.settings?.discord_safe_mode !== false;
}

function makePixelSprite(rows, palette) {
  const h = rows.length;
  const w = rows[0].length;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d");
  for (let y = 0; y < h; y++) {
    const row = rows[y];
    for (let x = 0; x < w; x++) {
      const ch = row[x];
      if (ch === "." || !palette[ch]) continue;
      g.fillStyle = palette[ch];
      g.fillRect(x, y, 1, 1);
    }
  }
  return c;
}

function buildMinecraftSprites() {
  if (oceanState.sprites) return oceanState.sprites;

  // 16x16 Underwater Sand block
  const sandRows = [
    "llmmllmmllmmllmm",
    "mllmmnnmmllmmnnm",
    "nmmllmmllmmllmmn",
    "mmddmmllmmddmmll",
    "llmmllnnllmmllmm",
    "mmllmmddmmllmmnn",
    "nnmmllmmllmmddmm",
    "llmmddmmnnmmllmm",
    "mmllmmllmmddmmll",
    "ddmmnnmmllmmllmm",
    "llmmllmmddmmnnmm",
    "mmddmmllmmllmmll",
    "llmmllnnmmddmmll",
    "mmllmmllmmllmmnn",
    "ddmmnnmmddmmllmm",
    "llmmllmmllmmddmm",
  ];
  const sandBlock = makePixelSprite(sandRows, {
    l: "#689291",
    m: "#537a7c",
    n: "#4a6f72",
    d: "#3e5f63",
  });

  // 16x16 Deep Ocean Stone / Prismarine base block
  const stoneRows = [
    "llmmddmmllmmddmm",
    "mmddmmnnmmddmmll",
    "ddmmllmmddmmnnmm",
    "mmnnmmddmmllmmdd",
    "llmmddmmllmmddmm",
    "mmllmmnnmmddmmll",
    "ddmmllmmddmmnnmm",
    "mmddmmllmmnnmmdd",
    "llmmnnmmddmmllmm",
    "mmddmmllmmnnmmdd",
    "ddmmllmmddmmllmm",
    "mmnnmmddmmllmmnn",
    "llmmddmmllmmddmm",
    "mmllmmnnmmddmmll",
    "ddmmddmmllmmnnmm",
    "mmnnmmllmmddmmdd",
  ];
  const stoneBlock = makePixelSprite(stoneRows, {
    l: "#224d68",
    m: "#193a50",
    n: "#143043",
    d: "#0f2434",
  });

  // 16x16 Glowing Minecraft Sea Lantern block
  const seaLantern = makePixelSprite(
    [
      "dddddddddddddddd",
      "dmmmmmmmmmmmmmmd",
      "dmlbbbbbbbbbbmld",
      "dmbccccccccccbmd",
      "dmbcggggggggcbmd",
      "dmbcgwwwwwwgcbmd",
      "dmbcgwwwwwwgcbmd",
      "dmbcgwwwwwwgcbmd",
      "dmbcgwwwwwwgcbmd",
      "dmbcgwwwwwwgcbmd",
      "dmbcgwwwwwwgcbmd",
      "dmbcggggggggcbmd",
      "dmbccccccccccbmd",
      "dmlbbbbbbbbbbmld",
      "dmmmmmmmmmmmmmmd",
      "dddddddddddddddd",
    ],
    {
      d: "#1d5462",
      m: "#2d7483",
      l: "#499fae",
      b: "#7be3ee",
      c: "#aef6fc",
      g: "#d9fcff",
      w: "#f4ffff",
    }
  );

  // 16x16 Minecraft Kelp stem & curled top
  const kelpStem = makePixelSprite(
    [
      "......dlll......",
      "......dll.......",
      "...llldmm.......",
      "..dllldmm.......",
      "......dmmdll....",
      "......dmmdlll...",
      "......dmm.......",
      "..lllldmm.......",
      ".dlllldmm.......",
      "......dmmdlll...",
      "......dmmdllll..",
      "......dmm.......",
      "...llldmm.......",
      "..dllldmm.......",
      "......dmmdll....",
      "......dmm.......",
    ],
    {
      d: "#104c3d",
      m: "#1b785f",
      l: "#2aa882",
    }
  );

  const kelpTop = makePixelSprite(
    [
      "................",
      "................",
      ".......llll.....",
      "......dllll.....",
      "......dmmd......",
      "...llldmm.......",
      "..dllldmmdll....",
      "......dmmdlll...",
      "......dmm.......",
      "..lllldmm.......",
      ".dlllldmm.......",
      "......dmmdlll...",
      "......dmmdll....",
      "......dmm.......",
      "......dmm.......",
      "......dmm.......",
    ],
    {
      d: "#125745",
      m: "#208c6e",
      l: "#39c297",
    }
  );

  // 16x16 Minecraft Seagrass variants
  const seagrassTall = makePixelSprite(
    [
      "....l.......l...",
      "...lm.......ml..",
      "...md..l....dm..",
      "..lmd..ml...dml.",
      "..mmd..md..lmmd.",
      "..dm..lmd..dmmd.",
      "..dm..mmd..dmm..",
      ".lmmd.dmm..dmm..",
      ".dmmd.dmm.lmmd..",
      ".dmm..dmm.dmmd..",
      ".dmm.lmmd.dmm...",
      ".dmm.dmmd.dmm...",
      ".dmm.dmm..dmm...",
      ".dmm.dmm..dmm...",
      ".dmm.dmm..dmm...",
      ".ddd.ddd..ddd...",
    ],
    {
      d: "#135947",
      m: "#1e876a",
      l: "#36b88f",
    }
  );

  const seagrassShort = makePixelSprite(
    [
      "................",
      "................",
      "................",
      "................",
      "................",
      "...l.......l....",
      "...ml.....lm....",
      "...md..l..dm....",
      "..lmd..ml.dml...",
      "..mmd.lmd.mmd...",
      "..dmm.mmd.dmm...",
      "..dmm.dmm.dmm...",
      ".lmmd.dmm.dmm...",
      ".dmm..dmm.dmm...",
      ".dmm..dmm.dmm...",
      ".ddd..ddd.ddd...",
    ],
    {
      d: "#135947",
      m: "#1e876a",
      l: "#36b88f",
    }
  );

  // 16x16 Minecraft Coral Fans (Tube / Brain / Horn)
  const coralTube = makePixelSprite(
    [
      "................",
      "....ll....ll....",
      "..llmmll.llmmll.",
      "..mmddmm.mmddmm.",
      "...mmmm...mmmm..",
      ".ll.mm.ll..mm.ll",
      ".mm.dd.mm..dd.mm",
      "..mm..mm..mm..mm",
      "...mmmmmm..mmmm.",
      "....ddddmmdddd..",
      ".....mmmmmmmm...",
      "......dddddd....",
      ".......mmmm.....",
      ".......dddd.....",
      "......dddddd....",
      "......dddddd....",
    ],
    { d: "#1d4ed8", m: "#3b82f6", l: "#60a5fa" }
  );

  const coralBrain = makePixelSprite(
    [
      "................",
      "................",
      "....llllll......",
      "..llmmmmmmll....",
      ".lmmddddddmml...",
      ".lmddlllllddml..",
      "lmdllmmmmmlddml.",
      "lmdlmmddmmlldml.",
      "lmdlmddddmlldml.",
      ".lmddlllllddml..",
      ".lmmddddddmml...",
      "..llmmmmmmll....",
      "....dddddd......",
      ".....mmmm.......",
      "....dddddd......",
      "....dddddd......",
    ],
    { d: "#9d174d", m: "#ec4899", l: "#f9a8d4" }
  );

  const coralHorn = makePixelSprite(
    [
      "................",
      "..ll........ll..",
      "..mm...ll...mm..",
      "..dd..lmml..dd..",
      "...mm.dmmd.mm...",
      ".ll.mm.mm.mm.ll.",
      ".mm..mmmmmm..mm.",
      "..mm..dddd..mm..",
      "...mmmmmmmmmm...",
      "....dddddddd....",
      ".....mmmmmm.....",
      "......dddd......",
      "......mmmm......",
      "......dddd......",
      ".....dddddd.....",
      ".....dddddd.....",
    ],
    { d: "#b45309", m: "#eab308", l: "#fde047" }
  );

  // 16x16 Glowing Sea Pickles
  const seaPickle = makePixelSprite(
    [
      "................",
      "................",
      "................",
      "................",
      "................",
      ".....gg.........",
      "....dddd........",
      "....dmmdd....gg.",
      "....dmldd...dddd",
      "....dmmdd...dmmd",
      "....dmldd...dmld",
      "....dmmdd...dmmd",
      "....dmldd...dmmd",
      "....dmmdd...dmmd",
      "....ddddd...dddd",
      "....ddddd...dddd",
    ],
    { d: "#1b5e46", m: "#2e8b66", l: "#4bb887", g: "#a5f3fc" }
  );

  // 8x8 Iconic Minecraft square hollow bubble
  const mcBubble = makePixelSprite(
    [
      ".bbbbbb.",
      "bww....b",
      "bww....b",
      "b......b",
      "b......b",
      "b......b",
      "b......b",
      ".bbbbbb.",
    ],
    { b: "#7dd3fc", w: "#ffffff" }
  );

  oceanState.sprites = {
    sandBlock,
    stoneBlock,
    seaLantern,
    kelpStem,
    kelpTop,
    seagrassTall,
    seagrassShort,
    coralTube,
    coralBrain,
    coralHorn,
    seaPickle,
    mcBubble,
  };
  return oceanState.sprites;
}

function seedOceanEntities() {
  buildMinecraftSprites();

  oceanState.sunbeams = [
    { xRatio: 0.25, topW: 56, botW: 190, speed: 0.28, phase: 0.2, alpha: 0.036 },
    { xRatio: 0.44, topW: 82, botW: 255, speed: 0.22, phase: 1.5, alpha: 0.055 },
    { xRatio: 0.61, topW: 96, botW: 295, speed: 0.25, phase: 2.7, alpha: 0.064 },
    { xRatio: 0.77, topW: 68, botW: 225, speed: 0.30, phase: 4.0, alpha: 0.048 },
    { xRatio: 0.90, topW: 48, botW: 170, speed: 0.26, phase: 5.1, alpha: 0.034 },
  ];

  // Stepped Minecraft block columns (up to 64 columns at 32px each = 2048px coverage)
  oceanState.backCols = [];
  oceanState.terrainCols = [];
  oceanState.kelps = [];
  oceanState.flora = [];
  oceanState.bubbleCols = [];

  for (let col = 0; col < 64; col++) {
    // Background reef terrace blocks (3..5 blocks high)
    const backH = 4 + Math.round(Math.sin(col * 0.42 + 0.5) * 0.9 + Math.cos(col * 0.19) * 0.6);
    oceanState.backCols.push(Math.max(3, Math.min(6, backH)));

    // Foreground stepped seabed (3..5 blocks high, stepping up on the right reef terrace)
    const rightBoost = col > 24 ? 1 : 0;
    const rawH = 3 + rightBoost + Math.round(Math.sin(col * 0.52 + 1.4) * 0.75);
    const heightBlocks = Math.max(3, Math.min(5, rawH));
    const isLantern = col === 11 || col === 27 || col === 36;
    oceanState.terrainCols.push({ heightBlocks, isLantern });

    // Place Minecraft underwater flora & kelp towers across visible columns
    if (col >= 7) {
      const mod = (col * 7 + 3) % 13;
      if (mod === 0 || mod === 4 || mod === 9) {
        const blocksTall = col > 22 ? 5 + (col % 4) : 4 + (col % 3);
        oceanState.kelps.push({
          col,
          blocksTall,
          swaySpeed: 1.55 + (col % 4) * 0.2,
          phase: col * 0.75,
        });
      } else if (mod === 2 || mod === 6 || mod === 11) {
        oceanState.flora.push({
          col,
          kind: mod === 2 ? "seagrassTall" : mod === 6 ? "seagrassShort" : "seaPickle",
          phase: col * 0.65,
        });
      } else if (mod === 1 || mod === 7 || mod === 10) {
        const kinds = ["coralTube", "coralBrain", "coralHorn"];
        oceanState.flora.push({
          col,
          kind: kinds[col % kinds.length],
          phase: col * 0.9,
        });
      }
    }

    // Occasional Minecraft vertical bubble column rising from seabed
    if (col === 13 || col === 24 || col === 32 || col === 39) {
      oceanState.bubbleCols.push({
        col,
        count: 6,
        speed: 0.11 + (col % 3) * 0.025,
        phase: col * 0.4,
      });
    }
  }

  // 5 Blocky Minecraft Dolphins swimming in 2 depth layers
  oceanState.dolphins = [
    {
      xRatio: 0.34,
      yRatio: 0.22,
      dir: 1,
      scale: 0.56,
      layer: 0,
      speedPx: 32,
      glideAmp: 10,
      glideFreq: 0.45,
      tailFreq: 4.0,
      phase: 0.5,
    },
    {
      xRatio: 0.27,
      yRatio: 0.27,
      dir: 1,
      scale: 0.44,
      layer: 0,
      speedPx: 31,
      glideAmp: 8,
      glideFreq: 0.45,
      tailFreq: 4.4,
      phase: 1.2,
    },
    {
      xRatio: 0.49,
      yRatio: 0.33,
      dir: 1,
      scale: 1.0,
      layer: 1,
      speedPx: 54,
      glideAmp: 16,
      glideFreq: 0.54,
      tailFreq: 4.8,
      phase: 0.0,
    },
    {
      xRatio: 0.37,
      yRatio: 0.40,
      dir: 1,
      scale: 0.74,
      layer: 1,
      speedPx: 53,
      glideAmp: 14,
      glideFreq: 0.54,
      tailFreq: 5.2,
      phase: 0.9,
    },
    {
      xRatio: 0.76,
      yRatio: 0.47,
      dir: -1,
      scale: 0.92,
      layer: 1,
      speedPx: 48,
      glideAmp: 15,
      glideFreq: 0.50,
      tailFreq: 4.6,
      phase: 2.4,
    },
  ];
}

function resizeOceanCanvas() {
  const canvas = oceanState.canvas;
  if (!canvas) return;
  const dpr = isDiscordSafe() ? 1.0 : Math.min(window.devicePixelRatio || 1, 1.5);
  const w = Math.max(1, window.innerWidth);
  const h = Math.max(1, window.innerHeight);
  const prevW = oceanState.width || w;
  oceanState.width = w;
  oceanState.height = h;
  oceanState.dpr = dpr;
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  if (oceanState.ctx) {
    oceanState.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    oceanState.ctx.imageSmoothingEnabled = false;
  }
  for (let i = 0; i < oceanState.dolphins.length; i++) {
    const d = oceanState.dolphins[i];
    if (typeof d.x !== "number") {
      d.x = d.xRatio * w;
    } else if (prevW > 0) {
      d.x = (d.x / prevW) * w;
    }
  }
  const movingLists = [
    nightState.phantoms,
    nightState.endermen,
    nightState.groundMobs,
    lavaState.striders,
    lavaState.ghasts,
  ];
  for (let m = 0; m < movingLists.length; m++) {
    const arr = movingLists[m];
    for (let i = 0; i < arr.length; i++) {
      const ent = arr[i];
      if (typeof ent.x === "number" && prevW > 0) {
        ent.x = (ent.x / prevW) * w;
      }
      if ("y" in ent && (arr === nightState.endermen || arr === nightState.groundMobs)) {
        ent.y = null;
      }
    }
  }
  renderActiveThemeFrame(oceanState.simTime);
  if (playBtnAnim.canvasActive || playBtnAnim.revealProgress > 0) {
    playBtnAnim.lastAppliedProgress = -1;
    applyPlayButtonWipeVisuals();
  }
  drawPlayButtonFrame();
}

function drawMinecraftDolphin(ctx, d, w, h, t, px, py) {
  const sp = oceanState.sprites;
  const dx = Math.round((typeof d.x === "number" ? d.x : d.xRatio * w) + px * (d.layer === 0 ? 0.3 : 0.7));
  const glideY = Math.sin(t * d.glideFreq + d.phase) * d.glideAmp;
  const dy = Math.round(d.yRatio * h + glideY + py * (d.layer === 0 ? 0.25 : 0.6));

  const glideSlope = (d.glideAmp * d.glideFreq * Math.cos(t * d.glideFreq + d.phase)) / Math.max(40, d.speedPx);
  const pitch = Math.max(-0.22, Math.min(0.22, glideSlope));
  const swimPhase = t * d.tailFreq + d.phase;
  const tailPitch = Math.sin(swimPhase) * 0.28;
  const flukePitch = Math.sin(swimPhase - 0.85) * 0.34;
  const paddlePitch = Math.sin(swimPhase - 0.5) * 0.14;

  // Pixel unit: 3px per Minecraft dolphin texel
  const u = 3;
  const fog = d.layer === 0;
  const cTop = fog ? "#1b588c" : "#6784a3";
  const cBody = fog ? "#174b78" : "#88a4c0";
  const cPatch = fog ? "#14426b" : "#7894b2";
  const cBelly = fog ? "#1e5c91" : "#c6daed";
  const cFin = fog ? "#123b61" : "#5e7a99";

  ctx.save();
  ctx.translate(dx, dy);
  ctx.scale(d.dir, 1);
  ctx.rotate(pitch);
  ctx.scale(d.scale, d.scale);
  if (fog) ctx.globalAlpha = 0.6;

  // 1. Far pectoral flipper (boxy angled block)
  ctx.save();
  ctx.translate(2 * u, 2.5 * u);
  ctx.rotate(0.42 - paddlePitch * 0.5);
  ctx.fillStyle = cFin;
  ctx.fillRect(-1 * u, 0, 4 * u, 2 * u);
  ctx.restore();

  // 2. Hinged blocky tail segment & tail fluke
  ctx.save();
  ctx.translate(-8 * u, 0);
  ctx.rotate(tailPitch);
  ctx.fillStyle = cBody;
  ctx.fillRect(-9 * u, -2 * u, 9 * u, 4 * u);
  ctx.fillStyle = cTop;
  ctx.fillRect(-9 * u, -2 * u, 9 * u, 1.2 * u);
  ctx.fillStyle = cBelly;
  ctx.fillRect(-9 * u, 1.1 * u, 9 * u, 0.9 * u);

  // Tail fluke hinged at rear of tail box
  ctx.save();
  ctx.translate(-9 * u, 0);
  ctx.rotate(flukePitch);
  ctx.fillStyle = cFin;
  ctx.fillRect(-5 * u, -4 * u, 4 * u, 3 * u);
  ctx.fillRect(-5 * u, 1 * u, 4 * u, 3 * u);
  ctx.fillRect(-3 * u, -1 * u, 3 * u, 2 * u);
  ctx.restore();
  ctx.restore();

  // 3. Stepped blocky Minecraft dorsal fin
  ctx.fillStyle = cFin;
  ctx.fillRect(-3 * u, -7.5 * u, 4 * u, 4 * u);
  ctx.fillStyle = cTop;
  ctx.fillRect(-4 * u, -8.5 * u, 2.5 * u, 2.2 * u);

  // 4. Main boxy Minecraft dolphin torso + flat vertical forehead
  ctx.fillStyle = cBody;
  ctx.fillRect(-8 * u, -3.5 * u, 18 * u, 7 * u);
  // Top shaded voxel band
  ctx.fillStyle = cTop;
  ctx.fillRect(-8 * u, -3.5 * u, 18 * u, 1.6 * u);
  // Subtle Minecraft pixel patches on flank
  ctx.fillStyle = cPatch;
  ctx.fillRect(-5 * u, -1.5 * u, 3 * u, 1.5 * u);
  ctx.fillRect(1 * u, -1 * u, 2 * u, 1.5 * u);
  // Light pale-blue ventral belly
  ctx.fillStyle = cBelly;
  ctx.fillRect(-8 * u, 1.8 * u, 18 * u, 1.7 * u);

  // 5. Protruding rectangular Minecraft snout (4x2.2 texels)
  ctx.fillStyle = cBody;
  ctx.fillRect(10 * u, 1.1 * u, 4 * u, 2.3 * u);
  ctx.fillStyle = cBelly;
  ctx.fillRect(10 * u, 2.4 * u, 4 * u, 1.0 * u);

  if (!fog) {
    // 2x1 dark pixel eye + subtle glint
    ctx.fillStyle = "#101c2b";
    ctx.fillRect(7 * u, 0.2 * u, 2 * u, 1.2 * u);
    ctx.fillStyle = "#e0f2fe";
    ctx.fillRect(8.1 * u, 0.2 * u, 0.9 * u, 0.7 * u);
  }

  // 6. Near pectoral flipper (hinged lower chest)
  ctx.save();
  ctx.translate(4 * u, 2.8 * u);
  ctx.rotate(0.48 + paddlePitch);
  ctx.fillStyle = cFin;
  ctx.fillRect(-1.5 * u, 0, 5 * u, 2.4 * u);
  ctx.fillStyle = cBelly;
  ctx.fillRect(-1.5 * u, 1.6 * u, 4.5 * u, 0.8 * u);
  ctx.restore();

  // 7. Trailing square Minecraft pixel bubbles behind tail fluke
  if (!fog && sp?.mcBubble) {
    for (let b = 0; b < 2; b++) {
      const bx = -20 * u - b * 14 - ((t * 18 + b * 7) % 12);
      const by = Math.round(Math.sin(t * 3 + b * 2.1 + d.phase) * 6);
      ctx.globalAlpha = 0.65 - b * 0.2;
      ctx.drawImage(sp.mcBubble, Math.round(bx), by - 4, 7 - b, 7 - b);
    }
  }

  ctx.restore();
}

function renderOceanFrame(t) {
  const ctx = oceanState.ctx;
  const w = oceanState.width;
  const h = oceanState.height;
  const sp = oceanState.sprites || buildMinecraftSprites();
  if (!ctx || w <= 0 || h <= 0) return;

  ctx.imageSmoothingEnabled = false;

  const px = oceanState.mouseX * 16;
  const py = oceanState.mouseY * 6;
  const BL = 32; // Minecraft 16x16 block rendered at 2x crisp pixel scale

  // 0. Opaque sunlit-to-abyssal Minecraft underwater background
  const waterGrad = ctx.createLinearGradient(0, 0, 0, h);
  waterGrad.addColorStop(0, "#0d4f82");
  waterGrad.addColorStop(0.16, "#093c69");
  waterGrad.addColorStop(0.50, "#062648");
  waterGrad.addColorStop(0.84, "#04162e");
  waterGrad.addColorStop(1, "#020b18");
  ctx.fillStyle = waterGrad;
  ctx.fillRect(0, 0, w, h);

  // 1. Stepped voxel-like upper water surface band (below 38px titlebar)
  const surfY = 50 + Math.round(py * 0.25);
  ctx.fillStyle = "rgba(18, 102, 156, 0.55)";
  const surfStep = 16;
  for (let x = 0; x < w + surfStep; x += surfStep) {
    const sy = surfY + Math.round(Math.sin(x * 0.02 + t * 1.6) * 3);
    ctx.fillRect(x, 0, surfStep, sy);
    ctx.fillStyle = "rgba(125, 211, 252, 0.34)";
    ctx.fillRect(x, sy - 2, surfStep, 2);
    ctx.fillStyle = "rgba(18, 102, 156, 0.55)";
  }

  // 2. Diagonal underwater sunlight beams
  for (let i = 0; i < oceanState.sunbeams.length; i++) {
    const sb = oceanState.sunbeams[i];
    const topX = sb.xRatio * w + Math.sin(t * sb.speed + sb.phase) * 24 + px * 0.3;
    const botX = topX + w * 0.14;
    const beamGrad = ctx.createLinearGradient(topX, 0, botX, h * 0.88);
    beamGrad.addColorStop(0, `rgba(125, 211, 252, ${(sb.alpha * 1.3).toFixed(3)})`);
    beamGrad.addColorStop(0.55, `rgba(56, 189, 248, ${(sb.alpha * 0.6).toFixed(3)})`);
    beamGrad.addColorStop(1, "rgba(14, 116, 144, 0)");
    ctx.fillStyle = beamGrad;
    ctx.beginPath();
    ctx.moveTo(topX - sb.topW * 0.5, 0);
    ctx.lineTo(topX + sb.topW * 0.5, 0);
    ctx.lineTo(botX + sb.botW * 0.5, h * 0.9);
    ctx.lineTo(botX - sb.botW * 0.5, h * 0.9);
    ctx.closePath();
    ctx.fill();
  }

  // 3. Distant silhouette Minecraft dolphins (layer 0)
  for (let i = 0; i < oceanState.dolphins.length; i++) {
    if (oceanState.dolphins[i].layer === 0) {
      drawMinecraftDolphin(ctx, oceanState.dolphins[i], w, h, t, px, py);
    }
  }

  // 4. Stepped distant reef terrace blocks (background fog silhouette)
  const backShift = Math.round(px * 0.3);
  const colCount = Math.ceil((w + BL * 2) / BL);
  ctx.fillStyle = "#051e39";
  for (let col = 0; col < colCount; col++) {
    const bh = oceanState.backCols[col % oceanState.backCols.length];
    const bx = col * BL - BL + backShift;
    const topY = h - bh * BL;
    ctx.fillRect(bx, topY, BL + 1, bh * BL + 8);
  }

  // 5. Mid-ground swimming Minecraft dolphins (layer 1)
  for (let i = 0; i < oceanState.dolphins.length; i++) {
    if (oceanState.dolphins[i].layer === 1) {
      drawMinecraftDolphin(ctx, oceanState.dolphins[i], w, h, t, px, py);
    }
  }

  // 6. Foreground stepped Minecraft Sand / Stone / Sea Lantern seabed
  const frontShift = Math.round(px * 0.7);
  for (let col = 0; col < colCount; col++) {
    const tc = oceanState.terrainCols[col % oceanState.terrainCols.length];
    const bx = col * BL - BL + frontShift;
    const topY = h - tc.heightBlocks * BL;

    if (tc.isLantern) {
      const glow = ctx.createRadialGradient(bx + BL * 0.5, topY + BL * 0.5, 4, bx + BL * 0.5, topY + BL * 0.5, 68);
      glow.addColorStop(0, "rgba(165, 243, 252, 0.28)");
      glow.addColorStop(1, "rgba(56, 189, 248, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(bx - 64, topY - 64, 160, 140);
      ctx.drawImage(sp.seaLantern, bx, topY, BL, BL);
    } else {
      ctx.drawImage(sp.sandBlock, bx, topY, BL, BL);
    }

    for (let row = 1; row < tc.heightBlocks; row++) {
      ctx.drawImage(sp.stoneBlock, bx, topY + row * BL, BL, BL);
    }
  }

  // 7. Stacked pixel-swaying Minecraft Kelp towers
  for (let i = 0; i < oceanState.kelps.length; i++) {
    const k = oceanState.kelps[i];
    if (k.col >= colCount) continue;
    const tc = oceanState.terrainCols[k.col % oceanState.terrainCols.length];
    const baseX = k.col * BL - BL + frontShift;
    const groundY = h - tc.heightBlocks * BL;
    for (let seg = 1; seg <= k.blocksTall; seg++) {
      const swayX = Math.round(Math.sin(t * k.swaySpeed + k.phase - seg * 0.55) * (seg * 0.9));
      const sprite = seg === k.blocksTall ? sp.kelpTop : sp.kelpStem;
      ctx.drawImage(sprite, baseX + swayX, groundY - seg * BL, BL, BL);
    }
  }

  // 8. Minecraft Seagrass, Coral Fans & Sea Pickles sitting atop seabed blocks
  for (let i = 0; i < oceanState.flora.length; i++) {
    const fl = oceanState.flora[i];
    if (fl.col >= colCount) continue;
    const tc = oceanState.terrainCols[fl.col % oceanState.terrainCols.length];
    const bx = fl.col * BL - BL + frontShift;
    const groundY = h - tc.heightBlocks * BL;
    const sway = fl.kind.startsWith("seagrass") ? Math.round(Math.sin(t * 2.1 + fl.phase) * 2) : 0;

    if (fl.kind === "seaPickle") {
      const pGlow = ctx.createRadialGradient(bx + BL * 0.5, groundY - 12, 2, bx + BL * 0.5, groundY - 12, 34);
      pGlow.addColorStop(0, "rgba(165, 243, 252, 0.22)");
      pGlow.addColorStop(1, "rgba(56, 189, 248, 0)");
      ctx.fillStyle = pGlow;
      ctx.fillRect(bx - 24, groundY - 46, 80, 64);
    }
    ctx.drawImage(sp[fl.kind], bx + sway, groundY - BL, BL, BL);
  }

  // 9. Square hollow Minecraft Bubble Columns rising from seabed blocks
  for (let i = 0; i < oceanState.bubbleCols.length; i++) {
    const bc = oceanState.bubbleCols[i];
    if (bc.col >= colCount) continue;
    const tc = oceanState.terrainCols[bc.col % oceanState.terrainCols.length];
    const colX = bc.col * BL - BL + frontShift + 12;
    const groundY = h - tc.heightBlocks * BL - 10;

    for (let b = 0; b < bc.count; b++) {
      const frac = ((t * bc.speed + b / bc.count + bc.phase) % 1 + 1) % 1;
      const by = Math.round(groundY - frac * (groundY - 64));
      const bx = Math.round(colX + Math.sin(t * 2.6 + b * 1.3 + bc.phase) * 5);
      const size = b % 2 === 0 ? 10 : 8;
      ctx.save();
      ctx.globalAlpha = Math.max(0.18, 0.85 - frac * 0.55);
      ctx.drawImage(sp.mcBubble, bx, by, size, size);
      ctx.restore();
    }
  }

  // 10. Thrown minecraft:trident projectiles & prismarine bubble trails
  for (let i = 0; i < oceanState.tridentParticles.length; i++) {
    const p = oceanState.tridentParticles[i];
    const alpha = Math.max(0, 1 - p.life / p.maxLife);
    ctx.save();
    ctx.globalAlpha = alpha * 0.85;
    if (p.kind === "bubble" && sp?.mcBubble) {
      ctx.drawImage(sp.mcBubble, Math.round(p.x - p.size * 0.5), Math.round(p.y - p.size * 0.5), p.size, p.size);
    } else {
      ctx.fillStyle = p.color;
      ctx.fillRect(Math.round(p.x - p.size * 0.5), Math.round(p.y - p.size * 0.5), p.size, p.size);
    }
    ctx.restore();
  }

  for (let i = 0; i < oceanState.tridents.length; i++) {
    drawMinecraftTrident(ctx, oceanState.tridents[i]);
  }
}

function drawMinecraftTrident(ctx, tr) {
  const u = 2;
  const shake = tr.shakeTimer > 0 ? Math.sin(tr.shakeTimer * 78) * 0.08 : 0;

  ctx.save();
  ctx.globalAlpha = tr.alpha;
  ctx.translate(Math.round(tr.x), Math.round(tr.y));
  ctx.rotate(tr.angle + shake);

  // Rear prismarine pommel & dark-teal shaft
  ctx.fillStyle = "#5eead4";
  ctx.fillRect(-23 * u, -1.5 * u, 2 * u, 3 * u);
  ctx.fillStyle = "#0f766e";
  ctx.fillRect(-21 * u, -1 * u, 27 * u, 2 * u);
  ctx.fillStyle = "#2dd4bf";
  ctx.fillRect(-20 * u, -1 * u, 25 * u, 0.9 * u);
  ctx.fillStyle = "#134e4a";
  ctx.fillRect(-13 * u, -1.2 * u, 2 * u, 2.4 * u);
  ctx.fillRect(-3 * u, -1.2 * u, 2 * u, 2.4 * u);

  // 3-prong prismarine fork guard
  ctx.fillStyle = "#0d9488";
  ctx.fillRect(5 * u, -5.5 * u, 3 * u, 11 * u);
  ctx.fillStyle = "#5eead4";
  ctx.fillRect(6 * u, -5.5 * u, 2 * u, 2 * u);
  ctx.fillRect(6 * u, -1.5 * u, 3 * u, 3 * u);
  ctx.fillRect(6 * u, 3.5 * u, 2 * u, 2 * u);

  // Gleaming aqua/white trident prongs
  ctx.fillStyle = "#99f6e4";
  ctx.fillRect(8 * u, -5.5 * u, 6.5 * u, 2 * u);
  ctx.fillRect(8 * u, 3.5 * u, 6.5 * u, 2 * u);
  ctx.fillRect(9 * u, -1.2 * u, 8.5 * u, 2.4 * u);

  ctx.fillStyle = "#f0fdfa";
  ctx.fillRect(10 * u, -5.5 * u, 3.5 * u, 1 * u);
  ctx.fillRect(10 * u, 4.5 * u, 3.5 * u, 1 * u);
  ctx.fillRect(11 * u, -0.8 * u, 6 * u, 1.1 * u);

  // Sharp prong tips
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(14 * u, -5 * u, 2 * u, 1 * u);
  ctx.fillRect(14 * u, 4 * u, 2 * u, 1 * u);
  ctx.fillRect(17 * u, -0.5 * u, 2.2 * u, 1.2 * u);

  ctx.restore();
}

function stepOceanTridents(dt, w, h) {
  const BL = 32;
  const frontShift = Math.round(oceanState.mouseX * 16 * 0.7);

  for (let i = oceanState.tridents.length - 1; i >= 0; i--) {
    const tr = oceanState.tridents[i];
    if (!tr.stuck) {
      tr.x += tr.vx * dt;
      tr.vy += tr.g * dt;
      tr.y += tr.vy * dt;
      tr.angle = Math.atan2(tr.vy, tr.vx);

      tr.trailAccum += dt;
      while (tr.trailAccum >= 0.025) {
        tr.trailAccum -= 0.025;
        const tailX = tr.x - Math.cos(tr.angle) * 28;
        const tailY = tr.y - Math.sin(tr.angle) * 28;
        oceanState.tridentParticles.push({
          x: tailX + (Math.random() - 0.5) * 6,
          y: tailY + (Math.random() - 0.5) * 6,
          vx: -tr.vx * 0.06 + (Math.random() - 0.5) * 20,
          vy: -18 - Math.random() * 24,
          size: Math.random() > 0.45 ? 6 : 4,
          kind: Math.random() > 0.4 ? "bubble" : "spark",
          color: Math.random() > 0.5 ? "#5eead4" : "#38bdf8",
          life: 0,
          maxLife: 0.45,
        });
      }

      if (tr.x < -140 || tr.x > w + 140 || tr.y < -160 || tr.y > h + 140) {
        oceanState.tridents.splice(i, 1);
        continue;
      }

      const col = Math.floor((tr.x - frontShift + BL) / BL);
      if (col >= 0 && oceanState.terrainCols.length > 0 && tr.vy > 0) {
        const tc = oceanState.terrainCols[col % oceanState.terrainCols.length];
        const seabedY = h - tc.heightBlocks * BL;
        if (tr.y >= seabedY + 6) {
          tr.stuck = true;
          tr.y = seabedY + 6;
          tr.stuckTimer = 0;
          tr.shakeTimer = 0.18;
          for (let p = 0; p < 7; p++) {
            oceanState.tridentParticles.push({
              x: tr.x + (Math.random() - 0.5) * 14,
              y: seabedY + 2,
              vx: (Math.random() - 0.5) * 80,
              vy: -35 - Math.random() * 65,
              size: p % 2 === 0 ? 6 : 4,
              kind: p % 2 === 0 ? "bubble" : "spark",
              color: p % 3 === 0 ? "#689291" : "#99f6e4",
              life: 0,
              maxLife: 0.55,
            });
          }
        }
      }
    } else {
      tr.stuckTimer += dt;
      tr.shakeTimer = Math.max(0, tr.shakeTimer - dt);
      tr.alpha = tr.stuckTimer > 1.7 ? Math.max(0, 1 - (tr.stuckTimer - 1.7) / 0.4) : 1;
      if (tr.stuckTimer >= 2.1) {
        oceanState.tridents.splice(i, 1);
      }
    }
  }

  for (let i = oceanState.tridentParticles.length - 1; i >= 0; i--) {
    const p = oceanState.tridentParticles[i];
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.life += dt;
    if (p.life >= p.maxLife) {
      oceanState.tridentParticles.splice(i, 1);
    }
  }
}

function spawnTridentToward(tx, ty) {
  if (getActiveTheme() !== "ocean" || state.gameRunning) return;
  const w = oceanState.width || window.innerWidth || 1280;
  const h = oceanState.height || window.innerHeight || 800;
  const startX = Math.round(226 + Math.max(200, w - 226) * 0.5);
  const startY = h - 78;

  const dx = tx - startX;
  const dy = ty - startY;
  const dist = Math.hypot(dx, dy);
  const flightT = Math.max(0.16, Math.min(0.95, dist / 880));
  const g = 300;
  const vx = dx / flightT;
  const vy = (dy - 0.5 * g * flightT * flightT) / flightT;

  if (oceanState.tridents.length >= 12) {
    oceanState.tridents.shift();
  }
  oceanState.tridents.push({
    x: startX,
    y: startY,
    vx,
    vy,
    g,
    angle: Math.atan2(vy, vx),
    stuck: false,
    stuckTimer: 0,
    shakeTimer: 0,
    alpha: 1,
    trailAccum: 0,
  });

  for (let i = 0; i < 6; i++) {
    const a = (Math.PI * 2 * i) / 6;
    oceanState.tridentParticles.push({
      x: tx,
      y: ty,
      vx: Math.cos(a) * 52,
      vy: Math.sin(a) * 52,
      size: 5,
      kind: i % 2 === 0 ? "bubble" : "spark",
      color: "#5eead4",
      life: 0,
      maxLife: 0.38,
    });
  }

  updateOceanAnimationMode();
}

// --- Minecraft Night Theme: Aurora, Moon, Phantoms, Lantern Woods & Bats ---
function buildNightSprites() {
  if (nightState.sprites) return nightState.sprites;

  // 16x16 Soft-rimmed Pixel-Art Minecraft Full Moon with Lunar Craters
  const moonSprite = makePixelSprite(
    [
      "rllllllllllllllr",
      "lwwwwwwllwwwwwwl",
      "lwwmmllwwllmmwwl",
      "lwmddmwwwwllmmwl",
      "lwwmmwwwwwwwwwwl",
      "lwwwwwwwwmmwwwwl",
      "lwwwwwwwmdmmwmml",
      "lwwmmwwwmmmmwwwl",
      "lwmddmwwwwwwwwwl",
      "lwmddmwwwwmmwwwl",
      "lwwmmwwwwmddmwwl",
      "lwwwwwwwwwmmwwwl",
      "lwwwmmwmwwwwwwwl",
      "lwwmdmmwwwwwwwwl",
      "lwwwwwwwwwwwwwwl",
      "rllllllllllllllr",
    ],
    {
      w: "#f8fafc",
      l: "#e2e8f0",
      r: "#cbd5e1",
      m: "#cbd5e1",
      d: "#94a3b8",
    }
  );

  // 16x16 Moonlit Overworld Grass Block
  const grassNight = makePixelSprite(
    [
      "llggggglggggllgg",
      "glgggggllggggggl",
      "ggggddgggggddggg",
      "ggddbbbbbbbbddgg",
      "dbbbbbbbddbbbbbd",
      "bbbbddbbbbbbddbb",
      "bbddbbbbddbbbbbb",
      "bbbbbbbbbbbbddbb",
      "bbddbbbbbbbbbbbb",
      "bbbbddbbbbddbbbb",
      "bbbbbbbbbbbbbbbb",
      "ddbbbbddbbbbddbb",
      "bbbbbbbbbbbbbbbb",
      "bbbbddbbbbbbbbbb",
      "bbddbbbbddbbbbdd",
      "bbbbbbbbbbbbbbbb",
    ],
    {
      g: "#1e5631",
      l: "#2d7a47",
      d: "#153e24",
      b: "#231a16",
    }
  );

  // 16x16 Deep Night Stone / Slate Block
  const stoneNight = makePixelSprite(
    [
      "llmmddmmllmmddmm",
      "mmddmmnnmmddmmll",
      "ddmmllmmddmmnnmm",
      "mmnnmmddmmllmmdd",
      "llmmddmmllmmddmm",
      "mmllmmnnmmddmmll",
      "ddmmllmmddmmnnmm",
      "mmddmmllmmnnmmdd",
      "llmmnnmmddmmllmm",
      "mmddmmllmmnnmmdd",
      "ddmmllmmddmmllmm",
      "mmnnmmddmmllmmnn",
      "llmmddmmllmmddmm",
      "mmllmmnnmmddmmll",
      "ddmmddmmllmmnnmm",
      "mmnnmmllmmddmmdd",
    ],
    {
      l: "#1f2538",
      m: "#171c2b",
      n: "#121623",
      d: "#0d101b",
    }
  );

  // 16x16 Oak Log Trunk
  const oakLog = makePixelSprite(
    [
      "dlmddmlddlmddmld",
      "dlmddmlddlmddmld",
      "dmlddmlddmlddmld",
      "dlmddmlddlmddmld",
      "dlmddmdddmlddmld",
      "dmlddmlddlmddmld",
      "dlmddmlddmlddmld",
      "dlmddmlddlmddmdd",
      "dmlddmlddlmddmld",
      "dlmddmlddmlddmld",
      "dlmddmlddlmddmld",
      "dmlddmdddlmddmld",
      "dlmddmlddmlddmld",
      "dlmddmlddlmddmld",
      "dmlddmlddlmddmld",
      "dlmddmlddmlddmld",
    ],
    {
      l: "#4a3325",
      m: "#3b281d",
      d: "#261811",
    }
  );

  // 16x16 Dithered Night Tree Foliage
  const leavesNight = makePixelSprite(
    [
      ".dml.lmd.dml.lm.",
      "dmllmmddmllmmddm",
      "mdd.dmllmmdd.mmd",
      "lmmddmllmdmllmm.",
      ".dmll.ddmllmmddm",
      "dmllmmddm.dmllmd",
      "mmddmllmmdd.lmmd",
      ".lmmdd.llmdmllmm",
      "dmllmmddmllmm.dm",
      "mdd.lmllmmddlmmd",
      "lmmddm.lmdmllmm.",
      ".dmllmmddmll.ddm",
      "dmll.mddmldmllmd",
      "mmddmllmmddmlmm.",
      ".lmmddmllmd.llmd",
      "..dm..dm..dd..d.",
    ],
    {
      l: "#1e5c45",
      m: "#144231",
      d: "#0c2b20",
    }
  );

  // 16x16 Hanging Minecraft Lantern
  const lanternSprite = makePixelSprite(
    [
      ".......ii.......",
      "......i..i......",
      ".......ii.......",
      ".....iiiiii.....",
      "....dddddddd....",
      "....doooooood...",
      "....doyyyyood...",
      "....doywwyood...",
      "....doywwyood...",
      "....doyyyyood...",
      "....doooooood...",
      "....dddddddd....",
      ".....iiiiii.....",
      "................",
      "................",
      "................",
    ],
    {
      i: "#475569",
      d: "#1e293b",
      o: "#f59e0b",
      y: "#fde047",
      w: "#fefce8",
    }
  );

  // 16x16 Night Tall Grass
  const tallGrassNight = makePixelSprite(
    [
      "................",
      "................",
      "....l.......l...",
      "...lm.......ml..",
      "...md..l....dm..",
      "..lmd..ml...dml.",
      "..mmd..md..lmmd.",
      "..dm..lmd..dmmd.",
      "..dm..mmd..dmm..",
      ".lmmd.dmm..dmm..",
      ".dmmd.dmm.lmmd..",
      ".dmm..dmm.dmmd..",
      ".dmm.lmmd.dmm...",
      ".dmm.dmmd.dmm...",
      ".dmm.dmm..dmm...",
      ".ddd.ddd..ddd...",
    ],
    {
      d: "#133a27",
      m: "#1e5638",
      l: "#2d7d52",
    }
  );

  // 16x16 Glowing Night Flower
  const glowFlower = makePixelSprite(
    [
      "................",
      "................",
      "................",
      ".....cc.........",
      "....cwwc........",
      "....cbbc........",
      ".....cc.....bb..",
      ".....gg....bwwb.",
      ".....gg.....bb..",
      "....lgg.....gg..",
      ".....ggl....gg..",
      ".....gg....lgg..",
      ".....gg.....gg..",
      ".....dg.....dg..",
      ".....dg.....dg..",
      ".....dd.....dd..",
    ],
    {
      c: "#60a5fa",
      b: "#a78bfa",
      w: "#eff6ff",
      g: "#1e5638",
      l: "#2d7d52",
      d: "#133a27",
    }
  );

  // 16x16 Authentic Minecraft Pixel-Art Ender Pearl
  const enderPearlSprite = makePixelSprite(
    [
      "................",
      ".....dddddd.....",
      "...ddbeeeebdd...",
      "..dbeetttteebd..",
      "..deetttttteed..",
      ".dbetttaaattted.",
      ".dettaacccaaeed.",
      ".dettaccccaaeed.",
      ".dettacccaaated.",
      ".deettaaaatteed.",
      ".dbeetttttteebd.",
      "..deetttttteed..",
      "..dbeeeeeeebbd..",
      "...ddbbbbbbdd...",
      ".....dddddd.....",
      "................",
    ],
    {
      d: "#072426",
      b: "#0b3d3b",
      e: "#0f5954",
      t: "#1d8a7e",
      a: "#5eead4",
      c: "#ccfbf1",
    }
  );

  nightState.sprites = {
    moonSprite,
    grassNight,
    stoneNight,
    oakLog,
    leavesNight,
    lanternSprite,
    tallGrassNight,
    glowFlower,
    enderPearlSprite,
  };
  return nightState.sprites;
}

function makeSeededRng(seedVal) {
  let s = seedVal >>> 0;
  return function nextRand() {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function seedNightEntities() {
  buildNightSprites();
  const rng = makeSeededRng(0x7e4a92c3);

  nightState.stars = [];
  const colors = ["#ffffff", "#e2e8f0", "#bfdbfe", "#c7d2fe", "#bae6fd", "#fef3c7"];

  // 1) Loose Milky Way / star-band clusters + organic sky scatter (zero lattice patterns)
  const clusters = [
    { cx: 0.24, cy: 0.14, rx: 0.16, ry: 0.08, count: 28 },
    { cx: 0.46, cy: 0.22, rx: 0.19, ry: 0.09, count: 32 },
    { cx: 0.64, cy: 0.30, rx: 0.16, ry: 0.08, count: 22 },
    { cx: 0.87, cy: 0.13, rx: 0.10, ry: 0.07, count: 14 },
  ];

  function pushOrganicStar(xRatio, yRatio, tierHint) {
    if (xRatio < 0.02 || xRatio > 0.985 || yRatio < 0.03 || yRatio > 0.63) return;
    // Keep a gentle clearing immediately inside the moon disk area so stars frame it naturally
    const dxMoon = xRatio - 0.75;
    const dyMoon = yRatio - 0.21;
    if (dxMoon * dxMoon + dyMoon * dyMoon < 0.0022 && rng() < 0.75) return;

    const roll = tierHint !== undefined ? tierHint : rng();
    const tier = roll > 0.94 ? "sparkle" : roll > 0.72 ? "med" : roll > 0.36 ? "small" : "dust";
    const size = tier === "sparkle" ? 3 : tier === "med" ? 2 : tier === "small" ? 2 : 1;
    const baseAlpha =
      tier === "sparkle"
        ? 0.65 + rng() * 0.3
        : tier === "med"
          ? 0.42 + rng() * 0.35
          : tier === "small"
            ? 0.25 + rng() * 0.32
            : 0.14 + rng() * 0.22;

    nightState.stars.push({
      xRatio,
      yRatio,
      size,
      tier,
      baseAlpha,
      twinkleAmp: tier === "dust" ? 0.08 + rng() * 0.12 : 0.18 + rng() * 0.38,
      twinkleSpeed: 0.65 + rng() * 2.6,
      phase: rng() * Math.PI * 2,
      color: colors[Math.floor(rng() * colors.length)],
      parallax: tier === "dust" ? 0.07 : tier === "sparkle" ? 0.16 : 0.11,
    });
  }

  for (let c = 0; c < clusters.length; c++) {
    const cl = clusters[c];
    for (let k = 0; k < cl.count; k++) {
      // Box-Muller-like soft bell distribution (sum of 2 uniforms - 1)
      const ox = (rng() + rng() - 1) * cl.rx;
      const oy = (rng() + rng() - 1) * cl.ry + ox * 0.22;
      pushOrganicStar(cl.cx + ox, cl.cy + oy, rng() * 0.96);
    }
  }

  // Wide irregular background starfield with vertical density falloff toward horizon
  for (let i = 0; i < 86; i++) {
    const rx = 0.02 + rng() * 0.96;
    const ry = 0.035 + Math.pow(rng(), 1.32) * 0.57;
    pushOrganicStar(rx, ry);
  }

  nightState.clouds = [
    { xRatio: 0.11, yRatio: 0.16, w: 156, h: 18, speed: 6.2, alpha: 0.085, tier: 1 },
    { xRatio: 0.44, yRatio: 0.11, w: 198, h: 22, speed: 8.8, alpha: 0.065, tier: 0 },
    { xRatio: 0.69, yRatio: 0.27, w: 162, h: 16, speed: 5.8, alpha: 0.075, tier: 1 },
    { xRatio: 0.89, yRatio: 0.15, w: 132, h: 16, speed: 7.4, alpha: 0.07, tier: 0 },
  ];

  nightState.hillCols = [];
  nightState.mountainCols = [];
  nightState.trees = [];
  nightState.lanterns = [];
  nightState.flora = [];

  for (let col = 0; col < 64; col++) {
    const mHeight = Math.max(
      4,
      Math.min(
        9,
        5 +
          Math.round(
            Math.sin(col * 0.23 + 0.4) * 2.1 +
              Math.cos(col * 0.13 - 0.6) * 1.3 +
              (rng() - 0.5) * 0.9
          )
      )
    );
    nightState.mountainCols.push(mHeight);

    const rightRise = col > 25 ? 1 : 0;
    const hBlocks = Math.max(
      2,
      Math.min(5, 2 + rightRise + Math.round(Math.sin(col * 0.41 + 1.0) * 0.85 + Math.cos(col * 0.19) * 0.45))
    );
    nightState.hillCols.push(hBlocks);

    if (col >= 8) {
      if (col === 12 || col === 27 || col === 38 || col === 50) {
        nightState.lanterns.push({ col });
      } else if (col === 10 || col === 16 || col === 22 || col === 31 || col === 35 || col === 43 || col === 47 || col === 55) {
        nightState.trees.push({
          col,
          height: 2 + Math.floor(rng() * 2),
          kind: rng() > 0.45 ? "spruce" : "oak",
        });
      } else if (rng() < 0.42) {
        nightState.flora.push({
          col,
          kind: rng() < 0.34 ? "glowFlower" : "tallGrassNight",
          phase: rng() * Math.PI * 2,
        });
      }
    }
  }

  nightState.phantoms = [
    { xRatio: 0.28, yRatio: 0.23, dir: 1, scale: 0.70, layer: 0, speedPx: 29, glideAmp: 10, glideFreq: 0.54, phase: 0.4 },
    { xRatio: 0.54, yRatio: 0.31, dir: 1, scale: 1.0, layer: 1, speedPx: 45, glideAmp: 14, glideFreq: 0.61, phase: 1.7 },
    { xRatio: 0.81, yRatio: 0.40, dir: -1, scale: 0.84, layer: 1, speedPx: 39, glideAmp: 12, glideFreq: 0.57, phase: 2.9 },
  ];

  nightState.fireflies = [];
  for (let i = 0; i < 24; i++) {
    nightState.fireflies.push({
      xRatio: 0.08 + rng() * 0.88,
      yRatio: 0.52 + rng() * 0.30,
      speed: 0.65 + rng() * 1.05,
      swayX: 10 + rng() * 14,
      swayY: 6 + rng() * 9,
      color: rng() < 0.28 ? "#93c5fd" : rng() < 0.5 ? "#a7f3d0" : "#fde68a",
      phase: rng() * Math.PI * 2,
    });
  }

  nightState.endermen = [
    {
      xRatio: 0.37,
      x: null,
      y: null,
      dir: 1,
      speedPx: 19,
      scale: 0.96,
      phase: 0.4,
      walkCycle: 0.4,
      isPaused: false,
      walkTimer: 5.4,
      pauseTimer: 0,
      teleportCooldown: 11.5,
      teleportFade: 1,
      particleTimer: 0.35,
      holdingBlock: false,
    },
    {
      xRatio: 0.64,
      x: null,
      y: null,
      dir: -1,
      speedPx: 16,
      scale: 1.04,
      phase: 2.1,
      walkCycle: 2.1,
      isPaused: false,
      walkTimer: 7.2,
      pauseTimer: 0,
      teleportCooldown: 16.5,
      teleportFade: 1,
      particleTimer: 0.62,
      holdingBlock: true,
    },
    {
      xRatio: 0.86,
      x: null,
      y: null,
      dir: -1,
      speedPx: 21,
      scale: 0.88,
      phase: 3.9,
      walkCycle: 3.9,
      isPaused: false,
      walkTimer: 4.1,
      pauseTimer: 0,
      teleportCooldown: 14.0,
      teleportFade: 1,
      particleTimer: 0.48,
      holdingBlock: false,
    },
  ];

  nightState.groundMobs = [
    {
      kind: "creeper",
      xRatio: 0.49,
      x: null,
      y: null,
      dir: 1,
      speedPx: 13.5,
      scale: 0.94,
      phase: 1.1,
      walkCycle: 1.1,
      isPaused: false,
      walkTimer: 6.2,
      pauseTimer: 0,
    },
    {
      kind: "creeper",
      xRatio: 0.76,
      x: null,
      y: null,
      dir: -1,
      speedPx: 11.5,
      scale: 0.86,
      phase: 3.4,
      walkCycle: 3.4,
      isPaused: false,
      walkTimer: 4.8,
      pauseTimer: 0,
    },
  ];
  nightState.enderPearls = [];
  nightState.enderParticles = [];
}

function getNightMoonRect(w, h, px, py) {
  const size = 84;
  return {
    x: Math.round(w * 0.73 + px * 0.16),
    y: Math.round(h * 0.18 + py * 0.10),
    size,
  };
}

function drawMinecraftPhantom(ctx, ph, w, h, t, px, py) {
  const x = Math.round((typeof ph.x === "number" ? ph.x : ph.xRatio * w) + px * (ph.layer === 0 ? 0.28 : 0.65));
  const y = Math.round(ph.yRatio * h + Math.sin(t * ph.glideFreq + ph.phase) * ph.glideAmp + py * (ph.layer === 0 ? 0.2 : 0.5));
  const flap = Math.sin(t * 5.6 + ph.phase);
  const wingTilt = flap * 0.36;
  const u = 2.4;
  const fog = ph.layer === 0;

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(ph.dir * ph.scale, ph.scale);
  if (fog) ctx.globalAlpha = 0.58;

  // Tail trail segments
  ctx.fillStyle = fog ? "#1e293b" : "#334155";
  ctx.fillRect(-13 * u, -1 * u + Math.round(flap * 2), 6 * u, 2 * u);
  ctx.fillRect(-17 * u, -0.5 * u + Math.round(flap * 3), 4 * u, 1.5 * u);

  // Far wing
  ctx.save();
  ctx.translate(0, -1.5 * u);
  ctx.rotate(-0.22 + wingTilt);
  ctx.fillStyle = fog ? "#1e293b" : "#283548";
  ctx.fillRect(-3 * u, -10 * u, 6 * u, 9 * u);
  ctx.fillStyle = fog ? "#334155" : "#475569";
  ctx.fillRect(-2 * u, -10 * u, 4 * u, 2 * u);
  ctx.restore();

  // Main dark-slate phantom body & pale ribcage markings
  ctx.fillStyle = fog ? "#26334a" : "#3b4c6b";
  ctx.fillRect(-7 * u, -2 * u, 13 * u, 4 * u);
  ctx.fillStyle = fog ? "#475569" : "#94a3b8";
  ctx.fillRect(-5 * u, -1.5 * u, 2 * u, 3 * u);
  ctx.fillRect(-1 * u, -1.5 * u, 2 * u, 3 * u);

  // Phantom head & glowing emerald eyes
  ctx.fillStyle = fog ? "#2e3d57" : "#475a7d";
  ctx.fillRect(6 * u, -2.5 * u, 5 * u, 4.5 * u);
  if (!fog) {
    ctx.fillStyle = "#4ade80";
    ctx.fillRect(8.5 * u, -1 * u, 2 * u, 1.4 * u);
    ctx.fillStyle = "#bbf7d0";
    ctx.fillRect(9.2 * u, -1 * u, 1 * u, 1 * u);
  }

  // Near flapping wing
  ctx.save();
  ctx.translate(0, 1.5 * u);
  ctx.rotate(0.22 - wingTilt);
  ctx.fillStyle = fog ? "#1e293b" : "#334155";
  ctx.fillRect(-3 * u, 0, 6 * u, 9 * u);
  ctx.fillStyle = fog ? "#334155" : "#64748b";
  ctx.fillRect(-2 * u, 7 * u, 4 * u, 2 * u);
  ctx.restore();

  ctx.restore();
}

function spawnNightBatBurst(count) {
  const w = oceanState.width || window.innerWidth || 1280;
  const h = oceanState.height || window.innerHeight || 800;
  const px = oceanState.mouseX * 16;
  const py = oceanState.mouseY * 6;
  const moon = getNightMoonRect(w, h, px, py);
  const moonCenterX = moon.x + moon.size * 0.5;
  const moonCenterY = moon.y + moon.size * 0.5;

  for (let i = 0; i < count; i++) {
    if (nightState.moonBats.length >= 10) {
      nightState.moonBats.shift();
    }
    const dir = i % 3 === 2 ? -1 : 1;
    const spreadY = ((i % 4) - 1.5) * 16 + (Math.random() - 0.5) * 10;
    const startX =
      dir > 0
        ? moon.x - 42 - i * 26 - Math.random() * 14
        : moon.x + moon.size + 42 + i * 24 + Math.random() * 14;
    nightState.moonBats.push({
      x: startX,
      y: moonCenterY + spreadY,
      dir,
      speed: 135 + Math.random() * 55,
      vy: (Math.random() - 0.5) * 14,
      scale: 0.92 + (i % 3) * 0.18,
      phase: Math.random() * Math.PI * 2,
      moonCenterX,
      moonSize: moon.size,
    });
  }
}

function drawMinecraftBat(ctx, x, y, dir, scale, flap, alpha) {
  const u = 2;
  const wingLift = flap * 4.2 * u;

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(Math.round(x), Math.round(y));
  ctx.scale(dir * scale, scale);

  ctx.fillStyle = "#16111d";
  ctx.fillRect(-10 * u, -2 * u + wingLift * 0.45, 7 * u, 3 * u);
  ctx.fillRect(-12 * u, -1 * u + wingLift * 0.85, 4 * u, 3 * u);
  ctx.fillStyle = "#261c33";
  ctx.fillRect(-9 * u, -2 * u + wingLift * 0.45, 5 * u, 1.5 * u);

  ctx.fillStyle = "#2a2038";
  ctx.fillRect(-3 * u, -2.5 * u, 6 * u, 5 * u);
  ctx.fillStyle = "#181221";
  ctx.fillRect(-2 * u, 1.5 * u, 4 * u, 2.5 * u);

  ctx.fillStyle = "#2a2038";
  ctx.fillRect(-2.5 * u, -5 * u, 1.6 * u, 2.5 * u);
  ctx.fillRect(0.9 * u, -5 * u, 1.6 * u, 2.5 * u);

  ctx.fillStyle = "#fbbf24";
  ctx.fillRect(0.8 * u, -1.2 * u, 1 * u, 1 * u);
  ctx.fillRect(2.1 * u, -1.2 * u, 1 * u, 1 * u);

  ctx.fillStyle = "#120d18";
  ctx.fillRect(2 * u, -1.8 * u + wingLift * 0.5, 7.5 * u, 3 * u);
  ctx.fillRect(7.5 * u, -0.8 * u + wingLift * 0.9, 4 * u, 2.5 * u);

  ctx.restore();
}

function stepNightEntities(dt, effectiveDt, w, h) {
  for (let i = 0; i < nightState.clouds.length; i++) {
    const cl = nightState.clouds[i];
    cl.xRatio += (cl.speed * effectiveDt) / Math.max(400, w);
    if (cl.xRatio > 1.18) cl.xRatio = -0.22;
  }

  for (let i = 0; i < nightState.phantoms.length; i++) {
    const ph = nightState.phantoms[i];
    if (typeof ph.x !== "number") ph.x = ph.xRatio * w;
    ph.x += ph.dir * ph.speedPx * effectiveDt;
    const margin = 150;
    if (ph.dir > 0 && ph.x > w + margin) ph.x = -margin;
    else if (ph.dir < 0 && ph.x < -margin) ph.x = w + margin;
  }

  nightState.nextStarTimer -= effectiveDt;
  if (nightState.nextStarTimer <= 0 && effectiveDt > 0) {
    nightState.nextStarTimer = 2.6 + Math.random() * 3.2;
    const fromLeft = Math.random() > 0.3;
    nightState.shootingStars.push({
      x: fromLeft ? w * (0.14 + Math.random() * 0.48) : w * (0.55 + Math.random() * 0.35),
      y: 44 + Math.random() * (h * 0.24),
      vx: (fromLeft ? 1 : -1) * (440 + Math.random() * 180),
      vy: 155 + Math.random() * 85,
      life: 0,
      maxLife: 0.65 + Math.random() * 0.25,
    });
  }

  for (let i = nightState.shootingStars.length - 1; i >= 0; i--) {
    const s = nightState.shootingStars[i];
    s.x += s.vx * effectiveDt;
    s.y += s.vy * effectiveDt;
    s.life += effectiveDt;
    if (s.life >= s.maxLife) {
      nightState.shootingStars.splice(i, 1);
    }
  }

  if (playBtnAnim.hovering && getActiveTheme() === "night" && !state.gameRunning) {
    nightState.batSpawnCooldown -= dt;
    if (nightState.batSpawnCooldown <= 0) {
      nightState.batSpawnCooldown = 0.42;
      spawnNightBatBurst(1);
    }
  }

  for (let i = nightState.moonBats.length - 1; i >= 0; i--) {
    const b = nightState.moonBats[i];
    b.x += b.dir * b.speed * dt;
    b.y += b.vy * dt + Math.sin(oceanState.simTime * 7.5 + b.phase) * 14 * dt;
    const distFromMoon = Math.abs(b.x - b.moonCenterX);
    if (distFromMoon > b.moonSize * 1.8 + 140) {
      nightState.moonBats.splice(i, 1);
    }
  }

  stepNightGroundMobs(dt, effectiveDt, w, h);
  stepNightEnderPearls(dt, w, h);
}

function getNightGroundYAtWorldX(worldX, h) {
  const BL = 32;
  const cols = nightState.hillCols;
  if (!cols || cols.length === 0) return h - 2 * BL;
  const col = Math.floor((worldX + BL) / BL);
  const idx = ((col % cols.length) + cols.length) % cols.length;
  return h - cols[idx] * BL;
}

function spawnEndermanParticles(worldX, baseY, count, isTeleportBurst) {
  const palette = ["#e879f9", "#c084fc", "#a855f7", "#f5d0fe"];
  for (let i = 0; i < count; i++) {
    const spreadY = isTeleportBurst ? -6 - Math.random() * 64 : -14 - Math.random() * 52;
    const spreadX = (Math.random() - 0.5) * (isTeleportBurst ? 26 : 16);
    const angle = Math.random() * Math.PI * 2;
    const speed = isTeleportBurst ? 22 + Math.random() * 44 : 6 + Math.random() * 14;
    nightState.enderParticles.push({
      x: worldX + spreadX,
      y: baseY + spreadY,
      vx: Math.cos(angle) * speed,
      vy: (isTeleportBurst ? Math.sin(angle) * speed * 0.65 : 0) - 10 - Math.random() * 16,
      size: Math.random() > 0.45 ? 3 : 2,
      color: palette[Math.floor(Math.random() * palette.length)],
      life: 0,
      maxLife: isTeleportBurst ? 0.42 + Math.random() * 0.34 : 0.65 + Math.random() * 0.45,
    });
  }
  while (nightState.enderParticles.length > 180) {
    nightState.enderParticles.shift();
  }
}

function stepNightGroundMobs(dt, effectiveDt, w, h) {
  const minX = Math.max(185, w * 0.17);
  const maxX = Math.max(minX + 120, w - 44);

  for (let i = 0; i < nightState.endermen.length; i++) {
    const em = nightState.endermen[i];
    if (typeof em.x !== "number") em.x = Math.max(minX, Math.min(maxX, em.xRatio * w));
    const groundNow = getNightGroundYAtWorldX(em.x, h);
    if (typeof em.y !== "number") em.y = groundNow;

    if (em.teleportFade < 1) {
      em.teleportFade = Math.min(1, em.teleportFade + dt * 4.0);
    }

    if (effectiveDt <= 0) continue;

    // Occasional subtle purple-particle teleport to another spot along the ground
    em.teleportCooldown -= effectiveDt;
    if (em.teleportCooldown <= 0) {
      em.teleportCooldown = 12 + Math.random() * 11;
      spawnEndermanParticles(em.x, em.y, 11, true);
      let nextX = em.x;
      for (let attempt = 0; attempt < 6; attempt++) {
        const candidate = minX + Math.random() * (maxX - minX);
        if (Math.abs(candidate - em.x) >= 135) {
          nextX = candidate;
          break;
        }
      }
      em.x = nextX;
      em.y = getNightGroundYAtWorldX(em.x, h);
      em.dir = Math.random() < 0.5 ? -1 : 1;
      em.teleportFade = 0.18;
      em.isPaused = true;
      em.pauseTimer = 1.1 + Math.random() * 1.1;
      spawnEndermanParticles(em.x, em.y, 10, true);
      continue;
    }

    // Occasional brief eerie pause between strides
    if (em.isPaused) {
      em.pauseTimer -= effectiveDt;
      if (em.pauseTimer <= 0) {
        em.isPaused = false;
        em.walkTimer = 4.2 + Math.random() * 5.2;
        if (Math.random() < 0.35) em.dir *= -1;
      }
    } else {
      em.x += em.dir * em.speedPx * effectiveDt;
      em.walkCycle += effectiveDt * 4.4;
      em.walkTimer -= effectiveDt;
      if (em.x <= minX && em.dir < 0) {
        em.dir = 1;
      } else if (em.x >= maxX && em.dir > 0) {
        em.dir = -1;
      }
      if (em.walkTimer <= 0) {
        em.isPaused = true;
        em.pauseTimer = 1.6 + Math.random() * 2.2;
      }
    }

    // Smoothly step up/down voxel hill ledges
    const targetY = getNightGroundYAtWorldX(em.x, h);
    const dy = targetY - em.y;
    if (Math.abs(dy) < 0.5) {
      em.y = targetY;
    } else {
      em.y += dy * Math.min(1, effectiveDt * 13);
    }

    // Occasional tiny drifting purple Ender particles
    em.particleTimer -= effectiveDt;
    if (em.particleTimer <= 0) {
      em.particleTimer = 0.55 + Math.random() * 0.85;
      spawnEndermanParticles(em.x, em.y, 1, false);
    }
  }

  for (let i = 0; i < nightState.groundMobs.length; i++) {
    const mob = nightState.groundMobs[i];
    if (typeof mob.x !== "number") mob.x = Math.max(minX, Math.min(maxX, mob.xRatio * w));
    const groundNow = getNightGroundYAtWorldX(mob.x, h);
    if (typeof mob.y !== "number") mob.y = groundNow;

    if (effectiveDt <= 0) continue;

    if (mob.isPaused) {
      mob.pauseTimer -= effectiveDt;
      if (mob.pauseTimer <= 0) {
        mob.isPaused = false;
        mob.walkTimer = 4.5 + Math.random() * 5.0;
        if (Math.random() < 0.4) mob.dir *= -1;
      }
    } else {
      mob.x += mob.dir * mob.speedPx * effectiveDt;
      mob.walkCycle += effectiveDt * 5.0;
      mob.walkTimer -= effectiveDt;
      if (mob.x <= minX) {
        mob.x = minX;
        mob.dir = 1;
      } else if (mob.x >= maxX) {
        mob.x = maxX;
        mob.dir = -1;
      }
      if (mob.walkTimer <= 0) {
        mob.isPaused = true;
        mob.pauseTimer = 1.4 + Math.random() * 2.0;
      }
    }

    const targetY = getNightGroundYAtWorldX(mob.x, h);
    const dy = targetY - mob.y;
    if (Math.abs(dy) < 0.5) {
      mob.y = targetY;
    } else {
      mob.y += dy * Math.min(1, effectiveDt * 13);
    }
  }

  for (let i = nightState.enderParticles.length - 1; i >= 0; i--) {
    const p = nightState.enderParticles[i];
    p.life += dt;
    if (p.life >= p.maxLife) {
      nightState.enderParticles.splice(i, 1);
      continue;
    }
    if (p.kind === "flash") continue;
    if (p.g) p.vy += p.g * dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    const drag = typeof p.drag === "number" ? p.drag : 1.8;
    const damp = Math.max(0, 1 - drag * dt);
    p.vx *= damp;
    if (p.screenSpace) {
      p.vy *= Math.max(0, 1 - drag * 0.45 * dt);
    }
  }
}

function drawMinecraftEnderman(ctx, em, sp, w, h, t, frontShift) {
  const worldX = typeof em.x === "number" ? em.x : em.xRatio * w;
  const footY = typeof em.y === "number" ? em.y : getNightGroundYAtWorldX(worldX, h);
  const sx = Math.round(worldX + frontShift);
  const sy = Math.round(footY);
  const u = 2.35;
  const stride = em.isPaused ? 0 : Math.sin(em.walkCycle);
  const bob = em.isPaused ? 0 : -Math.abs(stride) * 1.4;
  const legAngle = stride * 0.27;
  const armAngle = em.holdingBlock ? -0.52 : -stride * 0.22;

  ctx.save();
  ctx.globalAlpha = typeof em.teleportFade === "number" ? em.teleportFade : 1;
  ctx.translate(sx, sy);

  // Subtle moonlit ground contact shadow
  ctx.fillStyle = "rgba(2, 6, 23, 0.42)";
  ctx.fillRect(Math.round(-8 * em.scale), -2, Math.round(16 * em.scale), 4);

  ctx.scale(em.dir * em.scale, em.scale);

  // Far long thin leg
  ctx.save();
  ctx.translate(-0.7 * u, -15.5 * u + bob);
  ctx.rotate(-legAngle);
  ctx.fillStyle = "#080a12";
  ctx.fillRect(-1.1 * u, 0, 2.1 * u, 15.6 * u);
  ctx.fillStyle = "#141826";
  ctx.fillRect(-0.8 * u, 2 * u, 0.8 * u, 11 * u);
  ctx.restore();

  // Far long thin arm
  ctx.save();
  ctx.translate(0.4 * u, -25.0 * u + bob);
  ctx.rotate(em.holdingBlock ? -0.56 : -armAngle);
  ctx.fillStyle = "#0a0c15";
  ctx.fillRect(-0.9 * u, 0, 1.9 * u, 16.0 * u);
  ctx.restore();

  // Tall obsidian-dark torso
  ctx.fillStyle = "#0d0f18";
  ctx.fillRect(-2.6 * u, -25.8 * u + bob, 5.2 * u, 10.6 * u);
  ctx.fillStyle = "#171a28";
  ctx.fillRect(-1.8 * u, -25.2 * u + bob, 3.6 * u, 9.2 * u);
  // Cool faint moonlight highlight on top shoulder ridge
  ctx.fillStyle = "#242940";
  ctx.fillRect(-2.4 * u, -25.8 * u + bob, 4.8 * u, 1.1 * u);

  // Near long thin leg
  ctx.save();
  ctx.translate(0.7 * u, -15.5 * u + bob);
  ctx.rotate(legAngle);
  ctx.fillStyle = "#0d0f18";
  ctx.fillRect(-1.0 * u, 0, 2.2 * u, 15.6 * u);
  ctx.fillStyle = "#1a1f30";
  ctx.fillRect(-0.4 * u, 1.5 * u, 1.0 * u, 12.5 * u);
  ctx.restore();

  // Iconic boxy Enderman head
  const headX = -3.1 * u;
  const headY = -32.4 * u + bob;
  ctx.fillStyle = "#0d0f18";
  ctx.fillRect(headX, headY, 6.8 * u, 6.6 * u);
  ctx.fillStyle = "#171a28";
  ctx.fillRect(headX + 0.8 * u, headY + 0.8 * u, 5.2 * u, 4.8 * u);
  // Subtle moonlit crown rim
  ctx.fillStyle = "#262c45";
  ctx.fillRect(headX, headY, 6.8 * u, 1.0 * u);

  // Unmistakable glowing magenta-purple Enderman eyes
  const eyePulse = 0.82 + 0.18 * Math.sin(t * 2.8 + em.phase);
  const eyeY = headY + 2.8 * u;
  const eyeGlow = ctx.createRadialGradient(headX + 4.4 * u, eyeY + 0.6 * u, 1, headX + 4.4 * u, eyeY + 0.6 * u, 10.5);
  eyeGlow.addColorStop(0, `rgba(232, 121, 249, ${(0.34 * eyePulse).toFixed(3)})`);
  eyeGlow.addColorStop(0.55, `rgba(192, 132, 252, ${(0.14 * eyePulse).toFixed(3)})`);
  eyeGlow.addColorStop(1, "rgba(168, 85, 247, 0)");
  ctx.fillStyle = eyeGlow;
  ctx.fillRect(headX - 6, eyeY - 10, 28, 22);

  // Outer magenta-violet eye bands & bright lavender-pink pupils (3/4 profile showing both eyes)
  ctx.fillStyle = "#c084fc";
  ctx.fillRect(headX + 1.6 * u, eyeY, 2.0 * u, 1.15 * u);
  ctx.fillRect(headX + 4.3 * u, eyeY, 2.0 * u, 1.15 * u);
  ctx.fillStyle = "#e879f9";
  ctx.fillRect(headX + 2.2 * u, eyeY, 0.9 * u, 1.15 * u);
  ctx.fillRect(headX + 4.9 * u, eyeY, 0.9 * u, 1.15 * u);
  ctx.fillStyle = "#fae8ff";
  ctx.fillRect(headX + 2.4 * u, eyeY + 0.2 * u, 0.5 * u, 0.7 * u);
  ctx.fillRect(headX + 5.1 * u, eyeY + 0.2 * u, 0.5 * u, 0.7 * u);

  // Optional carried Moonlit Grass Block held in Enderman's arms
  if (em.holdingBlock && sp?.grassNight) {
    ctx.drawImage(sp.grassNight, Math.round(3.8 * u), Math.round(-17.8 * u + bob), 13, 13);
  }

  // Near long thin arm
  ctx.save();
  ctx.translate(-0.3 * u, -25.0 * u + bob);
  ctx.rotate(armAngle);
  ctx.fillStyle = "#111422";
  ctx.fillRect(-1.0 * u, 0, 2.0 * u, 16.0 * u);
  ctx.fillStyle = "#1d2236";
  ctx.fillRect(-0.5 * u, 1 * u, 0.8 * u, 13 * u);
  ctx.restore();

  ctx.restore();
}

function drawMinecraftCreeper(ctx, mob, w, h, t, frontShift) {
  const worldX = typeof mob.x === "number" ? mob.x : mob.xRatio * w;
  const footY = typeof mob.y === "number" ? mob.y : getNightGroundYAtWorldX(worldX, h);
  const sx = Math.round(worldX + frontShift);
  const sy = Math.round(footY);
  const u = 2.15;
  const stride = mob.isPaused ? 0 : Math.sin(mob.walkCycle);
  const bob = mob.isPaused ? 0 : -Math.abs(stride) * 1.0;
  const footShift = Math.round(stride * 2.1 * u);

  ctx.save();
  ctx.translate(sx, sy);

  // Subtle ground shadow
  ctx.fillStyle = "rgba(2, 6, 23, 0.38)";
  ctx.fillRect(Math.round(-8 * mob.scale), -2, Math.round(16 * mob.scale), 4);

  ctx.scale(mob.dir * mob.scale, mob.scale);

  // 4 stubby alternating Creeper feet shaded for moonlight
  // Back pair
  ctx.fillStyle = "#14351c";
  ctx.fillRect(-4.0 * u - footShift * 0.5, -4.6 * u + bob, 3.0 * u, 4.6 * u);
  ctx.fillRect(1.1 * u + footShift * 0.5, -4.6 * u + bob, 3.0 * u, 4.6 * u);
  // Front pair
  ctx.fillStyle = "#1e4d29";
  ctx.fillRect(-3.4 * u + footShift * 0.55, -4.6 * u + bob, 3.1 * u, 4.6 * u);
  ctx.fillRect(0.6 * u - footShift * 0.55, -4.6 * u + bob, 3.1 * u, 4.6 * u);
  // Dark Creeper toe markings
  ctx.fillStyle = "#0c1d11";
  ctx.fillRect(-3.2 * u + footShift * 0.55, -1.3 * u + bob, 1.2 * u, 1.3 * u);
  ctx.fillRect(2.2 * u - footShift * 0.55, -1.3 * u + bob, 1.2 * u, 1.3 * u);

  // Upright Creeper torso with mottled moonlit camo pixels
  ctx.fillStyle = "#1e4d29";
  ctx.fillRect(-3.0 * u, -14.6 * u + bob, 6.0 * u, 10.2 * u);
  ctx.fillStyle = "#2c6e3b";
  ctx.fillRect(-2.4 * u, -14.2 * u + bob, 4.8 * u, 8.6 * u);
  // Camo patches
  ctx.fillStyle = "#173d20";
  ctx.fillRect(-2.2 * u, -12.6 * u + bob, 2.0 * u, 2.2 * u);
  ctx.fillRect(0.5 * u, -9.5 * u + bob, 2.0 * u, 2.6 * u);
  ctx.fillStyle = "#3a844b";
  ctx.fillRect(-0.4 * u, -13.5 * u + bob, 2.2 * u, 1.6 * u);
  ctx.fillRect(-2.0 * u, -8.4 * u + bob, 1.8 * u, 1.8 * u);

  // Boxy Creeper head
  const hx = -3.6 * u;
  const hy = -21.8 * u + bob;
  ctx.fillStyle = "#245b31";
  ctx.fillRect(hx, hy, 7.2 * u, 7.2 * u);
  ctx.fillStyle = "#2c6e3b";
  ctx.fillRect(hx + 0.6 * u, hy + 0.6 * u, 6.0 * u, 5.8 * u);
  // Moonlit top crown highlight & subtle mottling
  ctx.fillStyle = "#418d53";
  ctx.fillRect(hx, hy, 7.2 * u, 1.1 * u);
  ctx.fillStyle = "#1a4424";
  ctx.fillRect(hx + 0.6 * u, hy + 1.4 * u, 1.5 * u, 1.5 * u);
  ctx.fillRect(hx + 4.8 * u, hy + 4.8 * u, 1.6 * u, 1.5 * u);

  // Classic dark Creeper face pixels (eyes + iconic frown mouth)
  ctx.fillStyle = "#0a140d";
  // Eyes
  ctx.fillRect(hx + 2.0 * u, hy + 1.8 * u, 1.5 * u, 1.5 * u);
  ctx.fillRect(hx + 4.7 * u, hy + 1.8 * u, 1.5 * u, 1.5 * u);
  // Nose & mouth bridge
  ctx.fillRect(hx + 3.4 * u, hy + 3.3 * u, 1.4 * u, 1.7 * u);
  // Frown sides
  ctx.fillRect(hx + 2.5 * u, hy + 4.2 * u, 1.0 * u, 2.0 * u);
  ctx.fillRect(hx + 4.7 * u, hy + 4.2 * u, 1.0 * u, 2.0 * u);

  ctx.restore();
}

function drawNightEnderParticles(ctx, frontShift) {
  for (let i = 0; i < nightState.enderParticles.length; i++) {
    const p = nightState.enderParticles[i];
    if (p.screenSpace) continue;
    const ratio = p.life / p.maxLife;
    const alpha = Math.max(0, (1 - ratio) * 0.85);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = p.color;
    ctx.fillRect(Math.round(p.x + frontShift), Math.round(p.y), p.size, p.size);
    ctx.restore();
  }
}

function spawnNightEnderPearl(tx, ty) {
  if (getActiveTheme() !== "night" || state.gameRunning) return;
  const w = oceanState.width || window.innerWidth || 1280;
  const h = oceanState.height || window.innerHeight || 800;

  // Throw from the opposite lower foreground side (~260-420px away, y near h * 0.78)
  const openMidX = 226 + Math.max(200, w - 226) * 0.5;
  const fromLeft = tx > openMidX;
  const horizOffset = 260 + Math.random() * 160;
  const minOriginX = Math.min(200, w * 0.16);
  const maxOriginX = Math.max(minOriginX + 120, w - 24);
  const sx = Math.max(minOriginX, Math.min(maxOriginX, tx + (fromLeft ? -horizOffset : horizOffset)));
  const sy = Math.round(h * (0.76 + Math.random() * 0.04));

  const dist = Math.hypot(tx - sx, ty - sy);
  const distT = Math.max(0, Math.min(1, (dist - 220) / 420));
  const duration = 0.42 + distT * 0.16;
  const arcHeight = 58 + distT * 46 + Math.random() * 6;

  if (nightState.enderPearls.length >= 8) {
    nightState.enderPearls.shift();
  }
  nightState.enderPearls.push({
    sx,
    sy,
    tx,
    ty,
    x: sx,
    y: sy,
    life: 0,
    duration,
    arcHeight,
    rot: Math.random() * Math.PI * 2,
    spinSpeed: (tx >= sx ? 1 : -1) * (7.5 + Math.random() * 2.5),
    trailAccum: 0,
  });

  updateOceanAnimationMode();
}

function landNightEnderPearl(ep, w, h) {
  const tx = ep.tx;
  const ty = ep.ty;
  const shatterPalette = ["#e879f9", "#c084fc", "#a855f7", "#5eead4"];

  // Subtle brief violet portal flash right at landing point
  nightState.enderParticles.push({
    kind: "flash",
    screenSpace: true,
    x: tx,
    y: ty,
    radius: 26,
    life: 0,
    maxLife: 0.24,
  });

  // Crisp burst of 14-18 Minecraft purple/magenta/teal Ender portal pixel particles
  const burstCount = 14 + Math.floor(Math.random() * 5);
  for (let i = 0; i < burstCount; i++) {
    const angle = (Math.PI * 2 * i) / burstCount + (Math.random() - 0.5) * 0.4;
    const speed = 38 + Math.random() * 88;
    nightState.enderParticles.push({
      screenSpace: true,
      x: tx + (Math.random() - 0.5) * 8,
      y: ty + (Math.random() - 0.5) * 8,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 18 - Math.random() * 16,
      g: 135,
      drag: 2.2,
      size: i % 4 === 0 ? 4 : i % 2 === 0 ? 3 : 2,
      color: shatterPalette[i % shatterPalette.length],
      life: 0,
      maxLife: 0.38 + Math.random() * 0.28,
    });
  }

  // Teleport the nearest Enderman (preferring one not already right on top of tx)
  if (nightState.endermen.length > 0) {
    const px = oceanState.mouseX * 16;
    const frontShift = Math.round(px * 0.7);
    let chosen = null;
    let bestDist = Infinity;
    let fallback = null;
    let fallbackDist = Infinity;

    for (let i = 0; i < nightState.endermen.length; i++) {
      const em = nightState.endermen[i];
      const emWorldX = typeof em.x === "number" ? em.x : em.xRatio * w;
      const d = Math.abs(emWorldX + frontShift - tx);
      if (d < fallbackDist) {
        fallbackDist = d;
        fallback = em;
      }
      if (d >= 48 && d < bestDist) {
        bestDist = d;
        chosen = em;
      }
    }

    const targetEnderman = chosen || fallback;
    if (targetEnderman) {
      const oldX = typeof targetEnderman.x === "number" ? targetEnderman.x : targetEnderman.xRatio * w;
      const oldY = typeof targetEnderman.y === "number" ? targetEnderman.y : getNightGroundYAtWorldX(oldX, h);
      spawnEndermanParticles(oldX, oldY, 12, true);

      const newX = Math.max(40, Math.min(w - 40, tx - frontShift));
      const newY = getNightGroundYAtWorldX(newX, h);
      targetEnderman.dir = newX >= oldX ? 1 : -1;
      targetEnderman.x = newX;
      targetEnderman.y = newY;
      targetEnderman.teleportFade = 0.16;
      targetEnderman.isPaused = true;
      targetEnderman.pauseTimer = 1.4 + Math.random() * 0.9;
      targetEnderman.teleportCooldown = 12 + Math.random() * 10;

      spawnEndermanParticles(newX, newY, 14, true);
    }
  }

  while (nightState.enderParticles.length > 180) {
    nightState.enderParticles.shift();
  }
}

function stepNightEnderPearls(dt, w, h) {
  const trailPalette = ["#e879f9", "#c084fc", "#a855f7", "#5eead4"];

  for (let i = nightState.enderPearls.length - 1; i >= 0; i--) {
    const ep = nightState.enderPearls[i];
    ep.life += dt;
    const u = Math.min(1, ep.life / ep.duration);
    ep.x = ep.sx + (ep.tx - ep.sx) * u;
    ep.y = ep.sy + (ep.ty - ep.sy) * u - 4 * ep.arcHeight * u * (1 - u);
    ep.rot += ep.spinSpeed * dt;

    ep.trailAccum += dt;
    while (ep.trailAccum >= 0.022 && u < 0.98) {
      ep.trailAccum -= 0.022;
      const driftX = (ep.sx - ep.tx) * 0.04 + (Math.random() - 0.5) * 24;
      nightState.enderParticles.push({
        screenSpace: true,
        x: ep.x + (Math.random() - 0.5) * 6,
        y: ep.y + (Math.random() - 0.5) * 6,
        vx: driftX,
        vy: -8 + (Math.random() - 0.5) * 22,
        g: 28,
        drag: 2.0,
        size: Math.random() > 0.45 ? 3 : 2,
        color: trailPalette[Math.floor(Math.random() * trailPalette.length)],
        life: 0,
        maxLife: 0.26 + Math.random() * 0.20,
      });
    }

    if (ep.life >= ep.duration) {
      ep.x = ep.tx;
      ep.y = ep.ty;
      landNightEnderPearl(ep, w, h);
      nightState.enderPearls.splice(i, 1);
    }
  }

  while (nightState.enderParticles.length > 180) {
    nightState.enderParticles.shift();
  }
}

function drawNightEnderPearls(ctx, sp) {
  // 1. Screen-space Ender Pearl flight trail, shatter burst & subtle violet portal flash
  for (let i = 0; i < nightState.enderParticles.length; i++) {
    const p = nightState.enderParticles[i];
    if (!p.screenSpace) continue;
    const ratio = p.life / p.maxLife;

    if (p.kind === "flash") {
      const fade = Math.max(0, 1 - ratio);
      const r = p.radius * (0.65 + ratio * 0.45);
      const fx = Math.round(p.x);
      const fy = Math.round(p.y);
      ctx.save();
      const grad = ctx.createRadialGradient(fx, fy, 1, fx, fy, r);
      grad.addColorStop(0, `rgba(245, 208, 254, ${(fade * 0.48).toFixed(3)})`);
      grad.addColorStop(0.45, `rgba(192, 132, 252, ${(fade * 0.24).toFixed(3)})`);
      grad.addColorStop(1, "rgba(168, 85, 247, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(fx - Math.ceil(r) - 2, fy - Math.ceil(r) - 2, Math.ceil(r) * 2 + 4, Math.ceil(r) * 2 + 4);
      if (ratio < 0.45) {
        const coreAlpha = (1 - ratio / 0.45) * 0.85;
        ctx.globalAlpha = coreAlpha;
        ctx.fillStyle = "#5eead4";
        ctx.fillRect(fx - 2, fy - 2, 4, 4);
        ctx.fillStyle = "#fae8ff";
        ctx.fillRect(fx - 1, fy - 1, 2, 2);
      }
      ctx.restore();
      continue;
    }

    const alpha = Math.max(0, (1 - ratio * ratio) * 0.92);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = p.color;
    ctx.fillRect(Math.round(p.x - p.size * 0.5), Math.round(p.y - p.size * 0.5), p.size, p.size);
    ctx.restore();
  }

  // 2. Flying 16x16 Pixel-Art Minecraft Ender Pearls
  for (let i = 0; i < nightState.enderPearls.length; i++) {
    const ep = nightState.enderPearls[i];
    const u = Math.min(1, ep.life / ep.duration);
    const scale = 0.94 + 0.14 * Math.sin(u * Math.PI);
    const drawSize = Math.round(26 * scale);
    const px = Math.round(ep.x);
    const py = Math.round(ep.y);

    ctx.save();
    // Subtle teal-violet glow behind the spinning Ender Pearl
    const glow = ctx.createRadialGradient(px, py, 2, px, py, 21);
    glow.addColorStop(0, "rgba(94, 234, 212, 0.34)");
    glow.addColorStop(0.5, "rgba(168, 85, 247, 0.16)");
    glow.addColorStop(1, "rgba(168, 85, 247, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(px - 22, py - 22, 44, 44);

    ctx.translate(px, py);
    ctx.rotate(ep.rot);
    ctx.imageSmoothingEnabled = false;
    if (sp?.enderPearlSprite) {
      ctx.drawImage(sp.enderPearlSprite, -Math.round(drawSize * 0.5), -Math.round(drawSize * 0.5), drawSize, drawSize);
    }
    ctx.restore();
  }
}

function renderNightFrame(t) {
  const ctx = oceanState.ctx;
  const w = oceanState.width;
  const h = oceanState.height;
  const sp = nightState.sprites || buildNightSprites();
  if (!ctx || w <= 0 || h <= 0) return;

  ctx.imageSmoothingEnabled = false;
  const px = oceanState.mouseX * 16;
  const py = oceanState.mouseY * 6;
  const BL = 32;
  const colCount = Math.ceil((w + BL * 2) / BL);

  // 0. Deep Starlit Midnight-to-Indigo Horizon Sky Gradient
  const skyGrad = ctx.createLinearGradient(0, 0, 0, h);
  skyGrad.addColorStop(0, "#02040d");
  skyGrad.addColorStop(0.28, "#050b1f");
  skyGrad.addColorStop(0.62, "#0b1736");
  skyGrad.addColorStop(0.86, "#11224a");
  skyGrad.addColorStop(1, "#162b57");
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, w, h);

  // Faint diagonal Milky Way star-dust nebula wash behind star clusters
  ctx.save();
  const nebula = ctx.createRadialGradient(w * 0.44, h * 0.21, 18, w * 0.44, h * 0.21, w * 0.42);
  nebula.addColorStop(0, "rgba(129, 140, 248, 0.075)");
  nebula.addColorStop(0.48, "rgba(56, 189, 248, 0.038)");
  nebula.addColorStop(1, "rgba(15, 23, 42, 0)");
  ctx.fillStyle = nebula;
  ctx.fillRect(0, 0, w, h * 0.65);
  ctx.restore();

  // Multi-layered waving Northern Aurora Borealis curtains
  for (let band = 0; band < 2; band++) {
    const baseY = band === 0 ? 108 : 142;
    const aurora = ctx.createLinearGradient(w * 0.12, baseY - 55, w * 0.88, baseY + 115);
    aurora.addColorStop(0, "rgba(45, 212, 191, 0)");
    aurora.addColorStop(0.30, band === 0 ? "rgba(45, 212, 191, 0.082)" : "rgba(56, 189, 248, 0.055)");
    aurora.addColorStop(0.58, band === 0 ? "rgba(129, 140, 248, 0.088)" : "rgba(167, 139, 250, 0.068)");
    aurora.addColorStop(0.84, "rgba(56, 189, 248, 0.045)");
    aurora.addColorStop(1, "rgba(56, 189, 248, 0)");
    ctx.fillStyle = aurora;
    ctx.beginPath();
    ctx.moveTo(0, baseY + 24);
    for (let x = 0; x <= w + 48; x += 48) {
      const wave =
        Math.sin(x * 0.0055 + t * (0.36 + band * 0.12) + band * 1.7) * 24 +
        Math.cos(x * 0.011 - t * 0.22 + band) * 11;
      ctx.lineTo(x, baseY + wave);
    }
    ctx.lineTo(w, baseY + 128);
    ctx.lineTo(0, baseY + 128);
    ctx.closePath();
    ctx.fill();
  }

  // 1. Organic Multi-Scale Twinkling Stars (dust, small, medium, cross-sparkle beacons)
  for (let i = 0; i < nightState.stars.length; i++) {
    const st = nightState.stars[i];
    const sx = Math.round(st.xRatio * w + px * st.parallax);
    const sy = Math.round(st.yRatio * h + py * (st.parallax * 0.7));
    const wave = 0.5 + 0.5 * Math.sin(t * st.twinkleSpeed + st.phase);
    const alpha = Math.min(1, Math.max(0.08, st.baseAlpha + (wave - 0.5) * st.twinkleAmp));

    ctx.save();
    ctx.fillStyle = st.color;
    if (st.tier === "sparkle") {
      // Soft outer pixel cross flare on brightest stars
      ctx.globalAlpha = alpha * 0.34;
      ctx.fillRect(sx - 2, sy + 1, 7, 1);
      ctx.fillRect(sx + 1, sy - 2, 1, 7);
      ctx.globalAlpha = alpha;
      ctx.fillRect(sx, sy, 3, 3);
    } else {
      ctx.globalAlpha = alpha;
      ctx.fillRect(sx, sy, st.size, st.size);
    }
    ctx.restore();
  }

  // 2. Diagonal Shooting Stars
  for (let i = 0; i < nightState.shootingStars.length; i++) {
    const s = nightState.shootingStars[i];
    const p = s.life / s.maxLife;
    const fade = Math.sin(p * Math.PI);
    const speed = Math.hypot(s.vx, s.vy) || 1;
    const ux = s.vx / speed;
    const uy = s.vy / speed;

    for (let k = 11; k >= 1; k--) {
      const tx = Math.round(s.x - ux * k * 7);
      const ty = Math.round(s.y - uy * k * 7);
      const sz = k < 4 ? 3 : 2;
      ctx.save();
      ctx.globalAlpha = fade * (1 - k / 12) * 0.74;
      ctx.fillStyle = k < 4 ? "#e0f2fe" : "#93c5fd";
      ctx.fillRect(tx, ty, sz, sz);
      ctx.restore();
    }
    ctx.save();
    ctx.globalAlpha = fade;
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(Math.round(s.x - 2), Math.round(s.y - 2), 4, 4);
    ctx.restore();
  }

  // 3. Multi-Ring Moon Halo + Diagonal Moonlight Shaft + Minecraft Moon Sprite
  const moon = getNightMoonRect(w, h, px, py);
  const moonCenterX = moon.x + moon.size * 0.5;
  const moonCenterY = moon.y + moon.size * 0.5;

  // Diagonal volumetric moonlight shaft down toward the night trees
  const shaftGrad = ctx.createLinearGradient(moonCenterX, moonCenterY, moonCenterX - 240, h * 0.92);
  shaftGrad.addColorStop(0, "rgba(191, 219, 254, 0.085)");
  shaftGrad.addColorStop(0.55, "rgba(129, 140, 248, 0.032)");
  shaftGrad.addColorStop(1, "rgba(30, 58, 138, 0)");
  ctx.fillStyle = shaftGrad;
  ctx.beginPath();
  ctx.moveTo(moon.x - 6, moonCenterY);
  ctx.lineTo(moon.x + moon.size + 6, moonCenterY);
  ctx.lineTo(moonCenterX - 90, h * 0.95);
  ctx.lineTo(moonCenterX - 360, h * 0.95);
  ctx.closePath();
  ctx.fill();

  const halo = ctx.createRadialGradient(moonCenterX, moonCenterY, 18, moonCenterX, moonCenterY, 185);
  halo.addColorStop(0, "rgba(241, 245, 249, 0.34)");
  halo.addColorStop(0.38, "rgba(147, 197, 253, 0.14)");
  halo.addColorStop(0.72, "rgba(99, 102, 241, 0.05)");
  halo.addColorStop(1, "rgba(79, 70, 229, 0)");
  ctx.fillStyle = halo;
  ctx.fillRect(moonCenterX - 190, moonCenterY - 190, 380, 380);
  ctx.drawImage(sp.moonSprite, moon.x, moon.y, moon.size, moon.size);

  // 4. Distant Night Phantoms (layer 0) & Moon Bats on Hover
  for (let i = 0; i < nightState.phantoms.length; i++) {
    if (nightState.phantoms[i].layer === 0) {
      drawMinecraftPhantom(ctx, nightState.phantoms[i], w, h, t, px, py);
    }
  }
  for (let i = 0; i < nightState.moonBats.length; i++) {
    const b = nightState.moonBats[i];
    const dist = Math.abs(b.x - moonCenterX);
    const maxDist = moon.size * 1.45 + 60;
    const alpha = Math.max(0, Math.min(1, 1.15 - dist / maxDist));
    const flap = Math.sin(t * 20 + b.phase);
    drawMinecraftBat(ctx, b.x, b.y, b.dir, b.scale, flap, alpha);
  }

  // 5. Stepped Voxel Night Clouds with silver moonlit top rim
  for (let i = 0; i < nightState.clouds.length; i++) {
    const cl = nightState.clouds[i];
    const cx = Math.round(cl.xRatio * w + px * 0.25);
    const cy = Math.round(cl.yRatio * h + py * 0.14);
    ctx.save();
    ctx.globalAlpha = cl.alpha;
    ctx.fillStyle = "#64748b";
    ctx.fillRect(cx, cy, cl.w, cl.h);
    ctx.fillStyle = "#cbd5e1";
    ctx.fillRect(cx + 14, cy - 6, cl.w - 32, 6);
    ctx.fillStyle = "#f1f5f9";
    ctx.fillRect(cx + 22, cy - 8, Math.max(24, cl.w - 64), 2);
    ctx.restore();
  }

  // 6. Distant Moonlit Stepped Mountain Range + Valley Mist
  const backShift = Math.round(px * 0.28);
  for (let col = 0; col < colCount; col++) {
    const mh = nightState.mountainCols.length > 0
      ? nightState.mountainCols[col % nightState.mountainCols.length]
      : 5 + Math.round(Math.sin(col * 0.27 + 0.3) * 2.2);
    const bx = col * BL - BL + backShift;
    const topY = h - mh * BL;
    ctx.fillStyle = "#071024";
    ctx.fillRect(bx, topY, BL + 1, mh * BL + 8);
    // Moonlit rim along peaks
    ctx.fillStyle = mh >= 7 ? "rgba(191, 219, 254, 0.22)" : "rgba(148, 163, 184, 0.11)";
    ctx.fillRect(bx, topY, BL + 1, mh >= 7 ? 6 : 3);
  }

  // Soft cool valley mist between distant mountains and foreground woods
  const mistGrad = ctx.createLinearGradient(0, h - 220, 0, h - 70);
  mistGrad.addColorStop(0, "rgba(99, 102, 241, 0)");
  mistGrad.addColorStop(0.55, "rgba(96, 165, 250, 0.065)");
  mistGrad.addColorStop(1, "rgba(15, 23, 42, 0.14)");
  ctx.fillStyle = mistGrad;
  ctx.fillRect(0, h - 220, w, 155);

  // 7. Mid-ground Phantoms (layer 1)
  for (let i = 0; i < nightState.phantoms.length; i++) {
    if (nightState.phantoms[i].layer === 1) {
      drawMinecraftPhantom(ctx, nightState.phantoms[i], w, h, t, px, py);
    }
  }

  // 8. Foreground Stepped Moonlit Grass & Slate Terrain
  const frontShift = Math.round(px * 0.7);
  for (let col = 0; col < colCount; col++) {
    const bh = nightState.hillCols[col % nightState.hillCols.length];
    const bx = col * BL - BL + frontShift;
    const topY = h - bh * BL;
    ctx.drawImage(sp.grassNight, bx, topY, BL, BL);
    // Subtle moonlit grass highlight pixel strip
    ctx.fillStyle = "rgba(147, 197, 253, 0.10)";
    ctx.fillRect(bx, topY, BL, 2);
    for (let row = 1; row < bh; row++) {
      ctx.drawImage(sp.stoneNight, bx, topY + row * BL, BL, BL);
    }
  }

  // 9. Pixel-Art Minecraft Trees (Oak Log + Dithered Foliage Blocks)
  for (let i = 0; i < nightState.trees.length; i++) {
    const tr = nightState.trees[i];
    if (tr.col >= colCount) continue;
    const bh = nightState.hillCols[tr.col % nightState.hillCols.length];
    const bx = tr.col * BL - BL + frontShift;
    const groundY = h - bh * BL;

    for (let seg = 1; seg <= tr.height; seg++) {
      ctx.drawImage(sp.oakLog, bx, groundY - seg * BL, BL, BL);
    }
    const crownY = groundY - tr.height * BL;
    if (tr.kind === "spruce") {
      ctx.drawImage(sp.leavesNight, bx - BL, crownY - BL, BL, BL);
      ctx.drawImage(sp.leavesNight, bx, crownY - BL, BL, BL);
      ctx.drawImage(sp.leavesNight, bx + BL, crownY - BL, BL, BL);
      ctx.drawImage(sp.leavesNight, bx - 16, crownY - BL * 2, BL, BL);
      ctx.drawImage(sp.leavesNight, bx + 16, crownY - BL * 2, BL, BL);
      ctx.drawImage(sp.leavesNight, bx, crownY - BL * 3, BL, BL);
    } else {
      ctx.drawImage(sp.leavesNight, bx - BL, crownY - BL, BL, BL);
      ctx.drawImage(sp.leavesNight, bx, crownY - BL, BL, BL);
      ctx.drawImage(sp.leavesNight, bx + BL, crownY - BL, BL, BL);
      ctx.drawImage(sp.leavesNight, bx - 16, crownY - BL * 2, BL, BL);
      ctx.drawImage(sp.leavesNight, bx + 16, crownY - BL * 2, BL, BL);
    }
  }

  // 10. Hanging Minecraft Lantern Posts with Warm Golden Halos
  for (let i = 0; i < nightState.lanterns.length; i++) {
    const ln = nightState.lanterns[i];
    if (ln.col >= colCount) continue;
    const bh = nightState.hillCols[ln.col % nightState.hillCols.length];
    const bx = ln.col * BL - BL + frontShift;
    const groundY = h - bh * BL;

    // Wooden fence post + top arm
    ctx.fillStyle = "#3b281d";
    ctx.fillRect(bx + 12, groundY - 46, 8, 46);
    ctx.fillStyle = "#4a3325";
    ctx.fillRect(bx + 12, groundY - 46, 26, 6);

    // Gentle pendulum sway + warm flickering lantern glow
    const swayX = Math.round(Math.sin(t * 1.6 + ln.col) * 1.5);
    const flicker = 0.25 + Math.sin(t * 4.2 + ln.col) * 0.035;
    const lx = bx + 20 + swayX;
    const ly = groundY - 40;
    const lGlow = ctx.createRadialGradient(lx + 16, ly + 16, 4, lx + 16, ly + 16, 86);
    lGlow.addColorStop(0, `rgba(253, 224, 71, ${flicker.toFixed(3)})`);
    lGlow.addColorStop(0.45, "rgba(251, 191, 36, 0.095)");
    lGlow.addColorStop(1, "rgba(245, 158, 11, 0)");
    ctx.fillStyle = lGlow;
    ctx.fillRect(lx - 66, ly - 66, 164, 164);
    ctx.drawImage(sp.lanternSprite, lx, ly, BL, BL);
  }

  // 10.5. Patrolling Night Ground Mobs (Endermen, Creepers & Ender Particles)
  for (let i = 0; i < nightState.groundMobs.length; i++) {
    drawMinecraftCreeper(ctx, nightState.groundMobs[i], w, h, t, frontShift);
  }
  for (let i = 0; i < nightState.endermen.length; i++) {
    drawMinecraftEnderman(ctx, nightState.endermen[i], sp, w, h, t, frontShift);
  }
  if (nightState.enderParticles.length > 0) {
    drawNightEnderParticles(ctx, frontShift);
  }

  // 11. Swaying Night Grass & Glowing Night Flowers
  for (let i = 0; i < nightState.flora.length; i++) {
    const fl = nightState.flora[i];
    if (fl.col >= colCount) continue;
    const bh = nightState.hillCols[fl.col % nightState.hillCols.length];
    const bx = fl.col * BL - BL + frontShift;
    const groundY = h - bh * BL;
    const sway = Math.round(Math.sin(t * 1.9 + fl.phase) * 1.5);
    if (fl.kind === "glowFlower") {
      const fg = ctx.createRadialGradient(bx + 16, groundY - 16, 2, bx + 16, groundY - 16, 30);
      fg.addColorStop(0, "rgba(167, 139, 250, 0.20)");
      fg.addColorStop(1, "rgba(96, 165, 250, 0)");
      ctx.fillStyle = fg;
      ctx.fillRect(bx - 16, groundY - 48, 64, 56);
    }
    ctx.drawImage(sp[fl.kind], bx + sway, groundY - BL, BL, BL);
  }

  // 12. Drifting Warm Golden & Moon-Blue Fireflies with Soft Halo
  for (let i = 0; i < nightState.fireflies.length; i++) {
    const ff = nightState.fireflies[i];
    const fx = Math.round(ff.xRatio * w + Math.sin(t * ff.speed + ff.phase) * (ff.swayX || 14) + px * 0.55);
    const fy = Math.round(ff.yRatio * h + Math.cos(t * (ff.speed * 1.18) + ff.phase) * (ff.swayY || 8) + py * 0.4);
    const pulse = 0.5 + 0.5 * Math.sin(t * 2.8 + ff.phase);
    const glow = 0.20 + 0.72 * pulse;
    ctx.save();
    ctx.fillStyle = ff.color || "#fde68a";
    ctx.globalAlpha = glow * 0.26;
    ctx.fillRect(fx - 2, fy - 2, 7, 7);
    ctx.globalAlpha = glow;
    ctx.fillRect(fx, fy, 3, 3);
    ctx.restore();
  }

  // 13. Interactive Left-Click Minecraft Ender Pearls & Portal Particles
  if (nightState.enderPearls.length > 0 || nightState.enderParticles.length > 0) {
    drawNightEnderPearls(ctx, sp);
  }
}

// --- Minecraft Lava Theme: Basalt Shores, Nether Fortress Bridge, Striders & Molten Sea ---
function buildLavaSprites() {
  if (lavaState.sprites) return lavaState.sprites;

  const basaltBlock = makePixelSprite(
    [
      "ddmmllmmddmmllmm",
      "ddmmllmmddmmllmm",
      "ddmmnnmmddmmnnmm",
      "ddmmllmmddmmllmm",
      "ddnnllmmddnnllmm",
      "ddmmllmmddmmllmm",
      "ddmmnnmmddmmnnmm",
      "ddmmllmmddmmllmm",
      "ddmmllmmddmmllmm",
      "ddnnllmmddnnllmm",
      "ddmmllmmddmmllmm",
      "ddmmnnmmddmmnnmm",
      "ddmmllmmddmmllmm",
      "ddmmllmmddmmllmm",
      "ddnnllmmddnnllmm",
      "ddmmllmmddmmllmm",
    ],
    {
      l: "#3f3b45",
      m: "#2d2a32",
      n: "#1e1c22",
      d: "#131116",
    }
  );

  const blackstoneBlock = makePixelSprite(
    [
      "dddddddddddddddd",
      "dmmmmllmmmmlmmmd",
      "dmlmmnnmmmmlmnmd",
      "dmmnnmmddmmnnmmd",
      "dmmmmmmllmmmmnmd",
      "dddddddddddddddd",
      "dmmllmmnnmmllnmd",
      "dmmmmddmmmmmnmmd",
      "dmnmmllmmddmmmmd",
      "dddddddddddddddd",
      "dmlmmmmddmmllnmd",
      "dmmnnmmmmmmnnmmd",
      "dmmllmmnnmmllmmd",
      "dmmmmddmmddmnmmd",
      "dmnmmmmllmmmmmmd",
      "dddddddddddddddd",
    ],
    {
      l: "#363038",
      m: "#262229",
      n: "#1b181e",
      d: "#121015",
    }
  );

  const crimsonNylium = makePixelSprite(
    [
      "llmmllmmllmmllmm",
      "mmllmmrrllmmrrlm",
      "rrllmmllrrllmmrr",
      "mmddrrllmmddrrll",
      "ddnnnnnnnnnnnndd",
      "nnbbnnbbnnbbnnbb",
      "bbnnnnbbbbnnnnbb",
      "nnbbddnnnnbbddnn",
      "ddnnnnbbddnnnnbb",
      "nnbbnnnnbbnnbbnn",
      "bbddbbnnnnbbddbb",
      "nnnnnnbbddnnnnnn",
      "nnbbnnnnbbnnbbnn",
      "bbnnnnbbnnnnnnbb",
      "ddbbddnnnnbbddnn",
      "nnnnnnnnnnnnnnnn",
    ],
    {
      l: "#ef4444",
      m: "#dc2626",
      r: "#991b1b",
      d: "#5c1412",
      n: "#451210",
      b: "#2e0b0a",
    }
  );

  const magmaBlock = makePixelSprite(
    [
      "ddmmddooyyooddmm",
      "dmmmoyyoooommdmd",
      "dmmdyooddmmddomm",
      "dmmmoommmddooyod",
      "ddooyomddoyyoodd",
      "doyyooddmmoommmd",
      "dmoddmmmmoyoodmd",
      "dmmdmmddoyyoommd",
      "ddmddooyyoomddmd",
      "dmmoyyoodmmmoomd",
      "dmmyooddmmmoyyod",
      "ddoommmddooyoodd",
      "dmmddooyyoommmmd",
      "dmmdoyyooddmddmd",
      "ddmooommmdooyodd",
      "ddmmddooyyooddmm",
    ],
    {
      d: "#1c1315",
      m: "#302022",
      o: "#ea580c",
      y: "#fde047",
    }
  );

  const netherBrick = makePixelSprite(
    [
      "dddddddddddddddd",
      "dmmmmmmmdmmmmmml",
      "dmmnnmmmdmmnnmml",
      "dddddddddddddddd",
      "mmmdmmmmmmmdmmmm",
      "mnmdmmnnmmmdmmnn",
      "dddddddddddddddd",
      "dmmmmmmmdmmmmmml",
      "dmmnnmmmdmmnnmml",
      "dddddddddddddddd",
      "mmmdmmmmmmmdmmmm",
      "mnmdmmnnmmmdmmnn",
      "dddddddddddddddd",
      "dmmmmmmmdmmmmmml",
      "dmmnnmmmdmmnnmml",
      "dddddddddddddddd",
    ],
    {
      l: "#471c22",
      m: "#331519",
      n: "#240e11",
      d: "#140709",
    }
  );

  const crimsonFungus = makePixelSprite(
    [
      "................",
      "................",
      "................",
      "................",
      ".....rrrrrr.....",
      "...rryrrrrryr...",
      "..rrrrrryrrrrr..",
      "..rrrrrrrrrrrr..",
      ".ryrrrrryrrrrry.",
      ".ddddddddddddd..",
      "......sss.......",
      "......sss.......",
      "......sss.......",
      "......dss.......",
      "......dss.......",
      "......ddd.......",
    ],
    {
      r: "#dc2626",
      y: "#fef08a",
      d: "#7f1d1d",
      s: "#d6d3d1",
    }
  );

  // 16x16 Glowing Shroomlight Block
  const shroomlightBlock = makePixelSprite(
    [
      "rroooooooooorroo",
      "rooyyyyoooyyyoor",
      "ooywwyyooyywwyoo",
      "ooyywyyyyyywwyoo",
      "oooyyyyyyyyyyooo",
      "rrooyyyoooyyyoor",
      "rooyywwyooywwyor",
      "ooyywwyyyyywwyoo",
      "ooyyyyyoooyyyyoo",
      "oooyyyooooyyyooo",
      "rooyyyyooyyyyoor",
      "ooywwyyooyywwyoo",
      "ooyywyyyyyywwyoo",
      "rooyyyyyyyyyyoor",
      "rrooooyyyyoooorr",
      "rrrooooooooooorr",
    ],
    {
      r: "#9a3412",
      o: "#ea580c",
      y: "#fbbf24",
      w: "#fef08a",
    }
  );

  // 16x16 Gilded Blackstone Block (Blackstone with gold nuggets)
  const gildedBlackstone = makePixelSprite(
    [
      "dddddddddddddddd",
      "dmmmmggmmmmlmmmd",
      "dmlmmgygmmmlmnmd",
      "dmmnnmmddmmggmmd",
      "dmmmmmmllmmgymmd",
      "dddddddddddddddd",
      "dmmggmmnnmmllnmd",
      "dmmgymddmmmmnmmd",
      "dmnmmllmmddggmmd",
      "dddddddddddddddd",
      "dmlmmmmddmmggnmd",
      "dmmggmmmmmmgymmd",
      "dmmgygmnnmmllmmd",
      "dmmmmddmmddmnmmd",
      "dmnmmmmggmmmmmmd",
      "dddddddddddddddd",
    ],
    {
      l: "#363038",
      m: "#262229",
      n: "#1b181e",
      d: "#121015",
      g: "#d97706",
      y: "#fde047",
    }
  );

  // 16x16 Crimson Roots
  const crimsonRoots = makePixelSprite(
    [
      "................",
      "................",
      "................",
      "................",
      "................",
      "................",
      "....l.....l.....",
      "...lr..l..rl....",
      "...rd.lr..dr.l..",
      "..lrd.rd.lrd.rl.",
      "..rdd.rd.rdd.rd.",
      ".lrdd.dd.rdd.dd.",
      ".rddd.dd.ddd.dd.",
      "..ddd.dd.ddd.dd.",
      "..ddd.dd.ddd.dd.",
      "..ddd.dd.ddd.dd.",
    ],
    {
      l: "#fb7185",
      r: "#e11d48",
      d: "#881337",
    }
  );

  // 16x16 Minecraft Pixel-Art Fire Charge / Fireball Sprite
  const fireCharge = makePixelSprite(
    [
      ".....cdrrdc.....",
      "...cdroooordc...",
      "..cdrooyyyoord..",
      ".crooyywwwyyorc.",
      ".drooywwwwwyord.",
      "crooywwlllwwyorc",
      "drooywlllllwyord",
      "rooywwlllllwwyor",
      "rooywwlllllwwyor",
      "drooywlllllwyord",
      "crooywwlllwwyorc",
      ".drooywwwwwyord.",
      ".crooyywwwyyorc.",
      "..cdrooyyyoord..",
      "...cdroooordc...",
      ".....cdrrdc.....",
    ],
    {
      c: "#292524",
      d: "#7f1d1d",
      r: "#dc2626",
      o: "#f97316",
      y: "#fbbf24",
      w: "#fef08a",
      l: "#fffbeb",
    }
  );

  lavaState.sprites = {
    basaltBlock,
    blackstoneBlock,
    gildedBlackstone,
    crimsonNylium,
    magmaBlock,
    netherBrick,
    crimsonFungus,
    crimsonRoots,
    shroomlightBlock,
    fireCharge,
  };
  return lavaState.sprites;
}

function seedLavaEntities() {
  buildLavaSprites();
  const rng = makeSeededRng(0xb45a1709);

  lavaState.terrainCols = [];
  lavaState.backRidgeCols = [];
  lavaState.basaltPillars = [];
  lavaState.ceilingSpikes = [];
  lavaState.lavaFalls = [];
  lavaState.shroomlights = [];
  lavaState.flora = [];
  lavaState.bubbles = [];
  lavaState.embers = [];

  for (let col = 0; col < 64; col++) {
    // Distant Nether basalt cliff silhouette heights
    const ridgeH = Math.max(
      4,
      Math.min(
        9,
        6 + Math.round(Math.sin(col * 0.29 + 0.8) * 1.8 + Math.cos(col * 0.16) * 1.2 + (rng() - 0.5) * 1.1)
      )
    );
    lavaState.backRidgeCols.push(ridgeH);

    // Jagged upper cavern ceiling basalt & netherrack formations
    const ceilBlocks = Math.max(
      1,
      Math.min(4, Math.round(1.4 + Math.sin(col * 0.48 + 0.5) * 1.1 + (rng() > 0.72 ? 1 : 0)))
    );
    lavaState.ceilingSpikes.push({
      col,
      blocks: ceilBlocks,
      hasVine: col % 5 === 2 && rng() > 0.35,
      vineLen: 18 + Math.floor(rng() * 34),
    });

    const isIsland =
      (col >= 4 && col <= 12) ||
      (col >= 19 && col <= 26) ||
      (col >= 32 && col <= 41) ||
      (col >= 46 && col <= 54);
    const heightBlocks = isIsland
      ? 2 + Math.round(Math.sin(col * 0.65) * 0.6 + 0.8) + (col === 8 || col === 36 ? 1 : 0)
      : 1;
    const isCrimson = (col >= 33 && col <= 40) || (col >= 6 && col <= 10);
    const isMagma = col === 11 || col === 22 || col === 24 || col === 39 || col === 49;
    const isGilded = !isCrimson && (col === 20 || col === 48 || col === 52);

    lavaState.terrainCols.push({
      heightBlocks,
      isCrimson,
      isMagma,
      isGilded,
      useBlackstone: col % 2 === 0 && !isCrimson,
    });

    if (isIsland && isCrimson) {
      if (col === 7 || col === 35 || col === 38) {
        lavaState.flora.push({ col, kind: "crimsonFungus", phase: rng() * 6.28 });
      } else if (rng() < 0.55) {
        lavaState.flora.push({ col, kind: "crimsonRoots", phase: rng() * 6.28 });
      }
    }
  }

  // Tall Basalt Delta columns rising from behind the lava sea
  const pillarCols = [9, 16, 29, 43, 56];
  for (let i = 0; i < pillarCols.length; i++) {
    lavaState.basaltPillars.push({
      col: pillarCols[i],
      widthBlocks: i % 2 === 0 ? 1 : 2,
    });
  }

  // Glowing molten lavafalls pouring from ceiling into the lava sea
  lavaState.lavaFalls = [
    { xRatio: 0.21, width: 14, speed: 46, phase: 0.4 },
    { xRatio: 0.61, width: 20, speed: 54, phase: 1.9 },
    { xRatio: 0.88, width: 12, speed: 42, phase: 3.3 },
  ];

  // Glowing Shroomlight clusters embedded in ceiling overhangs
  lavaState.shroomlights = [
    { col: 13 },
    { col: 28 },
    { col: 44 },
  ];

  lavaState.striders = [
    { xRatio: 0.28, dir: 1, speedPx: 21, scale: 0.82, phase: 0.3, hasBaby: false },
    { xRatio: 0.68, dir: -1, speedPx: 18, scale: 1.0, phase: 2.1, hasBaby: true },
    { xRatio: 0.86, dir: 1, speedPx: 15, scale: 0.72, phase: 4.0, hasBaby: false },
  ];

  // Distant floating Nether Ghasts drifting slowly through upper cavern fog
  lavaState.ghasts = [
    { xRatio: 0.42, yRatio: 0.27, dir: 1, speedPx: 14, scale: 0.86, phase: 0.7 },
    { xRatio: 0.79, yRatio: 0.21, dir: -1, speedPx: 11, scale: 0.62, phase: 2.5 },
  ];

  for (let i = 0; i < 14; i++) {
    lavaState.bubbles.push({
      xRatio: 0.05 + rng() * 0.90,
      yOffset: Math.floor(rng() * 42),
      speed: 0.48 + rng() * 0.55,
      phase: rng() * Math.PI * 2,
    });
  }

  const emberColors = ["#fef08a", "#fde047", "#fbbf24", "#fb923c", "#f97316", "#ef4444", "#a8a29e"];
  for (let i = 0; i < 58; i++) {
    const isAsh = i % 6 === 0;
    lavaState.embers.push({
      xRatio: 0.03 + rng() * 0.94,
      yOffset: rng(),
      speed: isAsh ? 0.035 + rng() * 0.035 : 0.06 + rng() * 0.085,
      swayAmp: 5 + rng() * 13,
      size: isAsh ? 2 : rng() > 0.78 ? 4 : rng() > 0.35 ? 3 : 2,
      color: isAsh ? "#78716c" : emberColors[Math.floor(rng() * (emberColors.length - 1))],
      isAsh,
      phase: rng() * Math.PI * 2,
    });
  }
}

function stepLavaEntities(dt, effectiveDt, w, h) {
  for (let i = 0; i < lavaState.striders.length; i++) {
    const st = lavaState.striders[i];
    if (typeof st.x !== "number") st.x = st.xRatio * w;
    st.x += st.dir * st.speedPx * effectiveDt;
    const margin = 90;
    if (st.dir > 0 && st.x > w + margin) st.x = -margin;
    else if (st.dir < 0 && st.x < -margin) st.x = w + margin;
  }

  for (let i = 0; i < lavaState.ghasts.length; i++) {
    const gh = lavaState.ghasts[i];
    if (typeof gh.x !== "number") gh.x = gh.xRatio * w;
    gh.x += gh.dir * gh.speedPx * effectiveDt;
    const margin = 120;
    if (gh.dir > 0 && gh.x > w + margin) gh.x = -margin;
    else if (gh.dir < 0 && gh.x < -margin) gh.x = w + margin;
    if (gh.shootTimer > 0) {
      gh.shootTimer = Math.max(0, gh.shootTimer - dt);
    }
  }

  stepLavaFireballs(dt, w, h);
}

function spawnLavaFireball(tx, ty) {
  if (getActiveTheme() !== "lava" || state.gameRunning) return;
  const w = oceanState.width || window.innerWidth || 1280;
  const h = oceanState.height || window.innerHeight || 800;
  const px = oceanState.mouseX * 16;
  const py = oceanState.mouseY * 6;
  const t = oceanState.simTime || 0;

  // Prefer launching directly from the nearest visible Ghast's mouth (>= 110px away)
  let sx = null;
  let sy = null;
  let bestDist = Infinity;
  let firingGhast = null;

  for (let i = 0; i < lavaState.ghasts.length; i++) {
    const gh = lavaState.ghasts[i];
    const gx = Math.round((typeof gh.x === "number" ? gh.x : gh.xRatio * w) + px * 0.24);
    const gy = Math.round(gh.yRatio * h + Math.sin(t * 1.15 + gh.phase) * 9 + py * 0.18);
    if (gx < 24 || gx > w - 24 || gy < 24 || gy > h - 24) continue;
    const mx = gx + gh.dir * Math.round(5 * gh.scale);
    const my = gy + 8;
    const d = Math.hypot(tx - mx, ty - my);
    if (d >= 110 && d < bestDist) {
      bestDist = d;
      sx = mx;
      sy = my;
      firingGhast = gh;
    }
  }

  if (firingGhast) {
    firingGhast.shootTimer = 0.36;
  } else {
    // Otherwise launch from a natural upper/side cavern point (~270-410px away)
    const dist = 270 + Math.random() * 140;
    const openMidX = 226 + Math.max(200, w - 226) * 0.5;
    const fromLeft = tx > openMidX;
    const dyRatio = ty > h * 0.34 ? -(0.38 + Math.random() * 0.34) : 0.14 + Math.random() * 0.26;
    const dyOffset = dyRatio * dist;
    const dxMag = Math.sqrt(Math.max(1, dist * dist - dyOffset * dyOffset));
    sx = tx + (fromLeft ? -dxMag : dxMag);
    sy = Math.max(28, Math.min(h - 110, ty + dyOffset));
  }

  const dx = tx - sx;
  const dy = ty - sy;
  const travelDist = Math.max(1, Math.hypot(dx, dy));
  const speed = 630 + Math.random() * 125;
  const flightTime = Math.max(0.14, travelDist / speed);
  const vx = dx / flightTime;
  const vy = dy / flightTime;

  if (lavaState.fireballs.length >= 10) {
    lavaState.fireballs.shift();
  }
  lavaState.fireballs.push({
    x: sx,
    y: sy,
    targetX: tx,
    targetY: ty,
    vx,
    vy,
    g: 0,
    rot: Math.random() * Math.PI * 2,
    spinSpeed: (vx >= 0 ? 1 : -1) * (8.5 + Math.random() * 3.5),
    life: 0,
    maxLife: flightTime,
    trailAccum: 0,
    phase: Math.random() * Math.PI * 2,
  });

  // Fiery launch ignition flash & muzzle sparks at origin
  lavaState.fireballParticles.push({
    kind: "ring",
    x: sx,
    y: sy,
    r0: 4,
    r1: 22,
    color: "#fde047",
    outerColor: "#f97316",
    life: 0,
    maxLife: 0.22,
  });

  const muzzleColors = ["#fffbeb", "#fef08a", "#fbbf24", "#f97316", "#ef4444"];
  for (let i = 0; i < 7; i++) {
    const a = (Math.PI * 2 * i) / 7 + (Math.random() - 0.5) * 0.35;
    const sp = 40 + Math.random() * 85;
    lavaState.fireballParticles.push({
      kind: "ember",
      x: sx,
      y: sy,
      vx: Math.cos(a) * sp,
      vy: Math.sin(a) * sp,
      g: 120,
      drag: 2.4,
      size: i % 2 === 0 ? 4 : 3,
      color: muzzleColors[i % muzzleColors.length],
      life: 0,
      maxLife: 0.22 + Math.random() * 0.16,
    });
  }

  while (lavaState.fireballParticles.length > 300) {
    lavaState.fireballParticles.shift();
  }

  updateOceanAnimationMode();
}

function explodeLavaFireball(fb) {
  // Bright molten shockwave ring + center blast flash
  lavaState.fireballParticles.push({
    kind: "ring",
    x: fb.x,
    y: fb.y,
    r0: 8,
    r1: 54,
    color: "#fffbeb",
    outerColor: "#ea580c",
    life: 0,
    maxLife: 0.38,
  });

  const flamePalette = ["#fffbeb", "#fef08a", "#fbbf24", "#fb923c", "#f97316", "#ef4444", "#dc2626"];
  const smokePalette = ["#1c1917", "#292524", "#44403c", "#57534e"];

  // Vivid pixel fire & molten ember burst
  for (let i = 0; i < 18; i++) {
    const a = (Math.PI * 2 * i) / 18 + (Math.random() - 0.5) * 0.3;
    const sp = 75 + Math.random() * 175;
    lavaState.fireballParticles.push({
      kind: "ember",
      x: fb.x + (Math.random() - 0.5) * 8,
      y: fb.y + (Math.random() - 0.5) * 8,
      vx: Math.cos(a) * sp,
      vy: Math.sin(a) * sp - 30,
      g: 260,
      drag: 1.8,
      size: i % 3 === 0 ? 6 : i % 2 === 0 ? 5 : 3,
      color: flamePalette[i % flamePalette.length],
      life: 0,
      maxLife: 0.42 + Math.random() * 0.34,
    });
  }

  // Rising dark charcoal smoke puffs
  for (let i = 0; i < 8; i++) {
    const a = Math.random() * Math.PI * 2;
    const sp = 24 + Math.random() * 58;
    lavaState.fireballParticles.push({
      kind: "smoke",
      x: fb.x + (Math.random() - 0.5) * 14,
      y: fb.y + (Math.random() - 0.5) * 14,
      vx: Math.cos(a) * sp,
      vy: Math.sin(a) * sp - 42 - Math.random() * 34,
      g: -36,
      drag: 1.4,
      size: 6 + Math.floor(Math.random() * 5),
      color: smokePalette[i % smokePalette.length],
      life: 0,
      maxLife: 0.58 + Math.random() * 0.36,
    });
  }
}

function stepLavaFireballs(dt, w, h) {
  const flameTrailColors = ["#fef08a", "#fbbf24", "#f97316", "#ea580c", "#dc2626"];
  const smokeTrailColors = ["#1c1917", "#292524", "#44403c"];

  for (let i = lavaState.fireballs.length - 1; i >= 0; i--) {
    const fb = lavaState.fireballs[i];
    fb.x += fb.vx * dt;
    fb.vy += (fb.g || 0) * dt;
    fb.y += fb.vy * dt;
    fb.rot += fb.spinSpeed * dt;
    fb.life += dt;

    fb.trailAccum += dt;
    while (fb.trailAccum >= 0.012) {
      fb.trailAccum -= 0.012;
      const spd = Math.hypot(fb.vx, fb.vy) || 1;
      const tailX = fb.x - (fb.vx / spd) * 12;
      const tailY = fb.y - (fb.vy / spd) * 12;

      // Blazing pixel flame trail chunk
      lavaState.fireballParticles.push({
        kind: "ember",
        x: tailX + (Math.random() - 0.5) * 8,
        y: tailY + (Math.random() - 0.5) * 8,
        vx: -fb.vx * 0.08 + (Math.random() - 0.5) * 32,
        vy: -fb.vy * 0.08 - 14 - Math.random() * 24,
        g: -22,
        drag: 2.1,
        size: Math.random() > 0.45 ? 5 : 4,
        color: flameTrailColors[Math.floor(Math.random() * flameTrailColors.length)],
        life: 0,
        maxLife: 0.26 + Math.random() * 0.18,
      });

      // Charcoal smoke wisp behind flame trail
      if (Math.random() > 0.32) {
        lavaState.fireballParticles.push({
          kind: "smoke",
          x: tailX + (Math.random() - 0.5) * 9,
          y: tailY + (Math.random() - 0.5) * 9,
          vx: -fb.vx * 0.04 + (Math.random() - 0.5) * 22,
          vy: -24 - Math.random() * 28,
          g: -25,
          drag: 1.3,
          size: 5 + Math.floor(Math.random() * 4),
          color: smokeTrailColors[Math.floor(Math.random() * smokeTrailColors.length)],
          life: 0,
          maxLife: 0.42 + Math.random() * 0.26,
        });
      }
    }

    if (fb.life >= fb.maxLife) {
      if (typeof fb.targetX === "number" && typeof fb.targetY === "number") {
        fb.x = fb.targetX;
        fb.y = fb.targetY;
      }
      explodeLavaFireball(fb);
      lavaState.fireballs.splice(i, 1);
      continue;
    }

    if (fb.x < -600 || fb.x > w + 600 || fb.y < -600 || fb.y > h + 600) {
      lavaState.fireballs.splice(i, 1);
    }
  }

  while (lavaState.fireballParticles.length > 300) {
    lavaState.fireballParticles.shift();
  }

  for (let i = lavaState.fireballParticles.length - 1; i >= 0; i--) {
    const p = lavaState.fireballParticles[i];
    p.life += dt;
    if (p.life >= p.maxLife) {
      lavaState.fireballParticles.splice(i, 1);
      continue;
    }
    if (p.kind !== "ring") {
      const damp = Math.max(0, 1 - (p.drag || 1.5) * dt);
      p.vx *= damp;
      p.vy = p.vy * damp + (p.g || 0) * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
    }
  }
}

function drawLavaFireballs(ctx, sp, t) {
  // 1. Charcoal smoke puffs, flame trails, molten explosion embers & shockwave rings
  for (let i = 0; i < lavaState.fireballParticles.length; i++) {
    const p = lavaState.fireballParticles[i];
    const ratio = p.life / p.maxLife;
    const fade = Math.max(0, 1 - ratio);

    ctx.save();
    if (p.kind === "ring") {
      const r = p.r0 + (p.r1 - p.r0) * (1 - Math.pow(1 - ratio, 2));
      const rx = Math.round(p.x);
      const ry = Math.round(p.y);

      // Hot radial blast flash
      const flash = ctx.createRadialGradient(rx, ry, 1, rx, ry, r);
      flash.addColorStop(0, `rgba(255, 251, 235, ${(fade * 0.72).toFixed(3)})`);
      flash.addColorStop(0.45, `rgba(249, 115, 22, ${(fade * 0.36).toFixed(3)})`);
      flash.addColorStop(1, "rgba(220, 38, 38, 0)");
      ctx.fillStyle = flash;
      ctx.fillRect(rx - r - 4, ry - r - 4, (r + 4) * 2, (r + 4) * 2);

      ctx.globalAlpha = fade * 0.85;
      ctx.strokeStyle = p.outerColor || "#f97316";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(rx, ry, r, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = p.color || "#fef08a";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(rx, ry, r * 0.65, 0, Math.PI * 2);
      ctx.stroke();
    } else if (p.kind === "smoke") {
      const sz = Math.round(p.size * (0.85 + ratio * 0.65));
      ctx.globalAlpha = fade * 0.62;
      ctx.fillStyle = p.color;
      ctx.fillRect(Math.round(p.x - sz * 0.5), Math.round(p.y - sz * 0.5), sz, sz);
    } else {
      const sz = Math.max(2, Math.round(p.size * (1 - ratio * 0.45)));
      ctx.globalAlpha = fade * 0.96;
      ctx.fillStyle = p.color;
      ctx.fillRect(Math.round(p.x - sz * 0.5), Math.round(p.y - sz * 0.5), sz, sz);
    }
    ctx.restore();
  }

  // 2. Blazing Spinning Pixel-Art Fire Charge Projectiles
  for (let i = 0; i < lavaState.fireballs.length; i++) {
    const fb = lavaState.fireballs[i];
    const fx = Math.round(fb.x);
    const fy = Math.round(fb.y);
    const pulse = 1 + Math.sin(t * 28 + fb.phase) * 0.1;
    const drawSize = Math.round(28 * pulse);

    ctx.save();
    // Intense molten radial heat halo around fireball
    const halo = ctx.createRadialGradient(fx, fy, 3, fx, fy, 34 * pulse);
    halo.addColorStop(0, "rgba(255, 251, 235, 0.78)");
    halo.addColorStop(0.32, "rgba(251, 146, 60, 0.46)");
    halo.addColorStop(0.68, "rgba(220, 38, 38, 0.18)");
    halo.addColorStop(1, "rgba(185, 28, 28, 0)");
    ctx.fillStyle = halo;
    ctx.fillRect(fx - 40, fy - 40, 80, 80);

    ctx.translate(fx, fy);
    ctx.rotate(fb.rot);
    ctx.imageSmoothingEnabled = false;
    if (sp?.fireCharge) {
      ctx.drawImage(sp.fireCharge, -drawSize * 0.5, -drawSize * 0.5, drawSize, drawSize);
    } else {
      ctx.fillStyle = "#f97316";
      ctx.fillRect(-10, -10, 20, 20);
      ctx.fillStyle = "#fef08a";
      ctx.fillRect(-5, -5, 10, 10);
    }
    ctx.restore();
  }
}

function drawNetherGhast(ctx, gh, w, h, t, px, py) {
  const x = Math.round((typeof gh.x === "number" ? gh.x : gh.xRatio * w) + px * 0.24);
  const floatY = Math.sin(t * 1.15 + gh.phase) * 9;
  const y = Math.round(gh.yRatio * h + floatY + py * 0.18);
  const u = 2.1 * gh.scale;

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(gh.dir, 1);
  ctx.globalAlpha = gh.scale < 0.7 ? 0.44 : 0.62;

  // Soft warm under-lit magma reflection on Ghast belly
  const bellyGlow = ctx.createRadialGradient(0, 6 * u, 2, 0, 4 * u, 18 * u);
  bellyGlow.addColorStop(0, "rgba(251, 146, 60, 0.25)");
  bellyGlow.addColorStop(1, "rgba(234, 88, 12, 0)");
  ctx.fillStyle = bellyGlow;
  ctx.fillRect(-18 * u, -12 * u, 36 * u, 32 * u);

  // Swaying lower tentacles
  const tentOffsets = [-5.5, -2.5, 0.5, 3.5];
  for (let i = 0; i < tentOffsets.length; i++) {
    const tx = tentOffsets[i] * u;
    const sway = Math.sin(t * 2.8 + gh.phase + i * 0.9) * 1.8 * u;
    const len = (6 + (i % 2) * 2.5) * u;
    ctx.fillStyle = i % 2 === 0 ? "#9ca3af" : "#cbd5e1";
    ctx.fillRect(Math.round(tx + sway * 0.4), 6 * u, Math.ceil(1.8 * u), Math.ceil(len * 0.55));
    ctx.fillRect(Math.round(tx + sway), Math.round(6 * u + len * 0.5), Math.ceil(1.6 * u), Math.ceil(len * 0.5));
  }

  // Boxy Minecraft Ghast cube body shaded by Nether fog & magma underlight
  ctx.fillStyle = "#d1d5db";
  ctx.fillRect(-8 * u, -8 * u, 16 * u, 15 * u);
  // Top shadow band
  ctx.fillStyle = "#9ca3af";
  ctx.fillRect(-8 * u, -8 * u, 16 * u, 3 * u);
  // Warm orange magma under-rim on bottom of cube
  ctx.fillStyle = "#fdba74";
  ctx.fillRect(-8 * u, 5.2 * u, 16 * u, 1.8 * u);
  // Subtle pixel gill/tear markings
  ctx.fillStyle = "#94a3b8";
  ctx.fillRect(-5 * u, -1 * u, 1.5 * u, 3 * u);
  ctx.fillRect(-2 * u, -4 * u, 2 * u, 1.5 * u);

  // Sleepy/brooding Ghast face oriented forward (lights up fiery when firing!)
  const firing = gh.shootTimer > 0;
  ctx.fillStyle = "#374151";
  ctx.fillRect(1 * u, -2.2 * u, 2.5 * u, 1.3 * u);
  ctx.fillRect(5 * u, -2.2 * u, 2.2 * u, 1.3 * u);
  // Glowing ember-lit eye slit & mouth
  ctx.fillStyle = firing ? "#fef08a" : "#ef4444";
  ctx.fillRect(1.6 * u, -1.7 * u, 1.3 * u, 0.8 * u);
  ctx.fillRect(5.4 * u, -1.7 * u, 1.2 * u, 0.8 * u);
  if (firing) {
    ctx.fillStyle = "#dc2626";
    ctx.fillRect(2.7 * u, 0.8 * u, 3.4 * u, 3.2 * u);
    ctx.fillStyle = "#fef08a";
    ctx.fillRect(3.4 * u, 1.4 * u, 2.0 * u, 1.9 * u);
  } else {
    ctx.fillStyle = "#451a1a";
    ctx.fillRect(3.2 * u, 1.2 * u, 2.4 * u, 2.2 * u);
  }

  ctx.restore();
}

function drawBackgroundStrider(ctx, st, lavaY, w, t, px) {
  const x = Math.round((typeof st.x === "number" ? st.x : st.xRatio * w) + px * 0.5);
  const walk = t * 5.2 + st.phase;
  const bob = -Math.abs(Math.sin(walk)) * 2.2;
  const y = Math.round(lavaY - 2 + bob);
  const u = 1.65 * st.scale;

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(st.dir, 1);

  const strideA = Math.round(Math.sin(walk) * 4 * u);
  const strideB = -strideA;
  ctx.fillStyle = "#450a0a";
  ctx.fillRect(-5 * u + strideA, -1 * u, 3 * u, 9 * u);
  ctx.fillStyle = "#7f1d1d";
  ctx.fillRect(2 * u + strideB, -1 * u, 3 * u, 9 * u);

  ctx.fillStyle = "#fef08a";
  ctx.fillRect(-7 * u + strideA, 6 * u, 7 * u, 2 * u);
  ctx.fillRect(0 * u + strideB, 6 * u, 7 * u, 2 * u);

  ctx.fillStyle = "#991b1b";
  ctx.fillRect(-9 * u, -11 * u, 18 * u, 11 * u);
  ctx.fillStyle = "#dc2626";
  ctx.fillRect(-8 * u, -11 * u, 16 * u, 8 * u);
  ctx.fillStyle = "#ef4444";
  ctx.fillRect(-7 * u, -11 * u, 14 * u, 3 * u);

  const flutter = Math.round(Math.sin(t * 9 + st.phase) * 1.2);
  ctx.fillStyle = "#e5e7eb";
  ctx.fillRect(-11 * u, -10 * u + flutter, 3 * u, 1.5 * u);
  ctx.fillRect(-11 * u, -7 * u - flutter, 3 * u, 1.5 * u);
  ctx.fillRect(-10 * u, -4 * u + flutter, 2 * u, 1.5 * u);

  ctx.fillStyle = "#fef08a";
  ctx.fillRect(4 * u, -7 * u, 3 * u, 3 * u);
  ctx.fillStyle = "#1f2937";
  ctx.fillRect(6 * u, -6 * u, 1.2 * u, 2 * u);

  // Cute baby Strider riding piggyback on parent Strider
  if (st.hasBaby) {
    const bu = u * 0.52;
    const babyBob = Math.round(Math.sin(walk * 1.2 + 0.6) * 0.8);
    ctx.save();
    ctx.translate(-1 * u, -11 * u + babyBob);
    ctx.fillStyle = "#7f1d1d";
    ctx.fillRect(-3 * bu, -2 * bu, 2 * bu, 3 * bu);
    ctx.fillRect(2 * bu, -2 * bu, 2 * bu, 3 * bu);
    ctx.fillStyle = "#dc2626";
    ctx.fillRect(-7 * bu, -11 * bu, 14 * bu, 9 * bu);
    ctx.fillStyle = "#f87171";
    ctx.fillRect(-6 * bu, -11 * bu, 12 * bu, 3 * bu);
    ctx.fillStyle = "#fef08a";
    ctx.fillRect(3 * bu, -7 * bu, 2.5 * bu, 2.5 * bu);
    ctx.fillStyle = "#1f2937";
    ctx.fillRect(4.4 * bu, -6.3 * bu, 1 * bu, 1.5 * bu);
    ctx.restore();
  }

  ctx.restore();
}

function renderLavaFrame(t) {
  const ctx = oceanState.ctx;
  const w = oceanState.width;
  const h = oceanState.height;
  const sp = lavaState.sprites || buildLavaSprites();
  if (!ctx || w <= 0 || h <= 0) return;

  ctx.imageSmoothingEnabled = false;
  const px = oceanState.mouseX * 16;
  const py = oceanState.mouseY * 6;
  const BL = 32;
  const colCount = Math.ceil((w + BL * 2) / BL);
  const lavaBaseY = h - 86 + Math.round(py * 0.25);

  // 0. Rich Crimson-Volcanic Nether Cavern Atmosphere
  const cavGrad = ctx.createLinearGradient(0, 0, 0, h);
  cavGrad.addColorStop(0, "#070406");
  cavGrad.addColorStop(0.26, "#140709");
  cavGrad.addColorStop(0.56, "#280b0a");
  cavGrad.addColorStop(0.82, "#4c130a");
  cavGrad.addColorStop(1, "#82200c");
  ctx.fillStyle = cavGrad;
  ctx.fillRect(0, 0, w, h);

  // Broad warm ambient magma bloom rising from the molten sea across lower sky
  const seaBloom = ctx.createLinearGradient(0, h - 260, 0, h);
  seaBloom.addColorStop(0, "rgba(234, 88, 12, 0)");
  seaBloom.addColorStop(0.55, "rgba(249, 115, 22, 0.10)");
  seaBloom.addColorStop(1, "rgba(251, 191, 36, 0.24)");
  ctx.fillStyle = seaBloom;
  ctx.fillRect(0, h - 260, w, 260);

  // Upward volcanic heat shafts rising from the lava sea
  for (let i = 0; i < 4; i++) {
    const sx = w * (0.24 + i * 0.19) + Math.sin(t * 0.42 + i) * 20 + px * 0.22;
    const beam = ctx.createLinearGradient(sx, h - 70, sx + 42, h * 0.18);
    beam.addColorStop(0, "rgba(251, 146, 60, 0.115)");
    beam.addColorStop(0.55, "rgba(234, 88, 12, 0.045)");
    beam.addColorStop(1, "rgba(185, 28, 28, 0)");
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(sx - 58, h);
    ctx.lineTo(sx + 58, h);
    ctx.lineTo(sx + 104, h * 0.16);
    ctx.lineTo(sx - 12, h * 0.16);
    ctx.closePath();
    ctx.fill();
  }

  // 1. Distant Basalt Cliff Ridges & Towering Basalt Delta Pillars in Nether Fog
  const ridgeShift = Math.round(px * 0.18);
  for (let col = 0; col < colCount; col++) {
    const rh = lavaState.backRidgeCols.length > 0
      ? lavaState.backRidgeCols[col % lavaState.backRidgeCols.length]
      : 6;
    const bx = col * BL - BL + ridgeShift;
    const topY = h - rh * BL;
    ctx.fillStyle = "#1b090b";
    ctx.fillRect(bx, topY, BL + 1, rh * BL);
    ctx.fillStyle = "rgba(251, 146, 60, 0.09)";
    ctx.fillRect(bx, topY, BL + 1, 3);
  }

  for (let i = 0; i < lavaState.basaltPillars.length; i++) {
    const pil = lavaState.basaltPillars[i];
    if (pil.col >= colCount) continue;
    const pxCol = pil.col * BL - BL + Math.round(px * 0.24);
    const pw = pil.widthBlocks * BL;
    ctx.fillStyle = "#170a0d";
    ctx.fillRect(pxCol, 34, pw, h - 34);
    // Vertical basalt column striations + warm magma edge reflection
    ctx.fillStyle = "#241115";
    ctx.fillRect(pxCol + 5, 34, 6, h - 34);
    ctx.fillStyle = "rgba(249, 115, 22, 0.12)";
    ctx.fillRect(pxCol + pw - 4, h * 0.45, 4, h * 0.55);
  }

  // 2. Distant Floating Nether Ghasts
  for (let i = 0; i < lavaState.ghasts.length; i++) {
    drawNetherGhast(ctx, lavaState.ghasts[i], w, h, t, px, py);
  }

  // 3. Glowing Molten Lavafalls Pouring from Upper Cavern into the Lava Sea
  for (let i = 0; i < lavaState.lavaFalls.length; i++) {
    const lf = lavaState.lavaFalls[i];
    const fx = Math.round(lf.xRatio * w + px * 0.30);
    const fw = lf.width;

    // Ambient radial glow column around lavafall
    const colGlow = ctx.createLinearGradient(fx - 26, 0, fx + fw + 26, 0);
    colGlow.addColorStop(0, "rgba(234, 88, 12, 0)");
    colGlow.addColorStop(0.5, "rgba(251, 146, 60, 0.16)");
    colGlow.addColorStop(1, "rgba(234, 88, 12, 0)");
    ctx.fillStyle = colGlow;
    ctx.fillRect(fx - 26, 36, fw + 52, lavaBaseY - 28);

    // Outer orange lava stream
    ctx.fillStyle = "#ea580c";
    ctx.fillRect(fx, 36, fw, lavaBaseY - 32);
    ctx.fillStyle = "#fb923c";
    ctx.fillRect(fx + 2, 36, Math.max(4, fw - 4), lavaBaseY - 32);

    // Animated downward bright yellow-white magma pulses
    const pulseStep = 28;
    const scroll = (t * lf.speed + lf.phase * 20) % pulseStep;
    ctx.fillStyle = "#fef08a";
    for (let y = 36 + scroll; y < lavaBaseY - 6; y += pulseStep) {
      ctx.fillRect(fx + Math.floor(fw * 0.25), Math.round(y), Math.max(3, Math.floor(fw * 0.5)), 11);
    }

    // Bright splash pool & sparks where lavafall hits the lava sea
    const splashGlow = ctx.createRadialGradient(fx + fw * 0.5, lavaBaseY + 2, 3, fx + fw * 0.5, lavaBaseY + 2, 44);
    splashGlow.addColorStop(0, "rgba(254, 240, 138, 0.55)");
    splashGlow.addColorStop(0.5, "rgba(251, 146, 60, 0.22)");
    splashGlow.addColorStop(1, "rgba(234, 88, 12, 0)");
    ctx.fillStyle = splashGlow;
    ctx.fillRect(fx - 40, lavaBaseY - 36, fw + 80, 72);

    const splashW = fw + 10 + Math.round(Math.sin(t * 7 + lf.phase) * 3);
    ctx.fillStyle = "#fef9c3";
    ctx.fillRect(Math.round(fx + fw * 0.5 - splashW * 0.5), lavaBaseY - 2, splashW, 4);
  }

  // 4. Mid-ground Minecraft Nether Fortress Bridge, Arched Piers & Soul/Blaze Braziers
  const bridgeShift = Math.round(px * 0.35);
  const bridgeY = h - 198;
  for (let col = 0; col < colCount; col++) {
    const bx = col * BL - BL + bridgeShift;
    // Arched support piers every 7 columns + arch corbels
    if (col % 7 === 3) {
      for (let pyRow = 1; pyRow <= 5; pyRow++) {
        ctx.drawImage(sp.netherBrick, bx, bridgeY + pyRow * BL, BL, BL);
      }
    } else if (col % 7 === 2 || col % 7 === 4) {
      ctx.drawImage(sp.netherBrick, bx, bridgeY + BL, BL, 16);
    }

    // Bridge deck + battlements
    ctx.drawImage(sp.netherBrick, bx, bridgeY, BL, BL);
    // Warm under-deck magma bounce light
    ctx.fillStyle = "rgba(251, 146, 60, 0.11)";
    ctx.fillRect(bx, bridgeY + BL - 3, BL, 3);

    if (col % 2 === 0) {
      ctx.fillStyle = "#2a1014";
      ctx.fillRect(bx + 2, bridgeY - 12, BL - 4, 12);
      ctx.fillStyle = "#3f171d";
      ctx.fillRect(bx + 2, bridgeY - 12, BL - 4, 3);
    }

    // Alternating Blaze Gold & Soul-Fire Cyan Fortress Lantern Sconces
    if (col % 14 === 6 || col % 14 === 13) {
      const isSoul = col % 14 === 13;
      const flicker = 0.30 + Math.sin(t * 6.5 + col) * 0.05;
      const fGlow = ctx.createRadialGradient(bx + 16, bridgeY - 15, 2, bx + 16, bridgeY - 15, 52);
      if (isSoul) {
        fGlow.addColorStop(0, `rgba(103, 232, 249, ${flicker.toFixed(3)})`);
        fGlow.addColorStop(0.5, "rgba(34, 211, 238, 0.12)");
        fGlow.addColorStop(1, "rgba(6, 182, 212, 0)");
      } else {
        fGlow.addColorStop(0, `rgba(253, 224, 71, ${(flicker + 0.06).toFixed(3)})`);
        fGlow.addColorStop(0.5, "rgba(249, 115, 22, 0.14)");
        fGlow.addColorStop(1, "rgba(234, 88, 12, 0)");
      }
      ctx.fillStyle = fGlow;
      ctx.fillRect(bx - 36, bridgeY - 68, 104, 104);

      // Iron brazier cup + flickering pixel flame
      ctx.fillStyle = "#1e1b18";
      ctx.fillRect(bx + 10, bridgeY - 14, 12, 4);
      const flameH = 7 + Math.round(Math.sin(t * 11 + col) * 1.5);
      ctx.fillStyle = isSoul ? "#22d3ee" : "#f97316";
      ctx.fillRect(bx + 11, bridgeY - 14 - flameH, 10, flameH);
      ctx.fillStyle = isSoul ? "#cffafe" : "#fef08a";
      ctx.fillRect(bx + 13, bridgeY - 12 - Math.max(3, flameH - 3), 6, Math.max(3, flameH - 3));
    }
  }

  // 5. Upper Cavern Basalt Ceiling Overhangs, Weeping Vines & Glowing Shroomlights
  const ceilShift = Math.round(px * 0.42);
  for (let col = 0; col < colCount; col++) {
    const cs = lavaState.ceilingSpikes[col % lavaState.ceilingSpikes.length];
    const bx = col * BL - BL + ceilShift;
    const hPx = cs.blocks * 18;
    ctx.fillStyle = "#120709";
    ctx.fillRect(bx, 36, BL + 1, hPx);
    ctx.fillStyle = "#220d11";
    ctx.fillRect(bx + 4, 36 + hPx - 5, BL - 8, 5);

    if (cs.hasVine) {
      const sway = Math.round(Math.sin(t * 1.8 + col) * 2);
      ctx.fillStyle = "#991b1b";
      ctx.fillRect(bx + 14 + sway, 36 + hPx, 3, cs.vineLen);
      ctx.fillStyle = "#ef4444";
      ctx.fillRect(bx + 14 + sway, 36 + hPx + cs.vineLen - 6, 3, 6);
    }
  }

  for (let i = 0; i < lavaState.shroomlights.length; i++) {
    const sl = lavaState.shroomlights[i];
    if (sl.col >= colCount) continue;
    const bx = sl.col * BL - BL + ceilShift;
    const by = 44;
    const sGlow = ctx.createRadialGradient(bx + 16, by + 16, 4, bx + 16, by + 16, 74);
    sGlow.addColorStop(0, "rgba(254, 240, 138, 0.30)");
    sGlow.addColorStop(0.5, "rgba(249, 115, 22, 0.10)");
    sGlow.addColorStop(1, "rgba(234, 88, 12, 0)");
    ctx.fillStyle = sGlow;
    ctx.fillRect(bx - 58, by - 40, 148, 148);
    ctx.drawImage(sp.shroomlightBlock, bx, by, BL, BL);
  }

  // 6. Multi-Layered Molten Bubbling Lava Ocean
  const lavaGrad = ctx.createLinearGradient(0, lavaBaseY - 6, 0, h);
  lavaGrad.addColorStop(0, "#fdba74");
  lavaGrad.addColorStop(0.14, "#fb923c");
  lavaGrad.addColorStop(0.42, "#ea580c");
  lavaGrad.addColorStop(0.76, "#b91c1c");
  lavaGrad.addColorStop(1, "#6b1111");
  ctx.fillStyle = lavaGrad;
  ctx.fillRect(0, lavaBaseY, w, h - lavaBaseY);

  // Flowing molten surface crust, dark cooling magma plates & bright yellow veins
  for (let x = 0; x < w + 16; x += 16) {
    const wave = Math.round(Math.sin(x * 0.028 + t * 2.1) * 2.5);
    ctx.fillStyle = "#f97316";
    ctx.fillRect(x, lavaBaseY + wave - 3, 16, 6);
    const band = Math.floor(x / 16) + Math.floor(t * 2.2);
    if (band % 3 === 0) {
      ctx.fillStyle = "#fef08a";
      ctx.fillRect(x + 2, lavaBaseY + wave - 2, 11, 3);
    } else if (band % 5 === 0) {
      ctx.fillStyle = "#7c2d12";
      ctx.fillRect(x + 3, lavaBaseY + wave + 8, 12, 4);
    }
  }

  // Sub-surface glowing magma currents deeper in the lava sea
  for (let x = 12; x < w; x += 44) {
    const drift = Math.round(Math.sin(t * 1.2 + x * 0.02) * 10);
    const ry = lavaBaseY + 26 + ((x * 7) % 34);
    if (ry < h - 8) {
      ctx.fillStyle = "rgba(253, 224, 71, 0.24)";
      ctx.fillRect(x + drift, ry, 20, 3);
    }
  }

  // Popping lava magma bubbles & tiny splash sparks
  for (let i = 0; i < lavaState.bubbles.length; i++) {
    const b = lavaState.bubbles[i];
    const bx = Math.round(b.xRatio * w + px * 0.45);
    const cycle = ((t * b.speed + b.phase) % 1 + 1) % 1;
    const by = Math.round(lavaBaseY + 14 + b.yOffset - cycle * 11);
    const sz = cycle < 0.7 ? 6 : 8;
    ctx.save();
    ctx.globalAlpha = cycle < 0.82 ? 0.88 : 0.32;
    ctx.fillStyle = cycle < 0.5 ? "#fbbf24" : "#fef08a";
    ctx.fillRect(bx, by, sz, 4);
    if (cycle > 0.78) {
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(bx - 2, by - 4, 2, 2);
      ctx.fillRect(bx + sz, by - 3, 2, 2);
    }
    ctx.restore();
  }

  // 7. Wading Minecraft Striders on the Lava Ocean
  for (let i = 0; i < lavaState.striders.length; i++) {
    drawBackgroundStrider(ctx, lavaState.striders[i], lavaBaseY, w, t, px);
  }

  // 8. Foreground Stepped Basalt, Gilded Blackstone, Magma & Crimson Nylium Shores
  const frontShift = Math.round(px * 0.7);
  for (let col = 0; col < colCount; col++) {
    const tc = lavaState.terrainCols[col % lavaState.terrainCols.length];
    if (tc.heightBlocks <= 1) continue;
    const bx = col * BL - BL + frontShift;
    const topY = h - tc.heightBlocks * BL;

    if (tc.isMagma) {
      const mGlow = ctx.createRadialGradient(bx + 16, topY + 16, 4, bx + 16, topY + 16, 54);
      mGlow.addColorStop(0, "rgba(251, 146, 60, 0.24)");
      mGlow.addColorStop(1, "rgba(234, 88, 12, 0)");
      ctx.fillStyle = mGlow;
      ctx.fillRect(bx - 38, topY - 38, 108, 96);
    }

    const topSprite = tc.isCrimson
      ? sp.crimsonNylium
      : tc.isMagma
        ? sp.magmaBlock
        : tc.isGilded
          ? sp.gildedBlackstone
          : sp.basaltBlock;
    ctx.drawImage(topSprite, bx, topY, BL, BL);

    // Hot orange rim light along shore blocks touching the lava sea
    ctx.fillStyle = "rgba(251, 146, 60, 0.22)";
    ctx.fillRect(bx, lavaBaseY - 3, BL, 3);

    const subSprite = tc.isGilded
      ? sp.gildedBlackstone
      : tc.useBlackstone
        ? sp.blackstoneBlock
        : sp.basaltBlock;
    for (let row = 1; row < tc.heightBlocks; row++) {
      ctx.drawImage(subSprite, bx, topY + row * BL, BL, BL);
    }
  }

  // 9. Glowing Crimson Fungi & Swaying Crimson Roots atop Crimson Shores
  for (let i = 0; i < lavaState.flora.length; i++) {
    const fl = lavaState.flora[i];
    if (fl.col >= colCount) continue;
    const tc = lavaState.terrainCols[fl.col % lavaState.terrainCols.length];
    const bx = fl.col * BL - BL + frontShift;
    const groundY = h - tc.heightBlocks * BL;
    const sway = fl.kind === "crimsonRoots" ? Math.round(Math.sin(t * 2.2 + fl.phase) * 1.5) : 0;
    if (fl.kind === "crimsonFungus") {
      const fGlow = ctx.createRadialGradient(bx + 16, groundY - 14, 2, bx + 16, groundY - 14, 30);
      fGlow.addColorStop(0, "rgba(251, 146, 60, 0.22)");
      fGlow.addColorStop(1, "rgba(220, 38, 38, 0)");
      ctx.fillStyle = fGlow;
      ctx.fillRect(bx - 16, groundY - 46, 64, 54);
    }
    ctx.drawImage(sp[fl.kind] || sp.crimsonFungus, bx + sway, groundY - BL, BL, BL);
  }

  // 10. Rising Square Nether Embers & Drifting Volcanic Ash Spores
  for (let i = 0; i < lavaState.embers.length; i++) {
    const em = lavaState.embers[i];
    const frac = ((t * em.speed + em.yOffset) % 1 + 1) % 1;
    const ey = Math.round(h - 20 - frac * (h - 62));
    const ex = Math.round(em.xRatio * w + Math.sin(t * 2.1 + em.phase) * em.swayAmp + px * 0.5);
    const alpha = em.isAsh
      ? Math.max(0.10, 0.45 - frac * 0.32)
      : Math.max(0.14, 0.92 - frac * 0.74);

    ctx.save();
    ctx.fillStyle = em.color;
    if (!em.isAsh && em.size >= 4) {
      ctx.globalAlpha = alpha * 0.28;
      ctx.fillRect(ex - 2, ey - 2, em.size + 4, em.size + 4);
    }
    ctx.globalAlpha = alpha;
    ctx.fillRect(ex, ey, em.size, em.size);
    ctx.restore();
  }

  // 11. Interactive Left-Click Minecraft Fireballs, Smoke Trails & Molten Explosions
  if (lavaState.fireballParticles.length > 0 || lavaState.fireballs.length > 0) {
    drawLavaFireballs(ctx, sp, t);
  }
}

function renderActiveThemeFrame(t) {
  const theme = getActiveTheme();
  if (theme === "night") {
    renderNightFrame(t);
  } else if (theme === "lava") {
    renderLavaFrame(t);
  } else {
    renderOceanFrame(t);
  }
}

function hasActiveTransientAnimations() {
  const theme = getActiveTheme();
  if (theme === "ocean") {
    return oceanState.tridents.length > 0 || oceanState.tridentParticles.length > 0;
  }
  if (theme === "night") {
    return (
      (playBtnAnim.canvasActive && !state.gameRunning) ||
      nightState.moonBats.length > 0 ||
      nightState.enderPearls.length > 0 ||
      nightState.enderParticles.length > 0
    );
  }
  if (theme === "lava") {
    return (
      (playBtnAnim.canvasActive && !state.gameRunning) ||
      lavaState.fireballs.length > 0 ||
      lavaState.fireballParticles.length > 0
    );
  }
  return false;
}

function tickOceanAnimation(nowMs) {
  oceanState.rafId = null;
  const mode = state.settings?.animation_mode || "subtle";
  const transient = hasActiveTransientAnimations();
  if ((mode === "static" && !transient) || document.hidden || state.gameRunning) {
    return;
  }

  const minInterval = isDiscordSafe()
    ? !oceanState.windowFocused
      ? 90
      : mode === "subtle" && !transient
        ? 32
        : 22
    : mode === "subtle" && !transient
      ? 30
      : 0;
  if (minInterval > 0 && nowMs - oceanState.lastDrawMs < minInterval) {
    oceanState.rafId = requestAnimationFrame(tickOceanAnimation);
    return;
  }

  const dt = oceanState.lastTickMs > 0 ? Math.min(0.1, (nowMs - oceanState.lastTickMs) / 1000) : 0.016;
  oceanState.lastTickMs = nowMs;
  oceanState.lastDrawMs = nowMs;

  const timeScale = mode === "static" ? 0 : mode === "subtle" ? 0.65 : 1.0;
  const effectiveDt = dt * timeScale;
  oceanState.simTime += effectiveDt;

  const w = oceanState.width || 1280;
  const h = oceanState.height || 800;
  const theme = getActiveTheme();

  if (theme === "ocean") {
    for (let i = 0; i < oceanState.dolphins.length; i++) {
      const d = oceanState.dolphins[i];
      if (typeof d.x !== "number") d.x = d.xRatio * w;
      d.x += d.dir * d.speedPx * effectiveDt;
      const margin = 160;
      if (d.dir > 0 && d.x > w + margin) d.x = -margin;
      else if (d.dir < 0 && d.x < -margin) d.x = w + margin;
    }
    stepOceanTridents(dt, w, h);
  } else if (theme === "night") {
    stepNightEntities(dt, effectiveDt, w, h);
  } else if (theme === "lava") {
    stepLavaEntities(dt, effectiveDt, w, h);
  }

  const parallaxFactor = mode === "full" ? 1.0 : mode === "subtle" ? 0.35 : 0;
  oceanState.mouseX += (oceanState.targetMouseX * parallaxFactor - oceanState.mouseX) * 0.06;
  oceanState.mouseY += (oceanState.targetMouseY * parallaxFactor - oceanState.mouseY) * 0.06;

  renderActiveThemeFrame(oceanState.simTime);

  if (mode !== "static" || hasActiveTransientAnimations()) {
    oceanState.rafId = requestAnimationFrame(tickOceanAnimation);
  }
}

function updateOceanAnimationMode() {
  if (!oceanState.canvas) return;
  const mode = state.settings?.animation_mode || "subtle";
  const shouldAnimate =
    !document.hidden &&
    !state.gameRunning &&
    (mode !== "static" || hasActiveTransientAnimations());

  if (!shouldAnimate) {
    if (oceanState.rafId !== null) {
      cancelAnimationFrame(oceanState.rafId);
      oceanState.rafId = null;
    }
    renderActiveThemeFrame(oceanState.simTime);
    drawPlayButtonFrame();
  } else if (oceanState.rafId === null) {
    oceanState.lastTickMs = performance.now();
    oceanState.rafId = requestAnimationFrame(tickOceanAnimation);
  }
}

function initOceanBackground() {
  const canvas = document.getElementById("ocean-canvas");
  if (!canvas) return;
  oceanState.canvas = canvas;
  oceanState.ctx = canvas.getContext("2d", { alpha: false }) || canvas.getContext("2d");
  seedOceanEntities();
  seedNightEntities();
  seedLavaEntities();
  resizeOceanCanvas();

  window.addEventListener("resize", resizeOceanCanvas, { passive: true });
  window.addEventListener("focus", () => {
    oceanState.windowFocused = true;
    updateOceanAnimationMode();
  });
  window.addEventListener("blur", () => {
    oceanState.windowFocused = false;
    updateOceanAnimationMode();
  });
  document.addEventListener("visibilitychange", updateOceanAnimationMode);
  document.addEventListener(
    "mousemove",
    (e) => {
      if (window.innerWidth > 0 && window.innerHeight > 0) {
        oceanState.targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
        oceanState.targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
      }
    },
    { passive: true }
  );

  // Interactive open-background left-click effects per theme:
  // Ocean -> minecraft:trident, Night -> minecraft:ender_pearl + Enderman teleport, Lava -> pixel-art fireball
  window.addEventListener("mousedown", (e) => {
    if (e.button !== 0) return;
    if (state.gameRunning) return;
    if (document.querySelector(".modal-backdrop:not(.hidden)")) return;
    const target = e.target;
    if (
      target &&
      target.closest(
        ".titlebar, .sidebar, .launcher-footer, button, select, input, textarea, a, label, .inst-card, .surface, .mod-card, .account-card, .toast, .custom-select-wrap, .custom-select-menu"
      )
    ) {
      return;
    }
    const theme = getActiveTheme();
    if (theme === "ocean") {
      spawnTridentToward(e.clientX, e.clientY);
    } else if (theme === "night") {
      spawnNightEnderPearl(e.clientX, e.clientY);
    } else if (theme === "lava") {
      spawnLavaFireball(e.clientX, e.clientY);
    }
  });

  updateOceanAnimationMode();
}

// --- Theme Play Button Canvases (Ocean Dolphin / Night Bats / Lava Strider + Steve) ---
function syncPlayBtnCanvasSize() {
  const { btn, canvas } = playBtnAnim;
  if (!btn || !canvas) return null;
  const w = Math.max(200, btn.clientWidth || 252);
  const h = Math.max(40, btn.clientHeight || 54);
  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w;
    canvas.height = h;
  }
  return { w, h };
}

function drawOceanPlayButtonFrame(ctx, w, h, t) {
  const sp = oceanState.sprites || buildMinecraftSprites();
  ctx.imageSmoothingEnabled = false;

  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, "#0ea5e9");
  bg.addColorStop(0.26, "#0369a1");
  bg.addColorStop(0.75, "#1d4ed8");
  bg.addColorStop(1, "#0f2c6b");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  for (let x = 0; x < w; x += 8) {
    const sy = 8 + Math.round(Math.sin(x * 0.065 + t * 3.8) * 2);
    ctx.fillStyle = "rgba(186, 230, 253, 0.25)";
    ctx.fillRect(x, 0, 8, sy);
    ctx.fillStyle = "rgba(224, 242, 254, 0.55)";
    ctx.fillRect(x, sy - 1, 8, 2);
  }

  const grassSpots = [14, 34, 62, 186, 214, 234];
  for (let i = 0; i < grassSpots.length; i++) {
    const gx = grassSpots[i];
    if (gx >= w - 10) continue;
    const sway = Math.round(Math.sin(t * 2.8 + i * 1.1) * 1.5);
    const tall = i % 2 === 0 ? 12 : 9;
    ctx.fillStyle = "#14b8a6";
    ctx.fillRect(gx + sway, h - tall, 2, tall);
    ctx.fillStyle = "#2dd4bf";
    ctx.fillRect(gx + 3 + sway, h - tall + 3, 2, tall - 3);
  }

  if (sp?.mcBubble) {
    for (let b = 0; b < 5; b++) {
      const bx = Math.round(((b * 47 + 22) % (w - 24)) + 12 + Math.sin(t * 3 + b) * 3);
      const frac = ((t * 0.55 + b * 0.23) % 1 + 1) % 1;
      const by = Math.round(h - 4 - frac * (h - 10));
      ctx.save();
      ctx.globalAlpha = 0.72 - frac * 0.45;
      ctx.drawImage(sp.mcBubble, bx, by, 6, 6);
      ctx.restore();
    }
  }

  const dy = Math.round(h * 0.54 + Math.sin(t * 3.4) * 6);
  const pitch = Math.max(-0.22, Math.min(0.22, Math.cos(t * 3.4) * 0.16));
  const swimPhase = t * 8.0;
  const tailPitch = Math.sin(swimPhase) * 0.28;
  const flukePitch = Math.sin(swimPhase - 0.85) * 0.36;
  const u = 1.85;

  ctx.save();
  ctx.translate(Math.round(playBtnAnim.dolphinX), dy);
  ctx.rotate(pitch);

  ctx.save();
  ctx.translate(-8 * u, 0);
  ctx.rotate(tailPitch);
  ctx.fillStyle = "#93c5fd";
  ctx.fillRect(-8 * u, -1.8 * u, 8 * u, 3.6 * u);
  ctx.fillStyle = "#60a5fa";
  ctx.fillRect(-8 * u, -1.8 * u, 8 * u, 1.1 * u);
  ctx.save();
  ctx.translate(-8 * u, 0);
  ctx.rotate(flukePitch);
  ctx.fillStyle = "#3b82f6";
  ctx.fillRect(-4.5 * u, -3.5 * u, 3.5 * u, 2.5 * u);
  ctx.fillRect(-4.5 * u, 1.0 * u, 3.5 * u, 2.5 * u);
  ctx.restore();
  ctx.restore();

  ctx.fillStyle = "#60a5fa";
  ctx.fillRect(-3 * u, -6.8 * u, 3.5 * u, 3.5 * u);

  ctx.fillStyle = "#bfdbfe";
  ctx.fillRect(-8 * u, -3.2 * u, 17 * u, 6.4 * u);
  ctx.fillStyle = "#60a5fa";
  ctx.fillRect(-8 * u, -3.2 * u, 17 * u, 1.5 * u);
  ctx.fillStyle = "#eff6ff";
  ctx.fillRect(-8 * u, 1.5 * u, 17 * u, 1.7 * u);
  ctx.fillStyle = "#bfdbfe";
  ctx.fillRect(9 * u, 0.9 * u, 3.6 * u, 2.1 * u);
  ctx.fillStyle = "#082f49";
  ctx.fillRect(6.5 * u, 0.1 * u, 1.8 * u, 1.2 * u);

  ctx.save();
  ctx.translate(3.5 * u, 2.5 * u);
  ctx.rotate(0.45 + Math.sin(swimPhase - 0.5) * 0.16);
  ctx.fillStyle = "#3b82f6";
  ctx.fillRect(-1 * u, 0, 4.2 * u, 2.1 * u);
  ctx.restore();

  if (sp?.mcBubble) {
    for (let b = 0; b < 2; b++) {
      ctx.save();
      ctx.globalAlpha = 0.72 - b * 0.25;
      ctx.drawImage(sp.mcBubble, Math.round(-19 * u - b * 9), Math.round(Math.sin(t * 5 + b) * 3 - 3), 5, 5);
      ctx.restore();
    }
  }

  ctx.restore();
}

function drawNightPlayButtonFrame(ctx, w, h, t) {
  const sp = nightState.sprites || buildNightSprites();
  ctx.imageSmoothingEnabled = false;

  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, "#17143b");
  bg.addColorStop(0.52, "#2e2a7a");
  bg.addColorStop(1, "#1e1b4b");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Subtle aurora wave inside Play button
  const aur = ctx.createLinearGradient(0, 0, w, h);
  aur.addColorStop(0, "rgba(45, 212, 191, 0.16)");
  aur.addColorStop(0.5, "rgba(129, 140, 248, 0.18)");
  aur.addColorStop(1, "rgba(56, 189, 248, 0)");
  ctx.fillStyle = aur;
  ctx.beginPath();
  ctx.moveTo(0, h * 0.45);
  for (let x = 0; x <= w; x += 16) {
    ctx.lineTo(x, h * 0.38 + Math.sin(x * 0.045 + t * 2.2) * 5);
  }
  ctx.lineTo(w, h);
  ctx.lineTo(0, h);
  ctx.closePath();
  ctx.fill();

  // Irregular organic star positions inside button (no modular grid stripes)
  const btnStars = [
    [0.07, 0.24, 1, "#ffffff"],
    [0.13, 0.68, 2, "#c7d2fe"],
    [0.19, 0.18, 2, "#bae6fd"],
    [0.24, 0.46, 1, "#e2e8f0"],
    [0.31, 0.76, 1, "#ffffff"],
    [0.39, 0.22, 2, "#fef3c7"],
    [0.48, 0.15, 1, "#c7d2fe"],
    [0.57, 0.78, 2, "#bae6fd"],
    [0.64, 0.26, 1, "#ffffff"],
    [0.71, 0.62, 1, "#e2e8f0"],
    [0.76, 0.19, 2, "#c7d2fe"],
    [0.94, 0.74, 1, "#ffffff"],
  ];
  for (let i = 0; i < btnStars.length; i++) {
    const [rx, ry, sz, col] = btnStars[i];
    const sx = Math.round(rx * w);
    const sy = Math.round(ry * h);
    ctx.save();
    ctx.globalAlpha = 0.28 + 0.68 * (0.5 + 0.5 * Math.sin(t * (2.6 + (i % 4) * 0.8) + i * 1.9));
    ctx.fillStyle = col;
    ctx.fillRect(sx, sy, sz, sz);
    ctx.restore();
  }

  // Mini glowing Minecraft Moon on the right side of the button
  const moonX = w - 42;
  const moonY = 9;
  const glow = ctx.createRadialGradient(moonX + 13, moonY + 13, 4, moonX + 13, moonY + 13, 32);
  glow.addColorStop(0, "rgba(224, 231, 255, 0.42)");
  glow.addColorStop(1, "rgba(99, 102, 241, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(moonX - 20, moonY - 20, 66, 66);
  ctx.drawImage(sp.moonSprite, moonX, moonY, 26, 26);

  // Bats flying across the mini moon
  for (let i = 0; i < playBtnAnim.btnBats.length; i++) {
    const b = playBtnAnim.btnBats[i];
    const flap = Math.sin(t * 22 + b.phase);
    drawMinecraftBat(ctx, b.x, b.y + Math.sin(t * 8 + b.phase) * 3, 1, 0.56, flap, 0.94);
  }
}

function drawLavaPlayButtonFrame(ctx, w, h, t, isHovering) {
  ctx.imageSmoothingEnabled = false;

  // 1. Dark Nether Basalt Cavern Backdrop for high OYNA text contrast
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, "#1c0605");
  bg.addColorStop(0.58, "#380b07");
  bg.addColorStop(1, "#5c1309");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Jagged basalt ceiling teeth
  ctx.fillStyle = "#120403";
  for (let x = 0; x < w; x += 12) {
    const tooth = 4 + ((x * 7) % 5);
    ctx.fillRect(x, 0, 12, tooth);
  }

  // Drifting tiny embers
  for (let i = 0; i < 7; i++) {
    const ex = Math.round(((i * 41 + 14) % (w - 20)) + 10 + Math.sin(t * 3 + i) * 3);
    const frac = ((t * 0.65 + i * 0.19) % 1 + 1) % 1;
    const ey = Math.round(h - 14 - frac * (h - 18));
    ctx.save();
    ctx.globalAlpha = 0.85 - frac * 0.65;
    ctx.fillStyle = i % 2 === 0 ? "#fde047" : "#fb923c";
    ctx.fillRect(ex, ey, 2, 2);
    ctx.restore();
  }

  // 2. Molten Bubbling Lava Pool at bottom of button
  const lavaTop = h - 14;
  const lavaGrad = ctx.createLinearGradient(0, lavaTop, 0, h);
  lavaGrad.addColorStop(0, "#f97316");
  lavaGrad.addColorStop(0.45, "#ea580c");
  lavaGrad.addColorStop(1, "#b91c1c");
  ctx.fillStyle = lavaGrad;
  ctx.fillRect(0, lavaTop, w, h - lavaTop);

  for (let x = 0; x < w; x += 8) {
    const sy = lavaTop + Math.round(Math.sin(x * 0.08 + t * (isHovering ? 5.2 : 3.4)) * 1.5);
    ctx.fillStyle = "#fb923c";
    ctx.fillRect(x, sy - 1, 8, 3);
    if ((Math.floor(x / 8) + Math.floor(t * 3)) % 3 === 0) {
      ctx.fillStyle = "#fef08a";
      ctx.fillRect(x + 1, sy, 5, 2);
    }
  }

  // 3. Minecraft Strider walking in the lava + Steve riding with Carrot on a Stick
  const walkPhase = t * (isHovering ? 7.8 : 5.4);
  const bobY = -Math.abs(Math.sin(walkPhase)) * 1.6;
  const sx = Math.round(playBtnAnim.striderX);
  const baseY = lavaTop + 1 + Math.round(bobY);

  ctx.save();
  ctx.translate(sx, baseY);

  // Two alternating blocky Strider legs wading inside the lava
  const strideA = Math.round(Math.sin(walkPhase) * 3.2);
  const strideB = -strideA;
  ctx.fillStyle = "#450a0a";
  ctx.fillRect(-5 + strideA, -1, 3, 9);
  ctx.fillStyle = "#7f1d1d";
  ctx.fillRect(2 + strideB, -1, 3, 9);

  // Bright magma ripple highlights around Strider's submerged ankles
  ctx.fillStyle = "#fef08a";
  ctx.fillRect(-7 + strideA, 6, 7, 2);
  ctx.fillRect(0 + strideB, 6, 7, 2);

  // Boxy red/crimson Strider body & head
  ctx.fillStyle = "#991b1b";
  ctx.fillRect(-9, -11, 18, 11);
  ctx.fillStyle = "#dc2626";
  ctx.fillRect(-8, -11, 16, 8);
  ctx.fillStyle = "#ef4444";
  ctx.fillRect(-7, -11, 14, 3);

  // Fluttering white pixel Strider bristles
  const bristleFlutter = Math.round(Math.sin(t * 11) * 1);
  ctx.fillStyle = "#e5e7eb";
  ctx.fillRect(-11, -10 + bristleFlutter, 3, 1);
  ctx.fillRect(-11, -7 - bristleFlutter, 3, 1);
  ctx.fillRect(-10, -4 + bristleFlutter, 2, 1);

  // Strider eyes looking right at the dangling carrot
  ctx.fillStyle = "#fef08a";
  ctx.fillRect(4, -7, 3, 3);
  ctx.fillStyle = "#1f2937";
  ctx.fillRect(6, -6, 1, 2);

  // Brown Leather Saddle on Strider's back
  ctx.fillStyle = "#78350f";
  ctx.fillRect(-6, -12, 11, 3);
  ctx.fillStyle = "#b45309";
  ctx.fillRect(-5, -12, 9, 1);

  // 4. Steve Riding the Strider
  // Bent blue pants + boot on Strider's flank
  ctx.fillStyle = "#3730a3";
  ctx.fillRect(-4, -14, 5, 5);
  ctx.fillStyle = "#4f46e5";
  ctx.fillRect(-1, -11, 4, 3);
  ctx.fillStyle = "#6b7280";
  ctx.fillRect(1, -10, 3, 2);

  // Steve cyan shirt torso
  ctx.fillStyle = "#0891b2";
  ctx.fillRect(-4, -22, 6, 8);
  ctx.fillStyle = "#06b6d4";
  ctx.fillRect(-3, -22, 4, 7);

  // Steve head + brown hair + face
  ctx.fillStyle = "#c6865c";
  ctx.fillRect(-4, -29, 7, 7);
  ctx.fillStyle = "#3b2314";
  ctx.fillRect(-4, -29, 7, 2);
  ctx.fillRect(-4, -27, 2, 3);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, -26, 2, 1);
  ctx.fillStyle = "#1d4ed8";
  ctx.fillRect(1, -26, 1, 1);

  // Extended arm holding Fishing Rod
  ctx.fillStyle = "#06b6d4";
  ctx.fillRect(1, -21, 3, 3);
  ctx.fillStyle = "#c6865c";
  ctx.fillRect(4, -20, 4, 2);

  // Stepped diagonal wooden Fishing Rod reaching ahead of Strider
  ctx.fillStyle = "#78350f";
  ctx.fillRect(7, -21, 3, 2);
  ctx.fillRect(10, -23, 3, 2);
  ctx.fillRect(13, -25, 3, 2);
  ctx.fillStyle = "#a16207";
  ctx.fillRect(16, -26, 3, 2);

  // Fishing line + Dangling Orange Carrot with Green Leafy Top ("oltaya bağlanmış havuç")
  const carrotSway = Math.round(Math.sin(walkPhase * 0.9) * 1.5);
  const lineX = 18 + carrotSway;
  ctx.fillStyle = "#e5e7eb";
  ctx.fillRect(18, -24, 1, 7);
  ctx.fillRect(lineX, -17, 1, 5);

  // Green carrot stem/leaves
  ctx.fillStyle = "#16a34a";
  ctx.fillRect(lineX - 1, -13, 3, 2);
  ctx.fillStyle = "#4ade80";
  ctx.fillRect(lineX, -14, 1, 2);

  // Crisp bright orange carrot body
  ctx.fillStyle = "#f97316";
  ctx.fillRect(lineX - 1, -11, 3, 4);
  ctx.fillStyle = "#fdba74";
  ctx.fillRect(lineX - 1, -11, 1, 2);
  ctx.fillStyle = "#ea580c";
  ctx.fillRect(lineX, -7, 2, 2);

  ctx.restore();
}

function isPlayAnimStaticMode() {
  const mode = state.settings?.animation_mode || "subtle";
  return mode === "static";
}

function easeInOutCubic(t) {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function stopPlayButtonRafAndClear() {
  if (playBtnAnim.rafId !== null) {
    cancelAnimationFrame(playBtnAnim.rafId);
    playBtnAnim.rafId = null;
  }
  if (playBtnAnim.ctx && playBtnAnim.canvas) {
    playBtnAnim.ctx.clearRect(0, 0, playBtnAnim.canvas.width, playBtnAnim.canvas.height);
  }
}

function initPlayButtonThemeEntities(theme) {
  playBtnAnim.btnBats = [];
  if (theme === "night") {
    playBtnAnim.btnBats = [
      { x: 18, y: 20, speed: 120, phase: 0.2 },
      { x: -28, y: 31, speed: 138, phase: 1.7 },
      { x: -74, y: 16, speed: 112, phase: 3.1 },
    ];
    spawnNightBatBurst(4);
    nightState.batSpawnCooldown = 0.42;
    updateOceanAnimationMode();
  } else if (theme === "lava") {
    playBtnAnim.striderX = 18;
    updateOceanAnimationMode();
  } else {
    playBtnAnim.dolphinX = -12;
  }
}

function applyPlayButtonWipeVisuals() {
  const { btn, canvas, shine } = playBtnAnim;
  if (!btn || !canvas) return;
  if (playBtnAnim.lastAppliedProgress === playBtnAnim.revealProgress) return;
  playBtnAnim.lastAppliedProgress = playBtnAnim.revealProgress;

  const btnW = Math.max(200, btn.clientWidth || 270);
  const btnH = Math.max(40, btn.clientHeight || 56);
  const eased = easeInOutCubic(playBtnAnim.revealProgress);

  // Single-RAF pixel-locked glint center: -16% -> +116% (dead center 50% at eased = 0.5)
  const beamPct = -16 + eased * 132;
  const beamCenterPx = (beamPct / 100) * btnW;

  if (shine) {
    const shineW = shine.offsetWidth || btnW * 0.26;
    const shineX = beamCenterPx - shineW * 0.5;
    const shineOpacity =
      eased <= 0.005 || eased >= 0.995
        ? 0
        : Math.min(1, eased / 0.10, (1 - eased) / 0.10);
    shine.style.transform = `translate3d(${shineX.toFixed(1)}px, 0, 0) skewX(-22deg)`;
    shine.style.opacity = shineOpacity.toFixed(3);
  }

  // Diagonal canvas curtain edge trailing right behind the bright glint core, matching skewX(-22deg)
  const halfSlantPct = ((Math.tan((22 * Math.PI) / 180) * btnH * 0.5) / btnW) * 100;
  const edgePct = beamPct - 3.5;
  const rawTop = edgePct + halfSlantPct;
  const rawBot = edgePct - halfSlantPct;

  if (rawTop <= 0.1) {
    canvas.style.opacity = "0";
    canvas.style.visibility = "hidden";
    canvas.style.clipPath = "polygon(0 0, 0% 0, 0% 100%, 0 100%)";
  } else if (rawBot >= 99.9) {
    canvas.style.visibility = "visible";
    canvas.style.opacity = "1";
    canvas.style.clipPath = "none";
  } else {
    canvas.style.visibility = "visible";
    canvas.style.opacity = "1";
    const span = rawTop - rawBot;
    if (rawBot < 0) {
      const yLeft = Math.min(100, Math.max(0, (rawTop / span) * 100));
      canvas.style.clipPath = `polygon(0 0, ${rawTop.toFixed(2)}% 0, 0 ${yLeft.toFixed(2)}%)`;
    } else if (rawTop > 100) {
      const yRight = Math.min(100, Math.max(0, ((rawTop - 100) / span) * 100));
      canvas.style.clipPath = `polygon(0 0, 100% 0, 100% ${yRight.toFixed(2)}%, ${rawBot.toFixed(2)}% 100%, 0 100%)`;
    } else {
      canvas.style.clipPath = `polygon(0 0, ${rawTop.toFixed(2)}% 0, ${rawBot.toFixed(2)}% 100%, 0 100%)`;
    }
  }
}

function resetPlayButtonAnimation() {
  playBtnAnim.hovering = false;
  playBtnAnim.canvasActive = false;
  playBtnAnim.revealProgress = 0;
  playBtnAnim.targetProgress = 0;
  playBtnAnim.lastAppliedProgress = -1;
  stopPlayButtonRafAndClear();
  const { btn, canvas, shine } = playBtnAnim;
  if (btn) {
    btn.classList.remove("play-anim-active");
  }
  if (canvas) {
    canvas.style.opacity = "0";
    canvas.style.visibility = "hidden";
    canvas.style.clipPath = "polygon(0 0, 0% 0, 0% 100%, 0 100%)";
  }
  if (shine) {
    shine.style.opacity = "0";
    shine.style.transform = "translate3d(-120px, 0, 0) skewX(-22deg)";
  }
}

function drawPlayButtonFrame() {
  if (!playBtnAnim.ctx || !playBtnAnim.btn || state.gameRunning) return;
  if (!playBtnAnim.canvasActive && playBtnAnim.revealProgress <= 0) return;
  const dims = syncPlayBtnCanvasSize();
  if (!dims) return;
  const theme = getActiveTheme();
  if (theme === "lava") {
    drawLavaPlayButtonFrame(
      playBtnAnim.ctx,
      dims.w,
      dims.h,
      playBtnAnim.simT,
      playBtnAnim.hovering || playBtnAnim.revealProgress > 0
    );
  } else if (theme === "night") {
    drawNightPlayButtonFrame(playBtnAnim.ctx, dims.w, dims.h, playBtnAnim.simT);
  } else {
    drawOceanPlayButtonFrame(playBtnAnim.ctx, dims.w, dims.h, playBtnAnim.simT);
  }
}

function initPlayButtonThemeCanvas() {
  const btn = document.getElementById("btn-launch");
  const canvas = document.getElementById("btn-play-canvas");
  if (!btn || !canvas) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  playBtnAnim.btn = btn;
  playBtnAnim.canvas = canvas;
  playBtnAnim.ctx = ctx;
  playBtnAnim.shine = btn.querySelector(".btn-play-shine");

  function tickPlayButton(now) {
    playBtnAnim.rafId = null;
    if (state.gameRunning || isPlayAnimStaticMode()) {
      resetPlayButtonAnimation();
      return;
    }

    const dt = playBtnAnim.lastTs > 0 ? Math.min(0.05, (now - playBtnAnim.lastTs) / 1000) : 0.016;
    playBtnAnim.lastTs = now;
    playBtnAnim.simT += dt;

    if (playBtnAnim.targetProgress > playBtnAnim.revealProgress) {
      playBtnAnim.revealProgress = Math.min(
        1,
        playBtnAnim.revealProgress + (dt * 1000) / PLAY_WIPE_ENTER_MS
      );
    } else if (playBtnAnim.targetProgress < playBtnAnim.revealProgress) {
      playBtnAnim.revealProgress = Math.max(
        0,
        playBtnAnim.revealProgress - (dt * 1000) / PLAY_WIPE_LEAVE_MS
      );
    }

    if (playBtnAnim.targetProgress === 0 && playBtnAnim.revealProgress <= 0) {
      resetPlayButtonAnimation();
      updateOceanAnimationMode();
      return;
    }

    const theme = getActiveTheme();
    const w = canvas.width || btn.clientWidth || 270;

    if (theme === "ocean") {
      playBtnAnim.dolphinX += 165 * dt;
      if (playBtnAnim.dolphinX > w + 38) {
        playBtnAnim.dolphinX = -38;
      }
    } else if (theme === "night") {
      for (let i = 0; i < playBtnAnim.btnBats.length; i++) {
        const b = playBtnAnim.btnBats[i];
        b.x += b.speed * dt;
        if (b.x > w + 24) {
          b.x = -24;
        }
      }
    } else if (theme === "lava") {
      playBtnAnim.striderX += 64 * dt;
      if (playBtnAnim.striderX > w + 46) {
        playBtnAnim.striderX = -46;
      }
    }

    applyPlayButtonWipeVisuals();
    drawPlayButtonFrame();
    playBtnAnim.rafId = requestAnimationFrame(tickPlayButton);
  }

  btn.addEventListener("mouseenter", () => {
    if (state.gameRunning || isPlayAnimStaticMode()) return;

    const wasIdle = playBtnAnim.revealProgress <= 0 && !playBtnAnim.canvasActive;
    playBtnAnim.hovering = true;
    playBtnAnim.targetProgress = 1;
    playBtnAnim.canvasActive = true;
    btn.classList.add("play-anim-active");

    if (wasIdle) {
      initPlayButtonThemeEntities(getActiveTheme());
      syncPlayBtnCanvasSize();
      drawPlayButtonFrame();
    }

    applyPlayButtonWipeVisuals();
    if (playBtnAnim.rafId === null) {
      playBtnAnim.lastTs = performance.now();
      playBtnAnim.rafId = requestAnimationFrame(tickPlayButton);
    }
    updateOceanAnimationMode();
  });

  btn.addEventListener("mouseleave", () => {
    playBtnAnim.hovering = false;
    playBtnAnim.targetProgress = 0;

    if (state.gameRunning || isPlayAnimStaticMode() || playBtnAnim.revealProgress <= 0) {
      resetPlayButtonAnimation();
      updateOceanAnimationMode();
      return;
    }

    if (playBtnAnim.rafId === null) {
      playBtnAnim.lastTs = performance.now();
      playBtnAnim.rafId = requestAnimationFrame(tickPlayButton);
    }
  });

  resetPlayButtonAnimation();
}

function initThemedButtonCanvases() {
  const SELECTOR = ".btn-primary, .btn-secondary, .btn-danger, .btn-accent-outline";
  let activeBtn = null;
  let activeCanvas = null;
  let activeCtx = null;
  let rafId = null;
  let lastTs = 0;
  let particles = [];

  function getThemeColors(theme, isDanger) {
    if (isDanger) return ["rgba(248, 113, 113, 0.72)", "rgba(254, 202, 202, 0.6)"];
    if (theme === "lava") return ["rgba(251, 146, 60, 0.78)", "rgba(250, 204, 21, 0.65)"];
    if (theme === "night") return ["rgba(167, 139, 250, 0.78)", "rgba(224, 231, 255, 0.65)"];
    return ["rgba(56, 189, 248, 0.78)", "rgba(34, 211, 238, 0.65)"];
  }

  function spawnParticles(w, h) {
    const count = Math.max(5, Math.min(10, Math.floor(w / 24)));
    particles = [];
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 1.1 + Math.random() * 1.6,
        vx: (Math.random() - 0.5) * 18,
        vy: -(12 + Math.random() * 20),
        phase: Math.random() * Math.PI * 2,
      });
    }
  }

  function tick(now) {
    rafId = null;
    if (!activeBtn || !activeCtx || !activeCanvas) return;
    const dt = lastTs > 0 ? Math.min(0.05, (now - lastTs) / 1000) : 0.016;
    lastTs = now;

    const w = activeCanvas.width;
    const h = activeCanvas.height;
    const theme = getActiveTheme();
    const isDanger = activeBtn.classList.contains("btn-danger");
    const [c1, c2] = getThemeColors(theme, isDanger);

    activeCtx.clearRect(0, 0, w, h);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.phase += dt * 4;
      if (p.y < -4) {
        p.y = h + 4;
        p.x = Math.random() * w;
      }
      if (p.x < -4) p.x = w + 4;
      if (p.x > w + 4) p.x = -4;

      const alpha = 0.45 + 0.45 * Math.sin(p.phase);
      activeCtx.globalAlpha = alpha;
      activeCtx.fillStyle = i % 2 === 0 ? c1 : c2;
      activeCtx.beginPath();
      activeCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      activeCtx.fill();
    }
    activeCtx.globalAlpha = 1;
    rafId = requestAnimationFrame(tick);
  }

  document.addEventListener("mouseenter", (e) => {
    const target = e.target instanceof Element ? e.target.closest(SELECTOR) : null;
    if (!target || target.disabled) return;
    if (document.body.classList.contains("anim-static") || state.settings?.animation_mode === "static") return;

    let canvas = target.querySelector(":scope > .btn-theme-canvas");
    if (!canvas) {
      canvas = document.createElement("canvas");
      canvas.className = "btn-theme-canvas";
      canvas.setAttribute("aria-hidden", "true");
      target.prepend(canvas);
    }

    const w = Math.max(40, target.clientWidth || 100);
    const h = Math.max(24, target.clientHeight || 35);
    if (canvas.width !== w) canvas.width = w;
    if (canvas.height !== h) canvas.height = h;

    activeBtn = target;
    activeCanvas = canvas;
    activeCtx = canvas.getContext("2d");
    lastTs = performance.now();
    spawnParticles(w, h);
    if (rafId === null) {
      rafId = requestAnimationFrame(tick);
    }
  }, true);

  document.addEventListener("mouseleave", (e) => {
    const target = e.target instanceof Element ? e.target.closest(SELECTOR) : null;
    if (!target || target !== activeBtn) return;
    activeBtn = null;
    activeCanvas = null;
    activeCtx = null;
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }, true);
}

function initButtonSpotlightHover() {
  const SELECTOR = ".btn-primary, .btn-secondary, .btn-danger, .btn-accent-outline, .chip-btn";

  function updateSpotlight(e) {
    if (document.body.classList.contains("anim-static") || state.settings?.animation_mode === "static") return;
    const target = e.target instanceof Element ? e.target.closest(SELECTOR) : null;
    if (!target || target.disabled) return;
    const rect = target.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    target.style.setProperty("--btn-mx", `${x.toFixed(1)}px`);
    target.style.setProperty("--btn-my", `${y.toFixed(1)}px`);
  }

  document.addEventListener("pointermove", updateSpotlight, { passive: true });
  document.addEventListener("pointerenter", updateSpotlight, { capture: true, passive: true });
}

// --- Custom Glass Dropdown Component (Upgrades all .select-input <select> elements) ---
const customSelectRegistry = new WeakMap();
const allCustomSelects = [];
let activeCustomSelect = null;
let customSelectGlobalWired = false;

const SELECT_CHEVRON_SVG = `<svg class="custom-select-chevron" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="4,6 8,10 12,6"/></svg>`;
const SELECT_CHECK_SVG = `<svg class="custom-select-check" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3.5,8.5 6.8,11.8 12.8,4.6"/></svg>`;

function closeAllCustomSelects(restoreFocus = false) {
  if (!activeCustomSelect) return;
  const inst = activeCustomSelect;
  activeCustomSelect = null;
  inst.wrap.classList.remove("open");
  inst.trigger.setAttribute("aria-expanded", "false");
  inst.menu.classList.remove("open");
  const menuRef = inst.menu;
  setTimeout(() => {
    if (activeCustomSelect !== inst && menuRef.parentNode === document.body) {
      menuRef.remove();
    }
  }, 190);
  if (restoreFocus) {
    inst.trigger.focus();
  }
}

function positionCustomSelectMenu(inst) {
  const rect = inst.trigger.getBoundingClientRect();
  const menu = inst.menu;
  const optionCount = inst.select.options.length;
  const estHeight = Math.min(260, Math.max(44, optionCount * 34 + 14));
  const spaceBelow = window.innerHeight - rect.bottom - 12;
  const spaceAbove = rect.top - 44;
  const forceUp = inst.select.dataset.dropdownDir === "up";
  const openUp = forceUp || (spaceBelow < Math.min(estHeight, 180) && spaceAbove > spaceBelow);

  menu.classList.toggle("dir-up", openUp);
  menu.classList.toggle("dir-down", !openUp);

  const availHeight = openUp ? spaceAbove : spaceBelow;
  const maxH = Math.min(260, Math.max(100, Math.floor(availHeight)));
  menu.style.maxHeight = `${maxH}px`;

  const desiredMinW = Math.max(rect.width, 160);
  const maxAllowedW = Math.max(180, window.innerWidth - 20);
  const clampedMinW = Math.min(desiredMinW, maxAllowedW);
  menu.style.minWidth = `${Math.round(clampedMinW)}px`;
  menu.style.maxWidth = `${Math.min(420, maxAllowedW)}px`;

  if (openUp) {
    menu.style.top = "auto";
    menu.style.bottom = `${Math.max(8, Math.round(window.innerHeight - rect.top + 6))}px`;
  } else {
    menu.style.bottom = "auto";
    menu.style.top = `${Math.round(rect.bottom + 6)}px`;
  }

  let left = Math.round(rect.left);
  const measuredW = menu.offsetWidth || clampedMinW;
  if (left + measuredW > window.innerWidth - 10) {
    left = Math.max(10, Math.round(window.innerWidth - measuredW - 10));
  }
  menu.style.left = `${Math.max(10, left)}px`;
}

function setCustomSelectFocusedIndex(inst, nextIdx) {
  const btns = inst.optionButtons;
  if (!btns.length) {
    inst.focusedIndex = -1;
    return;
  }
  const len = btns.length;
  const clamped = ((nextIdx % len) + len) % len;
  inst.focusedIndex = clamped;
  for (let i = 0; i < len; i++) {
    btns[i].classList.toggle("focused", i === clamped);
  }
  btns[clamped]?.scrollIntoView({ block: "nearest" });
}

function renderCustomSelectOptions(inst) {
  const { select, menu } = inst;
  const frag = document.createDocumentFragment();
  inst.optionButtons = [];

  if (select.options.length === 0) {
    const empty = document.createElement("div");
    empty.className = "custom-select-empty";
    empty.textContent = "—";
    frag.appendChild(empty);
    menu.innerHTML = "";
    menu.appendChild(frag);
    return;
  }

  for (let i = 0; i < select.options.length; i++) {
    const opt = select.options[i];
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `custom-select-option${opt.selected ? " selected" : ""}`;
    btn.setAttribute("role", "option");
    btn.setAttribute("aria-selected", opt.selected ? "true" : "false");
    btn.dataset.index = String(i);
    btn.disabled = !!opt.disabled;
    btn.innerHTML = `<span class="custom-select-option-text">${escapeHtml(opt.textContent || opt.label || "")}</span>${SELECT_CHECK_SVG}`;
    btn.addEventListener("pointerenter", () => {
      inst.focusedIndex = i;
      for (let j = 0; j < inst.optionButtons.length; j++) {
        inst.optionButtons[j].classList.toggle("focused", j === i);
      }
    });
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (opt.disabled) return;
      const changed = select.selectedIndex !== i;
      select.selectedIndex = i;
      syncCustomSelect(select);
      closeAllCustomSelects(true);
      if (changed) {
        select.dispatchEvent(new Event("change", { bubbles: true }));
      }
    });
    inst.optionButtons.push(btn);
    frag.appendChild(btn);
  }

  menu.innerHTML = "";
  menu.appendChild(frag);
}

function openCustomSelect(inst) {
  if (inst.select.disabled) return;
  if (activeCustomSelect === inst) {
    closeAllCustomSelects(true);
    return;
  }
  closeAllCustomSelects(false);

  renderCustomSelectOptions(inst);
  if (inst.menu.parentNode !== document.body) {
    document.body.appendChild(inst.menu);
  }
  positionCustomSelectMenu(inst);

  activeCustomSelect = inst;
  inst.wrap.classList.add("open");
  inst.trigger.setAttribute("aria-expanded", "true");

  const selectedIdx = Math.max(0, inst.select.selectedIndex);
  setCustomSelectFocusedIndex(inst, selectedIdx);

  requestAnimationFrame(() => {
    if (activeCustomSelect !== inst) return;
    positionCustomSelectMenu(inst);
    inst.menu.classList.add("open");
    inst.optionButtons[selectedIdx]?.scrollIntoView({ block: "nearest" });
  });
}

function syncCustomSelect(selectOrId) {
  const select = typeof selectOrId === "string" ? document.getElementById(selectOrId) : selectOrId;
  if (!select) return;
  const inst = customSelectRegistry.get(select);
  if (!inst) return;

  const selOpt = select.options[select.selectedIndex] || select.options[0] || null;
  inst.label.textContent = selOpt ? (selOpt.textContent || selOpt.label || "") : "";
  inst.trigger.disabled = !!select.disabled;
  inst.wrap.classList.toggle("hidden", select.classList.contains("hidden"));

  if (activeCustomSelect === inst) {
    renderCustomSelectOptions(inst);
    positionCustomSelectMenu(inst);
  }
}

function syncAllCustomSelects() {
  for (let i = 0; i < allCustomSelects.length; i++) {
    syncCustomSelect(allCustomSelects[i].select);
  }
}

function upgradeCustomSelect(select) {
  if (!select || customSelectRegistry.has(select)) return;

  const wrap = document.createElement("div");
  wrap.className = "custom-select-wrap";
  if (select.classList.contains("launch-select")) wrap.classList.add("launch-select");
  if (select.classList.contains("flex-1")) wrap.classList.add("flex-1");
  if (select.id) wrap.dataset.selectId = select.id;

  const trigger = document.createElement("button");
  trigger.type = "button";
  trigger.className = "custom-select-trigger";
  trigger.setAttribute("role", "combobox");
  trigger.setAttribute("aria-haspopup", "listbox");
  trigger.setAttribute("aria-expanded", "false");
  if (select.id) trigger.dataset.forSelect = select.id;
  const ariaLabel = select.getAttribute("aria-label");
  if (ariaLabel) trigger.setAttribute("aria-label", ariaLabel);

  const label = document.createElement("span");
  label.className = "custom-select-label";
  trigger.appendChild(label);
  trigger.insertAdjacentHTML("beforeend", SELECT_CHEVRON_SVG);

  const menu = document.createElement("div");
  menu.className = "custom-select-menu";
  menu.setAttribute("role", "listbox");
  if (select.id) menu.dataset.forSelect = select.id;

  select.parentNode.insertBefore(wrap, select);
  wrap.appendChild(select);
  wrap.appendChild(trigger);

  select.classList.add("custom-select-native");
  select.tabIndex = -1;
  select.setAttribute("aria-hidden", "true");

  const inst = {
    select,
    wrap,
    trigger,
    label,
    menu,
    optionButtons: [],
    focusedIndex: 0,
  };
  customSelectRegistry.set(select, inst);
  allCustomSelects.push(inst);

  // Intercept programmatic select.value assignments for instant 2-way sync
  try {
    const protoDesc = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, "value");
    if (protoDesc && protoDesc.get && protoDesc.set) {
      Object.defineProperty(select, "value", {
        configurable: true,
        get() {
          return protoDesc.get.call(this);
        },
        set(val) {
          protoDesc.set.call(this, val);
          syncCustomSelect(this);
        },
      });
    }
  } catch (_) {}

  // Observe option list additions, removals, and i18n text updates
  const observer = new MutationObserver(() => syncCustomSelect(select));
  observer.observe(select, {
    childList: true,
    subtree: true,
    characterData: true,
    attributes: true,
    attributeFilter: ["disabled", "class"],
  });

  select.addEventListener("change", () => syncCustomSelect(select));

  trigger.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    openCustomSelect(inst);
  });

  trigger.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " " || e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      e.stopPropagation();
      if (activeCustomSelect !== inst) {
        openCustomSelect(inst);
      } else if (e.key === "ArrowDown") {
        setCustomSelectFocusedIndex(inst, inst.focusedIndex + 1);
      } else if (e.key === "ArrowUp") {
        setCustomSelectFocusedIndex(inst, inst.focusedIndex - 1);
      } else if (e.key === "Enter" || e.key === " ") {
        inst.optionButtons[inst.focusedIndex]?.click();
      }
    }
  });

  // Wire associated <label for="selectId"> to focus/open the custom trigger
  if (select.id) {
    document.querySelectorAll(`label[for="${select.id}"]`).forEach((lbl) => {
      lbl.addEventListener("click", (e) => {
        e.preventDefault();
        trigger.focus();
        openCustomSelect(inst);
      });
    });
  }

  syncCustomSelect(select);
}

function initCustomSelects() {
  document.querySelectorAll("select.select-input").forEach(upgradeCustomSelect);

  if (customSelectGlobalWired) return;
  customSelectGlobalWired = true;

  document.addEventListener("pointerdown", (e) => {
    if (!activeCustomSelect) return;
    const tEl = e.target;
    if (activeCustomSelect.wrap.contains(tEl) || activeCustomSelect.menu.contains(tEl)) return;
    if (tEl instanceof Element && activeCustomSelect.select.id && tEl.closest(`label[for="${activeCustomSelect.select.id}"]`)) return;
    closeAllCustomSelects(false);
  }, true);

  document.addEventListener("keydown", (e) => {
    if (!activeCustomSelect) return;
    const inst = activeCustomSelect;
    if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      closeAllCustomSelects(true);
      return;
    }
    if (e.key === "Tab") {
      closeAllCustomSelects(false);
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      e.stopPropagation();
      setCustomSelectFocusedIndex(inst, inst.focusedIndex + 1);
      return;
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      e.stopPropagation();
      setCustomSelectFocusedIndex(inst, inst.focusedIndex - 1);
      return;
    }
    if (e.key === "Home") {
      e.preventDefault();
      e.stopPropagation();
      setCustomSelectFocusedIndex(inst, 0);
      return;
    }
    if (e.key === "End") {
      e.preventDefault();
      e.stopPropagation();
      setCustomSelectFocusedIndex(inst, inst.optionButtons.length - 1);
      return;
    }
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      e.stopPropagation();
      inst.optionButtons[inst.focusedIndex]?.click();
      return;
    }
    if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const ch = e.key.toLowerCase();
      const opts = inst.select.options;
      for (let offset = 1; offset <= opts.length; offset++) {
        const idx = (inst.focusedIndex + offset) % opts.length;
        const txt = (opts[idx].textContent || "").trim().toLowerCase();
        if (txt.startsWith(ch)) {
          setCustomSelectFocusedIndex(inst, idx);
          break;
        }
      }
    }
  }, true);

  window.addEventListener("resize", () => {
    if (activeCustomSelect) positionCustomSelectMenu(activeCustomSelect);
  });

  document.addEventListener("scroll", (e) => {
    if (!activeCustomSelect) return;
    if (e.target === activeCustomSelect.menu || activeCustomSelect.menu.contains(e.target)) return;
    closeAllCustomSelects(false);
  }, true);
}

// --- Drag & Drop Auto-Installer (WebView2 AdditionalObjects + Base64 Fallback) ---
function readFileAsBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || "");
      const idx = result.indexOf(",");
      resolve(idx >= 0 ? result.slice(idx + 1) : result);
    };
    reader.onerror = () => reject(new Error(`Failed to read ${file.name}`));
    reader.readAsDataURL(file);
  });
}

async function invokeInstallDroppedFiles(files) {
  const payload = { instance_id: state.selectedInstanceId || null };

  // Primary path: WebView2 native CoreWebView2File AdditionalObjects bridge
  if (typeof window.chrome?.webview?.postMessageWithAdditionalObjects === "function") {
    try {
      const id = nextIpcId++;
      const res = await new Promise((resolve, reject) => {
        pendingIpc.set(id, { resolve, reject });
        window.chrome.webview.postMessageWithAdditionalObjects(
          JSON.stringify({ id, cmd: "install_dropped_files", payload }),
          files
        );
      });
      return res;
    } catch (nativeErr) {
      // If backend rejected due to missing file paths, try base64 blob fallback
      const msg = String(nativeErr?.message || "").toLowerCase();
      if (!msg.includes("no files") && !msg.includes("additionalobjects") && !msg.includes("path")) {
        throw nativeErr;
      }
    }
  }

  // Fallback path: base64 file_blobs
  const file_blobs = [];
  for (const file of files) {
    const base64 = await readFileAsBase64(file);
    file_blobs.push({ name: file.name, base64 });
  }
  return window.veraxInvoke("install_dropped_files", {
    instance_id: state.selectedInstanceId || null,
    file_blobs,
  });
}

function initDragDropInstaller() {
  const overlay = document.getElementById("drop-overlay");
  const targetBadge = document.getElementById("drop-overlay-target");
  if (!overlay) return;

  let dragDepth = 0;

  function hasDraggedFiles(e) {
    const types = e.dataTransfer?.types;
    if (!types) return false;
    return Array.from(types).includes("Files");
  }

  function showOverlay() {
    const inst = getSelectedInstance();
    if (targetBadge) {
      if (inst) {
        targetBadge.textContent = `${t("drop_target_prefix")} ${inst.name} (${inst.mc_version} ${inst.loader})`;
        targetBadge.classList.remove("hidden");
      } else {
        targetBadge.classList.add("hidden");
      }
    }
    overlay.classList.add("active");
    overlay.setAttribute("aria-hidden", "false");
  }

  function hideOverlay() {
    dragDepth = 0;
    overlay.classList.remove("active");
    overlay.setAttribute("aria-hidden", "true");
  }

  window.addEventListener("dragenter", (e) => {
    if (!hasDraggedFiles(e)) return;
    e.preventDefault();
    dragDepth += 1;
    if (dragDepth === 1) {
      showOverlay();
    }
  });

  window.addEventListener("dragover", (e) => {
    if (!hasDraggedFiles(e)) return;
    e.preventDefault();
    if (e.dataTransfer) e.dataTransfer.dropEffect = "copy";
    if (!overlay.classList.contains("active")) {
      showOverlay();
    }
  });

  window.addEventListener("dragleave", (e) => {
    if (dragDepth <= 0) return;
    dragDepth -= 1;
    if (dragDepth <= 0) {
      hideOverlay();
    }
  });

  window.addEventListener("dragend", hideOverlay);

  window.addEventListener("drop", async (e) => {
    if (!hasDraggedFiles(e)) return;
    e.preventDefault();
    e.stopPropagation();
    hideOverlay();

    const files = Array.from(e.dataTransfer?.files || []);
    if (files.length === 0) return;

    try {
      const res = await invokeInstallDroppedFiles(files);
      const installed = Array.isArray(res?.installed) ? res.installed : [];
      const errors = Array.isArray(res?.errors) ? res.errors : [];

      let refreshModsNeeded = false;
      let refreshAccountsNeeded = false;

      const kindLabelMap = {
        mod: t("drop_kind_mod"),
        shader: t("drop_kind_shader"),
        resourcepack: t("drop_kind_resourcepack"),
        skin: t("drop_kind_skin"),
      };

      for (const item of installed) {
        const k = String(item.kind || "").toLowerCase();
        if (k === "mod") refreshModsNeeded = true;
        if (k === "skin") refreshAccountsNeeded = true;
        if (k === "skin") {
          toast(`${item.file_name} → ${t("drop_skin_applied")}`);
        } else {
          const label = kindLabelMap[k] || k;
          toast(`${item.file_name} → ${label} ${t("drop_installed_suffix")}`);
        }
      }

      for (const errItem of errors) {
        toast(`${errItem.file_name ? `${errItem.file_name}: ` : ""}${errItem.message || "Error"}`, true);
      }

      if (refreshModsNeeded) {
        loadInstalledMods(false);
      }
      if (refreshAccountsNeeded) {
        await refreshAccounts();
      }
    } catch (err) {
      toast(err.message || "Drop install failed", true);
    }
  });
}

// --- mclo.gs Log Upload Helper ---
async function uploadLogsToMclogs(content, btnEl, chipEl, chipRowEl = null) {
  const clean = String(content || "").trim();
  if (!clean) {
    toast(t("mclogs_empty"), true);
    return;
  }
  const origText = btnEl ? btnEl.textContent : "";
  if (btnEl) {
    btnEl.disabled = true;
    btnEl.textContent = t("uploading_mclogs");
  }
  try {
    const res = await window.veraxInvoke("upload_mclogs", { content: clean });
    const url = res?.url;
    if (!url) throw new Error("mclo.gs did not return a URL");
    navigator.clipboard?.writeText(url).catch(() => {});
    if (chipEl) {
      chipEl.textContent = `${url} ↗`;
      chipEl.dataset.url = url;
      chipEl.classList.remove("hidden");
    }
    if (chipRowEl) {
      chipRowEl.classList.remove("hidden");
    }
    toast(`${t("mclogs_copied")} (${url})`);
  } catch (err) {
    toast(err.message || "mclo.gs upload failed", true);
  } finally {
    if (btnEl) {
      btnEl.disabled = false;
      btnEl.textContent = origText;
    }
  }
}

// --- Initialization ---
async function boot() {
  initOceanBackground();
  initPlayButtonThemeCanvas();
  initThemedButtonCanvases();
  initButtonSpotlightHover();
  initCustomSelects();
  initDragDropInstaller();
  wireWindowControls();
  wireNavigation();
  wireActions();

  try {
    const bootData = await window.veraxInvoke("get_bootstrap");
    state.settings = bootData.settings;
    state.systemInfo = bootData.system_info;
    state.instances = bootData.instances || [];
    state.accounts = bootData.accounts || [];
    state.lang = state.settings.language === "en" ? "en" : "tr";
    const verPill = document.getElementById("titlebar-version-pill");
    if (verPill && bootData.launcher_version) {
      verPill.textContent = `v${bootData.launcher_version}`;
    }

    applyTheme(state.settings.theme);
    applyAnimationMode();
    applyDiscordSafeMode();
    applyTranslations();
    populateSettingsUI(bootData.runtimes || []);

    if (state.instances.length === 0) {
      const created = await window.veraxInvoke("create_instance", {
        name: "TBLauncher Fabric 1.21.4",
        mc_version: "1.21.4",
        loader: "fabric",
        loader_version: null,
        memory_mb: state.systemInfo.recommended_ram_mb || 4096,
        game_dir: null,
      });
      state.instances = [created];
    }

    state.selectedInstanceId = state.instances[0]?.id || null;
    renderInstances();
    renderAccounts();
    initSkinStudio3D();
    checkLauncherUpdateSilently();
  } catch (err) {
    toast(err.message || "Boot failed", true);
  } finally {
    window.veraxInvoke("app_ready").catch(() => {});
  }
}

function applyDiscordSafeMode() {
  const safe = isDiscordSafe();
  document.body.classList.toggle("discord-safe", safe);
  document.getElementById("discord-safe-pill")?.classList.toggle("hidden", !safe);
  resizeOceanCanvas();
  updateOceanAnimationMode();
}

function applyAnimationMode() {
  document.body.classList.remove("anim-full", "anim-subtle", "anim-static");
  const mode = state.settings?.animation_mode || "subtle";
  document.body.classList.add(`anim-${mode}`);
  if (mode === "static") {
    resetPlayButtonAnimation();
  }
  updateOceanAnimationMode();
}

function wireWindowControls() {
  document.addEventListener("contextmenu", (e) => {
    e.preventDefault();
  });

  document.getElementById("titlebar-drag").addEventListener("mousedown", (e) => {
    if (e.button === 0 && !e.target.closest("button")) {
      window.veraxInvoke("window_drag").catch(() => {});
    }
  });
  document.getElementById("btn-theme-pill").addEventListener("click", async () => {
    const current = getActiveTheme();
    const next = VALID_THEMES[(VALID_THEMES.indexOf(current) + 1) % VALID_THEMES.length];
    if (state.settings) {
      state.settings.theme = next;
    } else {
      document.body.dataset.theme = next;
    }
    applyTheme(next);
    renderInstances();
    if (state.settings) {
      await window.veraxInvoke("save_settings", state.settings).catch(() => {});
    }
  });
  document.getElementById("btn-win-min").addEventListener("click", () => window.veraxInvoke("window_minimize"));
  document.getElementById("btn-win-max").addEventListener("click", () => window.veraxInvoke("window_toggle_maximize"));
  document.getElementById("btn-win-close").addEventListener("click", () => window.veraxInvoke("window_close"));

  document.addEventListener("keydown", (e) => {
    const typing = e.target.closest?.("input, textarea, select, [contenteditable]");
    const modalOpen = document.querySelector(".modal-backdrop:not(.hidden), [id^='modal-']:not(.hidden)");
    if (e.ctrlKey && !e.altKey && !e.shiftKey && /^[1-6]$/.test(e.key)) {
      const tabs = [...document.querySelectorAll(".nav-item[data-tab]")];
      const target = tabs[Number(e.key) - 1];
      if (target) {
        e.preventDefault();
        target.click();
      }
      return;
    }
    if (e.key === "Enter" && !typing && !modalOpen && e.target === document.body) {
      const playTab = document.getElementById("tab-play");
      const btn = document.getElementById("btn-launch");
      if (playTab?.classList.contains("active") && btn && !btn.disabled) {
        e.preventDefault();
        btn.click();
      }
      return;
    }
    if (e.key === "Escape") {
      for (const id of ["modal-create-instance", "modal-mod-versions", "modal-crash-report"]) {
        document.getElementById(id)?.classList.add("hidden");
      }
      const msModal = document.getElementById("modal-ms-auth");
      if (msModal && !msModal.classList.contains("hidden")) {
        window.veraxInvoke("cancel_microsoft_login").catch(() => {});
        msModal.classList.add("hidden");
      }
    }
  });

  document.getElementById("btn-lang-toggle").addEventListener("click", async () => {
    state.lang = state.lang === "tr" ? "en" : "tr";
    document.getElementById("set-language").value = state.lang;
    applyTranslations();
    renderAccounts();
    renderInstances();
    if (state.settings) {
      state.settings.language = state.lang;
      await window.veraxInvoke("save_settings", state.settings).catch(() => {});
    }
  });
}

function switchTab(tabId) {
  closeAllCustomSelects(false);
  if (tabId !== "play") {
    resetPlayButtonAnimation();
  }
  document.querySelectorAll(".nav-item").forEach((b) => {
    b.classList.toggle("active", b.dataset.tab === tabId);
  });
  document.querySelectorAll(".tab-panel").forEach((p) => {
    p.classList.toggle("active", p.id === `tab-${tabId}`);
  });
  if (tabId === "instances") {
    loadSelectedInstanceEditor();
  } else if (tabId === "accounts") {
    startSkinStudioLoop();
    syncSkinStudioWithActiveAccount();
  } else if (tabId === "modrinth" && !state.modrinthLoaded) {
    state.modrinthLoaded = true;
    runModrinthSearch();
  } else if (tabId === "settings" && !state.runtimesLoaded) {
    ensureRuntimesLoaded();
  }
  if (tabId !== "accounts") {
    stopSkinStudioLoop();
  }
}

function wireNavigation() {
  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });
  document.getElementById("sidebar-account-btn").addEventListener("click", () => switchTab("accounts"));
}

function debounce(fn, delayMs) {
  let timer = null;
  return (...args) => {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delayMs);
  };
}

function wireActions() {
  // Play / Stop
  document.getElementById("play-instance-select").addEventListener("change", (e) => {
    state.selectedInstanceId = e.target.value;
    renderInstances();
  });
  document.getElementById("btn-hero-open-folder").addEventListener("click", () => {
    if (state.selectedInstanceId) {
      window.veraxInvoke("open_instance_folder", { instance_id: state.selectedInstanceId }).catch((e) => toast(e.message, true));
    }
  });
  document.getElementById("btn-launch").addEventListener("click", async () => {
    if (state.gameRunning) {
      await window.veraxInvoke("kill_game").catch((e) => toast(e.message, true));
      return;
    }
    if (state.launchPreparing || !state.selectedInstanceId) return;
    if (state.accounts.length === 0) {
      toast(t("no_account"), true);
      switchTab("accounts");
      return;
    }
    state.launchPreparing = true;
    const launchBtn = document.getElementById("btn-launch");
    const launchIcon = document.getElementById("btn-launch-icon");
    const card = document.getElementById("launch-progress-card");
    launchBtn?.classList.add("preparing");
    if (launchIcon) launchIcon.innerHTML = `<span class="spinner"></span>`;
    if (card) {
      card.classList.remove("hidden");
      document.getElementById("progress-stage-label").textContent = t("launching_prep");
      document.getElementById("progress-detail-label").textContent = t("launching_prep_detail");
      document.getElementById("progress-percent-label").textContent = "5%";
      document.getElementById("progress-fill").style.width = "8%";
    }
    try {
      await window.veraxInvoke("launch_instance", { instance_id: state.selectedInstanceId });
    } catch (e) {
      state.launchPreparing = false;
      launchBtn?.classList.remove("preparing");
      card?.classList.add("hidden");
      updatePlayButtonState();
      toast(e.message, true);
    }
  });

  // Create Instance Modal
  const openCreateModal = async () => {
    document.getElementById("new-inst-gamedir").value = "";
    document.getElementById("modal-create-instance").classList.remove("hidden");
    await ensureMcVersionsLoaded();
    loadLoaderVersionsForCreate();
  };
  document.getElementById("btn-open-new-instance").addEventListener("click", openCreateModal);
  document.getElementById("btn-manage-new-instance").addEventListener("click", openCreateModal);
  document.getElementById("btn-close-create-modal").addEventListener("click", () => {
    document.getElementById("modal-create-instance").classList.add("hidden");
  });
  document.getElementById("new-inst-loader").addEventListener("change", loadLoaderVersionsForCreate);
  document.getElementById("new-inst-mc").addEventListener("change", loadLoaderVersionsForCreate);
  document.getElementById("btn-confirm-create-instance").addEventListener("click", createInstanceFromModal);

  document.getElementById("btn-browse-new-gamedir").addEventListener("click", async () => {
    const dir = await window.veraxInvoke("pick_folder", { title: t("launch_folder_label") }).catch(() => null);
    if (dir) document.getElementById("new-inst-gamedir").value = dir;
  });
  document.getElementById("btn-preset-new-isolated").addEventListener("click", () => {
    document.getElementById("new-inst-gamedir").value = "";
  });
  document.getElementById("btn-preset-new-mc").addEventListener("click", () => {
    if (state.systemInfo?.default_minecraft_dir) {
      document.getElementById("new-inst-gamedir").value = state.systemInfo.default_minecraft_dir;
    }
  });

  // Instance Editor & Folders
  document.getElementById("manage-instance-select").addEventListener("change", (e) => {
    state.selectedInstanceId = e.target.value;
    renderInstances();
    loadSelectedInstanceEditor();
  });
  document.getElementById("edit-inst-ram").addEventListener("input", (e) => {
    document.getElementById("edit-inst-ram-label").textContent = `${e.target.value} MB`;
  });
  document.getElementById("btn-browse-edit-gamedir").addEventListener("click", async () => {
    const dir = await window.veraxInvoke("pick_folder", { title: t("launch_folder_label") }).catch(() => null);
    if (dir) document.getElementById("edit-inst-gamedir").value = dir;
  });
  document.getElementById("btn-preset-edit-isolated").addEventListener("click", () => {
    document.getElementById("edit-inst-gamedir").value = "";
  });
  document.getElementById("btn-preset-edit-mc").addEventListener("click", () => {
    if (state.systemInfo?.default_minecraft_dir) {
      document.getElementById("edit-inst-gamedir").value = state.systemInfo.default_minecraft_dir;
    }
  });
  document.getElementById("btn-save-instance").addEventListener("click", saveInstanceEdits);
  document.getElementById("btn-open-inst-folder").addEventListener("click", () => {
    if (state.selectedInstanceId) {
      window.veraxInvoke("open_instance_folder", { instance_id: state.selectedInstanceId }).catch((e) => toast(e.message, true));
    }
  });
  document.getElementById("btn-delete-instance").addEventListener("click", deleteSelectedInstance);
  document.getElementById("btn-refresh-mods").addEventListener("click", () => loadInstalledMods(true));
  document.getElementById("btn-update-all-mods").addEventListener("click", updateAllInstanceMods);
  document.getElementById("btn-go-modrinth").addEventListener("click", () => switchTab("modrinth"));

  // Modrinth Store & Version Picker Modal
  document.querySelectorAll("#store-type-tabs .seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#store-type-tabs .seg-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.storeProjectType = btn.dataset.ptype;
      state.storePage = 1;
      state.modrinthLoaded = true;
      runModrinthSearch();
    });
  });
  document.getElementById("btn-store-search").addEventListener("click", () => {
    state.storePage = 1;
    state.modrinthLoaded = true;
    runModrinthSearch();
  });
  const debouncedStoreSearch = debounce(() => {
    if (state.modrinthLoaded) {
      state.storePage = 1;
      runModrinthSearch();
    }
  }, 260);
  document.getElementById("store-search-input").addEventListener("input", debouncedStoreSearch);
  document.getElementById("store-search-input").addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      state.storePage = 1;
      state.modrinthLoaded = true;
      runModrinthSearch();
    }
  });
  document.getElementById("store-category-select").addEventListener("change", () => {
    state.storePage = 1;
    runModrinthSearch();
  });
  document.getElementById("store-sort-select").addEventListener("change", () => {
    state.storePage = 1;
    runModrinthSearch();
  });
  document.getElementById("store-target-instance").addEventListener("change", (e) => {
    state.selectedInstanceId = e.target.value;
    renderInstances();
    if (state.modrinthLoaded) {
      state.storePage = 1;
      runModrinthSearch();
    }
  });

  document.getElementById("btn-close-mv-modal").addEventListener("click", () => {
    document.getElementById("modal-mod-versions").classList.add("hidden");
  });
  document.getElementById("mv-target-instance").addEventListener("change", (e) => {
    state.selectedInstanceId = e.target.value;
    renderInstances();
    syncModVersionModalFiltersToInstance();
    renderModVersionsList();
  });
  document.getElementById("mv-filter-mc").addEventListener("change", renderModVersionsList);
  document.getElementById("mv-filter-loader").addEventListener("change", () => {
    const prevMc = document.getElementById("mv-filter-mc").value;
    populateModVersionMcFilter(prevMc);
    renderModVersionsList();
  });
  document.getElementById("mv-filter-channel").addEventListener("change", renderModVersionsList);

  // Accounts
  document.getElementById("btn-add-offline").addEventListener("click", addOfflineProfile);
  document.getElementById("offline-username-input").addEventListener("keydown", (e) => {
    if (e.key === "Enter") addOfflineProfile();
  });
  document.getElementById("btn-add-microsoft").addEventListener("click", startMicrosoftAuth);
  document.getElementById("btn-close-ms-modal").addEventListener("click", () => {
    window.veraxInvoke("cancel_microsoft_login").catch(() => {});
    document.getElementById("modal-ms-auth").classList.add("hidden");
  });
  document.getElementById("btn-copy-ms-code").addEventListener("click", () => {
    if (state.deviceChallenge) {
      navigator.clipboard?.writeText(state.deviceChallenge.user_code);
      toast(`${state.deviceChallenge.user_code} ✓`);
    }
  });
  document.getElementById("btn-open-ms-url").addEventListener("click", () => {
    if (state.deviceChallenge) {
      window.veraxInvoke("open_url", { url: state.deviceChallenge.verification_uri }).catch(() => {});
    }
  });

  // Console
  document.querySelectorAll("#console-level-filters .console-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      document.querySelectorAll("#console-level-filters .console-pill").forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      consoleFilter.level = pill.dataset.level || "all";
      renderFilteredConsole();
    });
  });
  document.getElementById("console-search-input")?.addEventListener("input", (e) => {
    consoleFilter.query = String(e.target.value || "").trim().toLowerCase();
    renderFilteredConsole();
  });
  document.getElementById("btn-console-mclogs")?.addEventListener("click", () => {
    const content = consoleEntries.map((x) => x.line).join("\n");
    uploadLogsToMclogs(
      content,
      document.getElementById("btn-console-mclogs"),
      document.getElementById("console-mclogs-chip")
    );
  });
  document.getElementById("console-mclogs-chip")?.addEventListener("click", (e) => {
    const url = e.currentTarget?.dataset?.url;
    if (url) window.veraxInvoke("open_url", { url }).catch(() => {});
  });
  document.getElementById("btn-console-clear").addEventListener("click", () => {
    pendingConsoleLogs.length = 0;
    consoleEntries.length = 0;
    consoleCounts.all = 0;
    consoleCounts.info = 0;
    consoleCounts.warn = 0;
    consoleCounts.error = 0;
    updateConsoleFilterCounts();
    document.getElementById("console-output").innerHTML = "";
    document.getElementById("console-mclogs-chip")?.classList.add("hidden");
  });
  document.getElementById("btn-console-copy").addEventListener("click", () => {
    const lines =
      consoleFilter.level === "all" && !consoleFilter.query
        ? consoleEntries.map((x) => x.line)
        : consoleEntries.filter(matchesConsoleFilter).map((x) => x.line);
    navigator.clipboard?.writeText(lines.join("\n"));
    toast("Copied ✓");
  });
  document.getElementById("btn-console-kill").addEventListener("click", () => {
    window.veraxInvoke("kill_game").catch((e) => toast(e.message, true));
  });

  // Settings
  document.getElementById("set-theme").addEventListener("change", (e) => {
    const next = normalizeTheme(e.target.value);
    if (state.settings) {
      state.settings.theme = next;
    }
    applyTheme(next);
    renderInstances();
  });
  document.getElementById("set-concurrency").addEventListener("input", (e) => {
    document.getElementById("set-concurrency-val").textContent = e.target.value;
  });
  document.getElementById("set-default-ram").addEventListener("input", (e) => {
    document.getElementById("set-default-ram-val").textContent = `${e.target.value} MB`;
  });
  document.getElementById("btn-open-data-folder").addEventListener("click", () => {
    window.veraxInvoke("open_data_folder").catch((e) => toast(e.message, true));
  });
  document.getElementById("btn-save-settings").addEventListener("click", saveAllSettings);
  document.getElementById("btn-check-update-now")?.addEventListener("click", () => checkLauncherUpdateManual());
  document.getElementById("btn-update-banner")?.addEventListener("click", () => triggerLauncherSelfUpdate());

  // Crash Report Modal
  document.getElementById("btn-close-crash-modal")?.addEventListener("click", () => {
    document.getElementById("modal-crash-report").classList.add("hidden");
  });
  document.getElementById("btn-crash-view-console")?.addEventListener("click", () => {
    document.getElementById("modal-crash-report").classList.add("hidden");
    switchTab("console");
  });
  document.getElementById("btn-crash-copy")?.addEventListener("click", () => {
    const rep = state.lastCrashReport;
    if (!rep) return;
    const text = `${rep.title_tr}\n${rep.summary_tr}\n\n${rep.snippet || ""}`;
    navigator.clipboard?.writeText(text);
    toast("Copied ✓");
  });
  document.getElementById("btn-crash-smart-fix")?.addEventListener("click", runCrashSmartFix);
  document.getElementById("btn-crash-mclogs")?.addEventListener("click", () => {
    const rep = state.lastCrashReport;
    if (!rep) return;
    const content = rep.full_log || rep.snippet || "";
    uploadLogsToMclogs(
      content,
      document.getElementById("btn-crash-mclogs"),
      document.getElementById("crash-mclogs-chip"),
      document.getElementById("crash-mclogs-link-row")
    );
  });
  document.getElementById("crash-mclogs-chip")?.addEventListener("click", (e) => {
    const url = e.currentTarget?.dataset?.url;
    if (url) window.veraxInvoke("open_url", { url }).catch(() => {});
  });

  // 3D Skin Studio actions
  document.querySelectorAll("#skin-variant-tabs .seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#skin-variant-tabs .seg-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      skinStudio.variant = btn.dataset.variant === "slim" ? "slim" : "classic";
      drawSkinStudioFrame();
    });
  });
  document.getElementById("btn-upload-skin-png")?.addEventListener("click", pickAndApplySkinPng);
  document.getElementById("btn-toggle-skin-walk")?.addEventListener("click", () => {
    skinStudio.walking = !skinStudio.walking;
    drawSkinStudioFrame();
  });
}

// --- Instances Rendering & Management ---
function getSelectedInstance() {
  return state.instances.find((i) => i.id === state.selectedInstanceId) || state.instances[0] || null;
}

function formatFolderShort(inst) {
  if (!inst || !inst.game_dir) return t("isolated_label");
  const normalized = inst.game_dir.replace(/\//g, "\\");
  if (normalized.toLowerCase().endsWith("\\.minecraft")) return ".minecraft";
  const parts = normalized.split("\\").filter(Boolean);
  return parts.length > 0 ? parts[parts.length - 1] : inst.game_dir;
}

async function refreshInstances() {
  state.instances = await window.veraxInvoke("list_instances");
  if (!state.instances.some((i) => i.id === state.selectedInstanceId)) {
    state.selectedInstanceId = state.instances[0]?.id || null;
  }
  renderInstances();
}

function resolveInstanceAvatarColor(rawColor, theme) {
  if (theme === "night") {
    const nightMap = {
      "#0ea5e9": "#6366f1",
      "#1d63ff": "#4f46e5",
      "#06b6d4": "#7c3aed",
      "#2563eb": "#818cf8",
      "#0d9488": "#4338ca",
      "#10b981": "#6366f1",
      "#f59e0b": "#4f46e5",
    };
    return nightMap[rawColor] || rawColor;
  }
  if (theme === "lava") {
    const lavaMap = {
      "#0ea5e9": "#ea580c",
      "#1d63ff": "#dc2626",
      "#06b6d4": "#d97706",
      "#2563eb": "#c2410c",
      "#0d9488": "#b91c1c",
      "#10b981": "#ea580c",
      "#f59e0b": "#d97706",
    };
    return lavaMap[rawColor] || rawColor;
  }
  return rawColor === "#10b981" ? "#0ea5e9" : rawColor === "#f59e0b" ? "#0284c7" : rawColor;
}

function renderInstances() {
  const sel = getSelectedInstance();
  const activeTheme = getActiveTheme();
  const heroTitle = document.getElementById("hero-instance-name");
  const heroBadges = document.getElementById("hero-badges");
  const heroFolderLabel = document.getElementById("hero-folder-label");
  const countLabel = document.getElementById("instances-count-label");

  if (sel) {
    heroTitle.textContent = sel.name;
    const loaderVer = sel.loader_version ? ` ${sel.loader_version}` : "";
    heroBadges.innerHTML = `
      <span class="badge badge-loader">${escapeHtml(sel.loader)}${escapeHtml(loaderVer)}</span>
      <span class="badge badge-mc">${escapeHtml(sel.mc_version)}</span>
      <span class="badge badge-ram">${sel.memory_mb} MB</span>
    `;
    heroFolderLabel.textContent = formatFolderShort(sel);
    document.getElementById("btn-hero-open-folder")?.removeAttribute("title");
  } else {
    heroTitle.textContent = "TBLauncher";
    heroBadges.innerHTML = "";
    heroFolderLabel.textContent = t("isolated_label");
  }
  countLabel.textContent = `${state.instances.length}`;

  const grid = document.getElementById("home-instance-grid");
  const frag = document.createDocumentFragment();
  for (const inst of state.instances) {
    const card = document.createElement("div");
    card.className = `inst-card ${inst.id === state.selectedInstanceId ? "selected" : ""}`;
    const rawColor = inst.icon_color || "#0ea5e9";
    const avatarColor = resolveInstanceAvatarColor(rawColor, activeTheme);
    card.innerHTML = `
      <div class="inst-card-top">
        <div class="inst-avatar" style="background:${escapeHtml(avatarColor)}">${escapeHtml(inst.name.slice(0, 2).toUpperCase())}</div>
        <div class="inst-card-head-meta">
          <div class="inst-name">${escapeHtml(inst.name)}</div>
          <div class="inst-meta inst-meta-mono">${escapeHtml(inst.mc_version)} · ${escapeHtml(inst.loader)}</div>
        </div>
        <button class="inst-edit-btn manage-inst-btn" aria-label="${escapeHtml(t("manage_btn"))}">${MANAGE_ICON_SVG}</button>
      </div>
      <div class="inst-meta inst-meta-mono">${FOLDER_SVG}<span>${escapeHtml(formatFolderShort(inst))} · ${inst.memory_mb} MB</span></div>
    `;
    card.querySelector(".manage-inst-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      state.selectedInstanceId = inst.id;
      renderInstances();
      switchTab("instances");
    });
    card.addEventListener("click", () => {
      state.selectedInstanceId = inst.id;
      renderInstances();
    });
    frag.appendChild(card);
  }
  grid.innerHTML = "";
  grid.appendChild(frag);

  for (const selectId of ["play-instance-select", "store-target-instance", "manage-instance-select", "mv-target-instance"]) {
    const select = document.getElementById(selectId);
    if (!select) continue;
    const optFrag = document.createDocumentFragment();
    for (const inst of state.instances) {
      const opt = document.createElement("option");
      opt.value = inst.id;
      opt.textContent = `${inst.name} (${inst.mc_version} ${inst.loader})`;
      if (inst.id === state.selectedInstanceId) opt.selected = true;
      optFrag.appendChild(opt);
    }
    select.innerHTML = "";
    select.appendChild(optFrag);
    syncCustomSelect(select);
  }
}

function updatePlayButtonState() {
  const btn = document.getElementById("btn-launch");
  const label = document.getElementById("btn-launch-label");
  const icon = document.getElementById("btn-launch-icon");
  const dot = document.getElementById("console-live-dot");
  const killBtn = document.getElementById("btn-console-kill");
  const subtitle = document.getElementById("hero-instance-meta");
  const statusPill = document.getElementById("hero-status-pill");

  if (state.gameRunning) {
    resetPlayButtonAnimation();
    btn.classList.add("running");
    statusPill?.classList.add("running");
    label.textContent = t("stop_game");
    if (icon) icon.innerHTML = STOP_ICON_SVG;
    dot.classList.remove("hidden");
    killBtn.classList.remove("hidden");
    subtitle.textContent = t("hero_running");
  } else {
    btn.classList.remove("running");
    statusPill?.classList.remove("running");
    label.textContent = t("play_now");
    if (icon) icon.innerHTML = PLAY_ICON_SVG;
    dot.classList.add("hidden");
    killBtn.classList.add("hidden");
    subtitle.textContent = t("hero_ready");
    if (playBtnAnim.canvasActive) {
      drawPlayButtonFrame();
    }
  }
}

async function ensureMcVersionsLoaded() {
  const showSnaps = !!state.settings?.show_snapshots;
  if (state.mcVersionsLoaded && state.mcVersionsSnapshotFlag === showSnaps) {
    return;
  }
  await loadMcVersions();
}

async function loadMcVersions() {
  const select = document.getElementById("new-inst-mc");
  const showSnaps = !!state.settings?.show_snapshots;
  try {
    const manifest = await window.veraxInvoke("fetch_mc_versions");
    state.mcVersions = (manifest.versions || []).filter(
      (v) => v.type === "release" || (showSnaps && v.type === "snapshot")
    );
    const frag = document.createDocumentFragment();
    for (const v of state.mcVersions.slice(0, 80)) {
      const opt = document.createElement("option");
      opt.value = v.id;
      opt.textContent = v.type === "snapshot" ? `${v.id} (snapshot)` : v.id;
      frag.appendChild(opt);
    }
    select.innerHTML = "";
    select.appendChild(frag);
    syncCustomSelect(select);
    state.mcVersionsLoaded = true;
    state.mcVersionsSnapshotFlag = showSnaps;
  } catch (e) {
    const frag = document.createDocumentFragment();
    for (const ver of ["1.21.11", "1.21.4", "1.21.1", "1.20.4", "1.20.1", "1.19.4", "1.12.2", "1.8.9"]) {
      const opt = document.createElement("option");
      opt.value = ver;
      opt.textContent = ver;
      frag.appendChild(opt);
    }
    select.innerHTML = "";
    select.appendChild(frag);
    syncCustomSelect(select);
  }
}

async function loadLoaderVersionsForCreate() {
  const loader = document.getElementById("new-inst-loader").value;
  const mc = document.getElementById("new-inst-mc").value || "1.21.4";
  const group = document.getElementById("new-inst-loader-ver-group");
  const select = document.getElementById("new-inst-loader-ver");
  if (loader === "vanilla") {
    group.classList.add("hidden");
    select.innerHTML = "";
    syncCustomSelect(select);
    return;
  }
  group.classList.remove("hidden");
  select.innerHTML = `<option value="">Latest Stable</option>`;
  syncCustomSelect(select);
  try {
    const vers = await window.veraxInvoke("fetch_loader_versions", { mc_version: mc, loader });
    const frag = document.createDocumentFragment();
    for (const v of (vers || []).slice(0, 20)) {
      const opt = document.createElement("option");
      opt.value = v.version;
      opt.textContent = v.stable ? `${v.version} (stable)` : v.version;
      frag.appendChild(opt);
    }
    select.appendChild(frag);
    syncCustomSelect(select);
  } catch (_) {}
}

async function createInstanceFromModal() {
  const name = document.getElementById("new-inst-name").value.trim() || "TBLauncher Instance";
  const loader = document.getElementById("new-inst-loader").value;
  const mc_version = document.getElementById("new-inst-mc").value || "1.21.4";
  const loader_version = document.getElementById("new-inst-loader-ver").value || null;
  const game_dir = document.getElementById("new-inst-gamedir").value.trim() || null;
  try {
    const created = await window.veraxInvoke("create_instance", {
      name,
      mc_version,
      loader,
      loader_version,
      memory_mb: state.settings?.default_memory_mb || state.systemInfo?.recommended_ram_mb || 4096,
      game_dir,
    });
    document.getElementById("modal-create-instance").classList.add("hidden");
    document.getElementById("new-inst-name").value = "";
    document.getElementById("new-inst-gamedir").value = "";
    await refreshInstances();
    state.selectedInstanceId = created.id;
    renderInstances();
    toast(`${created.name} ✓`);
  } catch (e) {
    toast(e.message, true);
  }
}

function loadSelectedInstanceEditor() {
  const inst = getSelectedInstance();
  if (!inst) return;
  const ramSlider = document.getElementById("edit-inst-ram");
  const maxRam = Math.max(4096, state.systemInfo?.total_ram_mb || 16384);
  ramSlider.max = String(maxRam);
  ramSlider.value = String(inst.memory_mb);
  document.getElementById("edit-inst-ram-label").textContent = `${inst.memory_mb} MB`;
  document.getElementById("edit-inst-name").value = inst.name;
  document.getElementById("edit-inst-gamedir").value = inst.game_dir || "";
  document.getElementById("edit-inst-jvm").value = inst.jvm_args || "";
  document.getElementById("edit-inst-width").value = inst.width || "";
  document.getElementById("edit-inst-height").value = inst.height || "";
  loadInstalledMods();
}

async function saveInstanceEdits() {
  const inst = getSelectedInstance();
  if (!inst) return;
  const widthVal = parseInt(document.getElementById("edit-inst-width").value, 10);
  const heightVal = parseInt(document.getElementById("edit-inst-height").value, 10);
  const gameDirVal = document.getElementById("edit-inst-gamedir").value.trim() || null;
  try {
    await window.veraxInvoke("update_instance", {
      id: inst.id,
      name: document.getElementById("edit-inst-name").value.trim(),
      memory_mb: parseInt(document.getElementById("edit-inst-ram").value, 10),
      jvm_args: document.getElementById("edit-inst-jvm").value,
      width: Number.isFinite(widthVal) && widthVal > 0 ? widthVal : null,
      height: Number.isFinite(heightVal) && heightVal > 0 ? heightVal : null,
      game_dir: gameDirVal,
    });
    await refreshInstances();
    loadInstalledMods();
    toast("Saved ✓");
  } catch (e) {
    toast(e.message, true);
  }
}

async function deleteSelectedInstance() {
  const inst = getSelectedInstance();
  if (!inst) return;
  if (state.instances.length <= 1) {
    toast("At least 1 profile must remain", true);
    return;
  }
  try {
    await window.veraxInvoke("delete_instance", { instance_id: inst.id });
    await refreshInstances();
    loadSelectedInstanceEditor();
    toast("Deleted ✓");
  } catch (e) {
    toast(e.message, true);
  }
}

async function loadInstalledMods(forceUpdateCheck = false) {
  const inst = getSelectedInstance();
  const container = document.getElementById("installed-mods-list");
  const countPill = document.getElementById("installed-mods-count");
  if (!inst) {
    container.innerHTML = "";
    countPill.textContent = "0";
    return;
  }
  try {
    const mods = await window.veraxInvoke("list_instance_mods", { instance_id: inst.id });
    countPill.textContent = String((mods || []).length);
    if (!mods || mods.length === 0) {
      container.innerHTML = `<p class="muted">${escapeHtml(t("no_mods"))}</p>`;
      return;
    }
    const frag = document.createDocumentFragment();
    for (const m of mods) {
      const upd = state.modUpdatesByFile[`${inst.id}::${m.file_name}`];
      const row = document.createElement("div");
      row.className = `installed-mod-row ${m.enabled ? "" : "disabled"}`;
      row.innerHTML = `
        <div style="display:flex; align-items:center; gap:10px; overflow:hidden;">
          <button type="button" class="mod-switch ${m.enabled ? "on" : ""}" aria-label="${m.enabled ? "Aktif" : "Devre Dışı"}"></button>
          <div style="overflow:hidden">
            <div style="font-weight:600; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">
              ${escapeHtml(m.title || m.file_name)}
            </div>
            <div class="muted inst-meta-mono">
              ${escapeHtml(m.version_number || m.file_name)} · ${(m.size_bytes / 1024).toFixed(0)} KB
            </div>
          </div>
        </div>
        <div class="btn-row" style="flex-shrink:0">
          ${upd ? `<button type="button" class="mod-update-pill-btn" aria-label="${escapeHtml(upd.current_version)} → ${escapeHtml(upd.latest_version_number)}">↑ ${escapeHtml(upd.latest_version_number)}</button>` : ""}
          <button class="btn-danger small del-mod-btn">✕</button>
        </div>
      `;
      row.querySelector(".mod-switch").addEventListener("click", async () => {
        await window.veraxInvoke("toggle_instance_mod", { instance_id: inst.id, file_name: m.file_name });
        loadInstalledMods(false);
      });
      const singleUpdBtn = row.querySelector(".mod-update-pill-btn");
      if (singleUpdBtn) {
        singleUpdBtn.addEventListener("click", async () => {
          singleUpdBtn.disabled = true;
          singleUpdBtn.textContent = "...";
          try {
            const res = await window.veraxInvoke("update_instance_mods", {
              instance_id: inst.id,
              file_name: m.file_name,
            });
            delete state.modUpdatesByFile[`${inst.id}::${m.file_name}`];
            if (res.updated_mods?.length) toast(`${res.updated_mods[0]} ✓`);
            await loadInstalledMods(false);
          } catch (err) {
            toast(err.message, true);
            singleUpdBtn.disabled = false;
          }
        });
      }
      row.querySelector(".del-mod-btn").addEventListener("click", async () => {
        await window.veraxInvoke("delete_instance_mod", { instance_id: inst.id, file_name: m.file_name });
        loadInstalledMods(false);
      });
      frag.appendChild(row);
    }
    container.innerHTML = "";
    container.appendChild(frag);

    if (forceUpdateCheck && inst.loader !== "vanilla") {
      window.veraxInvoke("check_mod_updates", { instance_id: inst.id })
        .then((updates) => {
          for (const k of Object.keys(state.modUpdatesByFile)) {
            if (k.startsWith(`${inst.id}::`)) delete state.modUpdatesByFile[k];
          }
          for (const u of updates || []) {
            state.modUpdatesByFile[`${inst.id}::${u.file_name}`] = u;
          }
          if ((updates || []).length > 0) {
            loadInstalledMods(false);
          }
        })
        .catch(() => {});
    }
  } catch (e) {
    container.innerHTML = `<p class="muted">${escapeHtml(e.message)}</p>`;
  }
}

async function updateAllInstanceMods() {
  const inst = getSelectedInstance();
  if (!inst) return;
  const btn = document.getElementById("btn-update-all-mods");
  const orig = btn.textContent;
  btn.disabled = true;
  btn.textContent = t("updating_mods");
  try {
    const res = await window.veraxInvoke("update_instance_mods", { instance_id: inst.id });
    for (const k of Object.keys(state.modUpdatesByFile)) {
      if (k.startsWith(`${inst.id}::`)) delete state.modUpdatesByFile[k];
    }
    if (res.updated_mods && res.updated_mods.length > 0) {
      toast(`${res.updated_mods.length} mod güncellendi ✓`);
    } else {
      toast(t("mods_up_to_date"));
    }
    await loadInstalledMods(false);
  } catch (e) {
    toast(e.message, true);
  } finally {
    btn.disabled = false;
    btn.textContent = orig;
  }
}

// --- Modrinth Store & Version Picker Modal ---
async function runModrinthSearch() {
  const seq = ++modrinthReqSeq;
  const inst = getSelectedInstance();
  const grid = document.getElementById("modrinth-results");
  const pagBar = document.getElementById("modrinth-pagination");
  grid.innerHTML = `<p class="muted">Modrinth yükleniyor...</p>`;

  try {
    const offset = Math.max(0, (state.storePage - 1) * state.storePageSize);
    const res = await window.veraxInvoke("modrinth_search", {
      query: document.getElementById("store-search-input").value.trim(),
      project_type: state.storeProjectType,
      mc_version: inst?.mc_version || null,
      loader: state.storeProjectType === "mod" ? inst?.loader || null : null,
      category: document.getElementById("store-category-select").value || null,
      sort_index: document.getElementById("store-sort-select").value || "downloads",
      limit: state.storePageSize,
      offset,
    });
    if (seq !== modrinthReqSeq) return;

    const hits = res.hits || [];
    state.storeTotalHits = typeof res.total_hits === "number" ? res.total_hits : hits.length;

    if (hits.length === 0) {
      grid.innerHTML = `<p class="muted">${escapeHtml(t("no_modrinth_results"))}</p>`;
      pagBar?.classList.add("hidden");
      return;
    }

    const frag = document.createDocumentFragment();
    for (const hit of hits) {
      const card = document.createElement("div");
      card.className = "mod-card";
      const dlText = formatDownloads(hit.downloads);
      const mcRangeText = formatHitMcVersionRange(hit);
      const unsupported = hit.supports_target_mc === false;
      const warnBadgeText = unsupported
        ? (hit.max_version ? `${t("max_ver_short")} ${hit.max_version}` : t("incompatible_version_badge"))
        : "";
      card.innerHTML = `
        <div class="mod-card-head">
          <img class="mod-icon" src="${escapeHtml(hit.icon_url || "/assets/logo.png")}" alt="" loading="lazy" decoding="async" onerror="this.src='/assets/logo.png'" />
          <div style="overflow:hidden">
            <div class="mod-title">${escapeHtml(hit.title)}</div>
            <div class="mod-author">${escapeHtml(hit.author)} · ${dlText}</div>
          </div>
        </div>
        <div class="mod-desc">${escapeHtml(hit.description)}</div>
        <div class="mod-foot">
          <div class="mod-foot-badges">
            <span class="badge badge-ram">${escapeHtml(hit.project_type)}</span>
            ${mcRangeText ? `<span class="badge badge-mc">${escapeHtml(mcRangeText)}</span>` : ""}
            ${warnBadgeText ? `<span class="badge badge-warn-compat">${escapeHtml(warnBadgeText)}</span>` : ""}
          </div>
          <button class="btn-primary small pick-mod-ver-btn">${escapeHtml(t("choose_version_btn"))}</button>
        </div>
      `;
      card.querySelector(".pick-mod-ver-btn").addEventListener("click", () => {
        openModVersionPicker(hit);
      });
      frag.appendChild(card);
    }
    grid.innerHTML = "";
    grid.appendChild(frag);
    renderModrinthPagination();
  } catch (e) {
    if (seq === modrinthReqSeq) {
      grid.innerHTML = `<p class="muted">${escapeHtml(e.message)}</p>`;
      pagBar?.classList.add("hidden");
    }
  }
}

function goToModrinthPage(page) {
  state.storePage = page;
  const main = document.getElementById("main-content");
  if (main) main.scrollTo({ top: 0, behavior: "smooth" });
  runModrinthSearch();
}

function renderModrinthPagination() {
  const bar = document.getElementById("modrinth-pagination");
  const info = document.getElementById("modrinth-page-info");
  const buttons = document.getElementById("modrinth-page-buttons");
  if (!bar || !info || !buttons) return;

  const totalPages = Math.max(1, Math.min(416, Math.ceil(state.storeTotalHits / state.storePageSize)));
  if (state.storeTotalHits <= 0) {
    bar.classList.add("hidden");
    return;
  }

  bar.classList.remove("hidden");
  info.textContent = `${t("page_label")} ${state.storePage} / ${totalPages} · ${state.storeTotalHits.toLocaleString()} ${t("results_label")}`;

  const frag = document.createDocumentFragment();
  const makeBtn = (label, page, disabled, active = false) => {
    const btn = document.createElement("button");
    btn.className = `page-btn${active ? " active" : ""}`;
    btn.textContent = label;
    btn.disabled = disabled;
    if (!disabled && !active) {
      btn.addEventListener("click", () => goToModrinthPage(page));
    }
    return btn;
  };

  frag.appendChild(makeBtn(t("page_prev"), state.storePage - 1, state.storePage <= 1));

  const pageSet = new Set([1, totalPages]);
  for (let p = state.storePage - 1; p <= state.storePage + 1; p++) {
    if (p >= 1 && p <= totalPages) pageSet.add(p);
  }
  const sorted = Array.from(pageSet).sort((a, b) => a - b);

  for (let i = 0; i < sorted.length; i++) {
    const p = sorted[i];
    if (i > 0 && p - sorted[i - 1] > 1) {
      const dots = document.createElement("span");
      dots.className = "page-ellipsis";
      dots.textContent = "…";
      frag.appendChild(dots);
    }
    frag.appendChild(makeBtn(String(p), p, false, p === state.storePage));
  }

  frag.appendChild(makeBtn(t("page_next"), state.storePage + 1, state.storePage >= totalPages));

  buttons.innerHTML = "";
  buttons.appendChild(frag);
}

function parseMcVersionTuple(ver) {
  const m = String(ver || "").trim().match(/^(\d+)\.(\d+)(?:\.(\d+))?$/);
  if (!m) return null;
  return [Number(m[1]), Number(m[2]), m[3] !== undefined ? Number(m[3]) : 0];
}

function compareMcVersionsDesc(a, b) {
  const ta = parseMcVersionTuple(a);
  const tb = parseMcVersionTuple(b);
  if (ta && tb) {
    for (let i = 0; i < 3; i++) {
      if (tb[i] !== ta[i]) return tb[i] - ta[i];
    }
    return 0;
  }
  if (ta && !tb) return -1;
  if (!ta && tb) return 1;
  return String(b).localeCompare(String(a), undefined, { numeric: true });
}

function sortMcVersionsDesc(list) {
  return Array.from(new Set((list || []).filter(Boolean))).sort(compareMcVersionsDesc);
}

function formatMcVersionsBadge(versions) {
  const sorted = sortMcVersionsDesc(versions);
  if (sorted.length === 0) return "";
  const releases = sorted.filter((v) => parseMcVersionTuple(v) !== null);
  const pool = releases.length > 0 ? releases : sorted;
  const newest = pool[0];
  const oldest = pool[pool.length - 1];
  return newest === oldest ? `MC ${newest}` : `MC ${oldest}–${newest}`;
}

function formatHitMcVersionRange(hit) {
  const minV = hit?.min_version ? String(hit.min_version).trim() : "";
  const maxV = hit?.max_version ? String(hit.max_version).trim() : "";
  if (minV && maxV) {
    return minV === maxV ? `MC ${maxV}` : `MC ${minV}–${maxV}`;
  }
  if (maxV) return `MC ${maxV}`;
  if (minV) return `MC ${minV}`;
  return formatMcVersionsBadge(hit?.versions || []);
}

function formatRowMcVersions(versions) {
  const sorted = sortMcVersionsDesc(versions);
  if (sorted.length <= 4) return sorted.join(", ");
  return `${sorted.slice(0, 4).join(", ")} (+${sorted.length - 4})`;
}

function versionMatchesInstanceLoader(version, inst, projectType) {
  if (projectType !== "mod" || !inst) return true;
  const loader = String(inst.loader || "").toLowerCase();
  if (!loader || loader === "vanilla") return false;
  const loaders = (version.loaders || []).map((l) => String(l).toLowerCase());
  if (loader === "quilt") return loaders.includes("quilt") || loaders.includes("fabric");
  return loaders.includes(loader);
}

function populateModVersionMcFilter(preferredMc = "") {
  const mcSel = document.getElementById("mv-filter-mc");
  const loaderFilter = document.getElementById("mv-filter-loader").value;
  const mcSet = new Set();

  for (const v of state.activeModVersions) {
    if (loaderFilter && !(v.loaders || []).includes(loaderFilter)) continue;
    for (const gv of v.game_versions || []) mcSet.add(gv);
  }

  const sortedMc = sortMcVersionsDesc(Array.from(mcSet));
  const mcFrag = document.createDocumentFragment();
  const mcAll = document.createElement("option");
  mcAll.value = "";
  mcAll.textContent = t("all_option");
  mcFrag.appendChild(mcAll);
  for (const gv of sortedMc) {
    const opt = document.createElement("option");
    opt.value = gv;
    opt.textContent = gv;
    mcFrag.appendChild(opt);
  }
  mcSel.innerHTML = "";
  mcSel.appendChild(mcFrag);

  const hasPreferred = preferredMc && sortedMc.includes(preferredMc);
  mcSel.value = hasPreferred ? preferredMc : "";
  syncCustomSelect(mcSel);
}

async function openModVersionPicker(hit) {
  state.activeModProject = hit;
  state.activeModVersions = [];
  document.getElementById("mv-mod-icon").src = hit.icon_url || "/assets/logo.png";
  document.getElementById("mv-mod-title").textContent = hit.title;
  document.getElementById("mv-mod-author").textContent = `${hit.author} · ${formatDownloads(hit.downloads)}`;
  const noticeEl = document.getElementById("mv-compat-notice");
  if (noticeEl) {
    noticeEl.textContent = "";
    noticeEl.classList.add("hidden");
  }
  document.getElementById("mv-version-list").innerHTML = `<div class="ms-waiting"><span class="spinner"></span><span>Sürümler yükleniyor...</span></div>`;
  document.getElementById("modal-mod-versions").classList.remove("hidden");

  try {
    const versions = await window.veraxInvoke("modrinth_versions", { project_id: hit.project_id });
    state.activeModVersions = versions || [];

    const loaderSet = new Set();
    for (const v of state.activeModVersions) {
      for (const ld of v.loaders || []) loaderSet.add(ld);
    }

    const loaderSel = document.getElementById("mv-filter-loader");
    const ldFrag = document.createDocumentFragment();
    const ldAll = document.createElement("option");
    ldAll.value = "";
    ldAll.textContent = t("all_option");
    ldFrag.appendChild(ldAll);
    for (const ld of loaderSet) {
      const opt = document.createElement("option");
      opt.value = ld;
      opt.textContent = ld;
      ldFrag.appendChild(opt);
    }
    loaderSel.innerHTML = "";
    loaderSel.appendChild(ldFrag);
    syncCustomSelect(loaderSel);

    document.getElementById("mv-filter-channel").value = "";
    syncCustomSelect("mv-filter-channel");
    syncModVersionModalFiltersToInstance();
    renderModVersionsList();
  } catch (e) {
    document.getElementById("mv-version-list").innerHTML = `<p class="muted">${escapeHtml(e.message)}</p>`;
  }
}

function syncModVersionModalFiltersToInstance() {
  const inst = getSelectedInstance();
  const loaderSel = document.getElementById("mv-filter-loader");

  if (inst && state.activeModProject?.project_type === "mod") {
    const hasLoader = Array.from(loaderSel.options).some((o) => o.value === inst.loader);
    loaderSel.value = hasLoader ? inst.loader : "";
  } else {
    loaderSel.value = "";
  }

  // Only populate MC versions that actually exist for this project (and loader)
  populateModVersionMcFilter(inst?.mc_version || "");
}

function renderModVersionsList() {
  const listEl = document.getElementById("mv-version-list");
  const noticeEl = document.getElementById("mv-compat-notice");
  const mcFilter = document.getElementById("mv-filter-mc").value;
  const loaderFilter = document.getElementById("mv-filter-loader").value;
  const channelFilter = document.getElementById("mv-filter-channel").value;
  const targetInstId = document.getElementById("mv-target-instance").value || state.selectedInstanceId;
  const targetInst = state.instances.find((i) => i.id === targetInstId) || getSelectedInstance();
  const projectType = state.activeModProject?.project_type || "mod";

  if (noticeEl) {
    if (targetInst && state.activeModVersions.length > 0) {
      const hasExactCompat = state.activeModVersions.some(
        (v) =>
          (v.game_versions || []).includes(targetInst.mc_version) &&
          versionMatchesInstanceLoader(v, targetInst, projectType)
      );
      if (!hasExactCompat) {
        const loaderScopedVersions = state.activeModVersions.filter((v) =>
          versionMatchesInstanceLoader(v, targetInst, projectType)
        );
        const sourcePool = loaderScopedVersions.length > 0 ? loaderScopedVersions : state.activeModVersions;
        const realSupportedMc = sortMcVersionsDesc(
          sourcePool.flatMap((v) => v.game_versions || [])
        );
        const targetLabel =
          projectType === "mod" && targetInst.loader
            ? `${targetInst.mc_version} (${targetInst.loader})`
            : targetInst.mc_version;
        const highestMc = realSupportedMc[0] || "";
        noticeEl.textContent = highestMc
          ? t("mv_unsupported_notice").replace("{mc}", targetLabel).replace("{max}", highestMc)
          : t("mv_unsupported_notice_none").replace("{mc}", targetLabel);
        noticeEl.classList.remove("hidden");
      } else {
        noticeEl.textContent = "";
        noticeEl.classList.add("hidden");
      }
    } else {
      noticeEl.textContent = "";
      noticeEl.classList.add("hidden");
    }
  }

  const filtered = state.activeModVersions.filter((v) => {
    if (mcFilter && !(v.game_versions || []).includes(mcFilter)) return false;
    if (loaderFilter && !(v.loaders || []).includes(loaderFilter)) return false;
    if (channelFilter && v.version_type !== channelFilter) return false;
    return true;
  });

  if (filtered.length === 0) {
    listEl.innerHTML = `<p class="muted">Seçilen filtrelere uygun sürüm bulunamadı.</p>`;
    return;
  }

  const frag = document.createDocumentFragment();
  for (const v of filtered.slice(0, 60)) {
    const row = document.createElement("div");
    row.className = "mv-row";
    const mcText = formatRowMcVersions(v.game_versions || []);
    const ldText = (v.loaders || []).join(", ");
    const kb = v.file_size > 0 ? `${(v.file_size / 1024).toFixed(0)} KB` : "";
    const isCompatibleWithTarget =
      !targetInst ||
      ((v.game_versions || []).includes(targetInst.mc_version) &&
        versionMatchesInstanceLoader(v, targetInst, projectType));
    row.innerHTML = `
      <div class="mv-meta">
        <div class="mv-title">
          <span>${escapeHtml(v.version_number)}</span>
          <span class="badge badge-loader">${escapeHtml(v.version_type || "release")}</span>
          ${isCompatibleWithTarget ? "" : `<span class="badge badge-incompatible">${escapeHtml(t("incompatible_version_badge"))}</span>`}
        </div>
        <div class="mv-tags">
          <span>MC: ${escapeHtml(mcText)}</span>
          ${ldText ? `<span>· ${escapeHtml(ldText)}</span>` : ""}
          ${kb ? `<span>· ${kb}</span>` : ""}
        </div>
      </div>
      <button class="btn-primary small install-ver-btn">${escapeHtml(t("install_btn"))}</button>
    `;
    const btn = row.querySelector(".install-ver-btn");
    btn.addEventListener("click", async () => {
      if (!targetInstId || !state.activeModProject) return;
      btn.disabled = true;
      btn.textContent = t("installing_btn");
      try {
        const out = await window.veraxInvoke("modrinth_install", {
          instance_id: targetInstId,
          project_id: state.activeModProject.project_id,
          version_id: v.id,
        });
        btn.textContent = t("installed_btn");
        const deps = out.dependencies_installed?.length
          ? ` (+${out.dependencies_installed.join(", ")})`
          : "";
        toast(`${state.activeModProject.title} ${v.version_number}${deps} ✓`);
      } catch (err) {
        btn.disabled = false;
        btn.textContent = t("install_btn");
        toast(err.message, true);
      }
    });
    frag.appendChild(row);
  }
  listEl.innerHTML = "";
  listEl.appendChild(frag);
}

function formatDownloads(n) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return String(n);
}

// --- Accounts ---
async function refreshAccounts() {
  const data = await window.veraxInvoke("list_accounts");
  state.accounts = data.accounts || [];
  renderAccounts();
}

function renderSkinHeadCanvas(skinSrc) {
  const c = document.createElement("canvas");
  c.width = 32;
  c.height = 32;
  const g = c.getContext("2d");
  if (!g) return c;
  g.imageSmoothingEnabled = false;

  const drawFromImg = (img) => {
    g.clearRect(0, 0, 32, 32);
    g.imageSmoothingEnabled = false;
    // Base face (8x8 at UV 8,8)
    g.drawImage(img, 8, 8, 8, 8, 0, 0, 32, 32);
    // Outer hat/helm layer (8x8 at UV 40,8)
    if ((img.width || 64) >= 64) {
      g.drawImage(img, 40, 8, 8, 8, 0, 0, 32, 32);
    }
  };

  if (typeof skinSrc === "string") {
    const img = new Image();
    img.onload = () => drawFromImg(img);
    img.src = skinSrc;
  } else if (skinSrc) {
    drawFromImg(skinSrc);
  }
  return c;
}

function renderAvatar(el, acc) {
  const fallbackSvg = `<svg viewBox="0 0 24 24" width="20" height="20" fill="#8a94a6"><path d="M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4zm0 2c-3.87 0-7 2.24-7 5v1h14v-1c0-2.76-3.13-5-7-5z"/></svg>`;
  if (!acc) {
    el.innerHTML = fallbackSvg;
    return;
  }

  // If a Microsoft account has a locally uploaded custom PNG skin, render its crisp head + hat layer directly
  if (
    acc.account_type === "microsoft" &&
    acc.local_skin_data &&
    acc.local_skin_data.startsWith("data:image/png;base64,")
  ) {
    el.innerHTML = "";
    el.appendChild(renderSkinHeadCanvas(acc.local_skin_data));
    return;
  }

  // For Offline accounts, resolve skin head by exact username (offline MD5 UUIDs are unknown to Mojang/mc-heads).
  // For Microsoft accounts, prefer official UUID then fall back to username.
  const primaryKey = acc.account_type === "microsoft" ? acc.uuid : acc.username;
  const fallbacks = [
    `https://mc-heads.net/avatar/${encodeURIComponent(primaryKey)}/64`,
    `https://minotar.net/helm/${encodeURIComponent(acc.username)}/64.png`,
  ];
  let idx = 0;

  const img = document.createElement("img");
  img.src = fallbacks[idx];
  img.alt = acc.username;
  img.loading = "lazy";
  img.decoding = "async";
  img.onerror = () => {
    idx += 1;
    if (idx < fallbacks.length) {
      img.src = fallbacks[idx];
    } else {
      el.innerHTML = "";
      el.appendChild(renderSkinHeadCanvas(createDefaultSteveCanvas()));
    }
  };
  el.innerHTML = "";
  el.appendChild(img);
}

function renderAccounts() {
  const active = state.accounts.find((a) => a.is_active) || null;
  const sideName = document.getElementById("sidebar-account-name");
  const sideType = document.getElementById("sidebar-account-type");
  const sideDot = document.getElementById("sidebar-account-dot");
  renderAvatar(document.getElementById("sidebar-avatar"), active);

  if (active) {
    sideName.textContent = active.username;
    sideType.textContent = active.account_type === "microsoft" ? t("ms_badge") : t("offline_badge");
    if (sideDot) {
      sideDot.className = `account-status-dot ${active.account_type === "microsoft" ? "online" : "offline"}`;
    }
  } else {
    sideName.textContent = t("no_account");
    sideType.textContent = t("click_to_signin");
    if (sideDot) {
      sideDot.className = "account-status-dot";
    }
  }

  document.getElementById("accounts-count-pill").textContent = String(state.accounts.length);

  const list = document.getElementById("accounts-list");
  const frag = document.createDocumentFragment();
  for (const acc of state.accounts) {
    const card = document.createElement("div");
    card.className = `account-card ${acc.is_active ? "active" : ""}`;
    card.innerHTML = `
      <div class="inst-card-top">
        <div class="avatar-wrap acc-av"></div>
        <div style="overflow:hidden">
          <div class="inst-name">${escapeHtml(acc.username)}</div>
          <div class="inst-meta">${acc.account_type === "microsoft" ? t("ms_badge") : t("offline_badge")}</div>
        </div>
        ${acc.is_active ? `<span class="badge badge-loader" style="margin-left:auto">${escapeHtml(t("active_badge"))}</span>` : ""}
      </div>
      <div class="btn-row">
        ${acc.is_active ? "" : `<button class="btn-primary small use-acc-btn">${escapeHtml(t("switch_btn"))}</button>`}
        <button class="btn-danger small del-acc-btn">${escapeHtml(t("remove_btn"))}</button>
      </div>
    `;
    renderAvatar(card.querySelector(".acc-av"), acc);
    const useBtn = card.querySelector(".use-acc-btn");
    if (useBtn) {
      useBtn.addEventListener("click", async () => {
        await window.veraxInvoke("set_active_account", { account_id: acc.id });
        refreshAccounts();
      });
    }
    card.querySelector(".del-acc-btn").addEventListener("click", async () => {
      await window.veraxInvoke("remove_account", { account_id: acc.id });
      refreshAccounts();
    });
    frag.appendChild(card);
  }
  list.innerHTML = "";
  list.appendChild(frag);
  syncSkinStudioWithActiveAccount();
}

async function startMicrosoftAuth() {
  try {
    const challenge = await window.veraxInvoke("start_microsoft_login");
    state.deviceChallenge = challenge;
    document.getElementById("ms-device-code").textContent = challenge.user_code;
    document.getElementById("ms-auth-status").textContent = t("ms_waiting");
    document.getElementById("modal-ms-auth").classList.remove("hidden");
  } catch (e) {
    toast(e.message, true);
    if ((e.message || "").toLowerCase().includes("client id")) {
      switchTab("settings");
    }
  }
}

async function addOfflineProfile() {
  const input = document.getElementById("offline-username-input");
  const username = input.value.trim();
  if (!username) return;
  try {
    await window.veraxInvoke("add_offline_account", { username });
    input.value = "";
    await refreshAccounts();
    toast(`${username} ✓`);
  } catch (e) {
    toast(e.message, true);
  }
}

// --- Settings & Lazy Java Runtimes ---
async function ensureRuntimesLoaded() {
  if (state.runtimesLoaded) return;
  state.runtimesLoaded = true;
  const rtBox = document.getElementById("java-runtimes-list");
  rtBox.innerHTML = `<div class="muted">${escapeHtml(t("detecting_java"))}</div>`;
  try {
    const runtimes = await window.veraxInvoke("list_runtimes");
    renderRuntimesList(runtimes || []);
  } catch (_) {
    renderRuntimesList([]);
  }
}

function renderRuntimesList(runtimes) {
  const rtBox = document.getElementById("java-runtimes-list");
  if (!runtimes || runtimes.length === 0) {
    rtBox.innerHTML = `<div class="muted">${escapeHtml(t("no_java_detected"))}</div>`;
    return;
  }
  const frag = document.createDocumentFragment();
  for (const r of runtimes) {
    const div = document.createElement("div");
    div.className = "runtime-pill";
    div.innerHTML = `<strong class="mono-val">Java ${r.major_version}</strong><span class="muted">${escapeHtml(r.source)}</span>`;
    frag.appendChild(div);
  }
  rtBox.innerHTML = "";
  rtBox.appendChild(frag);
}

function populateSettingsUI(runtimes) {
  if (!state.settings) return;
  document.getElementById("set-language").value = state.settings.language || "tr";
  document.getElementById("set-theme").value = normalizeTheme(state.settings.theme);
  document.getElementById("set-anim-mode").value = state.settings.animation_mode || "subtle";
  document.getElementById("set-launch-behavior").value = state.settings.launch_behavior || "hide_restore";
  syncAllCustomSelects();
  document.getElementById("set-data-dir-display").value = state.systemInfo?.data_dir || "";

  const maxRam = Math.max(4096, state.systemInfo?.total_ram_mb || 16384);
  const ramSlider = document.getElementById("set-default-ram");
  ramSlider.max = String(maxRam);
  ramSlider.value = String(state.settings.default_memory_mb || 4096);
  document.getElementById("set-default-ram-val").textContent = `${ramSlider.value} MB`;

  document.getElementById("set-concurrency").value = String(state.settings.max_concurrent_downloads || 16);
  document.getElementById("set-concurrency-val").textContent = String(state.settings.max_concurrent_downloads || 16);
  document.getElementById("set-show-snapshots").checked = !!state.settings.show_snapshots;
  document.getElementById("set-discord-safe").checked = state.settings.discord_safe_mode !== false;
  document.getElementById("set-discord-rpc").checked = !!state.settings.discord_rpc_enabled;
  document.getElementById("set-discord-app-id").value = state.settings.discord_app_id || "";
  document.getElementById("set-update-repo").value = state.settings.update_repo || "";
  document.getElementById("set-client-id").value = state.settings.microsoft_client_id || "";

  if (runtimes && runtimes.length > 0) {
    state.runtimesLoaded = true;
    renderRuntimesList(runtimes);
  } else {
    document.getElementById("java-runtimes-list").innerHTML = `<div class="muted">${escapeHtml(t("detecting_java"))}</div>`;
  }
}

async function saveAllSettings() {
  const launchBehavior = document.getElementById("set-launch-behavior").value || "hide_restore";
  const updated = {
    language: document.getElementById("set-language").value,
    theme: normalizeTheme(document.getElementById("set-theme").value),
    animation_mode: document.getElementById("set-anim-mode").value,
    max_concurrent_downloads: parseInt(document.getElementById("set-concurrency").value, 10),
    default_memory_mb: parseInt(document.getElementById("set-default-ram").value, 10) || 4096,
    microsoft_client_id: document.getElementById("set-client-id").value.trim(),
    keep_launcher_open: launchBehavior === "keep_open",
    launch_behavior: launchBehavior,
    show_snapshots: document.getElementById("set-show-snapshots").checked,
    discord_safe_mode: document.getElementById("set-discord-safe").checked,
    discord_rpc_enabled: document.getElementById("set-discord-rpc").checked,
    discord_app_id: document.getElementById("set-discord-app-id").value.trim(),
    update_repo: document.getElementById("set-update-repo").value.trim(),
  };
  try {
    state.settings = await window.veraxInvoke("save_settings", updated);
    state.lang = state.settings.language === "en" ? "en" : "tr";
    applyTheme(state.settings.theme);
    applyAnimationMode();
    applyDiscordSafeMode();
    applyTranslations();
    renderInstances();
    renderAccounts();
    if (state.mcVersionsLoaded) {
      loadMcVersions();
    }
    toast("Settings saved ✓");
  } catch (e) {
    toast(e.message, true);
  }
}

// --- Smart Crash Analyzer UI, Auto-Updater & Interactive 3D Skin Studio ---

function openCrashReportModal(rep) {
  state.lastCrashReport = rep;
  const isEn = state.lang === "en";
  document.getElementById("crash-modal-title").textContent = isEn ? rep.title_en : rep.title_tr;
  document.getElementById("crash-modal-meta").textContent = `${rep.instance_name} · Exit Code ${rep.exit_code}`;
  document.getElementById("crash-modal-summary").textContent = isEn ? rep.summary_en : rep.summary_tr;
  document.getElementById("crash-modal-snippet").textContent = rep.snippet || "(Log snippet unavailable)";

  const mclogsRow = document.getElementById("crash-mclogs-link-row");
  const mclogsChip = document.getElementById("crash-mclogs-chip");
  if (mclogsRow) mclogsRow.classList.add("hidden");
  if (mclogsChip) {
    mclogsChip.textContent = "";
    delete mclogsChip.dataset.url;
  }

  const fixBtn = document.getElementById("btn-crash-smart-fix");
  if (rep.action_kind === "disable_mod" && rep.action_payload) {
    fixBtn.classList.remove("hidden");
    fixBtn.textContent = `${t("crash_fix_disable_mod")}: ${rep.action_payload}`;
  } else if (rep.action_kind === "increase_ram") {
    fixBtn.classList.remove("hidden");
    fixBtn.textContent = `${t("crash_fix_ram")} (${rep.action_payload} MB)`;
  } else if (rep.action_kind === "install_mod") {
    fixBtn.classList.remove("hidden");
    fixBtn.textContent = `${t("crash_fix_install_mod")} (${rep.action_payload})`;
  } else if (rep.action_kind === "open_mods") {
    fixBtn.classList.remove("hidden");
    fixBtn.textContent = t("crash_fix_open_mods");
  } else {
    fixBtn.classList.add("hidden");
  }

  document.getElementById("modal-crash-report").classList.remove("hidden");
}

async function runCrashSmartFix() {
  const rep = state.lastCrashReport;
  if (!rep) return;
  const fixBtn = document.getElementById("btn-crash-smart-fix");
  fixBtn.disabled = true;
  try {
    if (rep.action_kind === "disable_mod" && rep.action_payload) {
      await window.veraxInvoke("toggle_instance_mod", {
        instance_id: rep.instance_id,
        file_name: rep.action_payload,
      });
      toast(`${rep.action_payload} ${t("mod_disabled_toast")}`);
      if (state.selectedInstanceId === rep.instance_id) {
        loadInstalledMods(false);
      }
      document.getElementById("modal-crash-report").classList.add("hidden");
    } else if (rep.action_kind === "increase_ram") {
      const inst = state.instances.find((i) => i.id === rep.instance_id) || getSelectedInstance();
      if (inst) {
        const newRam = parseInt(rep.action_payload || "6144", 10) || 6144;
        await window.veraxInvoke("update_instance", {
          id: inst.id,
          name: inst.name,
          memory_mb: newRam,
          jvm_args: inst.jvm_args || "",
          width: inst.width || null,
          height: inst.height || null,
          game_dir: inst.game_dir || null,
        });
        await refreshInstances();
        toast(`RAM → ${newRam} MB ✓`);
      }
      document.getElementById("modal-crash-report").classList.add("hidden");
    } else if (rep.action_kind === "install_mod" && rep.action_payload) {
      const out = await window.veraxInvoke("modrinth_install", {
        instance_id: rep.instance_id,
        project_id: rep.action_payload,
        version_id: null,
      });
      toast(`${out.primary_file} ✓`);
      document.getElementById("modal-crash-report").classList.add("hidden");
    } else if (rep.action_kind === "open_mods") {
      state.selectedInstanceId = rep.instance_id;
      renderInstances();
      document.getElementById("modal-crash-report").classList.add("hidden");
      switchTab("instances");
    }
  } catch (e) {
    toast(e.message, true);
  } finally {
    fixBtn.disabled = false;
  }
}

async function checkLauncherUpdateSilently() {
  try {
    const status = await window.veraxInvoke("check_launcher_update");
    applyUpdaterStatusToUI(status, false);
  } catch (_) {}
}

async function checkLauncherUpdateManual() {
  const line = document.getElementById("updater-status-line");
  const repoInput = document.getElementById("set-update-repo").value.trim();
  if (state.settings && state.settings.update_repo !== repoInput) {
    state.settings.update_repo = repoInput;
    await window.veraxInvoke("save_settings", state.settings).catch(() => {});
  }
  if (line) line.textContent = "GitHub Releases kontrol ediliyor...";
  try {
    const status = await window.veraxInvoke("check_launcher_update");
    applyUpdaterStatusToUI(status, true);
  } catch (e) {
    if (line) line.textContent = e.message;
    toast(e.message, true);
  }
}

function applyUpdaterStatusToUI(status, notifyToast) {
  state.latestLauncherUpdate = status;
  const banner = document.getElementById("btn-update-banner");
  const line = document.getElementById("updater-status-line");

  if (!status.repo_configured) {
    banner?.classList.add("hidden");
    if (line) {
      line.textContent =
        state.lang === "en"
          ? `Current version: v${status.current_version}. Set a GitHub repo (owner/repo) above to enable automatic release checks.`
          : `Mevcut sürüm: v${status.current_version}. Otomatik güncelleme için yukarıya GitHub deposunu (kullanici/repo) yazıp kaydedin.`;
    }
    return;
  }

  if (status.update_available && status.latest_version) {
    if (banner) {
      banner.textContent =
        state.lang === "en"
          ? `↑ Update v${status.latest_version}`
          : `↑ Güncelle v${status.latest_version}`;
      banner.classList.remove("hidden");
    }
    if (line) {
      line.textContent =
        state.lang === "en"
          ? `New version available: v${status.latest_version} (current v${status.current_version}). Click the green Update button in the titlebar!`
          : `Yeni sürüm bulundu: v${status.latest_version} (mevcut v${status.current_version}). Üst çubuktaki yeşil Güncelle butonuna tıklayın!`;
    }
    if (notifyToast) toast(`v${status.latest_version} güncellemesi mevcut!`);
  } else {
    banner?.classList.add("hidden");
    const msg =
      state.lang === "en"
        ? `TBLauncher is up to date (v${status.current_version}) ✓`
        : `TBLauncher güncel (v${status.current_version}) ✓`;
    if (line) line.textContent = msg;
    if (notifyToast) toast(msg);
  }
}

async function triggerLauncherSelfUpdate() {
  const st = state.latestLauncherUpdate;
  if (!st || !st.update_available) return;
  if (st.installer_download_url) {
    toast(state.lang === "en" ? "Downloading update installer..." : "Güncelleme indiriliyor ve başlatılıyor...");
    try {
      await window.veraxInvoke("apply_launcher_update", { download_url: st.installer_download_url });
    } catch (e) {
      toast(e.message, true);
    }
  } else if (st.html_url) {
    window.veraxInvoke("open_url", { url: st.html_url }).catch(() => {});
  }
}

// --- Pure Canvas 3D Minecraft Skin Viewer (64x64 & 64x32 UV + Outer Layer + Drag Rotation + Walk Cycle) ---
const skinStudio = {
  canvas: null,
  ctx: null,
  skinImg: null,
  loadedAccountId: null,
  variant: "classic",
  rotY: -0.45,
  rotX: 0.18,
  dragging: false,
  lastX: 0,
  lastY: 0,
  walking: true,
  walkPhase: 0,
  rafId: null,
  lastTs: 0,
};

function createDefaultSteveCanvas() {
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 64;
  const g = c.getContext("2d");
  // Head skin + hair
  g.fillStyle = "#c68c63";
  g.fillRect(0, 0, 32, 16);
  g.fillStyle = "#3b2718";
  g.fillRect(8, 0, 8, 8);
  g.fillRect(8, 8, 8, 2);
  g.fillRect(0, 8, 8, 3);
  g.fillRect(16, 8, 16, 4);
  // Eyes & smile
  g.fillStyle = "#ffffff";
  g.fillRect(9, 11, 2, 1);
  g.fillRect(13, 11, 2, 1);
  g.fillStyle = "#4b388e";
  g.fillRect(10, 11, 1, 1);
  g.fillRect(13, 11, 1, 1);
  g.fillStyle = "#7a4930";
  g.fillRect(11, 13, 2, 1);
  // Torso (cyan shirt)
  g.fillStyle = "#0ea5e9";
  g.fillRect(16, 16, 24, 16);
  // Legs (indigo jeans)
  g.fillStyle = "#3730a3";
  g.fillRect(0, 16, 16, 16);
  g.fillRect(16, 48, 16, 16);
  // Arms
  g.fillStyle = "#c68c63";
  g.fillRect(40, 16, 16, 16);
  g.fillRect(32, 48, 16, 16);
  g.fillStyle = "#0ea5e9";
  g.fillRect(40, 20, 16, 4);
  g.fillRect(32, 52, 16, 4);
  return c;
}

function initSkinStudio3D() {
  const canvas = document.getElementById("skin-3d-canvas");
  if (!canvas) return;
  skinStudio.canvas = canvas;
  skinStudio.ctx = canvas.getContext("2d");
  skinStudio.skinImg = createDefaultSteveCanvas();

  canvas.addEventListener("mousedown", (e) => {
    skinStudio.dragging = true;
    skinStudio.lastX = e.clientX;
    skinStudio.lastY = e.clientY;
  });
  window.addEventListener("mouseup", () => {
    skinStudio.dragging = false;
  });
  window.addEventListener("mousemove", (e) => {
    if (!skinStudio.dragging) return;
    const dx = e.clientX - skinStudio.lastX;
    const dy = e.clientY - skinStudio.lastY;
    skinStudio.lastX = e.clientX;
    skinStudio.lastY = e.clientY;
    skinStudio.rotY += dx * 0.014;
    skinStudio.rotX = Math.max(-1.1, Math.min(1.1, skinStudio.rotX + dy * 0.012));
    if (!skinStudio.walking) drawSkinStudioFrame();
  });

  drawSkinStudioFrame();
}

function startSkinStudioLoop() {
  if (skinStudio.rafId !== null) return;
  skinStudio.lastTs = performance.now();
  const step = (ts) => {
    const dt = Math.min(0.05, (ts - skinStudio.lastTs) / 1000);
    skinStudio.lastTs = ts;
    if (skinStudio.walking) {
      skinStudio.walkPhase += dt * 3.8;
      if (!skinStudio.dragging) {
        skinStudio.rotY += dt * 0.35;
      }
    }
    drawSkinStudioFrame();
    skinStudio.rafId = requestAnimationFrame(step);
  };
  skinStudio.rafId = requestAnimationFrame(step);
}

function stopSkinStudioLoop() {
  if (skinStudio.rafId !== null) {
    cancelAnimationFrame(skinStudio.rafId);
    skinStudio.rafId = null;
  }
}

async function syncSkinStudioWithActiveAccount() {
  const active = state.accounts.find((a) => a.is_active) || state.accounts[0] || null;
  const sub = document.getElementById("skin-studio-subtitle");
  const uploadBtn = document.getElementById("btn-upload-skin-png");
  const variantTabs = document.getElementById("skin-variant-tabs");
  const walkBtn = document.getElementById("btn-toggle-skin-walk");
  const isMicrosoft = !!active && active.account_type === "microsoft";

  uploadBtn?.classList.toggle("hidden", !isMicrosoft);
  variantTabs?.classList.toggle("hidden", !isMicrosoft);
  walkBtn?.classList.toggle("flex-1", !isMicrosoft);

  if (!active) {
    skinStudio.loadedAccountId = null;
    skinStudio.skinImg = createDefaultSteveCanvas();
    if (sub) sub.textContent = t("skin_studio_hint");
    drawSkinStudioFrame();
    return;
  }

  skinStudio.variant = isMicrosoft && active.skin_variant === "slim" ? "slim" : "classic";
  document.querySelectorAll("#skin-variant-tabs .seg-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.variant === skinStudio.variant);
  });
  if (sub) {
    sub.textContent = `${active.username} (${isMicrosoft ? "Microsoft" : t("offline_badge")})`;
  }

  try {
    const res = await window.veraxInvoke("get_account_skin", { account_id: active.id });
    if (res && res.data_uri) {
      const img = new Image();
      img.onload = () => {
        skinStudio.skinImg = img;
        skinStudio.loadedAccountId = active.id;
        drawSkinStudioFrame();
      };
      img.src = res.data_uri;
    }
  } catch (_) {
    skinStudio.skinImg = createDefaultSteveCanvas();
    drawSkinStudioFrame();
  }
}

async function pickAndApplySkinPng() {
  const active = state.accounts.find((a) => a.is_active) || state.accounts[0] || null;
  if (!active || active.account_type !== "microsoft") {
    return;
  }
  try {
    const chosen = await window.veraxInvoke("pick_skin_png", { title: t("upload_skin_btn") });
    if (!chosen) return;
    const btn = document.getElementById("btn-upload-skin-png");
    btn.disabled = true;
    try {
      const accounts = await window.veraxInvoke("upload_account_skin", {
        account_id: active.id,
        png_path: chosen,
        variant: skinStudio.variant,
      });
      state.accounts = accounts || state.accounts;
      renderAccounts();
      toast(`${active.username} skin güncellendi ✓`);
    } finally {
      btn.disabled = false;
    }
  } catch (e) {
    toast(e.message, true);
  }
}

function rotatePoint3D(p, pitchX, yawY) {
  // Local rotation then camera yaw/pitch
  const cy = Math.cos(yawY);
  const sy = Math.sin(yawY);
  const x1 = p[0] * cy + p[2] * sy;
  const z1 = -p[0] * sy + p[2] * cy;
  const cx = Math.cos(pitchX);
  const sx = Math.sin(pitchX);
  const y2 = p[1] * cx - z1 * sx;
  const z2 = p[1] * sx + z1 * cx;
  return [x1, y2, z2];
}

function buildCuboidFaces(opts) {
  const { cx, cy, cz, w, h, d, pivotY, swingX, u, v, tw, th, td, inflate = 0, isOverlay = false } = opts;
  const hw = w / 2 + inflate;
  const hh = h / 2 + inflate;
  const hd = d / 2 + inflate;

  const corners = [
    [-hw, -hh, hd],  // 0: front-top-left
    [hw, -hh, hd],   // 1: front-top-right
    [hw, hh, hd],    // 2: front-bottom-right
    [-hw, hh, hd],   // 3: front-bottom-left
    [-hw, -hh, -hd], // 4: back-top-left
    [hw, -hh, -hd],  // 5: back-top-right
    [hw, hh, -hd],   // 6: back-bottom-right
    [-hw, hh, -hd],  // 7: back-bottom-left
  ].map((pt) => {
    let x = pt[0] + cx;
    let y = pt[1] + cy;
    let z = pt[2] + cz;
    if (swingX) {
      const ry = y - pivotY;
      const c = Math.cos(swingX);
      const s = Math.sin(swingX);
      const ny = ry * c - z * s;
      const nz = ry * s + z * c;
      y = ny + pivotY;
      z = nz;
    }
    return [x, y, z];
  });

  // Standard Minecraft UV box layout:
  // Top: (u+td, v, tw, td), Bottom: (u+td+tw, v, tw, td)
  // Right(-X/viewer-left): (u, v+td, td, th), Front(+Z): (u+td, v+td, tw, th),
  // Left(+X/viewer-right): (u+td+tw, v+td, td, th), Back(-Z): (u+td+tw+td, v+td, tw, th)
  return [
    { idx: [0, 1, 2, 3], uv: [u + td, v + td, tw, th], shade: 1.0, isOverlay },             // Front
    { idx: [5, 4, 7, 6], uv: [u + td + tw + td, v + td, tw, th], shade: 0.72, isOverlay },  // Back
    { idx: [4, 0, 3, 7], uv: [u, v + td, td, th], shade: 0.84, isOverlay },                 // Left (-X)
    { idx: [1, 5, 6, 2], uv: [u + td + tw, v + td, td, th], shade: 0.86, isOverlay },       // Right (+X)
    { idx: [4, 5, 1, 0], uv: [u + td, v, tw, td], shade: 1.06, isOverlay },                 // Top
    { idx: [3, 2, 6, 7], uv: [u + td + tw, v, tw, td], shade: 0.62, isOverlay },            // Bottom
  ].map((f) => ({
    verts: f.idx.map((i) => corners[i]),
    uv: f.uv,
    shade: f.shade,
    isOverlay: f.isOverlay,
  }));
}

function drawTexturedQuadAffine(ctx, img, p0, p1, p3, sx, sy, sw, sh, shade) {
  if (sw <= 0 || sh <= 0) return;
  ctx.save();
  ctx.beginPath();
  const p2 = [p1[0] + (p3[0] - p0[0]), p1[1] + (p3[1] - p0[1])];
  ctx.moveTo(p0[0], p0[1]);
  ctx.lineTo(p1[0], p1[1]);
  ctx.lineTo(p2[0], p2[1]);
  ctx.lineTo(p3[0], p3[1]);
  ctx.closePath();
  ctx.clip();

  const m11 = (p1[0] - p0[0]) / sw;
  const m12 = (p1[1] - p0[1]) / sw;
  const m21 = (p3[0] - p0[0]) / sh;
  const m22 = (p3[1] - p0[1]) / sh;
  const dx = p0[0] - m11 * sx - m21 * sy;
  const dy = p0[1] - m12 * sx - m22 * sy;

  ctx.imageSmoothingEnabled = false;
  ctx.setTransform(m11, m12, m21, m22, dx, dy);
  ctx.drawImage(img, sx, sy, sw, sh, sx, sy, sw, sh);

  if (shade < 0.99) {
    ctx.fillStyle = `rgba(0, 0, 0, ${(1 - shade) * 0.65})`;
    ctx.fillRect(sx, sy, sw, sh);
  }
  ctx.restore();
}

function drawSkinStudioFrame() {
  const { canvas, ctx, skinImg } = skinStudio;
  if (!canvas || !ctx || !skinImg) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const isModern64 = (skinImg.height || 64) >= 64;
  const armW = skinStudio.variant === "slim" ? 3 : 4;
  const swing = skinStudio.walking ? Math.sin(skinStudio.walkPhase) * 0.52 : 0;

  // Coordinates in Minecraft pixels (Y down: head -16..-8, body -8..4, legs 4..16)
  const parts = [
    // Head + Hat
    { cx: 0, cy: -12, cz: 0, w: 8, h: 8, d: 8, pivotY: -8, swingX: 0, u: 0, v: 0, tw: 8, th: 8, td: 8 },
    { cx: 0, cy: -12, cz: 0, w: 8, h: 8, d: 8, pivotY: -8, swingX: 0, u: 32, v: 0, tw: 8, th: 8, td: 8, inflate: 0.45, isOverlay: true },
    // Body + Jacket
    { cx: 0, cy: -2, cz: 0, w: 8, h: 12, d: 4, pivotY: -8, swingX: 0, u: 16, v: 16, tw: 8, th: 12, td: 4 },
    // Right Arm (viewer left: -X)
    { cx: -(4 + armW / 2), cy: -2, cz: 0, w: armW, h: 12, d: 4, pivotY: -7, swingX: swing, u: 40, v: 16, tw: armW, th: 12, td: 4 },
    // Left Arm (viewer right: +X)
    { cx: 4 + armW / 2, cy: -2, cz: 0, w: armW, h: 12, d: 4, pivotY: -7, swingX: -swing, u: isModern64 ? 32 : 40, v: isModern64 ? 48 : 16, tw: armW, th: 12, td: 4 },
    // Right Leg (-X)
    { cx: -2, cy: 10, cz: 0, w: 4, h: 12, d: 4, pivotY: 4, swingX: -swing, u: 0, v: 16, tw: 4, th: 12, td: 4 },
    // Left Leg (+X)
    { cx: 2, cy: 10, cz: 0, w: 4, h: 12, d: 4, pivotY: 4, swingX: swing, u: isModern64 ? 16 : 0, v: isModern64 ? 48 : 16, tw: 4, th: 12, td: 4 },
  ];

  if (isModern64) {
    parts.push(
      { cx: 0, cy: -2, cz: 0, w: 8, h: 12, d: 4, pivotY: -8, swingX: 0, u: 16, v: 32, tw: 8, th: 12, td: 4, inflate: 0.35, isOverlay: true },
      { cx: -(4 + armW / 2), cy: -2, cz: 0, w: armW, h: 12, d: 4, pivotY: -7, swingX: swing, u: 40, v: 32, tw: armW, th: 12, td: 4, inflate: 0.35, isOverlay: true },
      { cx: 4 + armW / 2, cy: -2, cz: 0, w: armW, h: 12, d: 4, pivotY: -7, swingX: -swing, u: 48, v: 48, tw: armW, th: 12, td: 4, inflate: 0.35, isOverlay: true },
      { cx: -2, cy: 10, cz: 0, w: 4, h: 12, d: 4, pivotY: 4, swingX: -swing, u: 0, v: 32, tw: 4, th: 12, td: 4, inflate: 0.35, isOverlay: true },
      { cx: 2, cy: 10, cz: 0, w: 4, h: 12, d: 4, pivotY: 4, swingX: swing, u: 0, v: 48, tw: 4, th: 12, td: 4, inflate: 0.35, isOverlay: true }
    );
  }

  // Ground shadow
  ctx.save();
  ctx.fillStyle = "rgba(0, 0, 0, 0.36)";
  ctx.beginPath();
  ctx.ellipse(canvas.width / 2, canvas.height - 26, 52, 13, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  const scale = 7.4;
  const centerX = canvas.width / 2;
  const centerY = canvas.height / 2 + 2;

  const projectedFaces = [];
  for (const part of parts) {
    const faces = buildCuboidFaces(part);
    for (const face of faces) {
      const rVerts = face.verts.map((v) => rotatePoint3D(v, skinStudio.rotX, skinStudio.rotY));
      // Backface culling for base layer; render front-facing faces for overlays
      const ux = rVerts[1][0] - rVerts[0][0];
      const uy = rVerts[1][1] - rVerts[0][1];
      const vx = rVerts[3][0] - rVerts[0][0];
      const vy = rVerts[3][1] - rVerts[0][1];
      const crossZ = ux * vy - uy * vx;
      if (crossZ <= 0) continue;

      const avgZ = (rVerts[0][2] + rVerts[1][2] + rVerts[2][2] + rVerts[3][2]) / 4;
      const screen = rVerts.map((rv) => {
        const persp = 110 / (110 - rv[2]);
        return [centerX + rv[0] * scale * persp, centerY + rv[1] * scale * persp];
      });
      projectedFaces.push({
        avgZ: avgZ + (face.isOverlay ? 0.08 : 0),
        screen,
        uv: face.uv,
        shade: face.shade,
      });
    }
  }

  projectedFaces.sort((a, b) => a.avgZ - b.avgZ);
  for (const pf of projectedFaces) {
    drawTexturedQuadAffine(
      ctx,
      skinImg,
      pf.screen[0],
      pf.screen[1],
      pf.screen[3],
      pf.uv[0],
      pf.uv[1],
      pf.uv[2],
      pf.uv[3],
      pf.shade
    );
  }
}

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

document.addEventListener("DOMContentLoaded", boot);
