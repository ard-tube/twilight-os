"use strict";

const RELEASE_META = {
    version: "v1.3",
    x86_64: {
        file: "twilight-os-v1.3-x86.iso",
        sizeHuman: "1.69 GiB",
        sizeBytes: "1,818,918,912 bytes",
        sha256: "f3a7b07979ed03e4342a29f484610630131b8b23bc868abea672af9d0d0da62d",
        url: "https://github.com/ard-tube/twilight-os/releases/download/v1.3/twilight-os-v1.3-x86.iso",
        primaryLabel: "Download x86_64 ISO (1.69 GiB)",
        secondaryLabel: "Release v1.3 Notes",
        secondaryUrl: "https://github.com/ard-tube/twilight-os/releases/tag/v1.3",
        secondaryExternal: true
    },
    arm64: {
        file: "twilight-os-v1.3-arm.qcow2",
        sizeHuman: "1.75 GiB",
        sizeBytes: "1,880,358,912 bytes",
        sha256: "bf1745904747db2ec499826bd60f88f4635ad43533da3ca327b1a26947a1679a",
        url: "https://github.com/ard-tube/twilight-os/releases/download/v1.3/twilight-os-v1.3-arm.qcow2",
        primaryLabel: "Download ARM64 QCOW2 (1.75 GiB)",
        secondaryLabel: "Download ARM64 ISO (1.46 GiB)",
        secondaryUrl: "https://github.com/ard-tube/twilight-os/releases/download/v1.3/twilight-os-v1.3-arm.iso",
        secondaryExternal: false
    }
};

const APP_DATA = {
    office: [
        { name: "LibreOffice Fresh", pkg: "libreoffice-fresh", desc: "Full-featured office suite (Writer, Calc, Impress)" },
        { name: "Obsidian", pkg: "obsidian (x86_64)", desc: "Markdown knowledge base and second brain" },
        { name: "Okular", pkg: "okular", desc: "Universal document and PDF viewer by KDE" },
        { name: "VS Code (OSS)", pkg: "code (x86_64)", desc: "Open-source code editor with extensions support" },
        { name: "Thunderbird", pkg: "thunderbird", desc: "Secure email, calendar, and address book client" },
        { name: "Evince", pkg: "evince", desc: "Fast, minimal document and PDF viewer" },
        { name: "Ghostwriter", pkg: "ghostwriter", desc: "Distraction-free Markdown text editor" },
        { name: "Calibre", pkg: "calibre", desc: "Complete e-book library manager and reader" },
        { name: "gImageReader", pkg: "gimagereader-qt", desc: "Graphical OCR tool for text extraction" },
        { name: "Kate", pkg: "kate", desc: "Advanced KDE text editor with syntax highlighting" },
        { name: "Joplin", pkg: "joplin (Flatpak)", desc: "Encrypted note taking and to-do application" }
    ],
    media: [
        { name: "VLC Media Player", pkg: "vlc", desc: "Plays virtually every video and audio codec" },
        { name: "MPV Player", pkg: "mpv", desc: "Minimalist, GPU-accelerated video player" },
        { name: "OBS Studio", pkg: "obs-studio", desc: "Live streaming and screen recording studio" },
        { name: "GIMP", pkg: "gimp", desc: "Advanced image retouching and photo editing" },
        { name: "Krita", pkg: "krita", desc: "Digital sketching and painting studio" },
        { name: "Kdenlive", pkg: "kdenlive", desc: "Multi-track non-linear video editor" },
        { name: "Audacity", pkg: "audacity", desc: "Audio editor and waveform recorder" },
        { name: "Blender 3D", pkg: "blender", desc: "3D modeling, rigging, simulation, and rendering" },
        { name: "Inkscape", pkg: "inkscape", desc: "Professional vector graphics editor (SVG)" },
        { name: "Gwenview", pkg: "gwenview", desc: "Fast and easy-to-use KDE image viewer" },
        { name: "Spotify", pkg: "spotify (Flatpak)", desc: "Music streaming desktop player" }
    ],
    gaming: [
        { name: "Steam", pkg: "steam (x86_64 multilib)", desc: "Digital gaming store with Proton compatibility" },
        { name: "Lutris", pkg: "lutris", desc: "Open gaming platform for GOG, Epic, and emulators" },
        { name: "Heroic Launcher", pkg: "heroic (Flatpak)", desc: "Epic Games & GOG client for Linux" },
        { name: "MangoHud", pkg: "mangohud (x86_64)", desc: "Vulkan/OpenGL overlay for FPS, temps, and clocks" },
        { name: "GameMode", pkg: "gamemode", desc: "Optimizes CPU and GPU telemetry during gaming" },
        { name: "Discord", pkg: "discord (x86_64)", desc: "Voice, video, and text communication for gamers" },
        { name: "WINE", pkg: "wine (x86_64 multilib)", desc: "Windows compatibility layer for native binaries" },
        { name: "RetroArch", pkg: "retroarch", desc: "Multi-engine emulation frontend for retro games" },
        { name: "Protontricks", pkg: "protontricks (x86_64)", desc: "Winetricks wrapper for Steam Play / Proton" },
        { name: "GOverlay", pkg: "goverlay (x86_64)", desc: "Graphical interface to configure MangoHud overlays" }
    ],
    web: [
        { name: "Mozilla Firefox", pkg: "firefox", desc: "Fast, privacy-focused open web browser" },
        { name: "Chromium", pkg: "chromium", desc: "Open-source browser engine behind Chrome" },
        { name: "qBittorrent", pkg: "qbittorrent", desc: "Feature-rich, ad-free BitTorrent client" },
        { name: "Telegram Desktop", pkg: "telegram-desktop", desc: "Fast and synced messaging application" },
        { name: "Signal Desktop", pkg: "signal-desktop (x86_64)", desc: "End-to-end encrypted desktop messaging" },
        { name: "Element", pkg: "element-desktop", desc: "Decentralized Matrix collaboration and chat" },
        { name: "FileZilla", pkg: "filezilla", desc: "Cross-platform FTP, FTPS, and SFTP client" },
        { name: "uGet", pkg: "uget", desc: "Multi-threaded download manager" }
    ],
    utilities: [
        { name: "Timeshift", pkg: "timeshift", desc: "Automated Btrfs/rsync system restore snapshots" },
        { name: "GParted", pkg: "gparted", desc: "Graphical partition and disk management tool" },
        { name: "KDE Partition Manager", pkg: "partitionmanager", desc: "Native Qt disk partitioning utility" },
        { name: "btop", pkg: "btop", desc: "Modern terminal system & resource monitor" },
        { name: "htop", pkg: "htop", desc: "Classic interactive process viewer" },
        { name: "Fastfetch", pkg: "fastfetch", desc: "Fast system info banner with Twilight logo" },
        { name: "Spectacle", pkg: "spectacle", desc: "Native KDE Plasma screenshot and recording utility" },
        { name: "Flameshot", pkg: "flameshot", desc: "Screenshot and annotation tool" },
        { name: "Baobab", pkg: "baobab", desc: "Visual disk usage analyzer" },
        { name: "BleachBit", pkg: "bleachbit", desc: "Disk space cleaner and privacy utility" }
    ]
};

const GUIDES = {
    dd: {
        title: "Write Bootable USB with dd (Linux & macOS)",
        subtitle: "Recommended zero-dependency method for flashing twilight-os-v1.3-x86.iso directly to any 4 GiB+ USB drive.",
        steps: [
            "Verify your ISO SHA-256 checksum matches f3a7b079...0da62d.",
            "Identify your USB device cleanly (for example /dev/sdb on Linux or /dev/disk4 on macOS) and ensure every partition on it is unmounted.",
            "Flash the ISO block-for-block and sync buffers before unplugging."
        ],
        blocks: [
            {
                label: "Linux (replace /dev/sdX with your USB disk)",
                cmd: "sudo dd bs=4M if=twilight-os-v1.3-x86.iso of=/dev/sdX status=progress oflag=sync"
            },
            {
                label: "macOS (replace diskN with your external USB identifier)",
                cmd: "diskutil unmountDisk /dev/diskN && sudo dd bs=4m if=twilight-os-v1.3-x86.iso of=/dev/rdiskN status=progress"
            }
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
            {
                label: "Verify checksum on the copied Ventoy ISO",
                cmd: "sha256sum /mnt/Ventoy/twilight-os-v1.3-x86.iso"
            }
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
            {
                label: "Verify SHA-256 in Windows PowerShell before flashing",
                cmd: "Get-FileHash .\\twilight-os-v1.3-x86.iso -Algorithm SHA256"
            }
        ],
        note: "Rufus DD Image mode ensures identical raw partition/EFI layout matching Linux dd."
    },
    utm: {
        title: "Run Native ARM64 on Apple Silicon with UTM",
        subtitle: "Run Twilight OS at near-native hypervisor speed on M1 / M2 / M3 / M4 Macs.",
        steps: [
            "Download twilight-os-v1.3-arm.qcow2 (instant desktop boot) or twilight-os-v1.3-arm.iso (live installer).",
            "Open UTM -> '+' -> Virtualize -> Linux.",
            "Allocate at least 4096 MiB RAM and 4 CPU cores, enable VirtIO-GPU display (Display card: virtio-gpu-pci / Apple Virtualization disabled for QEMU ARM64), and attach the QCOW2 disk or ISO.",
            "For QCOW2, set the disk interface to VirtIO; live session auto-logs into liveuser with passwordless sudo."
        ],
        blocks: [
            {
                label: "Verify ARM64 QCOW2 hash on macOS",
                cmd: "shasum -a 256 ~/Downloads/twilight-os-v1.3-arm.qcow2"
            }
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
            {
                label: "ARM64 QCOW2 on Apple Silicon (macOS Homebrew QEMU + HVF)",
                cmd: "cp /opt/homebrew/share/qemu/edk2-arm-vars.fd ./arm-vars.fd && qemu-system-aarch64 -machine virt,accel=hvf -cpu host -smp 4 -m 4096 -drive if=pflash,format=raw,readonly=on,file=/opt/homebrew/share/qemu/edk2-aarch64-code.fd -drive if=pflash,format=raw,file=./arm-vars.fd -device virtio-gpu-pci -drive if=none,id=hd0,file=twilight-os-v1.3-arm.qcow2,format=qcow2 -device virtio-blk-pci,drive=hd0 -netdev user,id=net0 -device virtio-net-pci,netdev=net0"
            },
            {
                label: "x86_64 Live ISO (Linux KVM or macOS QEMU UEFI)",
                cmd: "qemu-img create -f qcow2 twilight-disk.qcow2 25G && qemu-system-x86_64 -machine q35 -cpu max -smp 4 -m 4096 -drive if=pflash,format=raw,readonly=on,file=/usr/share/edk2/x64/OVMF_CODE.4m.fd -device virtio-vga -cdrom twilight-os-v1.3-x86.iso -drive file=twilight-disk.qcow2,if=virtio,format=qcow2 -netdev user,id=net0 -device virtio-net-pci,netdev=net0"
            }
        ],
        note: "On Linux QEMU replace OVMF path if needed (e.g. /usr/share/OVMF/OVMF_CODE.fd); on Apple Silicon macOS use /opt/homebrew/share/qemu/edk2-x86_64-code.fd."
    }
};

let toastTimer = null;
let currentCategory = "office";

function escapeHtml(text) {
    return String(text)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

function showToast(message) {
    const toast = document.getElementById("copyToast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2000);
}

async function copyText(text, triggerBtn) {
    if (!text) return;
    try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(text);
        } else {
            const area = document.createElement("textarea");
            area.value = text;
            area.style.position = "fixed";
            area.style.opacity = "0";
            document.body.appendChild(area);
            area.select();
            document.execCommand("copy");
            document.body.removeChild(area);
        }
        showToast("Copied to clipboard");
        if (triggerBtn) {
            const orig = triggerBtn.textContent;
            triggerBtn.textContent = "Copied ✓";
            triggerBtn.classList.add("copied");
            setTimeout(() => {
                triggerBtn.textContent = orig;
                triggerBtn.classList.remove("copied");
            }, 1500);
        }
    } catch (_) {
        showToast("Copy unavailable — select text manually");
    }
}

function selectHeroArch(archKey) {
    const meta = RELEASE_META[archKey];
    if (!meta) return;

    document.querySelectorAll(".arch-tab").forEach(btn => {
        const isActive = btn.dataset.arch === archKey;
        btn.classList.toggle("active", isActive);
        btn.setAttribute("aria-selected", isActive ? "true" : "false");
    });

    const primaryBtn = document.getElementById("heroPrimaryBtn");
    const primaryLabel = document.getElementById("heroPrimaryLabel");
    const secondaryBtn = document.getElementById("heroSecondaryBtn");
    const fileChip = document.getElementById("heroFileChip");
    const sizeChip = document.getElementById("heroSizeChip");
    const shaVal = document.getElementById("heroShaValue");
    const copyBtn = document.getElementById("heroCopyShaBtn");

    if (primaryBtn) primaryBtn.href = meta.url;
    if (primaryLabel) primaryLabel.textContent = meta.primaryLabel;
    if (secondaryBtn) {
        secondaryBtn.href = meta.secondaryUrl;
        secondaryBtn.textContent = meta.secondaryLabel;
        if (meta.secondaryExternal) {
            secondaryBtn.setAttribute("target", "_blank");
            secondaryBtn.setAttribute("rel", "noopener");
        } else {
            secondaryBtn.removeAttribute("target");
            secondaryBtn.removeAttribute("rel");
        }
    }
    if (fileChip) fileChip.innerHTML = `<code>${escapeHtml(meta.file)}</code>`;
    if (sizeChip) sizeChip.textContent = `${meta.sizeBytes} (< 2 GiB)`;
    if (shaVal) shaVal.textContent = meta.sha256;
    if (copyBtn) copyBtn.dataset.copy = meta.sha256;
}

function renderApps(category, query = "") {
    const container = document.getElementById("appsContainer");
    if (!container) return;

    const trimmed = query.trim().toLowerCase();
    let items = [];

    if (trimmed) {
        items = Object.values(APP_DATA).flat().filter(app =>
            app.name.toLowerCase().includes(trimmed) ||
            app.pkg.toLowerCase().includes(trimmed) ||
            app.desc.toLowerCase().includes(trimmed)
        );
    } else {
        items = APP_DATA[category] || [];
    }

    if (items.length === 0) {
        container.innerHTML = `<div class="app-empty">No matching curated applications found for "${escapeHtml(trimmed)}".</div>`;
        return;
    }

    container.innerHTML = items.map(app => `
        <article class="app-item">
            <div class="app-item-head">
                <div class="app-title">${escapeHtml(app.name)}</div>
                <span class="app-pkg">${escapeHtml(app.pkg)}</span>
            </div>
            <div class="app-desc">${escapeHtml(app.desc)}</div>
        </article>
    `).join("");
}

function renderGuide(guideKey) {
    const panel = document.getElementById("guidePanel");
    const data = GUIDES[guideKey];
    if (!panel || !data) return;

    document.querySelectorAll(".guide-tab").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.guide === guideKey);
    });

    const stepsHtml = data.steps.map(step => `<li>${escapeHtml(step)}</li>`).join("");
    const blocksHtml = data.blocks.map(block => `
        <div class="guide-cmd-block">
            <div class="guide-cmd-head">
                <span>${escapeHtml(block.label)}</span>
                <button type="button" class="btn-copy-inline" data-copy="${escapeHtml(block.cmd)}">Copy</button>
            </div>
            <pre class="guide-pre"><code>${escapeHtml(block.cmd)}</code></pre>
        </div>
    `).join("");

    panel.innerHTML = `
        <div class="guide-header">
            <h3>${escapeHtml(data.title)}</h3>
            <p>${escapeHtml(data.subtitle)}</p>
        </div>
        <ol class="guide-steps">${stepsHtml}</ol>
        <div class="guide-commands">${blocksHtml}</div>
        <div class="guide-note">💡 ${escapeHtml(data.note)}</div>
    `;
}

function setupMobileNav() {
    const mobileMenuBtn = document.getElementById("mobileMenuBtn");
    const navLinks = document.getElementById("navLinks");
    if (!mobileMenuBtn || !navLinks) return;

    const closeMenu = () => {
        navLinks.classList.remove("nav-active");
        mobileMenuBtn.classList.remove("open");
        mobileMenuBtn.setAttribute("aria-expanded", "false");
        document.body.classList.remove("menu-locked");
    };

    mobileMenuBtn.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("nav-active");
        mobileMenuBtn.classList.toggle("open", isOpen);
        mobileMenuBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
        document.body.classList.toggle("menu-locked", isOpen);
    });

    navLinks.querySelectorAll(".nav-item").forEach(item => {
        item.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", evt => {
        if (evt.key === "Escape") closeMenu();
    });
}

function hydrateLiveStatus() {
    const ciStatusEl = document.getElementById("ciStatus");
    const releaseTagEl = document.getElementById("releaseTag");

    fetch("https://api.github.com/repos/ard-tube/twilight-os/releases/latest")
        .then(res => (res.ok ? res.json() : null))
        .then(rel => {
            if (rel && rel.tag_name && releaseTagEl) {
                releaseTagEl.textContent = `${rel.tag_name} (Verified)`;
            }
        })
        .catch(() => {});

    fetch("https://api.github.com/repos/ard-tube/twilight-os/actions/workflows/build.yml/runs?per_page=1")
        .then(res => (res.ok ? res.json() : null))
        .then(data => {
            if (!ciStatusEl || !data || !Array.isArray(data.workflow_runs) || data.workflow_runs.length === 0) return;
            const latestRun = data.workflow_runs[0];
            if (latestRun.status === "in_progress" || latestRun.status === "queued") {
                ciStatusEl.textContent = "⏳ Building Release...";
                ciStatusEl.style.color = "#cba6f7";
            } else if (latestRun.conclusion === "success") {
                ciStatusEl.textContent = "✓ x86_64 & ARM64 Passing";
                ciStatusEl.style.color = "#a6e3a1";
            }
        })
        .catch(() => {});
}

document.addEventListener("DOMContentLoaded", () => {
    selectHeroArch("x86_64");
    renderApps("office");
    renderGuide("dd");
    setupMobileNav();
    hydrateLiveStatus();

    document.querySelectorAll(".arch-tab").forEach(btn => {
        btn.addEventListener("click", () => selectHeroArch(btn.dataset.arch));
    });

    document.querySelectorAll(".app-tab").forEach(btn => {
        btn.addEventListener("click", () => {
            currentCategory = btn.dataset.category;
            document.querySelectorAll(".app-tab").forEach(t => t.classList.remove("active"));
            btn.classList.add("active");
            const searchInput = document.getElementById("appSearchInput");
            if (searchInput) searchInput.value = "";
            renderApps(currentCategory);
        });
    });

    const searchInput = document.getElementById("appSearchInput");
    if (searchInput) {
        searchInput.addEventListener("input", e => {
            renderApps(currentCategory, e.target.value);
        });
    }

    document.querySelectorAll(".guide-tab").forEach(btn => {
        btn.addEventListener("click", () => renderGuide(btn.dataset.guide));
    });

    document.addEventListener("click", evt => {
        const copyBtn = evt.target.closest("[data-copy]");
        if (copyBtn) {
            copyText(copyBtn.dataset.copy, copyBtn);
        }
    });
});
