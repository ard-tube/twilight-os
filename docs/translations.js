"use strict";

window.TWILIGHT_I18N = {
  meta: {
    en: {
      title: "Twilight OS v1.4 — Arch Linux, Engineered for the Twilight Era",
      desc: "Twilight OS v1.4: rolling Arch Linux powered by KDE Plasma 6 Wayland, unified Qt6 GUI & TUI CLI installers, Btrfs/ext4 + ZRAM, and native x86_64 + ARM64 builds under 2 GiB. Crafted by Arda Borulu."
    },
    tr: {
      title: "Twilight OS v1.4 — Alacakaranlık Çağı İçin Tasarlanmış Arch Linux",
      desc: "Twilight OS v1.4: KDE Plasma 6 Wayland, birleşik Qt6 grafik ve terminal CLI kurucuları, Btrfs/ext4 + ZRAM ve 2 GiB altında yerel x86_64 + ARM64 kalıplarıyla Arch Linux. Arda Borulu tarafından geliştirildi."
    },
    de: {
      title: "Twilight OS v1.4 — Arch Linux für die Twilight-Ära entwickelt",
      desc: "Twilight OS v1.4: Rolling Arch Linux mit KDE Plasma 6 Wayland, einheitlichem Qt6-GUI- & CLI-Installer, Btrfs/ext4 + ZRAM sowie nativen x86_64- und ARM64-Images unter 2 GiB. Entwickelt von Arda Borulu."
    },
    fr: {
      title: "Twilight OS v1.4 — Arch Linux conçu pour l'ère Twilight",
      desc: "Twilight OS v1.4 : Arch Linux rolling avec KDE Plasma 6 Wayland, installeurs unifiés Qt6 GUI et CLI, Btrfs/ext4 + ZRAM et images natives x86_64 + ARM64 sous 2 Gio. Créé par Arda Borulu."
    }
  },

  ui: {
    en: {
      navOverview: "Overview",
      navTerminal: "Terminal",
      navArchitecture: "Architecture",
      navPipeline: "Pipeline",
      navApps: "50 Apps",
      navGuides: "Guides",
      navContributors: "Credits",
      navDownload: "Download",
      ciPassing: "CI: Passing",
      ciBuilding: "CI: Building",

      heroBadge: "v1.4 RELEASE • UEFI & QEMU VERIFIED • ASSETS < 2 GiB",
      heroTitlePrefix: "Arch Linux, Engineered for the",
      heroTitleShimmer: "Twilight Era.",
      heroSubtitle: "A precision-crafted rolling distribution powered by <strong class=\"font-semibold text-white\">KDE Plasma 6 Wayland</strong>, native <strong class=\"font-semibold text-white\">x86_64 &amp; ARM64</strong> parity, resilient <strong class=\"font-semibold text-white\">Btrfs / ext4</strong> storage, and verified end-to-end installer tooling.",
      heroBtnDownload: "Download v1.4",
      heroBtnTerminal: "Launch Live Terminal",
      pillKernel: "Linux 7.3 Rolling",
      pillDe: "Plasma 6 Wayland",
      pillFs: "Btrfs + ext4 + ZRAM",
      pillFirmware: "UEFI & Legacy BIOS",

      mockupDisplayLabel: "DISPLAY",
      mockupDisplayVal: "Plasma Wayland",
      mockupAudioLabel: "AUDIO",
      mockupStorageLabel: "STORAGE",
      mockupStorageVal: "Btrfs / ext4",
      mockupArchLabel: "ARCH",
      mockupArchVal: "x86_64 / ARM64",

      termKicker: "Interactive CLI Sandbox",
      termTitle: "Experience Twilight OS CLI",
      termSubtitle: "Inspect simulated live telemetry, preview the resilient <code class=\"font-mono text-sky-300\">installer_core.py</code> workflow, or run commands directly in the interactive shell below.",
      termPlaceholder: "Type a command: help, fastfetch, uname -a, lsblk, status, install, clear...",
      termRun: "Run",

      artworkBadge: "5K ARTWORK • CC0 PUBLIC DOMAIN",
      artworkTitle: "Official Twilight Horizon Wallpaper & SDDM Theme",
      artworkDesc: "Featured natively across KDE Plasma 6 Wayland, lock screen, SDDM greeter, and system branding. Base 5K artwork by <strong class=\"text-white\">xyproto</strong> under <a href=\"https://creativecommons.org/publicdomain/zero/1.0/\" target=\"_blank\" rel=\"noopener\" class=\"text-sky-300 underline hover:text-sky-200\">Creative Commons CC0 1.0</a>.",

      bentoKicker: "System Architecture",
      bentoTitle: "Built Without Compromises",
      bentoSubtitle: "Every layer of Twilight OS v1.4—from UEFI bootloaders to Btrfs subvolume layouts—is engineered for deterministic reliability.",
      bentoBadgeParity: "PARALLEL CI PARITY",
      bentoCard1Title: "Multi-Arch First-Class Parity",
      bentoCard1Desc: "Native x86_64 (UEFI systemd-boot + Legacy Syslinux/GRUB) and ARM64 (Apple Silicon HVF / UTM / GPT GRUB2) images built in parallel via GitHub Actions with unified Plasma 6 polish.",
      bentoBootLabel: "BOOTLOADER",
      bentoHwLabel: "TARGET HARDWARE",
      bentoFootprintLabel: "ASSET FOOTPRINT",

      bentoBadgeEngine: "PYTHON ENGINE",
      bentoCard2Title: "Resilient <code class=\"font-mono text-sky-300\">installer_core.py</code>",
      bentoCard2Desc: "Unified backend behind both Qt6 GUI and TUI CLI installers: <code class=\"font-mono text-slate-200\">ParallelDownloads = 4</code>, <code class=\"font-mono text-slate-200\">DisableDownloadTimeout</code>, 3-attempt <code class=\"font-mono text-slate-200\">pacstrap</code> retry, and <code class=\"font-mono text-slate-200\">pacman -Slq/-Sgq</code> filtering.",
      bentoChipRetry: "3x Auto-Retry",
      bentoChipParallel: "ParallelDownloads=4",
      bentoChipBtrfs: "Btrfs / ext4",

      bentoBadgeDe: "DESKTOP ENVIRONMENT",
      bentoCard3Title: "KDE Plasma 6 Wayland",
      bentoCard3Desc: "Wayland session out of the box. SDDM and NetworkManager are deterministically enabled via <code class=\"font-mono text-sky-300\">00-twilight.preset</code> without dual network conflicts, paired with PipeWire audio.",

      bentoBadgeCap: "SUB-2 GiB OPTIMIZED",
      bentoCard4Title: "Lean &lt; 2 GiB Release Assets",
      bentoCard4Desc: "Every ISO and QCOW2 stays strictly below GitHub's 2 GiB asset limit (1.69 GiB x86_64, 1.45 GiB ARM64 ISO, 1.72 GiB ARM64 QCOW2) with <code class=\"font-mono text-emerald-300\">ZRAM (zstd / lzo-rle)</code> tuned per kernel.",

      bentoBadgeHygiene: "SYSTEM HYGIENE",
      bentoCard5Title: "Clean Installed Targets",
      bentoCard5Desc: "Fixed <code class=\"font-mono text-sky-300\">apply-twilight-branding</code> chroot detection and post-install cleanup ensure installed disks remove <code class=\"font-mono text-slate-200\">liveuser</code>, live sudoers, and autologin configs.",

      pipeKicker: "Automated Quality Gate",
      pipeTitle: "4-Stage Verification Pipeline",
      pipeSubtitle: "Click or hover any stage to inspect the telemetry checked for Twilight OS v1.4.",
      pipePass: "PASS",
      pipeS1Tag: "STAGE 01",
      pipeS1Title: "GitHub Actions Parallel CI",
      pipeS2Tag: "STAGE 02",
      pipeS2Title: "QEMU Live Boot & CLI Probe",
      pipeS2Sub: "UEFI SquashFS, SDDM & TUI",
      pipeS3Tag: "STAGE 03",
      pipeS3Title: "E2E Disk Installation",
      pipeS4Tag: "STAGE 04",
      pipeS4Title: "SHA-256 & < 2 GiB Release",
      pipeS4Sub: "GitHub Assets + SHA256SUMS",

      appsKicker: "Optional Software Suites",
      appsTitle: "50 Curated Applications",
      appsSubtitle: "Pick full packs during setup or filter below. Cross-architecture package availability is pre-checked against repository lists before installation.",
      tabOffice: "📝 Office & Dev",
      tabMedia: "🎨 Media & Creative",
      tabGaming: "🎮 Gaming",
      tabWeb: "🌐 Web & Chat",
      tabUtilities: "🛠️ Utilities",
      appsSearchPlaceholder: "Filter 50 curated apps...",
      appsEmpty: "No matching curated applications found for",

      specsKicker: "Hardware & Virtualization",
      specsTitle: "System Requirements",
      specsSubtitle: "Streamlined for VMs and laptops while ready for multi-core desktops and Apple Silicon hypervisors.",
      specMinBadge: "Minimum Baseline",
      specMinTitle: "Live Session & Light Usage",
      specArchLabel: "Architecture",
      specMinArchVal: "64-bit x86_64 or ARM64 (aarch64)",
      specCpuLabel: "CPU",
      specMinCpuVal: "2 cores (2.0 GHz+)",
      specMemLabel: "Memory",
      specMinMemVal: "4 GiB RAM (+ ZRAM swap)",
      specDiskLabel: "Storage",
      specMinDiskVal: "20 GiB disk (4 GiB USB for live ISO)",
      specFirmwareLabel: "Firmware",
      specMinFirmwareVal: "64-bit UEFI or x86_64 Legacy BIOS",
      specNetLabel: "Network",
      specMinNetVal: "Ethernet or Wi-Fi (for Pacstrap installs)",

      specRecBadge: "Recommended",
      specRecTitle: "Daily Desktop & Full Suites",
      specRecArchVal: "x86_64 PC / Laptop or Apple Silicon VM",
      specRecCpuVal: "4+ cores / vCPUs",
      specRecMemVal: "8 GiB+ RAM",
      specRecDiskVal: "40 GiB+ NVMe / SSD (Btrfs or ext4)",
      specGpuLabel: "Graphics",
      specRecGpuVal: "AMD / Intel Mesa, NVIDIA (open), or VirtIO-GPU",
      specVmDispLabel: "VM Display",
      specRecVmDispVal: "VirtIO-GPU or VMSVGA (3D acceleration on)",

      dlKicker: "Official Release v1.4",
      dlTitle: "Download Twilight OS v1.4",
      dlSubtitle: "Select your architecture below. Every image is verified strictly under 2 GiB with exact SHA-256 checksums.",
      dlPrimaryIsoTag: "PRIMARY ISO",
      dlX86Meta: "1.69 GiB (1,818,918,912 bytes) • UEFI & Legacy BIOS • x86_64",
      dlX86Desc: "Full live KDE Plasma 6 Wayland ISO with Qt6 GUI &amp; <code class=\"font-mono text-sky-300\">twilight-installer-cli</code>, Btrfs/ext4 subvolumes, and Intel/AMD/NVIDIA support.",
      dlX86Btn: "Download x86_64 ISO (1.69 GiB)",
      dlShaLabel: "SHA-256 Checksum",
      dlFlashLabel: "Quick USB Flash (dd / Ventoy)",
      dlArmIsoTag: "LIVE INSTALLER ISO",
      dlArmIsoDesc: "Bootable AArch64 UEFI GRUB2 live ISO with full Plasma 6 desktop and interactive installers.",
      dlArmIsoBtn: "Download ARM64 ISO (1.45 GiB)",
      dlArmQcowTag: "READY-TO-BOOT VM",
      dlArmQcowDesc: "Pre-installed disk image tuned for <strong class=\"text-white\">UTM</strong> &amp; <strong class=\"text-white\">QEMU HVF</strong> (<code class=\"font-mono text-sky-300\">accel=hvf</code>) on Apple Silicon Macs.",
      dlQemuLabel: "QEMU HVF Boot Example (macOS)",
      dlArmQcowBtn: "Download ARM64 QCOW2 (1.72 GiB)",
      verifyTitle: "Verify Checksum Integrity",
      verifySubtitle: "Paste your local <code class=\"font-mono text-sky-300\">sha256sum</code> / <code class=\"font-mono text-sky-300\">shasum</code> digest below or grab <a href=\"https://github.com/ard-tube/twilight-os/releases/download/v1.4/SHA256SUMS.txt\" class=\"text-sky-300 underline hover:text-sky-200\">SHA256SUMS.txt</a>.",
      verifyPlaceholder: "Paste SHA-256 hash here...",
      verifyAwaiting: "Awaiting Hash",
      verifyNoMatch: "No Match Found",
      verifyMatchedPrefix: "Verified",

      guideKicker: "Quick-Start Deployment",
      guideTitle: "Flash USB Drives or Boot in a VM",
      guideSubtitle: "Pick your tool below for copy-ready flashing commands and tested hypervisor parameters.",
      guideTabDd: "🐧 dd (Linux / macOS)",
      guideTabVentoy: "⚡ Ventoy",
      guideTabRufus: "🪟 Rufus (Windows)",
      guideTabUtm: "🍏 UTM (Apple Silicon)",
      guideTabQemu: "🧰 QEMU CLI",

      contribKicker: "Contributors & Makers",
      contribTitle: "Built Together With Love",
      contribSubtitle: "Human craft meets agentic systems engineering and generative design.",
      contribArdaRole: "CREATOR & MAINTAINER",
      contribArdaName: "Arda Borulu",
      contribArdaDesc: "Conceived Twilight OS, shaped the user experience, directed hardware/VM priorities, and oversees every release.",
      contribArdaBadge: "Made with ❤️ by Arda Borulu",
      contribAntiRole: "AUTONOMOUS ENGINEER",
      contribAntiName: "Antigravity",
      contribAntiDesc: "Resolved boot, GRUB, preset, and installer issues, ran QEMU UEFI/HVF verifications, published v1.4, and localized the site.",
      contribAntiBadge: "Systems, QEMU QA & Release",
      contribGeminiRole: "AI DESIGN PARTNER",
      contribGeminiName: "Gemini",
      contribGeminiDesc: "Co-designed the OLED Obsidian UI showcase concept, animated Aurora canvas visuals, and interactive Bento card aesthetics.",
      contribGeminiBadge: "UI Concept & Visual Polish",

      copyBtn: "Copy",
      copiedBtn: "Copied ✓",
      toastCopied: "Copied to clipboard!",
      toastFallback: "Copy unavailable — please copy manually.",

      footerSub: "Arch Linux & KDE Plasma 6 Wayland — Made with ❤️ by <strong class=\"text-white\">Arda Borulu</strong>.",
      footerRepo: "GitHub Repo",
      footerReleases: "Release v1.4",
      footerActions: "Actions CI",
      footerArt: "Artwork: xyproto (CC0)",
      footerLicense: "GPL-3.0"
    },

    tr: {
      navOverview: "Genel Bakış",
      navTerminal: "Terminal",
      navArchitecture: "Mimari",
      navPipeline: "Doğrulama",
      navApps: "50 Uygulama",
      navGuides: "Rehberler",
      navContributors: "Katkıcılar",
      navDownload: "İndir",
      ciPassing: "CI: Başarılı",
      ciBuilding: "CI: Derleniyor",

      heroBadge: "v1.4 SÜRÜMÜ • UEFI & QEMU DOĞRULANDI • < 2 GiB KALIPLAR",
      heroTitlePrefix: "Alacakaranlık Çağı İçin",
      heroTitleShimmer: "Arch Linux.",
      heroSubtitle: "<strong class=\"font-semibold text-white\">KDE Plasma 6 Wayland</strong>, yerel <strong class=\"font-semibold text-white\">x86_64 ve ARM64</strong> eşitliği, esnek <strong class=\"font-semibold text-white\">Btrfs / ext4</strong> depolama ve uçtan uca doğrulanmış kurucu araçlarıyla özenle hazırlanmış akıcı dağıtım.",
      heroBtnDownload: "v1.4 İndir",
      heroBtnTerminal: "Canlı Terminali Aç",
      pillKernel: "Linux 7.3 Rolling",
      pillDe: "Plasma 6 Wayland",
      pillFs: "Btrfs + ext4 + ZRAM",
      pillFirmware: "UEFI & Legacy BIOS",

      mockupDisplayLabel: "EKRAN",
      mockupDisplayVal: "Plasma Wayland",
      mockupAudioLabel: "SES",
      mockupStorageLabel: "DEPOLAMA",
      mockupStorageVal: "Btrfs / ext4",
      mockupArchLabel: "MİMARİ",
      mockupArchVal: "x86_64 / ARM64",

      termKicker: "Etkileşimli CLI Alanı",
      termTitle: "Twilight OS CLI Deneyimi",
      termSubtitle: "Simüle edilmiş canlı sistem verilerini inceleyin, <code class=\"font-mono text-sky-300\">installer_core.py</code> akışını izleyin veya aşağıdaki kabuğa komut yazın.",
      termPlaceholder: "Komut yazın: help, fastfetch, uname -a, lsblk, status, install, clear...",
      termRun: "Çalıştır",

      artworkBadge: "5K GÖRSEL • CC0 KAMU MALI",
      artworkTitle: "Resmî Twilight Horizon Duvar Kağıdı ve SDDM Teması",
      artworkDesc: "KDE Plasma 6 Wayland, kilit ekranı, SDDM giriş ekranı ve sistem kimliğinde yerleşik gelir. Temel 5K görsel <strong class=\"text-white\">xyproto</strong> tarafından <a href=\"https://creativecommons.org/publicdomain/zero/1.0/\" target=\"_blank\" rel=\"noopener\" class=\"text-sky-300 underline hover:text-sky-200\">Creative Commons CC0 1.0</a> lisansıyla paylaşılmıştır.",

      bentoKicker: "Sistem Mimarisi",
      bentoTitle: "Ödün Vermeden İnşa Edildi",
      bentoSubtitle: "Twilight OS v1.4'te UEFI önyükleyicilerden Btrfs alt birim düzenine kadar her katman kararlılık için tasarlandı.",
      bentoBadgeParity: "PARALEL CI EŞİTLİĞİ",
      bentoCard1Title: "Birinci Sınıf Çoklu Mimari",
      bentoCard1Desc: "GitHub Actions üzerinde paralel derlenen yerel x86_64 (UEFI systemd-boot + Legacy Syslinux/GRUB) ve ARM64 (Apple Silicon HVF / UTM / GPT GRUB2) kalıpları.",
      bentoBootLabel: "ÖNYÜKLEYİCİ",
      bentoHwLabel: "HEDEF DONANIM",
      bentoFootprintLabel: "DOSYA BOYUTU",

      bentoBadgeEngine: "PYTHON MOTORU",
      bentoCard2Title: "Dayanıklı <code class=\"font-mono text-sky-300\">installer_core.py</code>",
      bentoCard2Desc: "Hem Qt6 GUI hem terminal CLI kurucularının ortak motoru: <code class=\"font-mono text-slate-200\">ParallelDownloads = 4</code>, <code class=\"font-mono text-slate-200\">DisableDownloadTimeout</code>, 3 kez <code class=\"font-mono text-slate-200\">pacstrap</code> denemesi ve <code class=\"font-mono text-slate-200\">pacman -Slq/-Sgq</code> filtreleme.",
      bentoChipRetry: "3x Otomatik Deneme",
      bentoChipParallel: "ParallelDownloads=4",
      bentoChipBtrfs: "Btrfs / ext4",

      bentoBadgeDe: "MASAÜSTÜ ORTAMI",
      bentoCard3Title: "KDE Plasma 6 Wayland",
      bentoCard3Desc: "Kutudan çıktığı anda Wayland oturumu. <code class=\"font-mono text-sky-300\">00-twilight.preset</code> ile ağ çakışması olmadan SDDM ve NetworkManager etkinleştirilir, PipeWire ses altyapısı hazır gelir.",

      bentoBadgeCap: "2 GiB ALTI OPTİMİZE",
      bentoCard4Title: "&lt; 2 GiB Sürüm Dosyaları",
      bentoCard4Desc: "Tüm ISO ve QCOW2 kalıpları GitHub'ın 2 GiB dosya sınırının altındadır (1.69 GiB x86_64, 1.45 GiB ARM64 ISO, 1.72 GiB ARM64 QCOW2) ve çekirdeğe uygun <code class=\"font-mono text-emerald-300\">ZRAM (zstd / lzo-rle)</code> ile gelir.",

      bentoBadgeHygiene: "SİSTEM TEMİZLİĞİ",
      bentoCard5Title: "Temiz Kurulu Sistem",
      bentoCard5Desc: "Düzeltilmiş <code class=\"font-mono text-sky-300\">apply-twilight-branding</code> chroot algılaması ve kurulum sonrası temizlik ile hedef diskte <code class=\"font-mono text-slate-200\">liveuser</code>, şifresiz sudo ve otomatik giriş artıkları kalmaz.",

      pipeKicker: "Otomatik Kalite Kapısı",
      pipeTitle: "4 Aşamalı Doğrulama Hattı",
      pipeSubtitle: "Twilight OS v1.4 sürümü için doğrulanan telemetriyi görmek üzere bir aşamaya dokunun.",
      pipePass: "GEÇTİ",
      pipeS1Tag: "AŞAMA 01",
      pipeS1Title: "GitHub Actions Paralel CI",
      pipeS2Tag: "AŞAMA 02",
      pipeS2Title: "QEMU Canlı Açılış & CLI",
      pipeS2Sub: "UEFI SquashFS, SDDM & TUI",
      pipeS3Tag: "AŞAMA 03",
      pipeS3Title: "Uçtan Uca Disk Kurulumu",
      pipeS4Tag: "AŞAMA 04",
      pipeS4Title: "SHA-256 & < 2 GiB Sürüm",
      pipeS4Sub: "GitHub Dosyaları + SHA256SUMS",

      appsKicker: "İsteğe Bağlı Yazılım Paketleri",
      appsTitle: "50 Seçkin Uygulama",
      appsSubtitle: "Kurulumda toplu yazılım paketleri seçin veya aşağıdan filtreleyin. Mimari uyumluluğu kurulum öncesi depolardan otomatik kontrol edilir.",
      tabOffice: "📝 Ofis ve Geliştirme",
      tabMedia: "🎨 Medya ve Tasarım",
      tabGaming: "🎮 Oyun",
      tabWeb: "🌐 Web ve Sohbet",
      tabUtilities: "🛠️ Sistem Araçları",
      appsSearchPlaceholder: "50 seçkin uygulama içinde ara...",
      appsEmpty: "Eşleşen uygulama bulunamadı:",

      specsKicker: "Donanım ve Sanallaştırma",
      specsTitle: "Sistem Gereksinimleri",
      specsSubtitle: "Sanal makineler ve dizüstüler için hafif, modern iş istasyonları ve Apple Silicon için hazır.",
      specMinBadge: "Minimum Temel",
      specMinTitle: "Canlı Oturum ve Hafif Kullanım",
      specArchLabel: "Mimari",
      specMinArchVal: "64-bit x86_64 veya ARM64 (aarch64)",
      specCpuLabel: "İşlemci",
      specMinCpuVal: "2 çekirdek (2.0 GHz+)",
      specMemLabel: "Bellek",
      specMinMemVal: "4 GiB RAM (+ ZRAM takas)",
      specDiskLabel: "Depolama",
      specMinDiskVal: "20 GiB disk (canlı ISO için 4 GiB USB)",
      specFirmwareLabel: "Bellenim",
      specMinFirmwareVal: "64-bit UEFI veya x86_64 Legacy BIOS",
      specNetLabel: "Ağ",
      specMinNetVal: "Ethernet veya Wi-Fi (Pacstrap kurulumu için)",

      specRecBadge: "Önerilen",
      specRecTitle: "Günlük Masaüstü ve Tam Paketler",
      specRecArchVal: "x86_64 PC / Laptop veya Apple Silicon VM",
      specRecCpuVal: "4+ çekirdek / vCPU",
      specRecMemVal: "8 GiB+ RAM",
      specRecDiskVal: "40 GiB+ NVMe / SSD (Btrfs veya ext4)",
      specGpuLabel: "Grafik",
      specRecGpuVal: "AMD / Intel Mesa, NVIDIA (açık çekirdek) veya VirtIO-GPU",
      specVmDispLabel: "Sanal Ekran",
      specRecVmDispVal: "VirtIO-GPU veya VMSVGA (3D hızlandırma açık)",

      dlKicker: "Resmî Sürüm v1.4",
      dlTitle: "Twilight OS v1.4 İndir",
      dlSubtitle: "Mimarınızı aşağıdan seçin. Her kalıp 2 GiB sınırının altındadır ve gerçek SHA-256 özetiyle doğrulanmıştır.",
      dlPrimaryIsoTag: "ANA CANLI ISO",
      dlX86Meta: "1.69 GiB (1,818,918,912 bayt) • UEFI & Legacy BIOS • x86_64",
      dlX86Desc: "Qt6 GUI ve <code class=\"font-mono text-sky-300\">twilight-installer-cli</code>, Btrfs/ext4 alt birimleri ve Intel/AMD/NVIDIA desteğiyle tam canlı KDE Plasma 6 Wayland ISO'su.",
      dlX86Btn: "x86_64 ISO İndir (1.69 GiB)",
      dlShaLabel: "SHA-256 Özeti",
      dlFlashLabel: "Hızlı USB Yazdırma (dd / Ventoy)",
      dlArmIsoTag: "CANLI KURUCU ISO",
      dlArmIsoDesc: "Tam Plasma 6 masaüstü ve etkileşimli kurucularla gelen önyüklenebilir AArch64 UEFI GRUB2 canlı ISO kalıbı.",
      dlArmIsoBtn: "ARM64 ISO İndir (1.45 GiB)",
      dlArmQcowTag: "AÇILMAYA HAZIR VM",
      dlArmQcowDesc: "Apple Silicon Mac'lerde <strong class=\"text-white\">UTM</strong> ve <strong class=\"text-white\">QEMU HVF</strong> (<code class=\"font-mono text-sky-300\">accel=hvf</code>) için hazır kurulu disk imajı.",
      dlQemuLabel: "QEMU HVF Başlatma Örneği (macOS)",
      dlArmQcowBtn: "ARM64 QCOW2 İndir (1.72 GiB)",
      verifyTitle: "Dosya Bütünlüğünü Doğrula",
      verifySubtitle: "Yerel <code class=\"font-mono text-sky-300\">sha256sum</code> / <code class=\"font-mono text-sky-300\">shasum</code> çıktınızı yapıştırın veya <a href=\"https://github.com/ard-tube/twilight-os/releases/download/v1.4/SHA256SUMS.txt\" class=\"text-sky-300 underline hover:text-sky-200\">SHA256SUMS.txt</a> indirin.",
      verifyPlaceholder: "SHA-256 özetini buraya yapıştırın...",
      verifyAwaiting: "Özet Bekleniyor",
      verifyNoMatch: "Eşleşme Bulunamadı",
      verifyMatchedPrefix: "Doğrulandı",

      guideKicker: "Hızlı Başlangıç Rehberleri",
      guideTitle: "USB Belleğe Yaz veya Sanal Makinede Başlat",
      guideSubtitle: "Kopyalanabilir yazdırma komutları ve test edilmiş sanallaştırma ayarları için platform seçin.",
      guideTabDd: "🐧 dd (Linux / macOS)",
      guideTabVentoy: "⚡ Ventoy",
      guideTabRufus: "🪟 Rufus (Windows)",
      guideTabUtm: "🍏 UTM (Apple Silicon)",
      guideTabQemu: "🧰 QEMU CLI",

      contribKicker: "Katkıcılar ve Yapımcılar",
      contribTitle: "Sevgiyle Birlikte İnşa Edildi",
      contribSubtitle: "İnsan emeği, otonom sistem mühendisliği ve üretken tasarım bir arada.",
      contribArdaRole: "KURUCU VE GELİŞTİRİCİ",
      contribArdaName: "Arda Borulu",
      contribArdaDesc: "Twilight OS projesinin mimarı, kullanıcı deneyiminin yönlendiricisi ve her sürümün baş geliştiricisi.",
      contribArdaBadge: "Arda Borulu tarafından ❤️ ile yapıldı",
      contribAntiRole: "OTONOM MÜHENDİS",
      contribAntiName: "Antigravity",
      contribAntiDesc: "Açılış, GRUB, systemd ve kurucu sorunlarını çözdü; QEMU UEFI/HVF doğrulamalarını yaptı, v1.4'ü yayımladı ve siteyi çok dilli hâle getirdi.",
      contribAntiBadge: "Sistem, QEMU Test & Sürüm",
      contribGeminiRole: "YAPAY ZEKA TASARIM ORTAĞI",
      contribGeminiName: "Gemini",
      contribGeminiDesc: "OLED Obsidian arayüz konseptini, animasyonlu Aurora tuvalini ve etkileşimli Bento kart görsellerini birlikte tasarladı.",
      contribGeminiBadge: "Arayüz Tasarımı & Görsellik",

      copyBtn: "Kopyala",
      copiedBtn: "Kopyalandı ✓",
      toastCopied: "Panoya kopyalandı!",
      toastFallback: "Kopyalanamadı — lütfen elle kopyalayın.",

      footerSub: "Arch Linux & KDE Plasma 6 Wayland — <strong class=\"text-white\">Arda Borulu</strong> tarafından ❤️ ile yapıldı.",
      footerRepo: "GitHub Deposu",
      footerReleases: "Sürüm v1.4",
      footerActions: "Actions CI",
      footerArt: "Görsel: xyproto (CC0)",
      footerLicense: "GPL-3.0"
    },

    de: {
      navOverview: "Übersicht",
      navTerminal: "Terminal",
      navArchitecture: "Architektur",
      navPipeline: "Pipeline",
      navApps: "50 Apps",
      navGuides: "Anleitung",
      navContributors: "Mitwirkende",
      navDownload: "Download",
      ciPassing: "CI: Erfolgreich",
      ciBuilding: "CI: Baut",

      heroBadge: "v1.4 RELEASE • UEFI & QEMU VERIFIZIERT • < 2 GiB IMAGES",
      heroTitlePrefix: "Arch Linux, entwickelt für die",
      heroTitleShimmer: "Twilight-Ära.",
      heroSubtitle: "Eine präzise abgestimmte Rolling-Distribution mit <strong class=\"font-semibold text-white\">KDE Plasma 6 Wayland</strong>, nativer <strong class=\"font-semibold text-white\">x86_64- &amp; ARM64</strong>-Parität, robustem <strong class=\"font-semibold text-white\">Btrfs / ext4</strong> und durchgängig geprüften Installern.",
      heroBtnDownload: "v1.4 laden",
      heroBtnTerminal: "Live-Terminal starten",
      pillKernel: "Linux 7.3 Rolling",
      pillDe: "Plasma 6 Wayland",
      pillFs: "Btrfs + ext4 + ZRAM",
      pillFirmware: "UEFI & Legacy BIOS",

      mockupDisplayLabel: "ANZEIGE",
      mockupDisplayVal: "Plasma Wayland",
      mockupAudioLabel: "AUDIO",
      mockupStorageLabel: "SPEICHER",
      mockupStorageVal: "Btrfs / ext4",
      mockupArchLabel: "ARCH",
      mockupArchVal: "x86_64 / ARM64",

      termKicker: "Interaktive CLI-Sandbox",
      termTitle: "Twilight OS CLI erleben",
      termSubtitle: "Prüfen Sie Live-Telemetrie, verfolgen Sie den <code class=\"font-mono text-sky-300\">installer_core.py</code>-Ablauf oder führen Sie direkt Befehle in der Shell aus.",
      termPlaceholder: "Befehl eingeben: help, fastfetch, uname -a, lsblk, status, install, clear...",
      termRun: "Ausführen",

      artworkBadge: "5K ARTWORK • CC0 GEMEINFREI",
      artworkTitle: "Offizielles Twilight-Horizon-Design & SDDM-Thema",
      artworkDesc: "Nativ integriert in KDE Plasma 6 Wayland, Sperrbildschirm und SDDM-Login. Basis-5K-Artwork von <strong class=\"text-white\">xyproto</strong> unter <a href=\"https://creativecommons.org/publicdomain/zero/1.0/\" target=\"_blank\" rel=\"noopener\" class=\"text-sky-300 underline hover:text-sky-200\">Creative Commons CC0 1.0</a>.",

      bentoKicker: "Systemarchitektur",
      bentoTitle: "Kompromisslos entwickelt",
      bentoSubtitle: "Jede Schicht von Twilight OS v1.4 – vom UEFI-Bootloader bis zu Btrfs-Subvolumes – ist auf deterministische Zuverlässigkeit ausgelegt.",
      bentoBadgeParity: "PARALLELE CI-PARITÄT",
      bentoCard1Title: "Echte Multi-Arch-Parität",
      bentoCard1Desc: "Native x86_64- (UEFI systemd-boot + Legacy Syslinux/GRUB) und ARM64-Images (Apple Silicon HVF / UTM / GPT GRUB2), parallel via GitHub Actions gebaut.",
      bentoBootLabel: "BOOTLOADER",
      bentoHwLabel: "ZIEL-HARDWARE",
      bentoFootprintLabel: "DATEIGRÖSSE",

      bentoBadgeEngine: "PYTHON ENGINE",
      bentoCard2Title: "Robustes <code class=\"font-mono text-sky-300\">installer_core.py</code>",
      bentoCard2Desc: "Gemeinsamer Kern für Qt6-GUI und Terminal-TUI: <code class=\"font-mono text-slate-200\">ParallelDownloads = 4</code>, <code class=\"font-mono text-slate-200\">DisableDownloadTimeout</code>, 3x <code class=\"font-mono text-slate-200\">pacstrap</code>-Retry und <code class=\"font-mono text-slate-200\">pacman -Slq/-Sgq</code>-Filterung.",
      bentoChipRetry: "3x Auto-Retry",
      bentoChipParallel: "ParallelDownloads=4",
      bentoChipBtrfs: "Btrfs / ext4",

      bentoBadgeDe: "DESKTOP-UMGEBUNG",
      bentoCard3Title: "KDE Plasma 6 Wayland",
      bentoCard3Desc: "Wayland-Sitzung ab Werk. SDDM und NetworkManager werden per <code class=\"font-mono text-sky-300\">00-twilight.preset</code> konfliktfrei aktiviert, kombiniert mit PipeWire-Audio.",

      bentoBadgeCap: "UNTER 2 GiB OPTIMIERT",
      bentoCard4Title: "Schlanke Images &lt; 2 GiB",
      bentoCard4Desc: "Alle ISOs und QCOW2-Dateien bleiben strikt unter GitHubs 2-GiB-Limit (1.69 GiB x86_64, 1.45 GiB ARM64 ISO, 1.72 GiB ARM64 QCOW2) mit abgestimmtem <code class=\"font-mono text-emerald-300\">ZRAM (zstd / lzo-rle)</code>.",

      bentoBadgeHygiene: "SYSTEM-HYGIENE",
      bentoCard5Title: "Saubere Zielsysteme",
      bentoCard5Desc: "Korrigierte Chroot-Erkennung in <code class=\"font-mono text-sky-300\">apply-twilight-branding</code> sowie Bereinigung entfernen <code class=\"font-mono text-slate-200\">liveuser</code>, Sudo-Regeln und Autologin vollständig.",

      pipeKicker: "Automatisiertes Qualitätsgate",
      pipeTitle: "4-Stufen-Prüfpipeline",
      pipeSubtitle: "Klicken oder fahren Sie über eine Stufe, um die geprüften Metriken von Twilight OS v1.4 einzusehen.",
      pipePass: "BESTANDEN",
      pipeS1Tag: "STUFE 01",
      pipeS1Title: "GitHub Actions Parallel-CI",
      pipeS2Tag: "STUFE 02",
      pipeS2Title: "QEMU Live-Boot & CLI-Check",
      pipeS2Sub: "UEFI SquashFS, SDDM & TUI",
      pipeS3Tag: "STUFE 03",
      pipeS3Title: "E2E-Disk-Installation",
      pipeS4Tag: "STUFE 04",
      pipeS4Title: "SHA-256 & < 2 GiB Release",
      pipeS4Sub: "GitHub-Assets + SHA256SUMS",

      appsKicker: "Optionale Software-Suiten",
      appsTitle: "50 Ausgewählte Anwendungen",
      appsSubtitle: "Wählen Sie während des Setups komplette Pakete aus oder filtern Sie unten. Paketverfügbarkeit wird je Architektur vorab geprüft.",
      tabOffice: "📝 Office & Dev",
      tabMedia: "🎨 Medien & Kreativ",
      tabGaming: "🎮 Gaming",
      tabWeb: "🌐 Web & Chat",
      tabUtilities: "🛠️ Werkzeuge",
      appsSearchPlaceholder: "50 kuratierte Apps filtern...",
      appsEmpty: "Keine passenden Anwendungen gefunden für",

      specsKicker: "Hardware & Virtualisierung",
      specsTitle: "Systemanforderungen",
      specsSubtitle: "Schlank genug für VMs und Laptops, bereit für moderne Workstations und Apple-Silicon-Hypervisoren.",
      specMinBadge: "Minimum",
      specMinTitle: "Live-Sitzung & Basisbetrieb",
      specArchLabel: "Architektur",
      specMinArchVal: "64-Bit x86_64 oder ARM64 (aarch64)",
      specCpuLabel: "Prozessor",
      specMinCpuVal: "2 Kerne (2,0 GHz+)",
      specMemLabel: "Arbeitsspeicher",
      specMinMemVal: "4 GiB RAM (+ ZRAM-Swap)",
      specDiskLabel: "Speicherplatz",
      specMinDiskVal: "20 GiB Disk (4 GiB USB für Live-ISO)",
      specFirmwareLabel: "Firmware",
      specMinFirmwareVal: "64-Bit UEFI oder x86_64 Legacy BIOS",
      specNetLabel: "Netzwerk",
      specMinNetVal: "Ethernet oder WLAN (für Pacstrap-Installation)",

      specRecBadge: "Empfohlen",
      specRecTitle: "Alltags-Desktop & Volle Suiten",
      specRecArchVal: "x86_64 PC / Laptop oder Apple Silicon VM",
      specRecCpuVal: "4+ Kerne / vCPUs",
      specRecMemVal: "8 GiB+ RAM",
      specRecDiskVal: "40 GiB+ NVMe / SSD (Btrfs oder ext4)",
      specGpuLabel: "Grafik",
      specRecGpuVal: "AMD / Intel Mesa, NVIDIA (open) oder VirtIO-GPU",
      specVmDispLabel: "VM-Anzeige",
      specRecVmDispVal: "VirtIO-GPU oder VMSVGA (3D-Beschleunigung aktiv)",

      dlKicker: "Offizielles Release v1.4",
      dlTitle: "Twilight OS v1.4 herunterladen",
      dlSubtitle: "Wählen Sie Ihre Architektur. Alle Dateien liegen unter 2 GiB und tragen verifizierte SHA-256-Prüfsummen.",
      dlPrimaryIsoTag: "PRIMÄR-ISO",
      dlX86Meta: "1.69 GiB (1,818,918,912 Bytes) • UEFI & Legacy BIOS • x86_64",
      dlX86Desc: "Vollständiges Live-ISO mit KDE Plasma 6 Wayland, Qt6-GUI &amp; <code class=\"font-mono text-sky-300\">twilight-installer-cli</code>, Btrfs/ext4 und Intel/AMD/NVIDIA-Support.",
      dlX86Btn: "x86_64 ISO laden (1.69 GiB)",
      dlShaLabel: "SHA-256-Prüfsumme",
      dlFlashLabel: "Schnelles USB-Flashing (dd / Ventoy)",
      dlArmIsoTag: "LIVE-INSTALLER-ISO",
      dlArmIsoDesc: "Bootfähiges AArch64-UEFI-GRUB2-Live-ISO mit KDE Plasma 6 und interaktiven Installern.",
      dlArmIsoBtn: "ARM64 ISO laden (1.45 GiB)",
      dlArmQcowTag: "SOFORT-VM-DISK",
      dlArmQcowDesc: "Vorinstalliertes Disk-Image für <strong class=\"text-white\">UTM</strong> &amp; <strong class=\"text-white\">QEMU HVF</strong> (<code class=\"font-mono text-sky-300\">accel=hvf</code>) auf Apple Silicon Macs.",
      dlQemuLabel: "QEMU HVF Startbefehl (macOS)",
      dlArmQcowBtn: "ARM64 QCOW2 laden (1.72 GiB)",
      verifyTitle: "Prüfsumme verifizieren",
      verifySubtitle: "Fügen Sie Ihren lokalen <code class=\"font-mono text-sky-300\">sha256sum</code>-Hash ein oder laden Sie <a href=\"https://github.com/ard-tube/twilight-os/releases/download/v1.4/SHA256SUMS.txt\" class=\"text-sky-300 underline hover:text-sky-200\">SHA256SUMS.txt</a>.",
      verifyPlaceholder: "SHA-256-Hash hier einfügen...",
      verifyAwaiting: "Warte auf Hash",
      verifyNoMatch: "Kein Treffer gefunden",
      verifyMatchedPrefix: "Verifiziert",

      guideKicker: "Schnellstart-Anleitungen",
      guideTitle: "USB-Stick flashen oder VM starten",
      guideSubtitle: "Wählen Sie Ihre Methode für kopierfertige Befehle und getestete Firmware-Optionen.",
      guideTabDd: "🐧 dd (Linux / macOS)",
      guideTabVentoy: "⚡ Ventoy",
      guideTabRufus: "🪟 Rufus (Windows)",
      guideTabUtm: "🍏 UTM (Apple Silicon)",
      guideTabQemu: "🧰 QEMU CLI",

      contribKicker: "Mitwirkende & Autoren",
      contribTitle: "Mit Liebe gemeinsam gebaut",
      contribSubtitle: "Menschliche Vision trifft auf autonome Systemtechnik und generatives UI-Design.",
      contribArdaRole: "ERSTELLER & MAINTAINER",
      contribArdaName: "Arda Borulu",
      contribArdaDesc: "Schöpfer von Twilight OS, leitete das Gesamtdesign, Hardware-Ziele und jede Release-Veröffentlichung.",
      contribArdaBadge: "Mit ❤️ erstellt von Arda Borulu",
      contribAntiRole: "AUTONOMER ENGINEER",
      contribAntiName: "Antigravity",
      contribAntiDesc: "Behob Boot-, GRUB-, Preset- und Installer-Fehler, führte QEMU-UEFI/HVF-Tests durch, veröffentlichte v1.4 und lokalisierte die Website.",
      contribAntiBadge: "Systeme, QEMU-QA & Release",
      contribGeminiRole: "KI-DESIGN-PARTNER",
      contribGeminiName: "Gemini",
      contribGeminiDesc: "Entwarf das OLED-Obsidian-Showcase-Konzept, das animierte Aurora-Canvas und die interaktiven Bento-Karten.",
      contribGeminiBadge: "UI-Konzept & Visuals",

      copyBtn: "Kopieren",
      copiedBtn: "Kopiert ✓",
      toastCopied: "In die Zwischenablage kopiert!",
      toastFallback: "Kopieren fehlgeschlagen — bitte manuell markieren.",

      footerSub: "Arch Linux & KDE Plasma 6 Wayland — Mit ❤️ erstellt von <strong class=\"text-white\">Arda Borulu</strong>.",
      footerRepo: "GitHub-Repo",
      footerReleases: "Release v1.4",
      footerActions: "Actions CI",
      footerArt: "Artwork: xyproto (CC0)",
      footerLicense: "GPL-3.0"
    },

    fr: {
      navOverview: "Aperçu",
      navTerminal: "Terminal",
      navArchitecture: "Architecture",
      navPipeline: "Pipeline",
      navApps: "50 Applis",
      navGuides: "Guides",
      navContributors: "Crédits",
      navDownload: "Télécharger",
      ciPassing: "CI : Validé",
      ciBuilding: "CI : Compilation",

      heroBadge: "VERSION v1.4 • VÉRIFIÉE UEFI & QEMU • IMAGES < 2 Gio",
      heroTitlePrefix: "Arch Linux, pensé pour",
      heroTitleShimmer: "l'ère Twilight.",
      heroSubtitle: "Une distribution rolling de précision animée par <strong class=\"font-semibold text-white\">KDE Plasma 6 Wayland</strong>, la parité native <strong class=\"font-semibold text-white\">x86_64 &amp; ARM64</strong>, le stockage <strong class=\"font-semibold text-white\">Btrfs / ext4</strong> et des installeurs vérifiés.",
      heroBtnDownload: "Télécharger v1.4",
      heroBtnTerminal: "Ouvrir le terminal live",
      pillKernel: "Linux 7.3 Rolling",
      pillDe: "Plasma 6 Wayland",
      pillFs: "Btrfs + ext4 + ZRAM",
      pillFirmware: "UEFI & BIOS hérité",

      mockupDisplayLabel: "ÉCRAN",
      mockupDisplayVal: "Plasma Wayland",
      mockupAudioLabel: "AUDIO",
      mockupStorageLabel: "STOCKAGE",
      mockupStorageVal: "Btrfs / ext4",
      mockupArchLabel: "ARCH",
      mockupArchVal: "x86_64 / ARM64",

      termKicker: "Bac à sable CLI interactif",
      termTitle: "Découvrez la CLI Twilight OS",
      termSubtitle: "Explorez la télémétrie simulée, observez le moteur <code class=\"font-mono text-sky-300\">installer_core.py</code> ou tapez des commandes directement ci-dessous.",
      termPlaceholder: "Tapez une commande : help, fastfetch, uname -a, lsblk, status, install, clear...",
      termRun: "Lancer",

      artworkBadge: "ILLUSTRATION 5K • DOMAINE PUBLIC CC0",
      artworkTitle: "Fond d'écran officiel Twilight Horizon & Thème SDDM",
      artworkDesc: "Intégré sur KDE Plasma 6 Wayland, écran de verrouillage et SDDM. Œuvre 5K d'origine par <strong class=\"text-white\">xyproto</strong> sous licence <a href=\"https://creativecommons.org/publicdomain/zero/1.0/\" target=\"_blank\" rel=\"noopener\" class=\"text-sky-300 underline hover:text-sky-200\">Creative Commons CC0 1.0</a>.",

      bentoKicker: "Architecture Système",
      bentoTitle: "Conçue sans compromis",
      bentoSubtitle: "Chaque couche de Twilight OS v1.4 — des chargeurs UEFI aux sous-volumes Btrfs — vise une fiabilité déterministe.",
      bentoBadgeParity: "PARITÉ CI PARALLÈLE",
      bentoCard1Title: "Parité Multi-Architectures",
      bentoCard1Desc: "Images natives x86_64 (systemd-boot UEFI + Syslinux/GRUB BIOS) et ARM64 (Apple Silicon HVF / UTM / GRUB2 GPT) compilées en parallèle via GitHub Actions.",
      bentoBootLabel: "AMORÇAGE",
      bentoHwLabel: "MATÉRIEL CIBLE",
      bentoFootprintLabel: "TAILLE IMAGE",

      bentoBadgeEngine: "MOTEUR PYTHON",
      bentoCard2Title: "Moteur résilient <code class=\"font-mono text-sky-300\">installer_core.py</code>",
      bentoCard2Desc: "Cœur commun aux installeurs Qt6 GUI et CLI : <code class=\"font-mono text-slate-200\">ParallelDownloads = 4</code>, <code class=\"font-mono text-slate-200\">DisableDownloadTimeout</code>, 3 tentatives <code class=\"font-mono text-slate-200\">pacstrap</code> et filtrage <code class=\"font-mono text-slate-200\">pacman -Slq/-Sgq</code>.",
      bentoChipRetry: "3x Relance auto",
      bentoChipParallel: "ParallelDownloads=4",
      bentoChipBtrfs: "Btrfs / ext4",

      bentoBadgeDe: "ENVIRONNEMENT DE BUREAU",
      bentoCard3Title: "KDE Plasma 6 Wayland",
      bentoCard3Desc: "Session Wayland prête à l'emploi. SDDM et NetworkManager activés sans conflit via <code class=\"font-mono text-sky-300\">00-twilight.preset</code>, avec audio PipeWire basse latence.",

      bentoBadgeCap: "OPTIMISÉ < 2 Gio",
      bentoCard4Title: "Images compactes &lt; 2 Gio",
      bentoCard4Desc: "Chaque ISO et QCOW2 reste strictement sous la limite de 2 Gio de GitHub (1.69 Gio x86_64, 1.45 Gio ARM64 ISO, 1.72 Gio ARM64 QCOW2) avec <code class=\"font-mono text-emerald-300\">ZRAM (zstd / lzo-rle)</code>.",

      bentoBadgeHygiene: "PROPRETÉ SYSTÈME",
      bentoCard5Title: "Cibles installées saines",
      bentoCard5Desc: "La détection chroot corrigée dans <code class=\"font-mono text-sky-300\">apply-twilight-branding</code> garantit la suppression complète de <code class=\"font-mono text-slate-200\">liveuser</code>, sudoers live et autologin.",

      pipeKicker: "Contrôle Qualité Automatisé",
      pipeTitle: "Pipeline de vérification en 4 étapes",
      pipeSubtitle: "Cliquez ou survolez une étape pour inspecter les mesures validées pour Twilight OS v1.4.",
      pipePass: "VALIDÉ",
      pipeS1Tag: "ÉTAPE 01",
      pipeS1Title: "CI Parallèle GitHub Actions",
      pipeS2Tag: "ÉTAPE 02",
      pipeS2Title: "Boot Live QEMU & Sonde CLI",
      pipeS2Sub: "UEFI SquashFS, SDDM & TUI",
      pipeS3Tag: "ÉTAPE 03",
      pipeS3Title: "Installation Disque E2E",
      pipeS4Tag: "ÉTAPE 04",
      pipeS4Title: "SHA-256 & Sortie < 2 Gio",
      pipeS4Sub: "Assets GitHub + SHA256SUMS",

      appsKicker: "Suites Logicielles Optionnelles",
      appsTitle: "50 Applications sélectionnées",
      appsSubtitle: "Choisissez des packs complets à l'installation ou filtrez ci-dessous. La disponibilité par architecture est vérifiée avant l'installation.",
      tabOffice: "📝 Bureau & Dev",
      tabMedia: "🎨 Média & Création",
      tabGaming: "🎮 Jeu vidéo",
      tabWeb: "🌐 Web & Messagerie",
      tabUtilities: "🛠️ Utilitaires",
      appsSearchPlaceholder: "Filtrer les 50 applications...",
      appsEmpty: "Aucune application correspondante pour",

      specsKicker: "Matériel & Virtualisation",
      specsTitle: "Configuration requise",
      specsSubtitle: "Léger pour VM et portables, prêt pour stations modernes et hyperviseurs Apple Silicon.",
      specMinBadge: "Minimum",
      specMinTitle: "Session Live & usage léger",
      specArchLabel: "Architecture",
      specMinArchVal: "64 bits x86_64 ou ARM64 (aarch64)",
      specCpuLabel: "Processeur",
      specMinCpuVal: "2 cœurs (2,0 GHz+)",
      specMemLabel: "Mémoire",
      specMinMemVal: "4 Gio RAM (+ swap ZRAM)",
      specDiskLabel: "Stockage",
      specMinDiskVal: "Disque 20 Gio (clé USB 4 Gio pour ISO)",
      specFirmwareLabel: "Micrologiciel",
      specMinFirmwareVal: "UEFI 64 bits ou BIOS hérité x86_64",
      specNetLabel: "Réseau",
      specMinNetVal: "Ethernet ou Wi-Fi (requis pour Pacstrap)",

      specRecBadge: "Recommandé",
      specRecTitle: "Bureau quotidien & suites complètes",
      specRecArchVal: "PC / Portable x86_64 ou VM Apple Silicon",
      specRecCpuVal: "4+ cœurs / vCPU",
      specRecMemVal: "8 Gio+ RAM",
      specRecDiskVal: "40 Gio+ NVMe / SSD (Btrfs ou ext4)",
      specGpuLabel: "Graphismes",
      specRecGpuVal: "AMD / Intel Mesa, NVIDIA (open) ou VirtIO-GPU",
      specVmDispLabel: "Affichage VM",
      specRecVmDispVal: "VirtIO-GPU ou VMSVGA (accélération 3D activée)",

      dlKicker: "Version officielle v1.4",
      dlTitle: "Télécharger Twilight OS v1.4",
      dlSubtitle: "Choisissez votre architecture ci-dessous. Chaque image reste sous 2 Gio avec empreinte SHA-256 exacte.",
      dlPrimaryIsoTag: "ISO PRINCIPALE",
      dlX86Meta: "1.69 Gio (1,818,918,912 octets) • UEFI & BIOS hérité • x86_64",
      dlX86Desc: "ISO live complète KDE Plasma 6 Wayland avec installeur Qt6 GUI &amp; <code class=\"font-mono text-sky-300\">twilight-installer-cli</code>, sous-volumes Btrfs/ext4 et pilotes GPU.",
      dlX86Btn: "Télécharger ISO x86_64 (1.69 Gio)",
      dlShaLabel: "Empreinte SHA-256",
      dlFlashLabel: "Gravure USB rapide (dd / Ventoy)",
      dlArmIsoTag: "ISO LIVE INSTALLABLE",
      dlArmIsoDesc: "ISO live GRUB2 UEFI AArch64 amorçable avec bureau KDE Plasma 6 et installeurs.",
      dlArmIsoBtn: "Télécharger ISO ARM64 (1.45 Gio)",
      dlArmQcowTag: "VM PRÊTE À L'EMPLOI",
      dlArmQcowDesc: "Image disque pré-installée optimisée pour <strong class=\"text-white\">UTM</strong> &amp; <strong class=\"text-white\">QEMU HVF</strong> (<code class=\"font-mono text-sky-300\">accel=hvf</code>) sur Mac Apple Silicon.",
      dlQemuLabel: "Exemple QEMU HVF (macOS)",
      dlArmQcowBtn: "Télécharger QCOW2 ARM64 (1.72 Gio)",
      verifyTitle: "Vérifier l'intégrité SHA-256",
      verifySubtitle: "Collez votre empreinte <code class=\"font-mono text-sky-300\">sha256sum</code> locale ou téléchargez <a href=\"https://github.com/ard-tube/twilight-os/releases/download/v1.4/SHA256SUMS.txt\" class=\"text-sky-300 underline hover:text-sky-200\">SHA256SUMS.txt</a>.",
      verifyPlaceholder: "Collez l'empreinte SHA-256 ici...",
      verifyAwaiting: "En attente",
      verifyNoMatch: "Aucune correspondance",
      verifyMatchedPrefix: "Vérifié",

      guideKicker: "Guides de démarrage rapide",
      guideTitle: "Créer une clé USB ou lancer en VM",
      guideSubtitle: "Choisissez votre plateforme pour copier les commandes et réglages testés.",
      guideTabDd: "🐧 dd (Linux / macOS)",
      guideTabVentoy: "⚡ Ventoy",
      guideTabRufus: "🪟 Rufus (Windows)",
      guideTabUtm: "🍏 UTM (Apple Silicon)",
      guideTabQemu: "🧰 QEMU CLI",

      contribKicker: "Contributeurs & Créateurs",
      contribTitle: "Fait avec amour ensemble",
      contribSubtitle: "Création humaine, ingénierie système autonome et design visuel génératif.",
      contribArdaRole: "CRÉATEUR & MAINTENEUR",
      contribArdaName: "Arda Borulu",
      contribArdaDesc: "A conçu Twilight OS, guidé l'expérience bureau, défini les cibles matérielles et supervise chaque version.",
      contribArdaBadge: "Fait avec ❤️ par Arda Borulu",
      contribAntiRole: "INGÉNIEUR AUTONOME",
      contribAntiName: "Antigravity",
      contribAntiDesc: "A corrigé le démarrage, GRUB, presets et installeurs, exécuté les tests QEMU UEFI/HVF, publié v1.4 et traduit le site.",
      contribAntiBadge: "Système, QA QEMU & Sortie",
      contribGeminiRole: "PARTENAIRE DESIGN IA",
      contribGeminiName: "Gemini",
      contribGeminiDesc: "A co-conçu l'esthétique OLED Obsidian, le canevas Aurora animé et les cartes Bento interactives.",
      contribGeminiBadge: "Concept UI & Visuels",

      copyBtn: "Copier",
      copiedBtn: "Copié ✓",
      toastCopied: "Copié dans le presse-papiers !",
      toastFallback: "Copie impossible — sélectionnez manuellement.",

      footerSub: "Arch Linux & KDE Plasma 6 Wayland — Fait avec ❤️ par <strong class=\"text-white\">Arda Borulu</strong>.",
      footerRepo: "Dépôt GitHub",
      footerReleases: "Version v1.4",
      footerActions: "Actions CI",
      footerArt: "Illustration : xyproto (CC0)",
      footerLicense: "GPL-3.0"
    }
  },

  bentoSpecs: {
    en: {
      x86: { boot: "systemd-boot UEFI / Syslinux", hw: "Intel & AMD64 PC", size: "1.69 GiB ISO" },
      arm: { boot: "GRUB2 AArch64 UEFI + GPT", hw: "Apple Silicon / UTM", size: "1.45 GiB ISO / 1.72 GiB VM" }
    },
    tr: {
      x86: { boot: "systemd-boot UEFI / Syslinux", hw: "Intel ve AMD64 PC", size: "1.69 GiB ISO" },
      arm: { boot: "GRUB2 AArch64 UEFI + GPT", hw: "Apple Silicon / UTM", size: "1.45 GiB ISO / 1.72 GiB VM" }
    },
    de: {
      x86: { boot: "systemd-boot UEFI / Syslinux", hw: "Intel & AMD64 PC", size: "1.69 GiB ISO" },
      arm: { boot: "GRUB2 AArch64 UEFI + GPT", hw: "Apple Silicon / UTM", size: "1.45 GiB ISO / 1.72 GiB VM" }
    },
    fr: {
      x86: { boot: "systemd-boot UEFI / Syslinux", hw: "PC Intel & AMD64", size: "1.69 Gio ISO" },
      arm: { boot: "GRUB2 AArch64 UEFI + GPT", hw: "Apple Silicon / UTM", size: "1.45 Gio ISO / 1.72 Gio VM" }
    }
  },

  pipeline: {
    en: [
      {
        tag: "STAGE 01 // PARALLEL CI WORKFLOWS",
        title: "GitHub Actions Parallel CI (build.yml & build-arm.yml)",
        badge: "0 Permission Warnings • < 2 GiB Verified",
        metrics: [
          { label: "WORKFLOWS", val: "x86_64 + ARM64 Concurrent" },
          { label: "ASSET CAP", val: "Strictly < 2,147,483,648 B" },
          { label: "BOOT INTEGRITY", val: "UEFI / Syslinux / GRUB2 GPT" }
        ]
      },
      {
        tag: "STAGE 02 // v1.4 LIVE BOOT & CLI PROBE",
        title: "Unassisted QEMU HVF & UEFI Live Verification",
        badge: "Plasma Wayland • TUI CLI Fixed",
        metrics: [
          { label: "HYPERVISOR", val: "QEMU HVF (ARM64) & UEFI (x86)" },
          { label: "INIT PRESET", val: "00-twilight.preset Active" },
          { label: "CLI INSTALLER", val: "stdin Interactive Verified" }
        ]
      },
      {
        tag: "STAGE 03 // E2E DISK INSTALLATION",
        title: "Pre-Release installer_core.py Disk Deployment",
        badge: "664–670 Packages • 3x Retry Guard",
        metrics: [
          { label: "FILESYSTEM", val: "Btrfs (@, @home) / ext4" },
          { label: "PACSTRAP", val: "ParallelDownloads=4 + Filter" },
          { label: "TARGET TEST", val: "Standalone 20 GiB Boot Verified" }
        ]
      },
      {
        tag: "STAGE 04 // RELEASE CHECKSUMS & HYGIENE",
        title: "GitHub Release v1.4 & SHA256SUMS.txt Verification",
        badge: "Exact Checksums Verified Locally",
        metrics: [
          { label: "X86_64 ISO", val: "1,818,918,912 B (< 2 GiB)" },
          { label: "ARM64 ASSETS", val: "1.45 GiB ISO • 1.72 GiB QCOW2" },
          { label: "HYGIENE", val: "apply-twilight-branding Patched" }
        ]
      }
    ],
    tr: [
      {
        tag: "AŞAMA 01 // PARALEL CI İŞ AKIŞLARI",
        title: "GitHub Actions Paralel CI (build.yml ve build-arm.yml)",
        badge: "0 İzin Uyarısı • < 2 GiB Doğrulandı",
        metrics: [
          { label: "İŞ AKIŞLARI", val: "Eşzamanlı x86_64 + ARM64" },
          { label: "BOYUT SINIRI", val: "Tam < 2,147,483,648 Bayt" },
          { label: "ÖNYÜKLEME", val: "UEFI / Syslinux / GRUB2 GPT" }
        ]
      },
      {
        tag: "AŞAMA 02 // v1.4 CANLI AÇILIŞ & CLI TESTİ",
        title: "Müdahalesiz QEMU HVF & UEFI Canlı Doğrulama",
        badge: "Plasma Wayland • TUI CLI Düzeltildi",
        metrics: [
          { label: "SANALLAŞTIRICI", val: "QEMU HVF (ARM64) & UEFI (x86)" },
          { label: "SERVİS AYARI", val: "00-twilight.preset Etkin" },
          { label: "CLI KURUCU", val: "Etkileşimli stdin Doğrulandı" }
        ]
      },
      {
        tag: "AŞAMA 03 // UÇTAN UCA DİSK KURULUMU",
        title: "Sürüm Öncesi installer_core.py Disk Kurulum Testi",
        badge: "664–670 Paket • 3x Deneme Koruması",
        metrics: [
          { label: "DOSYA SİSTEMİ", val: "Btrfs (@, @home) / ext4" },
          { label: "PACSTRAP", val: "ParallelDownloads=4 + Filtre" },
          { label: "HEDEF TESTİ", val: "Bağımsız 20 GiB Disk Açılışı OK" }
        ]
      },
      {
        tag: "AŞAMA 04 // SÜRÜM DOĞRULAMA & TEMİZLİK",
        title: "GitHub Release v1.4 & SHA256SUMS.txt Doğrulaması",
        badge: "Özetler Yerel Olarak Doğrulandı",
        metrics: [
          { label: "X86_64 ISO", val: "1,818,918,912 Bayt (< 2 GiB)" },
          { label: "ARM64 KALIP", val: "1.45 GiB ISO • 1.72 GiB QCOW2" },
          { label: "TEMİZLİK", val: "apply-twilight-branding Güncel" }
        ]
      }
    ],
    de: [
      {
        tag: "STUFE 01 // PARALLELE CI-WORKFLOWS",
        title: "GitHub Actions Parallel-CI (build.yml & build-arm.yml)",
        badge: "0 Berechtigungs-Warnungen • < 2 GiB",
        metrics: [
          { label: "WORKFLOWS", val: "x86_64 + ARM64 Gleichzeitig" },
          { label: "LIMIT", val: "Strikt < 2,147,483,648 Bytes" },
          { label: "BOOT-LAYOUT", val: "UEFI / Syslinux / GRUB2 GPT" }
        ]
      },
      {
        tag: "STUFE 02 // v1.4 LIVE-BOOT & CLI-TEST",
        title: "Unbeaufsichtigter QEMU-HVF- & UEFI-Test",
        badge: "Plasma Wayland • TUI CLI behoben",
        metrics: [
          { label: "HYPERVISOR", val: "QEMU HVF (ARM64) & UEFI (x86)" },
          { label: "INIT-PRESET", val: "00-twilight.preset Aktiv" },
          { label: "CLI-INSTALLER", val: "Interaktives stdin Geprüft" }
        ]
      },
      {
        tag: "STUFE 03 // E2E-DISK-INSTALLATION",
        title: "Pre-Release installer_core.py Disk-Test",
        badge: "664–670 Pakete • 3x Retry",
        metrics: [
          { label: "DATEISYSTEM", val: "Btrfs (@, @home) / ext4" },
          { label: "PACSTRAP", val: "ParallelDownloads=4 + Filter" },
          { label: "ZIEL-TEST", val: "20 GiB Standalone-Boot OK" }
        ]
      },
      {
        tag: "STUFE 04 // RELEASE-CHECKSUMS & HYGIENE",
        title: "GitHub Release v1.4 & SHA256SUMS.txt Prüfung",
        badge: "Prüfsummen lokal verifiziert",
        metrics: [
          { label: "X86_64 ISO", val: "1,818,918,912 B (< 2 GiB)" },
          { label: "ARM64 ASSETS", val: "1.45 GiB ISO • 1.72 GiB QCOW2" },
          { label: "HYGIENE", val: "apply-twilight-branding Fix" }
        ]
      }
    ],
    fr: [
      {
        tag: "ÉTAPE 01 // WORKFLOWS CI PARALLÈLES",
        title: "CI Parallèle GitHub Actions (build.yml & build-arm.yml)",
        badge: "0 alerte permissions • < 2 Gio",
        metrics: [
          { label: "WORKFLOWS", val: "x86_64 + ARM64 simultanés" },
          { label: "LIMITE", val: "Strict < 2,147,483,648 o" },
          { label: "AMORÇAGE", val: "UEFI / Syslinux / GRUB2 GPT" }
        ]
      },
      {
        tag: "ÉTAPE 02 // SONDE LIVE v1.4 & CLI",
        title: "Vérification Live QEMU HVF & UEFI sans assistance",
        badge: "Plasma Wayland • TUI CLI corrigé",
        metrics: [
          { label: "HYPERVISEUR", val: "QEMU HVF (ARM64) & UEFI (x86)" },
          { label: "PRESET INIT", val: "00-twilight.preset Actif" },
          { label: "INSTALLEUR CLI", val: "stdin interactif validé" }
        ]
      },
      {
        tag: "ÉTAPE 03 // INSTALLATION DISQUE E2E",
        title: "Déploiement disque installer_core.py (pré-release)",
        badge: "664–670 paquets • 3x relances",
        metrics: [
          { label: "SYSTÈME FICHIERS", val: "Btrfs (@, @home) / ext4" },
          { label: "PACSTRAP", val: "ParallelDownloads=4 + Filtre" },
          { label: "CIBLE DISQUE", val: "Boot autonome 20 Gio OK" }
        ]
      },
      {
        tag: "ÉTAPE 04 // SOMMES SHA & PROPRETÉ",
        title: "Release v1.4 & vérification SHA256SUMS.txt",
        badge: "Sommes exactes vérifiées",
        metrics: [
          { label: "ISO X86_64", val: "1,818,918,912 o (< 2 Gio)" },
          { label: "IMAGES ARM64", val: "1.45 Gio ISO • 1.72 Gio QCOW2" },
          { label: "PROPRETÉ", val: "apply-twilight-branding corrigé" }
        ]
      }
    ]
  },

  apps: {
    office: [
      { name: "LibreOffice Fresh", pkg: "libreoffice-fresh", desc: { en: "Full-featured office suite (Writer, Calc, Impress)", tr: "Tam kapsamlı ofis paketi (Writer, Calc, Impress)", de: "Umfassende Office-Suite (Writer, Calc, Impress)", fr: "Suite bureautique complète (Writer, Calc, Impress)" } },
      { name: "Obsidian", pkg: "obsidian (x86_64)", desc: { en: "Markdown knowledge base and second brain", tr: "Markdown bilgi tabanı ve ikinci beyin uygulaması", de: "Markdown-Wissensdatenbank und zweites Gehirn", fr: "Base de connaissances Markdown et prise de notes" } },
      { name: "Okular", pkg: "okular", desc: { en: "Universal document and PDF viewer by KDE", tr: "KDE tarafından geliştirilen evrensel belge ve PDF görüntüleyici", de: "Universeller Dokument- und PDF-Betrachter von KDE", fr: "Visionneuse universelle de documents et PDF par KDE" } },
      { name: "VS Code (OSS)", pkg: "code (x86_64)", desc: { en: "Open-source code editor with extensions support", tr: "Eklenti destekli açık kaynak kod düzenleyici", de: "Open-Source-Code-Editor mit Erweiterungs-Support", fr: "Éditeur de code open source avec extensions" } },
      { name: "Thunderbird", pkg: "thunderbird", desc: { en: "Secure email, calendar, and address book client", tr: "Güvenli e-posta, takvim ve adres defteri istemcisi", de: "Sicherer E-Mail-, Kalender- und Adressbuch-Client", fr: "Client messagerie, calendrier et carnet d'adresses" } },
      { name: "Evince", pkg: "evince", desc: { en: "Fast, minimal document and PDF viewer", tr: "Hızlı ve sade belge/PDF görüntüleyici", de: "Schneller, schlanker Dokument- und PDF-Betrachter", fr: "Visionneuse PDF et documents rapide et minimaliste" } },
      { name: "Ghostwriter", pkg: "ghostwriter", desc: { en: "Distraction-free Markdown text editor", tr: "Odaklanmayı kolaylaştıran sade Markdown düzenleyici", de: "Ablenkungsfreier Markdown-Texteditor", fr: "Éditeur Markdown sans distraction" } },
      { name: "Calibre", pkg: "calibre", desc: { en: "Complete e-book library manager and reader", tr: "Kapsamlı e-kitap kütüphane yöneticisi ve okuyucusu", de: "Komplette E-Book-Verwaltung und Lesesoftware", fr: "Gestionnaire et liseuse complète d'e-books" } },
      { name: "gImageReader", pkg: "gimagereader-qt", desc: { en: "Graphical OCR tool for text extraction", tr: "Görsellerden metin ayıklamak için grafik OCR aracı", de: "Grafisches OCR-Werkzeug zur Texterkennung", fr: "Outil OCR graphique pour extraire le texte" } },
      { name: "Kate", pkg: "kate", desc: { en: "Advanced KDE text editor with syntax highlighting", tr: "Sözdizimi vurgulamalı gelişmiş KDE metin düzenleyici", de: "Leistungsstarker KDE-Texteditor mit Syntaxhervorhebung", fr: "Éditeur de texte KDE avancé avec coloration syntaxique" } },
      { name: "Joplin", pkg: "joplin (Flatpak)", desc: { en: "Encrypted note taking and to-do application", tr: "Şifreli not alma ve yapılacaklar listesi uygulaması", de: "Verschlüsselte Notiz- und Aufgaben-App", fr: "Application chiffrée de notes et tâches" } }
    ],
    media: [
      { name: "VLC Media Player", pkg: "vlc", desc: { en: "Plays virtually every video and audio codec", tr: "Neredeyse tüm video ve ses kodeklerini oynatır", de: "Spielt nahezu jedes Video- und Audioformat ab", fr: "Lit pratiquement tous les formats vidéo et audio" } },
      { name: "MPV Player", pkg: "mpv", desc: { en: "Minimalist, GPU-accelerated video player", tr: "Minimalist, GPU hızlandırmalı video oynatıcı", de: "Minimalistischer, GPU-beschleunigter Videoplayer", fr: "Lecteur vidéo minimaliste accéléré par GPU" } },
      { name: "OBS Studio", pkg: "obs-studio", desc: { en: "Live streaming and screen recording studio", tr: "Canlı yayın ve ekran kaydı stüdyosu", de: "Studio für Livestreaming und Bildschirmaufnahmen", fr: "Studio de streaming en direct et capture d'écran" } },
      { name: "GIMP", pkg: "gimp", desc: { en: "Advanced image retouching and photo editing", tr: "Gelişmiş görsel rötuş ve fotoğraf düzenleme aracı", de: "Professionelle Bildbearbeitung und Retusche", fr: "Retouche d'image et édition photo avancée" } },
      { name: "Krita", pkg: "krita", desc: { en: "Digital sketching and painting studio", tr: "Dijital çizim ve boyama stüdyosu", de: "Digitales Zeichen- und Malstudio", fr: "Studio de dessin et peinture numérique" } },
      { name: "Kdenlive", pkg: "kdenlive", desc: { en: "Multi-track non-linear video editor", tr: "Çok kanallı profesyonel video düzenleyici", de: "Mehrspur-Videoschnittprogramm", fr: "Montage vidéo multipiste non linéaire" } },
      { name: "Audacity", pkg: "audacity", desc: { en: "Audio editor and waveform recorder", tr: "Ses düzenleyici ve dalga formu kaydedici", de: "Audio-Editor und Mehrspur-Rekorder", fr: "Éditeur audio et enregistreur multipiste" } },
      { name: "Blender 3D", pkg: "blender", desc: { en: "3D modeling, rigging, simulation, and rendering", tr: "3B modelleme, animasyon, simülasyon ve render paketi", de: "3D-Modellierung, Simulation und Rendering", fr: "Modélisation 3D, simulation et rendu" } },
      { name: "Inkscape", pkg: "inkscape", desc: { en: "Professional vector graphics editor (SVG)", tr: "Profesyonel vektör grafik tasarım aracı (SVG)", de: "Professioneller Vektorgrafik-Editor (SVG)", fr: "Éditeur professionnel de graphismes vectoriels (SVG)" } },
      { name: "Gwenview", pkg: "gwenview", desc: { en: "Fast and easy-to-use KDE image viewer", tr: "Hızlı ve pratik KDE görsel görüntüleyici", de: "Schneller, benutzerfreundlicher KDE-Bildbetrachter", fr: "Visionneuse d'images KDE rapide et intuitive" } },
      { name: "Spotify", pkg: "spotify (Flatpak)", desc: { en: "Music streaming desktop player", tr: "Çevrimiçi müzik akışı masaüstü istemcisi", de: "Desktop-Client für Musikstreaming", fr: "Lecteur de streaming musical sur bureau" } }
    ],
    gaming: [
      { name: "Steam", pkg: "steam (x86_64 multilib)", desc: { en: "Digital gaming store with Proton compatibility", tr: "Proton uyumluluğuna sahip dijital oyun platformu", de: "Spieleplattform mit Proton-Unterstützung", fr: "Boutique de jeux avec compatibilité Proton" } },
      { name: "Lutris", pkg: "lutris", desc: { en: "Open gaming platform for GOG, Epic, and emulators", tr: "GOG, Epic ve emülatörler için açık oyun yöneticisi", de: "Offene Spieleplattform für GOG, Epic und Emulatoren", fr: "Plateforme de jeu ouverte pour GOG, Epic et émulateurs" } },
      { name: "Heroic Launcher", pkg: "heroic (Flatpak)", desc: { en: "Epic Games & GOG client for Linux", tr: "Linux için Epic Games ve GOG istemcisi", de: "Epic-Games- & GOG-Launcher für Linux", fr: "Lanceur Epic Games & GOG pour Linux" } },
      { name: "MangoHud", pkg: "mangohud (x86_64)", desc: { en: "Vulkan/OpenGL overlay for FPS, temps, and clocks", tr: "FPS, sıcaklık ve frekans göstergesi (Vulkan/OpenGL)", de: "Vulkan/OpenGL-Overlay für FPS, Temperaturen und Takte", fr: "Superposition Vulkan/OpenGL pour FPS et températures" } },
      { name: "GameMode", pkg: "gamemode", desc: { en: "Optimizes CPU and GPU telemetry during gaming", tr: "Oyun sırasında işlemci ve GPU performansını iyileştirir", de: "Optimiert CPU- und GPU-Leistung im Spielbetrieb", fr: "Optimise les performances CPU/GPU en jeu" } },
      { name: "Discord", pkg: "discord (x86_64)", desc: { en: "Voice, video, and text communication for gamers", tr: "Oyuncular için sesli, görüntülü ve yazılı iletişim", de: "Sprach-, Video- und Textchat für Gamer", fr: "Communication vocale, vidéo et texte pour joueurs" } },
      { name: "WINE", pkg: "wine (x86_64 multilib)", desc: { en: "Windows compatibility layer for native binaries", tr: "Windows uygulamalarını çalıştırmak için uyumluluk katmanı", de: "Kompatibilitätsschicht für Windows-Programme", fr: "Couche de compatibilité pour binaires Windows" } },
      { name: "RetroArch", pkg: "retroarch", desc: { en: "Multi-engine emulation frontend for retro games", tr: "Retro oyunlar için çoklu emülatör arayüzü", de: "Multi-Emulator-Frontend für Retro-Spiele", fr: "Interface multi-émulateurs pour jeux rétro" } },
      { name: "Protontricks", pkg: "protontricks (x86_64)", desc: { en: "Winetricks wrapper for Steam Play / Proton", tr: "Steam Play / Proton için Winetricks sarmalayıcısı", de: "Winetricks-Helfer für Steam Play / Proton", fr: "Outil Winetricks pour Steam Play / Proton" } },
      { name: "GOverlay", pkg: "goverlay (x86_64)", desc: { en: "Graphical interface to configure MangoHud overlays", tr: "MangoHud ayarları için grafik yapılandırma aracı", de: "Grafische Oberfläche zur MangoHud-Konfiguration", fr: "Interface graphique pour configurer MangoHud" } }
    ],
    web: [
      { name: "Mozilla Firefox", pkg: "firefox", desc: { en: "Fast, privacy-focused open web browser", tr: "Hızlı ve gizlilik odaklı açık kaynak web tarayıcı", de: "Schneller, datenschutzfreundlicher Webbrowser", fr: "Navigateur web ouvert rapide et respectueux de la vie privée" } },
      { name: "Chromium", pkg: "chromium", desc: { en: "Open-source browser engine behind Chrome", tr: "Chrome tabanındaki açık kaynak web tarayıcısı", de: "Quelloffener Webbrowser auf Chromium-Basis", fr: "Navigateur open source à la base de Chrome" } },
      { name: "qBittorrent", pkg: "qbittorrent", desc: { en: "Feature-rich, ad-free BitTorrent client", tr: "Zengin özellikli ve reklamsız BitTorrent istemcisi", de: "Funktionsreicher, werbefreier BitTorrent-Client", fr: "Client BitTorrent complet et sans publicité" } },
      { name: "Telegram Desktop", pkg: "telegram-desktop", desc: { en: "Fast and synced messaging application", tr: "Hızlı ve bulut eşitlemeli mesajlaşma uygulaması", de: "Schneller, synchronisierter Messenger", fr: "Messagerie rapide et synchronisée" } },
      { name: "Signal Desktop", pkg: "signal-desktop (x86_64)", desc: { en: "End-to-end encrypted desktop messaging", tr: "Uçtan uca şifreli masaüstü mesajlaşma", de: "Ende-zu-Ende-verschlüsselter Desktop-Messenger", fr: "Messagerie de bureau chiffrée de bout en bout" } },
      { name: "Element", pkg: "element-desktop", desc: { en: "Decentralized Matrix collaboration and chat", tr: "Merkeziyetsiz Matrix sohbet ve ekip iletişimi", de: "Dezentraler Matrix-Chat für Teams", fr: "Messagerie et collaboration décentralisées Matrix" } },
      { name: "FileZilla", pkg: "filezilla", desc: { en: "Cross-platform FTP, FTPS, and SFTP client", tr: "Çoklu platform FTP, FTPS ve SFTP dosya aktarım aracı", de: "Plattformübergreifender FTP-, FTPS- und SFTP-Client", fr: "Client FTP, FTPS et SFTP multiplateforme" } },
      { name: "uGet", pkg: "uget", desc: { en: "Multi-threaded download manager", tr: "Çok parçacıklı indirme yöneticisi", de: "Download-Manager mit Mehrfachverbindungen", fr: "Gestionnaire de téléchargement multi-flux" } }
    ],
    utilities: [
      { name: "Timeshift", pkg: "timeshift", desc: { en: "Automated Btrfs/rsync system restore snapshots", tr: "Otomatik Btrfs/rsync sistem geri yükleme anlık görüntüleri", de: "Automatische Btrfs/rsync-System-Snapshots", fr: "Instantanés système automatisés Btrfs/rsync" } },
      { name: "GParted", pkg: "gparted", desc: { en: "Graphical partition and disk management tool", tr: "Grafik disk bölümlendirme ve yönetim aracı", de: "Grafisches Werkzeug für Festplattenpartitionen", fr: "Outil graphique de gestion des partitions" } },
      { name: "KDE Partition Manager", pkg: "partitionmanager", desc: { en: "Native Qt disk partitioning utility", tr: "Yerel Qt tabanlı disk bölümleme aracı", de: "Natives Qt-Partitionierungsprogramm für KDE", fr: "Utilitaire Qt natif de partitionnement KDE" } },
      { name: "btop", pkg: "btop", desc: { en: "Modern terminal system & resource monitor", tr: "Modern terminal sistem ve kaynak izleyicisi", de: "Moderner System- und Ressourcenmonitor fürs Terminal", fr: "Moniteur système et ressources moderne en terminal" } },
      { name: "htop", pkg: "htop", desc: { en: "Classic interactive process viewer", tr: "Klasik etkileşimli işlem izleyicisi", de: "Klassischer interaktiver Prozessbetrachter", fr: "Moniteur interactif classique de processus" } },
      { name: "Fastfetch", pkg: "fastfetch", desc: { en: "Fast system info banner with Twilight logo", tr: "Twilight logolu hızlı sistem bilgisi afişi", de: "Schnelle Systeminfo-Anzeige mit Twilight-Logo", fr: "Outil rapide d'infos système avec logo Twilight" } },
      { name: "Spectacle", pkg: "spectacle", desc: { en: "Native KDE Plasma screenshot and recording utility", tr: "Yerel KDE Plasma ekran görüntüsü ve kayıt aracı", de: "KDE-Werkzeug für Screenshots und Bildschirmvideos", fr: "Utilitaire KDE de capture d'écran et d'enregistrement" } },
      { name: "Flameshot", pkg: "flameshot", desc: { en: "Screenshot and annotation tool", tr: "Çizim ve açıklama destekli ekran yakalama aracı", de: "Screenshot-Programm mit Anmerkungswerkzeugen", fr: "Capture d'écran et annotation rapide" } },
      { name: "Baobab", pkg: "baobab", desc: { en: "Visual disk usage analyzer", tr: "Görsel disk kullanım analizcisi", de: "Grafischer Speicherplatz-Analysator", fr: "Analyseur visuel d'utilisation du disque" } },
      { name: "BleachBit", pkg: "bleachbit", desc: { en: "Disk space cleaner and privacy utility", tr: "Disk temizleme ve gizlilik koruma aracı", de: "Systembereinigung und Datenschutz-Werkzeug", fr: "Nettoyeur d'espace disque et vie privée" } }
    ]
  },

  guides: {
    en: {
      dd: {
        title: "Write Bootable USB with dd (Linux & macOS)",
        subtitle: "Recommended zero-dependency method for flashing twilight-os-v1.4-x86.iso directly to any 4 GiB+ USB drive.",
        steps: [
          "Verify your ISO SHA-256 checksum matches 4dd2b5b1...437714.",
          "Identify your USB device cleanly (e.g. /dev/sdb on Linux or /dev/disk4 on macOS) and unmount every partition on it.",
          "Flash the ISO block-for-block and sync buffers before unplugging."
        ],
        blocks: [
          { label: "Linux (replace /dev/sdX with your USB disk)", cmd: "sudo dd bs=4M if=twilight-os-v1.4-x86.iso of=/dev/sdX status=progress oflag=sync" },
          { label: "macOS (replace diskN with your external USB identifier)", cmd: "diskutil unmountDisk /dev/diskN && sudo dd bs=4m if=twilight-os-v1.4-x86.iso of=/dev/rdiskN status=progress" }
        ],
        note: "Double-check your target disk letter/number with lsblk (Linux) or diskutil list external (macOS) before running dd."
      },
      ventoy: {
        title: "Drag-and-Drop Multi-Boot with Ventoy",
        subtitle: "Ideal when you want one USB drive holding multiple bootable ISOs in both UEFI and Legacy BIOS mode.",
        steps: [
          "Format your USB stick once using Ventoy (GPT partition style recommended for UEFI + BIOS compatibility).",
          "Download twilight-os-v1.4-x86.iso (1.69 GiB) and verify SHA-256.",
          "Copy twilight-os-v1.4-x86.iso directly onto the Ventoy data partition — no extraction or splitting needed.",
          "Reboot, open your motherboard boot menu (F11 / F12 / Del), select Ventoy, and choose Normal Boot (or GRUB2 mode if prompted)."
        ],
        blocks: [{ label: "Verify checksum on the copied Ventoy ISO", cmd: "sha256sum /mnt/Ventoy/twilight-os-v1.4-x86.iso" }],
        note: "If booting on strict UEFI hardware with Secure Boot enabled, disable Secure Boot in BIOS firmware first."
      },
      rufus: {
        title: "Create Live USB on Windows with Rufus",
        subtitle: "Fast Windows flashing for both UEFI GPT systems and older Legacy MBR PCs.",
        steps: [
          "Open Rufus and plug in your 4 GiB+ USB flash drive.",
          "Click SELECT and pick twilight-os-v1.4-x86.iso.",
          "Leave Partition scheme on GPT (or select MBR for older Legacy BIOS-only machines).",
          "Click START — when Rufus asks between ISO Image mode and DD Image mode, choose DD Image mode for clean Archiso compatibility."
        ],
        blocks: [{ label: "Verify SHA-256 in Windows PowerShell before flashing", cmd: "Get-FileHash .\\twilight-os-v1.4-x86.iso -Algorithm SHA256" }],
        note: "Rufus DD Image mode ensures identical raw partition/EFI layout matching Linux dd."
      },
      utm: {
        title: "Run Native ARM64 on Apple Silicon with UTM",
        subtitle: "Run Twilight OS at near-native hypervisor speed on M1 / M2 / M3 / M4 Macs.",
        steps: [
          "Download twilight-os-v1.4-arm.qcow2 (instant desktop boot) or twilight-os-v1.4-arm.iso (live installer).",
          "Open UTM -> '+' -> Virtualize -> Linux.",
          "Allocate at least 4096 MiB RAM and 4 CPU cores, enable VirtIO-GPU display (QEMU ARM64 backend), and attach the QCOW2 disk or ISO.",
          "For QCOW2, set the disk interface to VirtIO; live session auto-logs into liveuser with passwordless sudo."
        ],
        blocks: [{ label: "Verify ARM64 QCOW2 hash on macOS", cmd: "shasum -a 256 ~/Downloads/twilight-os-v1.4-arm.qcow2" }],
        note: "Need a fresh disk install inside UTM? Boot twilight-os-v1.4-arm.iso alongside a blank 25 GiB VirtIO disk and run twilight-installer-gui or sudo twilight-installer-cli."
      },
      qemu: {
        title: "Boot Directly via QEMU CLI (UEFI)",
        subtitle: "Tested commands for x86_64 OVMF UEFI and ARM64 EDK2 UEFI (with HVF hardware acceleration on Apple Silicon).",
        steps: [
          "Create a 20+ GiB blank target disk with qemu-img create if testing the installer from an ISO.",
          "Copy a writable UEFI NVRAM variables file (edk2-*-vars.fd) before booting.",
          "Serial output on both ISOs supports -serial stdio for headless or CLI installs."
        ],
        blocks: [
          { label: "ARM64 QCOW2 on Apple Silicon (macOS Homebrew QEMU + HVF)", cmd: "cp /opt/homebrew/share/qemu/edk2-arm-vars.fd ./arm-vars.fd && qemu-system-aarch64 -machine virt,accel=hvf -cpu host -smp 4 -m 4096 -drive if=pflash,format=raw,readonly=on,file=/opt/homebrew/share/qemu/edk2-aarch64-code.fd -drive if=pflash,format=raw,file=./arm-vars.fd -device virtio-gpu-pci -drive if=none,id=hd0,file=twilight-os-v1.4-arm.qcow2,format=qcow2 -device virtio-blk-pci,drive=hd0 -netdev user,id=net0 -device virtio-net-pci,netdev=net0" },
          { label: "x86_64 Live ISO (Linux KVM or macOS QEMU UEFI)", cmd: "qemu-img create -f qcow2 twilight-disk.qcow2 25G && qemu-system-x86_64 -machine q35 -cpu max -smp 4 -m 4096 -drive if=pflash,format=raw,readonly=on,file=/usr/share/edk2/x64/OVMF_CODE.4m.fd -device virtio-vga -cdrom twilight-os-v1.4-x86.iso -drive file=twilight-disk.qcow2,if=virtio,format=qcow2 -netdev user,id=net0 -device virtio-net-pci,netdev=net0" }
        ],
        note: "On Linux QEMU replace OVMF path if needed (e.g. /usr/share/OVMF/OVMF_CODE.fd); on Apple Silicon macOS use /opt/homebrew/share/qemu/edk2-x86_64-code.fd."
      }
    },
    tr: {
      dd: {
        title: "dd ile Önyüklenebilir USB Yazdır (Linux ve macOS)",
        subtitle: "twilight-os-v1.4-x86.iso dosyasını doğrudan 4 GiB+ USB belleğe yazdırmanın en güvenilir yolu.",
        steps: [
          "ISO dosyanızın SHA-256 özetinin 4dd2b5b1...437714 ile eşleştiğini doğrulayın.",
          "USB aygıtınızı belirleyin (ör. Linux'ta /dev/sdb, macOS'ta /dev/disk4) ve bölümlerin bağını kaldırın.",
          "Kalıbı blok blok yazdırın ve belleği çıkarmadan önce önbelleği diske eşitleyin."
        ],
        blocks: [
          { label: "Linux (/dev/sdX kısmını USB diskinizle değiştirin)", cmd: "sudo dd bs=4M if=twilight-os-v1.4-x86.iso of=/dev/sdX status=progress oflag=sync" },
          { label: "macOS (diskN kısmını harici USB numarasıyla değiştirin)", cmd: "diskutil unmountDisk /dev/diskN && sudo dd bs=4m if=twilight-os-v1.4-x86.iso of=/dev/rdiskN status=progress" }
        ],
        note: "dd komutunu çalıştırmadan önce hedef disk adını lsblk (Linux) veya diskutil list external (macOS) ile kontrol edin."
      },
      ventoy: {
        title: "Ventoy ile Sürükle-Bırak Çoklu Önyükleme",
        subtitle: "Tek USB bellek içinde UEFI ve Legacy BIOS uyumlu birden fazla ISO taşımak için idealdir.",
        steps: [
          "USB belleğinizi Ventoy ile biçimlendirin (UEFI + BIOS için GPT önerilir).",
          "twilight-os-v1.4-x86.iso (1.69 GiB) dosyasını indirip SHA-256 kontrolü yapın.",
          "ISO dosyasını doğrudan Ventoy veri bölümüne kopyalayın — arşiv açma gerekmez.",
          "Bilgisayarı başlatıp önyükleme menüsünden (F11 / F12 / Del) Ventoy -> Normal Boot seçin."
        ],
        blocks: [{ label: "Ventoy üzerine kopyalanan ISO özetini doğrula", cmd: "sha256sum /mnt/Ventoy/twilight-os-v1.4-x86.iso" }],
        note: "Secure Boot açık UEFI sistemlerde önyükleme yapmadan önce BIOS ayarlarından Secure Boot seçeneğini kapatın."
      },
      rufus: {
        title: "Windows'ta Rufus ile Canlı USB Hazırlama",
        subtitle: "UEFI GPT ve eski Legacy MBR bilgisayarlar için hızlı Windows yazımı.",
        steps: [
          "Rufus'u açın ve en az 4 GiB boyutunda USB bellek takın.",
          "SEÇ düğmesiyle twilight-os-v1.4-x86.iso dosyasını gösterin.",
          "Bölüm düzenini GPT bırakın (yalnızca Legacy BIOS makineler için MBR seçin).",
          "BAŞLAT dediğinizde Rufus sorarsa tam Archiso uyumu için DD Yansıma modunu seçin."
        ],
        blocks: [{ label: "Yazdırmadan önce Windows PowerShell ile SHA-256 kontrolü", cmd: "Get-FileHash .\\twilight-os-v1.4-x86.iso -Algorithm SHA256" }],
        note: "Rufus DD Yansıma modu, Linux dd komutuyla birebir aynı ham EFI yapısını üretir."
      },
      utm: {
        title: "UTM ile Apple Silicon Üzerinde Yerel ARM64",
        subtitle: "M1 / M2 / M3 / M4 Mac bilgisayarlarda donanım hızlandırmalı Twilight OS çalıştırın.",
        steps: [
          "twilight-os-v1.4-arm.qcow2 (hazır kurulu) veya twilight-os-v1.4-arm.iso (canlı kurucu) indirin.",
          "UTM -> '+' -> Virtualize -> Linux adımlarını seçin.",
          "En az 4096 MiB RAM, 4 vCPU, VirtIO-GPU ekran ve QCOW2/ISO sürücüsünü ekleyin.",
          "QCOW2 için disk arayüzünü VirtIO yapın; canlı oturum şifresiz sudo yetkili liveuser ile açılır."
        ],
        blocks: [{ label: "macOS'ta ARM64 QCOW2 doğrulaması", cmd: "shasum -a 256 ~/Downloads/twilight-os-v1.4-arm.qcow2" }],
        note: "UTM içinde sıfırdan kurulum denemek isterseniz twilight-os-v1.4-arm.iso ile 25 GiB boş VirtIO disk bağlayıp twilight-installer-gui veya sudo twilight-installer-cli çalıştırın."
      },
      qemu: {
        title: "QEMU CLI ile Doğrudan UEFI Başlatma",
        subtitle: "x86_64 OVMF UEFI ve ARM64 EDK2 UEFI (Apple Silicon HVF hızlandırmalı) test komutları.",
        steps: [
          "ISO üzerinden kurulum denemek için qemu-img create ile 20+ GiB boş disk oluşturun.",
          "Başlatmadan önce yazılabilir bir UEFI NVRAM dosyası (edk2-*-vars.fd) kopyalayın.",
          "Her iki ISO da CLI kurulumlar için -serial stdio seri konsol çıktısını destekler."
        ],
        blocks: [
          { label: "Apple Silicon'da ARM64 QCOW2 (macOS Homebrew QEMU + HVF)", cmd: "cp /opt/homebrew/share/qemu/edk2-arm-vars.fd ./arm-vars.fd && qemu-system-aarch64 -machine virt,accel=hvf -cpu host -smp 4 -m 4096 -drive if=pflash,format=raw,readonly=on,file=/opt/homebrew/share/qemu/edk2-aarch64-code.fd -drive if=pflash,format=raw,file=./arm-vars.fd -device virtio-gpu-pci -drive if=none,id=hd0,file=twilight-os-v1.4-arm.qcow2,format=qcow2 -device virtio-blk-pci,drive=hd0 -netdev user,id=net0 -device virtio-net-pci,netdev=net0" },
          { label: "x86_64 Canlı ISO (Linux KVM veya macOS QEMU UEFI)", cmd: "qemu-img create -f qcow2 twilight-disk.qcow2 25G && qemu-system-x86_64 -machine q35 -cpu max -smp 4 -m 4096 -drive if=pflash,format=raw,readonly=on,file=/usr/share/edk2/x64/OVMF_CODE.4m.fd -device virtio-vga -cdrom twilight-os-v1.4-x86.iso -drive file=twilight-disk.qcow2,if=virtio,format=qcow2 -netdev user,id=net0 -device virtio-net-pci,netdev=net0" }
        ],
        note: "Linux'ta OVMF dosya yolu dağıtıma göre değişebilir; Apple Silicon macOS'ta /opt/homebrew/share/qemu/edk2-x86_64-code.fd kullanın."
      }
    },
    de: {
      dd: {
        title: "Bootfähigen USB-Stick mit dd schreiben (Linux & macOS)",
        subtitle: "Empfohlene Methode ohne Zusatztools für twilight-os-v1.4-x86.iso auf 4 GiB+ USB-Sticks.",
        steps: [
          "Prüfen Sie, ob Ihre SHA-256-Summe mit 4dd2b5b1...437714 übereinstimmt.",
          "Ermitteln Sie Ihr USB-Gerät exakt (z. B. /dev/sdb unter Linux oder /dev/disk4 unter macOS) und hängen Sie Partitionen aus.",
          "Schreiben Sie das Image blockweise und synchronisieren Sie die Puffer vor dem Abziehen."
        ],
        blocks: [
          { label: "Linux (/dev/sdX durch Ihr USB-Gerät ersetzen)", cmd: "sudo dd bs=4M if=twilight-os-v1.4-x86.iso of=/dev/sdX status=progress oflag=sync" },
          { label: "macOS (diskN durch Ihre externe USB-Disk ersetzen)", cmd: "diskutil unmountDisk /dev/diskN && sudo dd bs=4m if=twilight-os-v1.4-x86.iso of=/dev/rdiskN status=progress" }
        ],
        note: "Kontrollieren Sie den Gerätenamen vorher unbedingt mit lsblk (Linux) bzw. diskutil list external (macOS)."
      },
      ventoy: {
        title: "Drag-and-Drop Multi-Boot mit Ventoy",
        subtitle: "Ideal für mehrere bootfähige ISOs auf einem USB-Stick im UEFI- und Legacy-BIOS-Modus.",
        steps: [
          "Bereiten Sie den Stick einmalig mit Ventoy vor (GPT für UEFI + BIOS empfohlen).",
          "Laden Sie twilight-os-v1.4-x86.iso (1.69 GiB) und prüfen Sie die SHA-256-Summe.",
          "Kopieren Sie die ISO direkt auf die Ventoy-Datenpartition — ohne Entpacken.",
          "Starten Sie über das Bootmenü (F11 / F12 / Entf) -> Ventoy -> Normal Boot."
        ],
        blocks: [{ label: "Prüfsumme der kopierten Ventoy-ISO testen", cmd: "sha256sum /mnt/Ventoy/twilight-os-v1.4-x86.iso" }],
        note: "Deaktivieren Sie bei strenger UEFI-Hardware ggf. Secure Boot im BIOS."
      },
      rufus: {
        title: "Live-USB unter Windows mit Rufus erstellen",
        subtitle: "Schnelles Schreiben unter Windows für UEFI-GPT und ältere Legacy-MBR-Rechner.",
        steps: [
          "Öffnen Sie Rufus mit einem eingesteckten 4 GiB+ USB-Stick.",
          "Wählen Sie über AUSWÄHLEN die Datei twilight-os-v1.4-x86.iso.",
          "Belassen Sie das Schema auf GPT (oder MBR für reine Legacy-BIOS-PCs).",
          "Wählen Sie nach Klick auf START bei Nachfrage den DD-Abbildmodus für volle Archiso-Kompatibilität."
        ],
        blocks: [{ label: "SHA-256 vorab in Windows PowerShell prüfen", cmd: "Get-FileHash .\\twilight-os-v1.4-x86.iso -Algorithm SHA256" }],
        note: "Der DD-Abbildmodus von Rufus entspricht exakt der Partitionierung von dd unter Linux."
      },
      utm: {
        title: "Natives ARM64 auf Apple Silicon mit UTM",
        subtitle: "Twilight OS mit Hypervisor-Speed auf M1 / M2 / M3 / M4 Macs ausführen.",
        steps: [
          "Laden Sie twilight-os-v1.4-arm.qcow2 oder twilight-os-v1.4-arm.iso.",
          "In UTM '+' -> Virtualisieren -> Linux wählen.",
          "Mindestens 4096 MiB RAM, 4 Kerne, VirtIO-GPU sowie QCOW2 oder ISO zuweisen.",
          "Für QCOW2 Schnittstelle auf VirtIO setzen; liveuser meldet sich automatisch mit passwortlosem sudo an."
        ],
        blocks: [{ label: "ARM64-QCOW2-Prüfsumme unter macOS prüfen", cmd: "shasum -a 256 ~/Downloads/twilight-os-v1.4-arm.qcow2" }],
        note: "Für eine Neuinstallation in UTM starten Sie twilight-os-v1.4-arm.iso samt einer leeren 25-GiB-VirtIO-Disk."
      },
      qemu: {
        title: "Direktstart per QEMU CLI (UEFI)",
        subtitle: "Getestete Aufrufe für x86_64 OVMF UEFI sowie ARM64 EDK2 UEFI (HVF auf Apple Silicon).",
        steps: [
          "Für ISO-Tests vorab mit qemu-img create eine leere 20+ GiB Disk anlegen.",
          "Beschreibbare UEFI-NVRAM-Datei (edk2-*-vars.fd) kopieren.",
          "Beide ISOs unterstützen -serial stdio für Headless- oder CLI-Installationen."
        ],
        blocks: [
          { label: "ARM64 QCOW2 auf Apple Silicon (macOS Homebrew QEMU + HVF)", cmd: "cp /opt/homebrew/share/qemu/edk2-arm-vars.fd ./arm-vars.fd && qemu-system-aarch64 -machine virt,accel=hvf -cpu host -smp 4 -m 4096 -drive if=pflash,format=raw,readonly=on,file=/opt/homebrew/share/qemu/edk2-aarch64-code.fd -drive if=pflash,format=raw,file=./arm-vars.fd -device virtio-gpu-pci -drive if=none,id=hd0,file=twilight-os-v1.4-arm.qcow2,format=qcow2 -device virtio-blk-pci,drive=hd0 -netdev user,id=net0 -device virtio-net-pci,netdev=net0" },
          { label: "x86_64 Live-ISO (Linux KVM oder macOS QEMU UEFI)", cmd: "qemu-img create -f qcow2 twilight-disk.qcow2 25G && qemu-system-x86_64 -machine q35 -cpu max -smp 4 -m 4096 -drive if=pflash,format=raw,readonly=on,file=/usr/share/edk2/x64/OVMF_CODE.4m.fd -device virtio-vga -cdrom twilight-os-v1.4-x86.iso -drive file=twilight-disk.qcow2,if=virtio,format=qcow2 -netdev user,id=net0 -device virtio-net-pci,netdev=net0" }
        ],
        note: "Passen Sie unter Linux ggf. den OVMF-Pfad an; auf Apple Silicon macOS liegt OVMF unter /opt/homebrew/share/qemu/edk2-x86_64-code.fd."
      }
    },
    fr: {
      dd: {
        title: "Créer une clé USB amorçable avec dd (Linux & macOS)",
        subtitle: "Méthode recommandée sans outil tiers pour écrire twilight-os-v1.4-x86.iso sur une clé USB 4 Gio+.",
        steps: [
          "Vérifiez que la somme SHA-256 correspond à 4dd2b5b1...437714.",
          "Identifiez exactement votre clé USB (/dev/sdb sous Linux ou /dev/disk4 sous macOS) et démontez ses partitions.",
          "Écrivez bloc par bloc puis synchronisez avant de débrancher."
        ],
        blocks: [
          { label: "Linux (remplacez /dev/sdX par votre clé USB)", cmd: "sudo dd bs=4M if=twilight-os-v1.4-x86.iso of=/dev/sdX status=progress oflag=sync" },
          { label: "macOS (remplacez diskN par votre disque externe)", cmd: "diskutil unmountDisk /dev/diskN && sudo dd bs=4m if=twilight-os-v1.4-x86.iso of=/dev/rdiskN status=progress" }
        ],
        note: "Contrôlez toujours le disque cible avec lsblk (Linux) ou diskutil list external (macOS) avant d'exécuter dd."
      },
      ventoy: {
        title: "Multi-amorçage par glisser-déposer avec Ventoy",
        subtitle: "Idéal pour réunir plusieurs ISO sur une clé USB en mode UEFI et BIOS hérité.",
        steps: [
          "Formatez votre clé avec Ventoy (schéma GPT conseillé).",
          "Téléchargez twilight-os-v1.4-x86.iso (1.69 Gio) et contrôlez le SHA-256.",
          "Copiez directement twilight-os-v1.4-x86.iso sur la partition Ventoy sans extraction.",
          "Redémarrez, ouvrez le menu de démarrage (F11 / F12 / Suppr) et choisissez Ventoy -> Normal Boot."
        ],
        blocks: [{ label: "Vérifier l'ISO copiée sur Ventoy", cmd: "sha256sum /mnt/Ventoy/twilight-os-v1.4-x86.iso" }],
        note: "Sur matériel UEFI strict, désactivez Secure Boot dans le micrologiciel."
      },
      rufus: {
        title: "Créer une clé Live USB sous Windows avec Rufus",
        subtitle: "Flash rapide sous Windows pour systèmes UEFI GPT et anciens PC BIOS MBR.",
        steps: [
          "Ouvrez Rufus avec une clé USB de 4 Gio ou plus.",
          "Sélectionnez twilight-os-v1.4-x86.iso.",
          "Laissez GPT (ou MBR pour anciens PC BIOS uniquement).",
          "Cliquez sur DÉMARRER et choisissez le mode Image DD lorsque Rufus le propose."
        ],
        blocks: [{ label: "Vérifier le SHA-256 dans Windows PowerShell", cmd: "Get-FileHash .\\twilight-os-v1.4-x86.iso -Algorithm SHA256" }],
        note: "Le mode Image DD de Rufus garantit un schéma de partitions identique à dd sous Linux."
      },
      utm: {
        title: "Exécuter ARM64 natif sur Apple Silicon avec UTM",
        subtitle: "Profitez de Twilight OS à vitesse quasi native sur Mac M1 / M2 / M3 / M4.",
        steps: [
          "Téléchargez twilight-os-v1.4-arm.qcow2 ou twilight-os-v1.4-arm.iso.",
          "Dans UTM, cliquez sur '+' -> Virtualiser -> Linux.",
          "Allouez au moins 4096 Mio RAM, 4 vCPU, VirtIO-GPU et attachez le disque ou l'ISO.",
          "Pour QCOW2, réglez l'interface disque sur VirtIO ; la session ouvre liveuser avec sudo sans mot de passe."
        ],
        blocks: [{ label: "Vérifier l'empreinte QCOW2 ARM64 sur macOS", cmd: "shasum -a 256 ~/Downloads/twilight-os-v1.4-arm.qcow2" }],
        note: "Pour tester une installation complète dans UTM, démarrez twilight-os-v1.4-arm.iso avec un disque VirtIO vierge de 25 Gio."
      },
      qemu: {
        title: "Lancer directement via QEMU CLI (UEFI)",
        subtitle: "Commandes vérifiées pour x86_64 OVMF UEFI et ARM64 EDK2 UEFI (accélération HVF sur Apple Silicon).",
        steps: [
          "Créez un disque cible de 20+ Gio via qemu-img create pour installer depuis l'ISO.",
          "Copiez un fichier NVRAM UEFI inscriptible (edk2-*-vars.fd) avant lancement.",
          "Les deux ISO prennent en charge -serial stdio pour les installations CLI."
        ],
        blocks: [
          { label: "ARM64 QCOW2 sur Apple Silicon (macOS Homebrew QEMU + HVF)", cmd: "cp /opt/homebrew/share/qemu/edk2-arm-vars.fd ./arm-vars.fd && qemu-system-aarch64 -machine virt,accel=hvf -cpu host -smp 4 -m 4096 -drive if=pflash,format=raw,readonly=on,file=/opt/homebrew/share/qemu/edk2-aarch64-code.fd -drive if=pflash,format=raw,file=./arm-vars.fd -device virtio-gpu-pci -drive if=none,id=hd0,file=twilight-os-v1.4-arm.qcow2,format=qcow2 -device virtio-blk-pci,drive=hd0 -netdev user,id=net0 -device virtio-net-pci,netdev=net0" },
          { label: "ISO Live x86_64 (Linux KVM ou macOS QEMU UEFI)", cmd: "qemu-img create -f qcow2 twilight-disk.qcow2 25G && qemu-system-x86_64 -machine q35 -cpu max -smp 4 -m 4096 -drive if=pflash,format=raw,readonly=on,file=/usr/share/edk2/x64/OVMF_CODE.4m.fd -device virtio-vga -cdrom twilight-os-v1.4-x86.iso -drive file=twilight-disk.qcow2,if=virtio,format=qcow2 -netdev user,id=net0 -device virtio-net-pci,netdev=net0" }
        ],
        note: "Sous Linux adaptez le chemin OVMF si besoin ; sous macOS Apple Silicon utilisez /opt/homebrew/share/qemu/edk2-x86_64-code.fd."
      }
    }
  }
};
