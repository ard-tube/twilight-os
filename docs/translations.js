"use strict";

window.TWILIGHT_I18N = {
    meta: {
        en: {
            title: "Twilight OS v1.3 — Rolling Arch Linux with KDE Plasma 6",
            desc: "Twilight OS is a modern Arch Linux distribution featuring KDE Plasma 6 (Wayland), unified Qt6 GUI and terminal CLI installers, ZRAM, Btrfs/ext4, UEFI & Legacy BIOS support, and native x86_64 + ARM64 builds."
        },
        tr: {
            title: "Twilight OS v1.3 — KDE Plasma 6 ile Akıcı Arch Linux",
            desc: "Twilight OS; KDE Plasma 6 (Wayland), birleşik Qt6 grafik ve terminal CLI kurucuları, ZRAM, Btrfs/ext4, UEFI ve Legacy BIOS desteği ile x86_64 + ARM64 mimarilerini sunan modern bir Arch Linux dağıtımıdır."
        },
        de: {
            title: "Twilight OS v1.3 — Rolling Arch Linux mit KDE Plasma 6",
            desc: "Twilight OS ist eine moderne Arch-Linux-Distribution mit KDE Plasma 6 (Wayland), einheitlichem Qt6-GUI- und CLI-Installer, ZRAM, Btrfs/ext4, UEFI- & Legacy-BIOS-Unterstützung sowie nativen x86_64- und ARM64-Builds."
        },
        fr: {
            title: "Twilight OS v1.3 — Arch Linux Rolling avec KDE Plasma 6",
            desc: "Twilight OS est une distribution Arch Linux moderne avec KDE Plasma 6 (Wayland), installeurs unifiés Qt6 GUI et CLI, ZRAM, Btrfs/ext4, prise en charge UEFI et BIOS hérité, et images natives x86_64 + ARM64."
        }
    },

    ui: {
        en: {
            navHighlights: "Highlights",
            navApps: "50 Apps",
            navSpecs: "Specs",
            navChecksums: "Checksums",
            navGuide: "Install Guide",
            navDownload: "Download v1.3",

            heroEyebrow: "Release v1.3 Verified • Arch Rolling Core • KDE Plasma 6 Wayland",
            heroTitleLine1: "Pure Arch Speed.",
            heroTitleLine2: "Built for Modern Hardware.",
            heroSubtitle: "A focused rolling-release Linux distribution powered by KDE Plasma 6 on Wayland, unified Qt6 GUI &amp; terminal TUI installers, ZRAM compression, Btrfs/ext4 provisioning, and full <code>x86_64</code> &amp; <code>ARM64</code> parity under 2&nbsp;GiB.",

            archX86Title: "x86_64 PC & VM",
            archX86Sub: "Intel / AMD • UEFI & Legacy BIOS",
            archArmTitle: "ARM64 / Apple Silicon",
            archArmSub: "M1–M4 UTM / QEMU • AArch64 UEFI",

            btnHeroX86: "Download x86_64 ISO (1.69 GiB)",
            btnHeroNotes: "Release v1.3 Notes",
            btnHeroArmQcow: "Download ARM64 QCOW2 (1.75 GiB)",
            btnHeroArmIso: "Download ARM64 ISO (1.46 GiB)",

            copyBtn: "Copy",
            copyHashBtn: "Copy Hash",
            copiedBtn: "Copied ✓",
            copiedToast: "Copied to clipboard",
            copyFallbackToast: "Copy unavailable — select text manually",
            bytesUnit: "bytes",
            under2Gib: "< 2 GiB",

            statReleaseLabel: "Release",
            statReleaseVerified: "Verified",
            statCiLabel: "CI Builds",
            statCiPassing: "✓ x86_64 & ARM64 Passing",
            statCiBuilding: "⏳ Building Release...",
            statSingleLabel: "Single File",
            statSingleVal: "All Assets < 2 GiB",
            statInstallersLabel: "Installers",
            statInstallersVal: "Qt6 GUI + TUI CLI",

            showcaseBadge: "5K Artwork • CC0 Public Domain",
            showcaseTitle: "Twilight Horizon Desktop & Greeter Theme",
            showcaseDesc: "Unified look across KDE Plasma 6 Wayland, lock screen, SDDM login greeter, and terminal banners. Artwork base by <strong>xyproto</strong> (<a href=\"https://creativecommons.org/publicdomain/zero/1.0/\" target=\"_blank\" rel=\"noopener\">CC0 1.0</a>).",
            termPrompt: "Need terminal setup over serial or SSH?",

            featuresKicker: "Architecture & Engineering",
            featuresTitle: "Technical Highlights",
            featuresSubtitle: "Every layer from bootloader to desktop session is tuned for predictable booting, clean hardware bring-up, and reliable disk installs.",
            f1Title: "Arch Linux Rolling Core",
            f1Desc: "Built on upstream Arch Linux (<code>x86_64</code>) and Arch Linux ARM (<code>aarch64</code>) with <code>ParallelDownloads = 4</code>, Pacman official repos, and Flatpak support.",
            f2Title: "KDE Plasma 6 on Wayland",
            f2Desc: "KWin Wayland session with SDDM greeter, PipeWire/WirePlumber low-latency audio, fractional scaling, and Twilight Horizon visual defaults.",
            f3Title: "Unified GUI & CLI Installer",
            f3Desc: "Both the Qt6 wizard (<code>twilight-installer-gui</code>) and terminal setup assistant (<code>twilight-installer-cli</code>) share the verified <code>installer_core</code> engine with retry handling.",
            f4Title: "ZRAM + Btrfs or ext4",
            f4Desc: "Guided target partitioning supporting Btrfs subvolumes (<code>@</code>, <code>@home</code>, <code>@var_log</code>) or <code>ext4</code>, paired with automatic ZRAM swap (<code>zstd</code> / <code>lzo-rle</code>).",
            f5Title: "UEFI & Legacy BIOS Support",
            f5Desc: "Boots cleanly on modern GPT UEFI hardware (<code>systemd-boot</code> / <code>GRUB2</code>), Legacy MBR BIOS PCs (<code>Syslinux</code> + <code>GRUB2</code>), and includes Safe Graphics (<code>nomodeset</code>).",
            f6Title: "x86_64 & ARM64 Parity",
            f6Desc: "Unified systemd service presets (<code>NetworkManager</code> active, no dual network daemon conflicts), Mesa &amp; <code>nvidia-open</code> (x86_64), plus native ARM64 Live ISO &amp; QCOW2.",

            appsKicker: "Optional Software Packs",
            appsTitle: "50 Curated Applications",
            appsSubtitle: "Select entire productivity, creative, gaming, web, or utility suites inside the installer. Cross-architecture package availability is pre-checked before installation.",
            tabOffice: "📝 Office & Dev",
            tabMedia: "🎨 Media & Creative",
            tabGaming: "🎮 Gaming",
            tabWeb: "🌐 Web & Chat",
            tabUtilities: "🛠️ Utilities",
            appsSearchPlaceholder: "Filter 50 curated apps...",
            appsEmpty: "No matching curated applications found for",

            specsKicker: "Hardware & Virtualization",
            specsTitle: "System Requirements",
            specsSubtitle: "Lightweight enough for modest VMs and laptops, yet ready for modern workstations and Apple Silicon hypervisors.",
            specMinBadge: "Minimum Baseline",
            specMinTitle: "Live Session & Light Usage",
            specArchLabel: "Architecture",
            specMinArchVal: "64-bit x86_64 or ARM64 (aarch64)",
            specCpuLabel: "CPU",
            specMinCpuVal: "2 cores (2.0 GHz+)",
            specMemLabel: "Memory",
            specMinMemVal: "4 GiB RAM (plus ZRAM swap)",
            specDiskLabel: "Storage",
            specMinDiskVal: "20 GiB disk (4 GiB USB for live ISO)",
            specFirmwareLabel: "Firmware",
            specMinFirmwareVal: "UEFI 64-bit or x86_64 Legacy BIOS",
            specNetLabel: "Network",
            specMinNetVal: "Ethernet or Wi-Fi (needed for Pacstrap install)",

            specRecBadge: "Recommended",
            specRecTitle: "Daily Desktop & Full Suites",
            specRecArchVal: "x86_64 PC / Laptop or Apple Silicon VM",
            specRecCpuVal: "4+ cores / vCPUs",
            specRecMemVal: "8 GiB+ RAM",
            specRecDiskVal: "40 GiB+ NVMe / SSD (Btrfs or ext4)",
            specGpuLabel: "Graphics",
            specRecGpuVal: "AMD / Intel Mesa, NVIDIA (open kernel), or VirtIO-GPU",
            specVmDispLabel: "VM Display",
            specRecVmDispVal: "VirtIO-GPU or VMSVGA (3D acceleration on)",

            dlKicker: "GitHub Release v1.3",
            dlTitle: "Download & Verify Images",
            dlSubtitle: "Every asset is a single file strictly under 2&nbsp;GiB and verified by SHA-256 digest directly against the published GitHub Release.",
            dlFileLabel: "File:",
            dlSizeLabel: "Size:",
            dlBootLabel: "Boot:",
            dlX86Title: "PC Edition Live ISO",
            dlX86Desc: "For Intel & AMD PCs, laptops, VirtualBox, VMware, and x86_64 QEMU/KVM.",
            dlX86Size: "1.69 GiB (1,818,918,912 bytes)",
            dlX86Boot: "UEFI (systemd-boot) & Legacy BIOS (Syslinux)",
            dlArmIsoTitle: "ARM64 Bootable Live ISO",
            dlArmIsoDesc: "Bootable AArch64 UEFI SquashFS live image with full KDE Plasma 6 and installers.",
            dlArmIsoSize: "1.46 GiB (1,570,199,552 bytes)",
            dlArmIsoBoot: "AArch64 UEFI GRUB2 (UTM, QEMU, Fusion)",
            dlArmQcowTitle: "ARM64 Ready QCOW2 Disk",
            dlArmQcowDesc: "Pre-installed disk image for Apple Silicon UTM and QEMU — zero installation wait.",
            dlArmQcowSize: "1.75 GiB (1,880,358,912 bytes)",
            dlArmQcowBoot: "AArch64 UEFI Direct Disk (VirtIO-GPU)",

            verifyTitle: "Verify integrity with <code>SHA256SUMS.txt</code>",
            verifyDesc: "Download the signed release manifest alongside any image and check your file locally before flashing or booting.",
            verifyBtn: "Download SHA256SUMS.txt",

            guideKicker: "Quick-Start Guides",
            guideTitle: "Flash USB Drives or Boot in a VM",
            guideSubtitle: "Choose your platform below for copy-ready commands and tested firmware settings.",
            guideTabDd: "🐧 dd (Linux / macOS)",
            guideTabVentoy: "⚡ Ventoy",
            guideTabRufus: "🪟 Rufus (Windows)",
            guideTabUtm: "🍏 UTM (Apple Silicon)",
            guideTabQemu: "🧰 QEMU CLI",

            footerCrafted: "Twilight OS v1.3 — Crafted by <a href=\"https://github.com/ard-tube\" target=\"_blank\" rel=\"noopener\">Arda</a>",
            footerRepo: "Repository",
            footerRelease: "Release v1.3",
            footerIssues: "Issues",
            footerArt: "Artwork: xyproto (CC0)"
        },

        tr: {
            navHighlights: "Özellikler",
            navApps: "50 Uygulama",
            navSpecs: "Gereksinimler",
            navChecksums: "Doğrulama",
            navGuide: "Kurulum Rehberi",
            navDownload: "v1.3 İndir",

            heroEyebrow: "v1.3 Sürümü Doğrulandı • Akıcı Arch Çekirdeği • KDE Plasma 6 Wayland",
            heroTitleLine1: "Saf Arch Hızı.",
            heroTitleLine2: "Modern Donanım İçin Tasarlandı.",
            heroSubtitle: "KDE Plasma 6 (Wayland), birleşik Qt6 grafik ve terminal TUI kurucuları, ZRAM sıkıştırma, Btrfs/ext4 desteği ve 2&nbsp;GiB altında tam <code>x86_64</code> ve <code>ARM64</code> uyumuyla gelen odaklı bir Arch Linux dağıtımı.",

            archX86Title: "x86_64 PC ve Sanal Makine",
            archX86Sub: "Intel / AMD • UEFI ve Eski BIOS",
            archArmTitle: "ARM64 / Apple Silicon",
            archArmSub: "M1–M4 UTM / QEMU • AArch64 UEFI",

            btnHeroX86: "x86_64 ISO İndir (1.69 GiB)",
            btnHeroNotes: "v1.3 Sürüm Notları",
            btnHeroArmQcow: "ARM64 QCOW2 İndir (1.75 GiB)",
            btnHeroArmIso: "ARM64 ISO İndir (1.46 GiB)",

            copyBtn: "Kopyala",
            copyHashBtn: "Hash Kopyala",
            copiedBtn: "Kopyalandı ✓",
            copiedToast: "Panoya kopyalandı",
            copyFallbackToast: "Kopyalanamadı — metni elle seçin",
            bytesUnit: "bayt",
            under2Gib: "< 2 GiB",

            statReleaseLabel: "Sürüm",
            statReleaseVerified: "Doğrulandı",
            statCiLabel: "CI Derlemeleri",
            statCiPassing: "✓ x86_64 & ARM64 Başarılı",
            statCiBuilding: "⏳ Sürüm Derleniyor...",
            statSingleLabel: "Tek Dosya",
            statSingleVal: "Tüm Dosyalar < 2 GiB",
            statInstallersLabel: "Kurucular",
            statInstallersVal: "Qt6 GUI + TUI CLI",

            showcaseBadge: "5K Görsel • CC0 Kamu Malı",
            showcaseTitle: "Twilight Horizon Masaüstü ve Giriş Teması",
            showcaseDesc: "KDE Plasma 6 Wayland, kilit ekranı, SDDM oturum açma ekranı ve terminal afişlerinde bütüncül tasarım. Temel görsel <strong>xyproto</strong> imzalıdır (<a href=\"https://creativecommons.org/publicdomain/zero/1.0/\" target=\"_blank\" rel=\"noopener\">CC0 1.0</a>).",
            termPrompt: "Seri port veya SSH üzerinden terminal kurulumu mu lazım?",

            featuresKicker: "Mimari ve Mühendislik",
            featuresTitle: "Teknik Öne Çıkanlar",
            featuresSubtitle: "Önyükleyiciden masaüstü oturumuna kadar her katman; kararlı açılış, temiz donanım tanıma ve güvenilir disk kurulumu için ayarlandı.",
            f1Title: "Arch Linux Rolling Çekirdek",
            f1Desc: "Resmî Arch Linux (<code>x86_64</code>) ve Arch Linux ARM (<code>aarch64</code>) tabanı üzerinde <code>ParallelDownloads = 4</code>, resmî Pacman depoları ve Flatpak desteği.",
            f2Title: "Wayland Üzerinde KDE Plasma 6",
            f2Desc: "SDDM giriş yöneticisi, PipeWire/WirePlumber düşük gecikmeli ses altyapısı, kesirli ölçekleme ve Twilight Horizon görsel varsayılanları ile akıcı masaüstü.",
            f3Title: "Birleşik GUI ve CLI Kurucu",
            f3Desc: "Hem Qt6 grafik sihirbazı (<code>twilight-installer-gui</code>) hem de terminal kurulum yardımcısı (<code>twilight-installer-cli</code>), yeniden deneme destekli ortak <code>installer_core</code> motorunu kullanır.",
            f4Title: "ZRAM + Btrfs veya ext4",
            f4Desc: "Btrfs alt birimleri (<code>@</code>, <code>@home</code>, <code>@var_log</code>) veya <code>ext4</code> destekli rehberli disk bölümlendirme ve otomatik ZRAM takası (<code>zstd</code> / <code>lzo-rle</code>).",
            f5Title: "UEFI ve Legacy BIOS Desteği",
            f5Desc: "Modern GPT UEFI sistemlerde (<code>systemd-boot</code> / <code>GRUB2</code>), eski MBR BIOS bilgisayarlarda (<code>Syslinux</code> + <code>GRUB2</code>) ve Güvenli Grafik (<code>nomodeset</code>) kipinde sorunsuz açılır.",
            f6Title: "x86_64 ve ARM64 Eşitliği",
            f6Desc: "Çakışmasız standart systemd servisleri (<code>NetworkManager</code> etkin), Mesa ve <code>nvidia-open</code> (x86_64) sürücüleri ile yerel ARM64 Canlı ISO ve QCOW2 desteği.",

            appsKicker: "İsteğe Bağlı Yazılım Paketleri",
            appsTitle: "50 Seçkin Uygulama",
            appsSubtitle: "Kurulum sırasında üretkenlik, medya, oyun, web veya sistem araç paketlerini tek seferde seçin. Mimariye göre paket uyumluluğu kurulum öncesi otomatik denetlenir.",
            tabOffice: "📝 Ofis ve Geliştirme",
            tabMedia: "🎨 Medya ve Tasarım",
            tabGaming: "🎮 Oyun",
            tabWeb: "🌐 Web ve Sohbet",
            tabUtilities: "🛠️ Sistem Araçları",
            appsSearchPlaceholder: "50 seçkin uygulama içinde ara...",
            appsEmpty: "Eşleşen uygulama bulunamadı:",

            specsKicker: "Donanım ve Sanallaştırma",
            specsTitle: "Sistem Gereksinimleri",
            specsSubtitle: "Mütevazı sanal makineler ve dizüstü bilgisayarlar için hafif; modern iş istasyonları ve Apple Silicon sanallaştırıcıları için tam hazır.",
            specMinBadge: "Minimum Temel",
            specMinTitle: "Canlı Oturum ve Hafif Kullanım",
            specArchLabel: "Mimari",
            specMinArchVal: "64-bit x86_64 veya ARM64 (aarch64)",
            specCpuLabel: "İşlemci",
            specMinCpuVal: "2 çekirdek (2.0 GHz+)",
            specMemLabel: "Bellek",
            specMinMemVal: "4 GiB RAM (artı ZRAM takas)",
            specDiskLabel: "Depolama",
            specMinDiskVal: "20 GiB disk (canlı ISO için 4 GiB USB)",
            specFirmwareLabel: "Bellenim",
            specMinFirmwareVal: "64-bit UEFI veya x86_64 Legacy BIOS",
            specNetLabel: "Ağ",
            specMinNetVal: "Ethernet veya Wi-Fi (Pacstrap kurulumu için gerekli)",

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

            dlKicker: "GitHub Sürümü v1.3",
            dlTitle: "Kalıpları İndir ve Doğrula",
            dlSubtitle: "Her kalıp 2&nbsp;GiB sınırının altında tek dosyadır ve yayımlanan GitHub Sürümüyle SHA-256 özeti üzerinden birebir doğrulanmıştır.",
            dlFileLabel: "Dosya:",
            dlSizeLabel: "Boyut:",
            dlBootLabel: "Önyükleme:",
            dlX86Title: "PC Sürümü Canlı ISO",
            dlX86Desc: "Intel ve AMD masaüstü/dizüstü bilgisayarlar, VirtualBox, VMware ve x86_64 QEMU/KVM için.",
            dlX86Size: "1.69 GiB (1,818,918,912 bayt)",
            dlX86Boot: "UEFI (systemd-boot) ve Legacy BIOS (Syslinux)",
            dlArmIsoTitle: "ARM64 Önyüklenebilir Canlı ISO",
            dlArmIsoDesc: "Tam KDE Plasma 6 ve kurucularla gelen önyüklenebilir AArch64 UEFI SquashFS kalıbı.",
            dlArmIsoSize: "1.46 GiB (1,570,199,552 bayt)",
            dlArmIsoBoot: "AArch64 UEFI GRUB2 (UTM, QEMU, Fusion)",
            dlArmQcowTitle: "ARM64 Hazır QCOW2 Disk",
            dlArmQcowDesc: "Apple Silicon UTM ve QEMU için kurulu hazır disk imajı — beklemeden açılır.",
            dlArmQcowSize: "1.75 GiB (1,880,358,912 bayt)",
            dlArmQcowBoot: "AArch64 UEFI Doğrudan Disk (VirtIO-GPU)",

            verifyTitle: "<code>SHA256SUMS.txt</code> ile bütünlüğü doğrula",
            verifyDesc: "USB'ye yazmadan veya sanal makinede başlatmadan önce sürüm bildirimini indirip dosyanızı yerel olarak doğrulayın.",
            verifyBtn: "SHA256SUMS.txt İndir",

            guideKicker: "Hızlı Başlangıç Rehberleri",
            guideTitle: "USB Belleğe Yaz veya Sanal Makinede Başlat",
            guideSubtitle: "Kopyalanabilir komutlar ve test edilmiş donanım/UEFI ayarları için platformunuzu seçin.",
            guideTabDd: "🐧 dd (Linux / macOS)",
            guideTabVentoy: "⚡ Ventoy",
            guideTabRufus: "🪟 Rufus (Windows)",
            guideTabUtm: "🍏 UTM (Apple Silicon)",
            guideTabQemu: "🧰 QEMU CLI",

            footerCrafted: "Twilight OS v1.3 — <a href=\"https://github.com/ard-tube\" target=\"_blank\" rel=\"noopener\">Arda</a> tarafından geliştirildi",
            footerRepo: "Depo",
            footerRelease: "Sürüm v1.3",
            footerIssues: "Sorunlar",
            footerArt: "Görsel: xyproto (CC0)"
        },

        de: {
            navHighlights: "Highlights",
            navApps: "50 Apps",
            navSpecs: "System",
            navChecksums: "Prüfsummen",
            navGuide: "Anleitung",
            navDownload: "v1.3 Laden",

            heroEyebrow: "Release v1.3 Verifiziert • Arch Rolling Core • KDE Plasma 6 Wayland",
            heroTitleLine1: "Reine Arch-Geschwindigkeit.",
            heroTitleLine2: "Für moderne Hardware entwickelt.",
            heroSubtitle: "Eine schlanke Rolling-Release-Linux-Distribution mit KDE Plasma 6 auf Wayland, einheitlichem Qt6-GUI- und Terminal-TUI-Installer, ZRAM-Komprimierung, Btrfs/ext4 sowie voller <code>x86_64</code>- und <code>ARM64</code>-Parität unter 2&nbsp;GiB.",

            archX86Title: "x86_64 PC & VM",
            archX86Sub: "Intel / AMD • UEFI & Legacy BIOS",
            archArmTitle: "ARM64 / Apple Silicon",
            archArmSub: "M1–M4 UTM / QEMU • AArch64 UEFI",

            btnHeroX86: "x86_64 ISO laden (1.69 GiB)",
            btnHeroNotes: "Release Notes v1.3",
            btnHeroArmQcow: "ARM64 QCOW2 laden (1.75 GiB)",
            btnHeroArmIso: "ARM64 ISO laden (1.46 GiB)",

            copyBtn: "Kopieren",
            copyHashBtn: "Hash kopieren",
            copiedBtn: "Kopiert ✓",
            copiedToast: "In die Zwischenablage kopiert",
            copyFallbackToast: "Kopieren nicht möglich — Text manuell markieren",
            bytesUnit: "Bytes",
            under2Gib: "< 2 GiB",

            statReleaseLabel: "Release",
            statReleaseVerified: "Verifiziert",
            statCiLabel: "CI-Builds",
            statCiPassing: "✓ x86_64 & ARM64 Erfolgreich",
            statCiBuilding: "⏳ Build läuft...",
            statSingleLabel: "Einzeldatei",
            statSingleVal: "Alle Images < 2 GiB",
            statInstallersLabel: "Installer",
            statInstallersVal: "Qt6 GUI + TUI CLI",

            showcaseBadge: "5K-Artwork • CC0 Gemeinfrei",
            showcaseTitle: "Twilight Horizon Desktop- & Greeter-Design",
            showcaseDesc: "Einheitlicher Stil für KDE Plasma 6 Wayland, Sperrbildschirm, SDDM-Anmeldebildschirm und Terminal-Banner. Basis-Artwork von <strong>xyproto</strong> (<a href=\"https://creativecommons.org/publicdomain/zero/1.0/\" target=\"_blank\" rel=\"noopener\">CC0 1.0</a>).",
            termPrompt: "Terminal-Setup über Serial-Konsole oder SSH benötigt?",

            featuresKicker: "Architektur & Technik",
            featuresTitle: "Technische Highlights",
            featuresSubtitle: "Jede Schicht vom Bootloader bis zur Desktop-Sitzung ist auf zuverlässiges Booten, saubere Hardware-Erkennung und stabile Installationen optimiert.",
            f1Title: "Arch Linux Rolling Core",
            f1Desc: "Basiert auf Arch Linux (<code>x86_64</code>) und Arch Linux ARM (<code>aarch64</code>) mit <code>ParallelDownloads = 4</code>, offiziellen Pacman-Repos und Flatpak-Unterstützung.",
            f2Title: "KDE Plasma 6 auf Wayland",
            f2Desc: "KWin-Wayland-Sitzung mit SDDM-Greeter, PipeWire/WirePlumber-Audio mit niedriger Latenz, fraktionaler Skalierung und Twilight-Horizon-Design.",
            f3Title: "Einheitlicher GUI- & CLI-Installer",
            f3Desc: "Sowohl der Qt6-Assistent (<code>twilight-installer-gui</code>) als auch das Terminal-Setup (<code>twilight-installer-cli</code>) nutzen dieselbe geprüfte <code>installer_core</code>-Engine mit Wiederholungsversuchen.",
            f4Title: "ZRAM + Btrfs oder ext4",
            f4Desc: "Geführte Partitionierung für Btrfs-Subvolumes (<code>@</code>, <code>@home</code>, <code>@var_log</code>) oder <code>ext4</code> kombiniert mit automatischem ZRAM-Swap (<code>zstd</code> / <code>lzo-rle</code>).",
            f5Title: "UEFI & Legacy BIOS",
            f5Desc: "Startet sauber auf moderner GPT-UEFI-Hardware (<code>systemd-boot</code> / <code>GRUB2</code>), älteren MBR-BIOS-PCs (<code>Syslinux</code> + <code>GRUB2</code>) sowie im Safe-Graphics-Modus (<code>nomodeset</code>).",
            f6Title: "x86_64- & ARM64-Parität",
            f6Desc: "Einheitliche systemd-Presets (<code>NetworkManager</code> aktiv ohne Dienstkonflikte), Mesa &amp; <code>nvidia-open</code> (x86_64) sowie natives ARM64 Live-ISO und QCOW2.",

            appsKicker: "Optionale Softwarepakete",
            appsTitle: "50 Ausgewählte Anwendungen",
            appsSubtitle: "Wählen Sie komplette Pakete für Office, Medien, Gaming, Web oder Systemwerkzeuge im Installer aus. Die Paketverfügbarkeit je Architektur wird vorab geprüft.",
            tabOffice: "📝 Office & Dev",
            tabMedia: "🎨 Medien & Kreativ",
            tabGaming: "🎮 Gaming",
            tabWeb: "🌐 Web & Chat",
            tabUtilities: "🛠️ Werkzeuge",
            appsSearchPlaceholder: "50 kuratierte Apps filtern...",
            appsEmpty: "Keine passenden Anwendungen gefunden für",

            specsKicker: "Hardware & Virtualisierung",
            specsTitle: "Systemanforderungen",
            specsSubtitle: "Leichtgewichtig genug für kompakte VMs und Laptops, aber bereit für moderne Workstations und Apple-Silicon-Hypervisoren.",
            specMinBadge: "Minimum",
            specMinTitle: "Live-Sitzung & Basisbetrieb",
            specArchLabel: "Architektur",
            specMinArchVal: "64-Bit x86_64 oder ARM64 (aarch64)",
            specCpuLabel: "Prozessor",
            specMinCpuVal: "2 Kerne (2,0 GHz+)",
            specMemLabel: "Arbeitsspeicher",
            specMinMemVal: "4 GiB RAM (zzgl. ZRAM-Swap)",
            specDiskLabel: "Speicherplatz",
            specMinDiskVal: "20 GiB Festplatte (4 GiB USB für Live-ISO)",
            specFirmwareLabel: "Firmware",
            specMinFirmwareVal: "64-Bit UEFI oder x86_64 Legacy BIOS",
            specNetLabel: "Netzwerk",
            specMinNetVal: "Ethernet oder WLAN (für Pacstrap-Installation erforderlich)",

            specRecBadge: "Empfohlen",
            specRecTitle: "Alltags-Desktop & Volle Suiten",
            specRecArchVal: "x86_64 PC / Laptop oder Apple Silicon VM",
            specRecCpuVal: "4+ Kerne / vCPUs",
            specRecMemVal: "8 GiB+ RAM",
            specRecDiskVal: "40 GiB+ NVMe / SSD (Btrfs oder ext4)",
            specGpuLabel: "Grafik",
            specRecGpuVal: "AMD / Intel Mesa, NVIDIA (open kernel) oder VirtIO-GPU",
            specVmDispLabel: "VM-Anzeige",
            specRecVmDispVal: "VirtIO-GPU oder VMSVGA (3D-Beschleunigung aktiv)",

            dlKicker: "GitHub Release v1.3",
            dlTitle: "Images laden & prüfen",
            dlSubtitle: "Jedes Asset ist eine einzelne Datei unter 2&nbsp;GiB und per SHA-256 direkt gegen das offizielle GitHub-Release verifiziert.",
            dlFileLabel: "Datei:",
            dlSizeLabel: "Größe:",
            dlBootLabel: "Boot:",
            dlX86Title: "PC-Edition Live-ISO",
            dlX86Desc: "Für Intel- & AMD-PCs, Laptops, VirtualBox, VMware sowie x86_64 QEMU/KVM.",
            dlX86Size: "1.69 GiB (1,818,918,912 Bytes)",
            dlX86Boot: "UEFI (systemd-boot) & Legacy BIOS (Syslinux)",
            dlArmIsoTitle: "ARM64 Bootfähiges Live-ISO",
            dlArmIsoDesc: "Bootfähiges AArch64-UEFI-SquashFS-Live-Image mit KDE Plasma 6 und Installern.",
            dlArmIsoSize: "1.46 GiB (1,570,199,552 Bytes)",
            dlArmIsoBoot: "AArch64 UEFI GRUB2 (UTM, QEMU, Fusion)",
            dlArmQcowTitle: "ARM64 Fertige QCOW2-Disk",
            dlArmQcowDesc: "Vorinstalliertes Festplatten-Image für Apple Silicon UTM und QEMU — ohne Wartezeit.",
            dlArmQcowSize: "1.75 GiB (1,880,358,912 Bytes)",
            dlArmQcowBoot: "AArch64 UEFI Direkt-Disk (VirtIO-GPU)",

            verifyTitle: "Integrität mit <code>SHA256SUMS.txt</code> prüfen",
            verifyDesc: "Laden Sie das Prüfsummen-Manifest herunter und überprüfen Sie Ihr Image lokal vor dem Schreiben oder Starten.",
            verifyBtn: "SHA256SUMS.txt laden",

            guideKicker: "Schnellstart-Anleitungen",
            guideTitle: "USB-Stick erstellen oder in einer VM starten",
            guideSubtitle: "Wählen Sie Ihre Plattform für kopierfertige Befehle und geprüfte Firmware-Einstellungen.",
            guideTabDd: "🐧 dd (Linux / macOS)",
            guideTabVentoy: "⚡ Ventoy",
            guideTabRufus: "🪟 Rufus (Windows)",
            guideTabUtm: "🍏 UTM (Apple Silicon)",
            guideTabQemu: "🧰 QEMU CLI",

            footerCrafted: "Twilight OS v1.3 — Entwickelt von <a href=\"https://github.com/ard-tube\" target=\"_blank\" rel=\"noopener\">Arda</a>",
            footerRepo: "Repository",
            footerRelease: "Release v1.3",
            footerIssues: "Probleme",
            footerArt: "Artwork: xyproto (CC0)"
        },

        fr: {
            navHighlights: "Points forts",
            navApps: "50 Applis",
            navSpecs: "Config",
            navChecksums: "Sommes SHA",
            navGuide: "Installation",
            navDownload: "Télécharger v1.3",

            heroEyebrow: "Version v1.3 Vérifiée • Base Arch Rolling • KDE Plasma 6 Wayland",
            heroTitleLine1: "La vitesse pure d'Arch.",
            heroTitleLine2: "Conçu pour le matériel moderne.",
            heroSubtitle: "Une distribution Linux rolling-release soignée propulsée par KDE Plasma 6 sous Wayland, des installeurs unifiés GUI Qt6 et CLI, la compression ZRAM, le support Btrfs/ext4 et une parité complète <code>x86_64</code> et <code>ARM64</code> sous 2&nbsp;Gio.",

            archX86Title: "PC & VM x86_64",
            archX86Sub: "Intel / AMD • UEFI & BIOS hérité",
            archArmTitle: "ARM64 / Apple Silicon",
            archArmSub: "M1–M4 UTM / QEMU • UEFI AArch64",

            btnHeroX86: "Télécharger ISO x86_64 (1.69 Gio)",
            btnHeroNotes: "Notes de version v1.3",
            btnHeroArmQcow: "Télécharger QCOW2 ARM64 (1.75 Gio)",
            btnHeroArmIso: "Télécharger ISO ARM64 (1.46 Gio)",

            copyBtn: "Copier",
            copyHashBtn: "Copier SHA",
            copiedBtn: "Copié ✓",
            copiedToast: "Copié dans le presse-papiers",
            copyFallbackToast: "Copie indisponible — sélectionnez manuellement",
            bytesUnit: "octets",
            under2Gib: "< 2 Gio",

            statReleaseLabel: "Version",
            statReleaseVerified: "Vérifiée",
            statCiLabel: "Builds CI",
            statCiPassing: "✓ x86_64 & ARM64 Validés",
            statCiBuilding: "⏳ Compilation...",
            statSingleLabel: "Fichier unique",
            statSingleVal: "Tout < 2 Gio",
            statInstallersLabel: "Installeurs",
            statInstallersVal: "Qt6 GUI + TUI CLI",

            showcaseBadge: "Illustration 5K • Domaine public CC0",
            showcaseTitle: "Thème de bureau et d'accueil Twilight Horizon",
            showcaseDesc: "Esthétique unifiée sur KDE Plasma 6 Wayland, écran de verrouillage, écran SDDM et bannières terminal. Œuvre originale par <strong>xyproto</strong> (<a href=\"https://creativecommons.org/publicdomain/zero/1.0/\" target=\"_blank\" rel=\"noopener\">CC0 1.0</a>).",
            termPrompt: "Besoin d'installer via terminal série ou SSH ?",

            featuresKicker: "Architecture & Ingénierie",
            featuresTitle: "Points forts techniques",
            featuresSubtitle: "Chaque couche, du chargeur d'amorçage au bureau, est réglée pour un démarrage prévisible, une détection matérielle propre et une installation fiable.",
            f1Title: "Cœur Arch Linux Rolling",
            f1Desc: "Basé sur Arch Linux (<code>x86_64</code>) et Arch Linux ARM (<code>aarch64</code>) avec <code>ParallelDownloads = 4</code>, dépôts officiels Pacman et Flatpak.",
            f2Title: "KDE Plasma 6 sous Wayland",
            f2Desc: "Session KWin Wayland avec SDDM, audio basse latence PipeWire/WirePlumber, mise à l'échelle fractionnaire et thème Twilight Horizon.",
            f3Title: "Installeur unifié GUI & CLI",
            f3Desc: "L'assistant Qt6 (<code>twilight-installer-gui</code>) et l'outil terminal (<code>twilight-installer-cli</code>) partagent le même moteur vérifié <code>installer_core</code> avec reprises automatiques.",
            f4Title: "ZRAM + Btrfs ou ext4",
            f4Desc: "Partitionnement guidé prenant en charge les sous-volumes Btrfs (<code>@</code>, <code>@home</code>, <code>@var_log</code>) ou <code>ext4</code>, avec swap ZRAM automatique (<code>zstd</code> / <code>lzo-rle</code>).",
            f5Title: "Support UEFI & BIOS hérité",
            f5Desc: "Démarre sur matériel UEFI GPT moderne (<code>systemd-boot</code> / <code>GRUB2</code>), anciens PC BIOS MBR (<code>Syslinux</code> + <code>GRUB2</code>) et mode graphique sûr (<code>nomodeset</code>).",
            f6Title: "Parité x86_64 & ARM64",
            f6Desc: "Préréglages systemd unifiés (<code>NetworkManager</code> actif sans conflit réseau), Mesa et <code>nvidia-open</code> (x86_64), plus Live ISO et QCOW2 natifs ARM64.",

            appsKicker: "Packs logiciels optionnels",
            appsTitle: "50 Applications sélectionnées",
            appsSubtitle: "Sélectionnez des suites complètes bureautique, création, jeu, web ou utilitaires pendant l'installation. La disponibilité selon l'architecture est vérifiée avant l'installation.",
            tabOffice: "📝 Bureau & Dev",
            tabMedia: "🎨 Média & Création",
            tabGaming: "🎮 Jeu vidéo",
            tabWeb: "🌐 Web & Messagerie",
            tabUtilities: "🛠️ Utilitaires",
            appsSearchPlaceholder: "Filtrer les 50 applications...",
            appsEmpty: "Aucune application correspondante pour",

            specsKicker: "Matériel & Virtualisation",
            specsTitle: "Configuration requise",
            specsSubtitle: "Assez léger pour de petites VM et ordinateurs portables, prêt pour les stations modernes et hyperviseurs Apple Silicon.",
            specMinBadge: "Minimum",
            specMinTitle: "Session Live & usage léger",
            specArchLabel: "Architecture",
            specMinArchVal: "64 bits x86_64 ou ARM64 (aarch64)",
            specCpuLabel: "Processeur",
            specMinCpuVal: "2 cœurs (2,0 GHz+)",
            specMemLabel: "Mémoire",
            specMinMemVal: "4 Gio RAM (avec swap ZRAM)",
            specDiskLabel: "Stockage",
            specMinDiskVal: "Disque 20 Gio (clé USB 4 Gio pour ISO live)",
            specFirmwareLabel: "Micrologiciel",
            specMinFirmwareVal: "UEFI 64 bits ou BIOS hérité x86_64",
            specNetLabel: "Réseau",
            specMinNetVal: "Ethernet ou Wi-Fi (requis pour l'installation Pacstrap)",

            specRecBadge: "Recommandé",
            specRecTitle: "Bureau quotidien & suites complètes",
            specRecArchVal: "PC / Portable x86_64 ou VM Apple Silicon",
            specRecCpuVal: "4+ cœurs / vCPU",
            specRecMemVal: "8 Gio+ RAM",
            specRecDiskVal: "40 Gio+ NVMe / SSD (Btrfs ou ext4)",
            specGpuLabel: "Graphismes",
            specRecGpuVal: "AMD / Intel Mesa, NVIDIA (noyau open) ou VirtIO-GPU",
            specVmDispLabel: "Affichage VM",
            specRecVmDispVal: "VirtIO-GPU ou VMSVGA (accélération 3D activée)",

            dlKicker: "Version GitHub v1.3",
            dlTitle: "Télécharger et vérifier les images",
            dlSubtitle: "Chaque fichier pèse strictement moins de 2&nbsp;Gio et correspond exactement à l'empreinte SHA-256 publiée sur GitHub Releases.",
            dlFileLabel: "Fichier :",
            dlSizeLabel: "Taille :",
            dlBootLabel: "Amorçage :",
            dlX86Title: "Édition PC Live ISO",
            dlX86Desc: "Pour PC et portables Intel/AMD, VirtualBox, VMware et QEMU/KVM x86_64.",
            dlX86Size: "1.69 Gio (1,818,918,912 octets)",
            dlX86Boot: "UEFI (systemd-boot) & BIOS hérité (Syslinux)",
            dlArmIsoTitle: "ISO Live amorçable ARM64",
            dlArmIsoDesc: "Image live SquashFS UEFI AArch64 complète avec KDE Plasma 6 et les installeurs.",
            dlArmIsoSize: "1.46 Gio (1,570,199,552 octets)",
            dlArmIsoBoot: "GRUB2 UEFI AArch64 (UTM, QEMU, Fusion)",
            dlArmQcowTitle: "Disque QCOW2 prêt ARM64",
            dlArmQcowDesc: "Image disque pré-installée pour UTM et QEMU sur Apple Silicon — démarrage immédiat.",
            dlArmQcowSize: "1.75 Gio (1,880,358,912 octets)",
            dlArmQcowBoot: "Disque direct UEFI AArch64 (VirtIO-GPU)",

            verifyTitle: "Vérifiez l'intégrité avec <code>SHA256SUMS.txt</code>",
            verifyDesc: "Téléchargez le manifeste de somme avec votre image et vérifiez l'empreinte localement avant gravure ou démarrage.",
            verifyBtn: "Télécharger SHA256SUMS.txt",

            guideKicker: "Guides de démarrage rapide",
            guideTitle: "Créer une clé USB ou lancer en VM",
            guideSubtitle: "Sélectionnez votre plateforme ci-dessous pour copier les commandes et réglages testés.",
            guideTabDd: "🐧 dd (Linux / macOS)",
            guideTabVentoy: "⚡ Ventoy",
            guideTabRufus: "🪟 Rufus (Windows)",
            guideTabUtm: "🍏 UTM (Apple Silicon)",
            guideTabQemu: "🧰 QEMU CLI",

            footerCrafted: "Twilight OS v1.3 — Créé par <a href=\"https://github.com/ard-tube\" target=\"_blank\" rel=\"noopener\">Arda</a>",
            footerRepo: "Dépôt",
            footerRelease: "Version v1.3",
            footerIssues: "Tickets",
            footerArt: "Illustration : xyproto (CC0)"
        }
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
                subtitle: "Recommended zero-dependency method for flashing twilight-os-v1.3-x86.iso directly to any 4 GiB+ USB drive.",
                steps: [
                    "Verify your ISO SHA-256 checksum matches f3a7b079...0da62d.",
                    "Identify your USB device cleanly (for example /dev/sdb on Linux or /dev/disk4 on macOS) and ensure every partition on it is unmounted.",
                    "Flash the ISO block-for-block and sync buffers before unplugging."
                ],
                blocks: [
                    { label: "Linux (replace /dev/sdX with your USB disk)", cmd: "sudo dd bs=4M if=twilight-os-v1.3-x86.iso of=/dev/sdX status=progress oflag=sync" },
                    { label: "macOS (replace diskN with your external USB identifier)", cmd: "diskutil unmountDisk /dev/diskN && sudo dd bs=4m if=twilight-os-v1.3-x86.iso of=/dev/rdiskN status=progress" }
                ],
                note: "Double-check your target disk letter/number with lsblk (Linux) or diskutil list external (macOS) before running dd."
            },
            ventoy: {
                title: "Drag-and-Drop Multi-Boot with Ventoy",
                subtitle: "Ideal when you want one USB drive holding multiple bootable ISOs in both UEFI and Legacy BIOS mode.",
                steps: [
                    "Format your USB stick once using Ventoy (GPT partition style recommended for UEFI + BIOS compatibility).",
                    "Download twilight-os-v1.3-x86.iso (1.69 GiB) and verify SHA-256.",
                    "Copy twilight-os-v1.3-x86.iso directly onto the Ventoy data partition — no extraction or splitting needed.",
                    "Reboot, open your motherboard boot menu (F11 / F12 / Del), select Ventoy, and choose Normal Boot (or GRUB2 mode if prompted)."
                ],
                blocks: [
                    { label: "Verify checksum on the copied Ventoy ISO", cmd: "sha256sum /mnt/Ventoy/twilight-os-v1.3-x86.iso" }
                ],
                note: "If booting on strict UEFI hardware with Secure Boot enabled, disable Secure Boot in BIOS firmware first."
            },
            rufus: {
                title: "Create Live USB on Windows with Rufus",
                subtitle: "Fast Windows flashing for both UEFI GPT systems and older Legacy MBR PCs.",
                steps: [
                    "Open Rufus and plug in your 4 GiB+ USB flash drive.",
                    "Click SELECT and pick twilight-os-v1.3-x86.iso.",
                    "Leave Partition scheme on GPT (or select MBR for older Legacy BIOS-only machines).",
                    "Click START — when Rufus asks between ISO Image mode and DD Image mode, choose DD Image mode for clean Archiso compatibility."
                ],
                blocks: [
                    { label: "Verify SHA-256 in Windows PowerShell before flashing", cmd: "Get-FileHash .\\twilight-os-v1.3-x86.iso -Algorithm SHA256" }
                ],
                note: "Rufus DD Image mode ensures identical raw partition/EFI layout matching Linux dd."
            },
            utm: {
                title: "Run Native ARM64 on Apple Silicon with UTM",
                subtitle: "Run Twilight OS at near-native hypervisor speed on M1 / M2 / M3 / M4 Macs.",
                steps: [
                    "Download twilight-os-v1.3-arm.qcow2 (instant desktop boot) or twilight-os-v1.3-arm.iso (live installer).",
                    "Open UTM -> '+' -> Virtualize -> Linux.",
                    "Allocate at least 4096 MiB RAM and 4 CPU cores, enable VirtIO-GPU display (QEMU ARM64 backend), and attach the QCOW2 disk or ISO.",
                    "For QCOW2, set the disk interface to VirtIO; live session auto-logs into liveuser with passwordless sudo."
                ],
                blocks: [
                    { label: "Verify ARM64 QCOW2 hash on macOS", cmd: "shasum -a 256 ~/Downloads/twilight-os-v1.3-arm.qcow2" }
                ],
                note: "Need a fresh disk install inside UTM? Boot twilight-os-v1.3-arm.iso alongside a blank 25 GiB VirtIO disk and run twilight-installer-gui or sudo twilight-installer-cli."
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
                    { label: "ARM64 QCOW2 on Apple Silicon (macOS Homebrew QEMU + HVF)", cmd: "cp /opt/homebrew/share/qemu/edk2-arm-vars.fd ./arm-vars.fd && qemu-system-aarch64 -machine virt,accel=hvf -cpu host -smp 4 -m 4096 -drive if=pflash,format=raw,readonly=on,file=/opt/homebrew/share/qemu/edk2-aarch64-code.fd -drive if=pflash,format=raw,file=./arm-vars.fd -device virtio-gpu-pci -drive if=none,id=hd0,file=twilight-os-v1.3-arm.qcow2,format=qcow2 -device virtio-blk-pci,drive=hd0 -netdev user,id=net0 -device virtio-net-pci,netdev=net0" },
                    { label: "x86_64 Live ISO (Linux KVM or macOS QEMU UEFI)", cmd: "qemu-img create -f qcow2 twilight-disk.qcow2 25G && qemu-system-x86_64 -machine q35 -cpu max -smp 4 -m 4096 -drive if=pflash,format=raw,readonly=on,file=/usr/share/edk2/x64/OVMF_CODE.4m.fd -device virtio-vga -cdrom twilight-os-v1.3-x86.iso -drive file=twilight-disk.qcow2,if=virtio,format=qcow2 -netdev user,id=net0 -device virtio-net-pci,netdev=net0" }
                ],
                note: "On Linux QEMU replace OVMF path if needed (e.g. /usr/share/OVMF/OVMF_CODE.fd); on Apple Silicon macOS use /opt/homebrew/share/qemu/edk2-x86_64-code.fd."
            }
        },
        tr: {
            dd: {
                title: "dd ile Önyüklenebilir USB Yazdır (Linux ve macOS)",
                subtitle: "twilight-os-v1.3-x86.iso dosyasını doğrudan herhangi bir 4 GiB+ USB belleğe yazdırmanın en temiz yolu.",
                steps: [
                    "ISO dosyanızın SHA-256 özetinin f3a7b079...0da62d ile eşleştiğini doğrulayın.",
                    "USB aygıtınızı doğru belirleyin (ör. Linux'ta /dev/sdb, macOS'ta /dev/disk4) ve üzerindeki tüm bölümlerin bağını kaldırın.",
                    "Kalıbı blok blok yazdırın ve belleği çıkarmadan önce önbelleği diske senkronize edin."
                ],
                blocks: [
                    { label: "Linux (/dev/sdX kısmını kendi USB diskinizle değiştirin)", cmd: "sudo dd bs=4M if=twilight-os-v1.3-x86.iso of=/dev/sdX status=progress oflag=sync" },
                    { label: "macOS (diskN kısmını harici USB numarasıyla değiştirin)", cmd: "diskutil unmountDisk /dev/diskN && sudo dd bs=4m if=twilight-os-v1.3-x86.iso of=/dev/rdiskN status=progress" }
                ],
                note: "dd komutunu çalıştırmadan önce hedef disk adını lsblk (Linux) veya diskutil list external (macOS) ile mutlaka iki kez kontrol edin."
            },
            ventoy: {
                title: "Ventoy ile Sürükle-Bırak Çoklu Önyükleme",
                subtitle: "Tek bir USB bellek içinde hem UEFI hem Legacy BIOS modunda birden fazla ISO taşımak için idealdir.",
                steps: [
                    "USB belleğinizi bir kez Ventoy ile biçimlendirin (UEFI + BIOS uyumu için GPT önerilir).",
                    "twilight-os-v1.3-x86.iso (1.69 GiB) dosyasını indirip SHA-256 doğrulamasını yapın.",
                    "ISO dosyasını doğrudan Ventoy veri bölümüne kopyalayın — arşiv açma veya bölme gerekmez.",
                    "Yeniden başlatıp anakart önyükleme menüsünü (F11 / F12 / Del) açın, Ventoy'u seçin ve Normal Boot (veya sorulursa GRUB2 modu) ile başlatın."
                ],
                blocks: [
                    { label: "Ventoy üzerine kopyalanan ISO özetini doğrula", cmd: "sha256sum /mnt/Ventoy/twilight-os-v1.3-x86.iso" }
                ],
                note: "Secure Boot açık katı UEFI sistemlerde önyükleme yapıyorsanız BIOS ayarlarından Secure Boot seçeneğini devre dışı bırakın."
            },
            rufus: {
                title: "Windows'ta Rufus ile Canlı USB Hazırlama",
                subtitle: "Hem modern UEFI GPT sistemler hem de eski Legacy MBR bilgisayarlar için hızlı Windows yazımı.",
                steps: [
                    "Rufus'u açın ve 4 GiB veya üzeri bir USB bellek takın.",
                    "SEÇ (SELECT) düğmesine basıp twilight-os-v1.3-x86.iso dosyasını gösterin.",
                    "Bölüm düzenini GPT olarak bırakın (yalnızca Legacy BIOS destekleyen eski makineler için MBR seçin).",
                    "BAŞLAT deyin — Rufus ISO Yansıma veya DD Yansıma modunu sorduğunda tam Archiso uyumu için DD Yansıma modunu seçin."
                ],
                blocks: [
                    { label: "Yazdırmadan önce Windows PowerShell ile SHA-256 kontrolü", cmd: "Get-FileHash .\\twilight-os-v1.3-x86.iso -Algorithm SHA256" }
                ],
                note: "Rufus DD Yansıma modu, Linux dd komutuyla birebir aynı ham bölüm ve EFI yapısını oluşturur."
            },
            utm: {
                title: "UTM ile Apple Silicon Üzerinde Yerel ARM64",
                subtitle: "M1 / M2 / M3 / M4 Mac bilgisayarlarda donanım hızlandırmalı yerel performansla Twilight OS çalıştırın.",
                steps: [
                    "twilight-os-v1.3-arm.qcow2 (hazır kurulu masaüstü) veya twilight-os-v1.3-arm.iso (canlı kurucu) dosyasını indirin.",
                    "UTM -> '+' -> Virtualize -> Linux adımlarını izleyin.",
                    "En az 4096 MiB RAM ve 4 CPU çekirdeği ayırın, VirtIO-GPU ekranı etkinleştirin (QEMU ARM64 altyapısı) ve QCOW2 diski veya ISO kalıbını ekleyin.",
                    "QCOW2 disk arayüzünü VirtIO olarak ayarlayın; canlı oturum şifresiz sudo yetkili liveuser ile otomatik açılır."
                ],
                blocks: [
                    { label: "macOS'ta ARM64 QCOW2 doğrulaması", cmd: "shasum -a 256 ~/Downloads/twilight-os-v1.3-arm.qcow2" }
                ],
                note: "UTM içinde sıfırdan kurulum test etmek isterseniz twilight-os-v1.3-arm.iso yanında 25 GiB boş VirtIO disk oluşturup twilight-installer-gui veya sudo twilight-installer-cli çalıştırın."
            },
            qemu: {
                title: "QEMU CLI ile Doğrudan UEFI Başlatma",
                subtitle: "x86_64 OVMF UEFI ve ARM64 EDK2 UEFI (Apple Silicon'da HVF hızlandırmalı) için test edilmiş komutlar.",
                steps: [
                    "ISO üzerinden kurulum denemek için qemu-img create ile 20+ GiB boş hedef disk oluşturun.",
                    "Başlatmadan önce yazılabilir bir UEFI NVRAM değişken dosyasını (edk2-*-vars.fd) kopyalayın.",
                    "Her iki ISO da başsız veya CLI kurulum için -serial stdio seri konsol çıktısını destekler."
                ],
                blocks: [
                    { label: "Apple Silicon'da ARM64 QCOW2 (macOS Homebrew QEMU + HVF)", cmd: "cp /opt/homebrew/share/qemu/edk2-arm-vars.fd ./arm-vars.fd && qemu-system-aarch64 -machine virt,accel=hvf -cpu host -smp 4 -m 4096 -drive if=pflash,format=raw,readonly=on,file=/opt/homebrew/share/qemu/edk2-aarch64-code.fd -drive if=pflash,format=raw,file=./arm-vars.fd -device virtio-gpu-pci -drive if=none,id=hd0,file=twilight-os-v1.3-arm.qcow2,format=qcow2 -device virtio-blk-pci,drive=hd0 -netdev user,id=net0 -device virtio-net-pci,netdev=net0" },
                    { label: "x86_64 Canlı ISO (Linux KVM veya macOS QEMU UEFI)", cmd: "qemu-img create -f qcow2 twilight-disk.qcow2 25G && qemu-system-x86_64 -machine q35 -cpu max -smp 4 -m 4096 -drive if=pflash,format=raw,readonly=on,file=/usr/share/edk2/x64/OVMF_CODE.4m.fd -device virtio-vga -cdrom twilight-os-v1.3-x86.iso -drive file=twilight-disk.qcow2,if=virtio,format=qcow2 -netdev user,id=net0 -device virtio-net-pci,netdev=net0" }
                ],
                note: "Linux'ta OVMF dosya yolu dağıtıma göre değişebilir (/usr/share/OVMF/OVMF_CODE.fd gibi); Apple Silicon macOS'ta /opt/homebrew/share/qemu/edk2-x86_64-code.fd kullanın."
            }
        },
        de: {
            dd: {
                title: "Bootfähigen USB-Stick mit dd schreiben (Linux & macOS)",
                subtitle: "Empfohlene Methode ohne Zusatztools, um twilight-os-v1.3-x86.iso direkt auf einen 4 GiB+ USB-Stick zu schreiben.",
                steps: [
                    "Prüfen Sie, ob die SHA-256-Summe Ihrer ISO mit f3a7b079...0da62d übereinstimmt.",
                    "Ermitteln Sie Ihr USB-Laufwerk exakt (z. B. /dev/sdb unter Linux oder /dev/disk4 unter macOS) und hängen Sie alle Partitionen aus.",
                    "Schreiben Sie das Image blockweise und synchronisieren Sie die Puffer vor dem Abziehen."
                ],
                blocks: [
                    { label: "Linux (/dev/sdX durch Ihr USB-Gerät ersetzen)", cmd: "sudo dd bs=4M if=twilight-os-v1.3-x86.iso of=/dev/sdX status=progress oflag=sync" },
                    { label: "macOS (diskN durch Ihre externe USB-Disk ersetzen)", cmd: "diskutil unmountDisk /dev/diskN && sudo dd bs=4m if=twilight-os-v1.3-x86.iso of=/dev/rdiskN status=progress" }
                ],
                note: "Kontrollieren Sie den Gerätenamen vor dem Ausführen von dd unbedingt mit lsblk (Linux) bzw. diskutil list external (macOS)."
            },
            ventoy: {
                title: "Drag-and-Drop Multi-Boot mit Ventoy",
                subtitle: "Ideal für einen USB-Stick mit mehreren bootfähigen ISOs im UEFI- und Legacy-BIOS-Modus.",
                steps: [
                    "Bereiten Sie Ihren USB-Stick einmalig mit Ventoy vor (GPT-Partitionsschema für UEFI + BIOS empfohlen).",
                    "Laden Sie twilight-os-v1.3-x86.iso (1.69 GiB) herunter und prüfen Sie die SHA-256-Summe.",
                    "Kopieren Sie twilight-os-v1.3-x86.iso direkt auf die Ventoy-Datenpartition — kein Entpacken oder Aufteilen nötig.",
                    "Starten Sie neu, öffnen Sie das Bootmenü (F11 / F12 / Entf), wählen Sie Ventoy und starten Sie im Normal-Modus (bzw. GRUB2-Modus bei Nachfrage)."
                ],
                blocks: [
                    { label: "Prüfsumme der kopierten Ventoy-ISO testen", cmd: "sha256sum /mnt/Ventoy/twilight-os-v1.3-x86.iso" }
                ],
                note: "Deaktivieren Sie auf strikter UEFI-Hardware ggf. Secure Boot in den BIOS-Einstellungen."
            },
            rufus: {
                title: "Live-USB unter Windows mit Rufus erstellen",
                subtitle: "Schnelles Schreiben unter Windows für moderne UEFI-GPT-Rechner sowie ältere Legacy-MBR-PCs.",
                steps: [
                    "Starten Sie Rufus und stecken Sie einen USB-Stick mit mindestens 4 GiB ein.",
                    "Klicken Sie auf AUSWÄHLEN und wählen Sie twilight-os-v1.3-x86.iso.",
                    "Belassen Sie das Partitionsschema auf GPT (oder wählen Sie MBR für reine Legacy-BIOS-Rechner).",
                    "Klicken Sie auf START — wählen Sie bei Nachfrage zwischen ISO- und DD-Abbildmodus den DD-Abbildmodus für volle Archiso-Kompatibilität."
                ],
                blocks: [
                    { label: "SHA-256 vor dem Schreiben in Windows PowerShell prüfen", cmd: "Get-FileHash .\\twilight-os-v1.3-x86.iso -Algorithm SHA256" }
                ],
                note: "Der DD-Abbildmodus von Rufus erzeugt exakt dasselbe Partitions- und EFI-Layout wie dd unter Linux."
            },
            utm: {
                title: "Natives ARM64 auf Apple Silicon mit UTM",
                subtitle: "Twilight OS mit nahezu nativer Hypervisor-Geschwindigkeit auf M1 / M2 / M3 / M4 Macs ausführen.",
                steps: [
                    "Laden Sie twilight-os-v1.3-arm.qcow2 (direkt startfähige Disk) oder twilight-os-v1.3-arm.iso (Live-Installer).",
                    "Öffnen Sie UTM -> '+' -> Virtualisieren -> Linux.",
                    "Weisen Sie mindestens 4096 MiB RAM und 4 CPU-Kerne zu, aktivieren Sie VirtIO-GPU und binden Sie das QCOW2-Image oder die ISO ein.",
                    "Stellen Sie bei QCOW2 die Festplatten-Schnittstelle auf VirtIO; die Sitzung meldet liveuser automatisch mit passwortlosem sudo an."
                ],
                blocks: [
                    { label: "ARM64-QCOW2-Prüfsumme unter macOS prüfen", cmd: "shasum -a 256 ~/Downloads/twilight-os-v1.3-arm.qcow2" }
                ],
                note: "Für eine frische Installation in UTM starten Sie twilight-os-v1.3-arm.iso zusammen mit einer leeren 25-GiB-VirtIO-Disk."
            },
            qemu: {
                title: "Direktstart per QEMU CLI (UEFI)",
                subtitle: "Getestete Aufrufe für x86_64 OVMF UEFI sowie ARM64 EDK2 UEFI (mit HVF-Beschleunigung unter Apple Silicon).",
                steps: [
                    "Erstellen Sie bei ISO-Tests vorab eine leere 20+ GiB Zieldisk mit qemu-img create.",
                    "Kopieren Sie eine beschreibbare UEFI-NVRAM-Datei (edk2-*-vars.fd) in Ihr Arbeitsverzeichnis.",
                    "Beide ISOs geben für CLI- oder Headless-Setups auf -serial stdio aus."
                ],
                blocks: [
                    { label: "ARM64 QCOW2 auf Apple Silicon (macOS Homebrew QEMU + HVF)", cmd: "cp /opt/homebrew/share/qemu/edk2-arm-vars.fd ./arm-vars.fd && qemu-system-aarch64 -machine virt,accel=hvf -cpu host -smp 4 -m 4096 -drive if=pflash,format=raw,readonly=on,file=/opt/homebrew/share/qemu/edk2-aarch64-code.fd -drive if=pflash,format=raw,file=./arm-vars.fd -device virtio-gpu-pci -drive if=none,id=hd0,file=twilight-os-v1.3-arm.qcow2,format=qcow2 -device virtio-blk-pci,drive=hd0 -netdev user,id=net0 -device virtio-net-pci,netdev=net0" },
                    { label: "x86_64 Live-ISO (Linux KVM oder macOS QEMU UEFI)", cmd: "qemu-img create -f qcow2 twilight-disk.qcow2 25G && qemu-system-x86_64 -machine q35 -cpu max -smp 4 -m 4096 -drive if=pflash,format=raw,readonly=on,file=/usr/share/edk2/x64/OVMF_CODE.4m.fd -device virtio-vga -cdrom twilight-os-v1.3-x86.iso -drive file=twilight-disk.qcow2,if=virtio,format=qcow2 -netdev user,id=net0 -device virtio-net-pci,netdev=net0" }
                ],
                note: "Passen Sie unter Linux ggf. den OVMF-Pfad an (z. B. /usr/share/OVMF/OVMF_CODE.fd); unter Apple Silicon macOS verwenden Sie /opt/homebrew/share/qemu/edk2-x86_64-code.fd."
            }
        },
        fr: {
            dd: {
                title: "Créer une clé USB amorçable avec dd (Linux & macOS)",
                subtitle: "Méthode recommandée sans outil tiers pour écrire twilight-os-v1.3-x86.iso sur toute clé USB de 4 Gio ou plus.",
                steps: [
                    "Vérifiez que la somme SHA-256 de votre ISO correspond à f3a7b079...0da62d.",
                    "Identifiez exactement votre clé USB (ex. /dev/sdb sous Linux ou /dev/disk4 sous macOS) et démontez toutes ses partitions.",
                    "Écrivez l'image bloc par bloc et synchronisez les tampons avant de débrancher."
                ],
                blocks: [
                    { label: "Linux (remplacez /dev/sdX par votre clé USB)", cmd: "sudo dd bs=4M if=twilight-os-v1.3-x86.iso of=/dev/sdX status=progress oflag=sync" },
                    { label: "macOS (remplacez diskN par votre disque externe)", cmd: "diskutil unmountDisk /dev/diskN && sudo dd bs=4m if=twilight-os-v1.3-x86.iso of=/dev/rdiskN status=progress" }
                ],
                note: "Vérifiez toujours le nom du disque cible via lsblk (Linux) ou diskutil list external (macOS) avant d'exécuter dd."
            },
            ventoy: {
                title: "Multi-amorçage par glisser-déposer avec Ventoy",
                subtitle: "Idéal pour réunir plusieurs ISO amorçables sur une seule clé USB en mode UEFI et BIOS hérité.",
                steps: [
                    "Initialisez votre clé USB une fois avec Ventoy (schéma GPT conseillé pour compatibilité UEFI + BIOS).",
                    "Téléchargez twilight-os-v1.3-x86.iso (1.69 Gio) et contrôlez le SHA-256.",
                    "Copiez directement twilight-os-v1.3-x86.iso sur la partition de données Ventoy — sans extraction ni découpage.",
                    "Redémarrez, ouvrez le menu de démarrage (F11 / F12 / Suppr), lancez Ventoy puis choisissez Normal Boot (ou mode GRUB2 si demandé)."
                ],
                blocks: [
                    { label: "Vérifier l'ISO copiée sur la clé Ventoy", cmd: "sha256sum /mnt/Ventoy/twilight-os-v1.3-x86.iso" }
                ],
                note: "Sur du matériel UEFI strict avec Secure Boot activé, désactivez d'abord Secure Boot dans le micrologiciel."
            },
            rufus: {
                title: "Créer une clé Live USB sous Windows avec Rufus",
                subtitle: "Flash rapide sous Windows pour les systèmes UEFI GPT récents et les anciens PC BIOS MBR.",
                steps: [
                    "Ouvrez Rufus et branchez une clé USB de 4 Gio minimum.",
                    "Cliquez sur SÉLECTION et choisissez twilight-os-v1.3-x86.iso.",
                    "Laissez le schéma de partition sur GPT (ou choisissez MBR pour d'anciens PC uniquement BIOS hérité).",
                    "Cliquez sur DÉMARRER — lorsque Rufus propose mode Image ISO ou mode Image DD, sélectionnez mode Image DD pour une compatibilité Archiso parfaite."
                ],
                blocks: [
                    { label: "Vérifier le SHA-256 dans Windows PowerShell avant écriture", cmd: "Get-FileHash .\\twilight-os-v1.3-x86.iso -Algorithm SHA256" }
                ],
                note: "Le mode Image DD de Rufus produit une table de partitions et EFI identique à dd sous Linux."
            },
            utm: {
                title: "Exécuter ARM64 natif sur Apple Silicon avec UTM",
                subtitle: "Profitez de Twilight OS à une vitesse quasi native sur Mac M1 / M2 / M3 / M4.",
                steps: [
                    "Téléchargez twilight-os-v1.3-arm.qcow2 (bureau prêt à démarrer) ou twilight-os-v1.3-arm.iso (installeur live).",
                    "Dans UTM, cliquez sur '+' -> Virtualiser -> Linux.",
                    "Allouez au moins 4096 Mio de RAM et 4 cœurs CPU, activez l'affichage VirtIO-GPU et attachez le disque QCOW2 ou l'ISO.",
                    "Pour QCOW2, réglez l'interface disque sur VirtIO ; la session ouvre automatiquement liveuser avec sudo sans mot de passe."
                ],
                blocks: [
                    { label: "Vérifier l'empreinte QCOW2 ARM64 sur macOS", cmd: "shasum -a 256 ~/Downloads/twilight-os-v1.3-arm.qcow2" }
                ],
                note: "Pour tester une installation complète dans UTM, démarrez twilight-os-v1.3-arm.iso avec un disque VirtIO vierge de 25 Gio."
            },
            qemu: {
                title: "Lancer directement via QEMU CLI (UEFI)",
                subtitle: "Commandes vérifiées pour x86_64 OVMF UEFI et ARM64 EDK2 UEFI (accélération HVF sur Apple Silicon).",
                steps: [
                    "Créez un disque cible vierge de 20+ Gio avec qemu-img create pour installer depuis l'ISO.",
                    "Copiez un fichier de variables UEFI NVRAM inscriptible (edk2-*-vars.fd) avant le lancement.",
                    "Les deux ISO prennent en charge -serial stdio pour les installations sans affichage ou via CLI."
                ],
                blocks: [
                    { label: "ARM64 QCOW2 sur Apple Silicon (macOS Homebrew QEMU + HVF)", cmd: "cp /opt/homebrew/share/qemu/edk2-arm-vars.fd ./arm-vars.fd && qemu-system-aarch64 -machine virt,accel=hvf -cpu host -smp 4 -m 4096 -drive if=pflash,format=raw,readonly=on,file=/opt/homebrew/share/qemu/edk2-aarch64-code.fd -drive if=pflash,format=raw,file=./arm-vars.fd -device virtio-gpu-pci -drive if=none,id=hd0,file=twilight-os-v1.3-arm.qcow2,format=qcow2 -device virtio-blk-pci,drive=hd0 -netdev user,id=net0 -device virtio-net-pci,netdev=net0" },
                    { label: "ISO Live x86_64 (Linux KVM ou macOS QEMU UEFI)", cmd: "qemu-img create -f qcow2 twilight-disk.qcow2 25G && qemu-system-x86_64 -machine q35 -cpu max -smp 4 -m 4096 -drive if=pflash,format=raw,readonly=on,file=/usr/share/edk2/x64/OVMF_CODE.4m.fd -device virtio-vga -cdrom twilight-os-v1.3-x86.iso -drive file=twilight-disk.qcow2,if=virtio,format=qcow2 -netdev user,id=net0 -device virtio-net-pci,netdev=net0" }
                ],
                note: "Sous Linux, adaptez le chemin OVMF si nécessaire (ex. /usr/share/OVMF/OVMF_CODE.fd) ; sous macOS Apple Silicon utilisez /opt/homebrew/share/qemu/edk2-x86_64-code.fd."
            }
        }
    }
};
