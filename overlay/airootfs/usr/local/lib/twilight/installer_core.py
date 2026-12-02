#!/usr/bin/env python3
"""
Twilight OS Installer Core Engine
Shared installation backend used by both twilight-installer-gui and twilight-installer-cli.
Supports:
  - UEFI (GPT + FAT32 ESP) and Legacy BIOS (MBR or GPT+bios_grub for >2TB)
  - Automatic Erase Disk (ext4 or btrfs with @ / @home subvolumes) and Manual Partitioning
  - Live boot-device protection, NTP sync, pacman keyring readiness, mirror verification
  - Clean pacstrap + KDE Plasma 6 + GRUB + ZRAM + Branding + Driver/App Suites
"""

from __future__ import annotations

import json
import os
import platform
import re
import shutil
import signal
import subprocess
import sys
import time
import urllib.request
from pathlib import Path
from typing import Callable, Optional

VERSION = "1.4.0"
MOUNT_ROOT = Path("/mnt")

USERNAME_RE = re.compile(r"^[a-z_][a-z0-9_-]{0,31}$")
HOSTNAME_RE = re.compile(r"^[a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?$")
TIMEZONE_RE = re.compile(r"^[A-Za-z0-9_+-]+(?:/[A-Za-z0-9_+-]+)*$")
LOCALE_RE = re.compile(r"^[a-z]{2,3}(?:_[A-Z]{2})?(?:\.UTF-8|\.utf8)?$")
KEYMAP_RE = re.compile(r"^[a-zA-Z0-9_-]{1,32}$")

TIMEZONES = {
    "Africa": ["Africa/Cairo", "Africa/Johannesburg", "Africa/Lagos", "Africa/Nairobi"],
    "America": [
        "America/New_York", "America/Chicago", "America/Denver", "America/Los_Angeles",
        "America/Toronto", "America/Sao_Paulo", "America/Mexico_City", "America/Argentina/Buenos_Aires",
    ],
    "Asia": [
        "Asia/Istanbul", "Asia/Dubai", "Asia/Kolkata", "Asia/Shanghai",
        "Asia/Tokyo", "Asia/Seoul", "Asia/Singapore", "Asia/Bangkok",
        "Asia/Riyadh", "Asia/Tehran", "Asia/Jerusalem",
    ],
    "Australia": ["Australia/Sydney", "Australia/Melbourne", "Australia/Perth"],
    "Europe": [
        "Europe/London", "Europe/Berlin", "Europe/Paris", "Europe/Rome",
        "Europe/Madrid", "Europe/Amsterdam", "Europe/Moscow", "Europe/Warsaw",
        "Europe/Stockholm", "Europe/Helsinki", "Europe/Athens", "Europe/Bucharest",
    ],
    "Pacific": ["Pacific/Auckland", "Pacific/Fiji", "Pacific/Honolulu"],
    "UTC": ["UTC"],
}

LOCALES = [
    ("en_US.UTF-8", "English (United States)"),
    ("en_GB.UTF-8", "English (United Kingdom)"),
    ("de_DE.UTF-8", "Deutsch (Germany)"),
    ("fr_FR.UTF-8", "Français (France)"),
    ("es_ES.UTF-8", "Español (Spain)"),
    ("it_IT.UTF-8", "Italiano (Italy)"),
    ("pt_BR.UTF-8", "Português (Brazil)"),
    ("nl_NL.UTF-8", "Nederlands (Netherlands)"),
    ("pl_PL.UTF-8", "Polski (Poland)"),
    ("ru_RU.UTF-8", "Русский (Russia)"),
    ("tr_TR.UTF-8", "Türkçe (Turkey)"),
    ("ar_SA.UTF-8", "العربية (Saudi Arabia)"),
    ("ja_JP.UTF-8", "日本語 (Japan)"),
    ("ko_KR.UTF-8", "한국어 (Korea)"),
    ("zh_CN.UTF-8", "简体中文 (China)"),
]

KEYBOARD_LAYOUTS = [
    ("us", "US English"),
    ("gb", "UK English"),
    ("de", "German"),
    ("fr", "French"),
    ("es", "Spanish"),
    ("it", "Italian"),
    ("pt", "Portuguese"),
    ("br", "Brazilian Portuguese"),
    ("nl", "Dutch"),
    ("pl", "Polish"),
    ("ru", "Russian"),
    ("tr", "Turkish"),
    ("ar", "Arabic"),
    ("jp", "Japanese"),
    ("kr", "Korean"),
]

# 47 official Arch repository packages + 3 curated Flatpak apps = 50 total apps.
# Every pacman package name below is verified against official Arch core/extra/multilib repos.
SOFTWARE_CATEGORIES = {
    "📝 Office & Productivity": [
        ("libreoffice-fresh", "LibreOffice Fresh Office Suite", True, "pacman"),
        ("obsidian", "Obsidian Markdown Knowledge Base", True, "pacman"),
        ("okular", "Okular Universal Document Viewer", True, "pacman"),
        ("evince", "Evince Lightweight Document Viewer", False, "pacman"),
        ("code", "Visual Studio Code (OSS build)", True, "pacman"),
        ("thunderbird", "Thunderbird Mail & Calendar Client", False, "pacman"),
        ("ghostwriter", "Ghostwriter Distraction-free Markdown Editor", False, "pacman"),
        ("calibre", "Calibre E-Book Library Manager", False, "pacman"),
        ("gimagereader-qt", "gImageReader OCR Client", False, "pacman"),
        ("kate", "Kate Advanced KDE Text Editor", True, "pacman"),
    ],
    "🎨 Media & Entertainment": [
        ("vlc", "VLC Media Player", True, "pacman"),
        ("mpv", "MPV Minimal High-Performance Player", True, "pacman"),
        ("obs-studio", "OBS Studio Screen Recorder & Streaming", False, "pacman"),
        ("audacity", "Audacity Multi-track Audio Editor", False, "pacman"),
        ("kdenlive", "Kdenlive Advanced Video Editor", False, "pacman"),
        ("gimp", "GIMP Advanced Image Editor", True, "pacman"),
        ("krita", "Krita Digital Painting Studio", False, "pacman"),
        ("blender", "Blender 3D Modeling & Animation", False, "pacman"),
        ("inkscape", "Inkscape Vector Graphics Editor", False, "pacman"),
        ("gwenview", "Gwenview KDE Image Viewer", True, "pacman"),
    ],
    "🎮 Gaming & Performance": [
        ("steam", "Steam Gaming Platform (multilib)", True, "multilib"),
        ("lutris", "Lutris Open Gaming Platform", True, "pacman"),
        ("mangohud", "MangoHud Vulkan/OpenGL Overlay", True, "pacman"),
        ("gamemode", "Feral GameMode Performance Optimizer", True, "pacman"),
        ("discord", "Discord Voice & Chat Messenger", True, "pacman"),
        ("retroarch", "RetroArch Multi-system Emulator", False, "pacman"),
        ("protontricks", "Protontricks WINE Management Tool", False, "pacman"),
        ("goverlay", "GOverlay GUI for MangoHud & vkBasalt", False, "pacman"),
        ("wine", "WINE Compatibility Layer", True, "pacman"),
    ],
    "🌐 Web & Communication": [
        ("firefox", "Mozilla Firefox Privacy Browser", True, "pacman"),
        ("chromium", "Chromium Open-Source Browser", False, "pacman"),
        ("qbittorrent", "qBittorrent BitTorrent Client", True, "pacman"),
        ("telegram-desktop", "Telegram Desktop Messenger", True, "pacman"),
        ("signal-desktop", "Signal Private Messenger", False, "pacman"),
        ("element-desktop", "Element Matrix Chat Client", False, "pacman"),
        ("filezilla", "FileZilla FTP/SFTP Client", False, "pacman"),
        ("uget", "uGet Download Manager", False, "pacman"),
    ],
    "🛠️ System Utilities": [
        ("timeshift", "Timeshift System Backup & Restore", True, "pacman"),
        ("gparted", "GParted Partition Manager", True, "pacman"),
        ("partitionmanager", "KDE Partition Manager", True, "pacman"),
        ("btop", "btop Resource Monitor", True, "pacman"),
        ("htop", "htop Interactive Process Viewer", True, "pacman"),
        ("fastfetch", "Fastfetch System Info", True, "pacman"),
        ("spectacle", "Spectacle KDE Screenshot Tool", True, "pacman"),
        ("flameshot", "Flameshot Screenshot & Annotation", False, "pacman"),
        ("baobab", "Disk Usage Analyzer (Baobab)", False, "pacman"),
        ("bleachbit", "BleachBit System Cleaner", False, "pacman"),
    ],
    "📦 Curated Flatpak Apps (Flathub)": [
        ("com.spotify.Client", "Spotify Music Streaming", False, "flatpak"),
        ("com.heroicgameslauncher.hgl", "Heroic Games Launcher (Epic & GOG)", False, "flatpak"),
        ("net.cozic.joplin_desktop", "Joplin Encrypted Notes", False, "flatpak"),
    ],
}

FLATPAK_IDS = {
    pkg
    for items in SOFTWARE_CATEGORIES.values()
    for pkg, _desc, _default, kind in items
    if kind == "flatpak"
}

MULTILIB_PKGS = {
    pkg
    for items in SOFTWARE_CATEGORIES.values()
    for pkg, _desc, _default, kind in items
    if kind == "multilib"
}

DRIVER_PACKAGES_X86 = {
    "nvidia": ["nvidia-open", "nvidia-utils", "nvidia-settings", "nvidia-prime"],
    "amd": ["mesa", "vulkan-radeon", "xf86-video-amdgpu"],
    "intel": ["mesa", "vulkan-intel", "intel-media-driver"],
}

DRIVER_MULTILIB_X86 = {
    "nvidia": ["lib32-nvidia-utils"],
    "amd": ["lib32-mesa", "lib32-vulkan-radeon"],
    "intel": ["lib32-mesa", "lib32-vulkan-intel"],
}

DRIVER_PACKAGES_ARM64 = {
    "nvidia": [],
    "amd": ["mesa", "vulkan-radeon"],
    "intel": ["mesa"],
}

XKB_TO_VCONSOLE = {
    "gb": "uk",
    "jp": "jp106",
    "kr": "us",
    "ar": "us",
    "br": "br-abnt2",
    "pt": "pt-latin1",
    "de": "de-latin1",
    "fr": "fr-latin1",
    "es": "es",
    "it": "it",
    "nl": "nl",
    "pl": "pl",
    "ru": "ru",
    "tr": "trq",
    "us": "us",
}


def is_uefi() -> bool:
    return Path("/sys/firmware/efi/efivars").is_dir()


def get_arch() -> str:
    return platform.machine()


def is_x86() -> bool:
    return get_arch() in ("x86_64", "amd64")


def part_path(disk: str, part_num: int) -> str:
    """Return proper partition path (/dev/nvme0n1p1 vs /dev/sda1)."""
    if disk[-1].isdigit():
        return f"{disk}p{part_num}"
    return f"{disk}{part_num}"


def format_bytes(num_bytes: int) -> str:
    for unit in ("B", "KiB", "MiB", "GiB", "TiB"):
        if num_bytes < 1024.0:
            return f"{num_bytes:.1f} {unit}"
        num_bytes /= 1024.0
    return f"{num_bytes:.1f} PiB"


def detect_boot_disk() -> Optional[str]:
    """Identify the physical disk containing the live ISO boot media so it cannot be wiped."""
    for probe in ("/run/archiso/bootmnt", "/run/archiso/img_dev", "/"):
        if not os.path.exists(probe):
            continue
        try:
            src = subprocess.check_output(
                ["findmnt", "-n", "-o", "SOURCE", probe],
                text=True, timeout=5, stderr=subprocess.DEVNULL,
            ).strip()
            if not src.startswith("/dev/"):
                continue
            # Strip btrfs subvol suffix like /dev/sda2[/@]
            src = src.split("[", 1)[0]
            pk = subprocess.check_output(
                ["lsblk", "-no", "PKNAME", src],
                text=True, timeout=5, stderr=subprocess.DEVNULL,
            ).strip()
            if pk:
                return f"/dev/{pk.splitlines()[0].strip()}"
            if os.path.exists(src):
                return src
        except Exception:
            continue
    return None


def list_disks() -> list[dict]:
    """Return installable block disks, excluding virtual/optical/read-only and the live boot disk."""
    boot_disk = detect_boot_disk()
    disks = []
    try:
        raw = subprocess.check_output(
            ["lsblk", "-J", "-d", "-b", "-o", "NAME,PATH,SIZE,MODEL,TRAN,RM,TYPE,RO"],
            text=True, timeout=10, stderr=subprocess.DEVNULL,
        )
        data = json.loads(raw)
        for dev in data.get("blockdevices", []):
            name = dev.get("name", "")
            path = dev.get("path") or f"/dev/{name}"
            if dev.get("type") != "disk":
                continue
            if name.startswith(("loop", "airoot", "sr", "ram", "zram", "fd")):
                continue
            if dev.get("ro"):
                continue
            size_b = int(dev.get("size") or 0)
            if size_b <= 0:
                continue
            disks.append({
                "path": path,
                "name": name,
                "size_bytes": size_b,
                "size_human": format_bytes(size_b),
                "model": (dev.get("model") or "Disk").strip(),
                "tran": (dev.get("tran") or "").upper(),
                "removable": bool(dev.get("rm")),
                "is_boot_disk": (boot_disk == path),
            })
    except Exception:
        pass
    return disks


def list_partitions(disk: Optional[str] = None) -> list[dict]:
    """Return partitions (optionally filtered to a disk) for manual partitioning mode."""
    boot_disk = detect_boot_disk()
    cmd = ["lsblk", "-J", "-b", "-o", "NAME,PATH,PKNAME,SIZE,FSTYPE,PARTTYPENAME,MOUNTPOINT,LABEL,TYPE"]
    if disk:
        cmd.append(disk)
    parts = []
    try:
        raw = subprocess.check_output(cmd, text=True, timeout=10, stderr=subprocess.DEVNULL)
        data = json.loads(raw)

        def walk(nodes: list[dict]):
            for n in nodes:
                if n.get("type") == "part":
                    p = n.get("path") or f"/dev/{n.get('name', '')}"
                    pk = n.get("pkname")
                    parent_dev = f"/dev/{pk}" if pk else ""
                    if boot_disk and parent_dev == boot_disk:
                        continue
                    size_b = int(n.get("size") or 0)
                    parts.append({
                        "path": p,
                        "name": n.get("name", ""),
                        "size_bytes": size_b,
                        "size_human": format_bytes(size_b),
                        "fstype": n.get("fstype") or "",
                        "parttype": n.get("parttypename") or "",
                        "mountpoint": n.get("mountpoint") or "",
                        "label": n.get("label") or "",
                    })
                if "children" in n:
                    walk(n["children"])

        walk(data.get("blockdevices", []))
    except Exception:
        pass
    return parts


def detect_gpus() -> list[str]:
    """Detect GPU vendor descriptions via lspci."""
    gpus = []
    try:
        out = subprocess.check_output(
            ["lspci", "-nn"], text=True, timeout=10, stderr=subprocess.DEVNULL
        )
        for line in out.splitlines():
            if any(k in line for k in ("VGA", "3D", "Display")):
                parts = line.split(": ", 1)
                if len(parts) > 1:
                    gpus.append(parts[1].strip())
    except Exception:
        pass
    return gpus


def check_network(timeout: float = 5.0) -> tuple[bool, str]:
    """Check if network & package repository access is available."""
    url = "https://geo.mirror.pkgbuild.com/" if is_x86() else "http://mirror.archlinuxarm.org/"
    try:
        req = urllib.request.Request(url, method="HEAD", headers={"User-Agent": f"TwilightInstaller/{VERSION}"})
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            if resp.status < 400:
                return True, "Connected to package repositories"
    except Exception as e:
        return False, f"Offline or mirror unreachable ({e})"
    return False, "Network check failed"


def detect_timezone() -> str:
    try:
        link = os.readlink("/etc/localtime")
        if "/zoneinfo/" in link:
            return link.split("/zoneinfo/", 1)[1]
    except OSError:
        pass
    try:
        out = subprocess.check_output(
            ["timedatectl", "show", "-p", "Timezone", "--value"],
            text=True, timeout=5, stderr=subprocess.DEVNULL,
        ).strip()
        if out:
            return out
    except Exception:
        pass
    return "UTC"


def resolve_vconsole_keymap(xkb: str) -> str:
    candidate = XKB_TO_VCONSOLE.get(xkb, xkb)
    kbd_root = Path("/usr/share/kbd/keymaps")
    if kbd_root.is_dir():
        for match in kbd_root.rglob(f"{candidate}.map.gz"):
            if match.is_file():
                return candidate
        for match in kbd_root.rglob(f"{xkb}.map.gz"):
            if match.is_file():
                return xkb
    return "us" if candidate not in ("uk", "de-latin1", "fr-latin1", "es", "it", "trq") else candidate


def validate_config(cfg: dict) -> list[str]:
    """Validate installation configuration before touching any disk."""
    errors: list[str] = []

    username = (cfg.get("username") or "").strip()
    if not username:
        errors.append("Username is required.")
    elif username in ("root", "liveuser"):
        errors.append(f"Username '{username}' is reserved.")
    elif not USERNAME_RE.match(username):
        errors.append("Username must start with a letter or underscore and contain only a-z, 0-9, '-' or '_'.")

    hostname = (cfg.get("hostname") or "").strip()
    if not hostname:
        errors.append("Hostname is required.")
    elif not HOSTNAME_RE.match(hostname):
        errors.append("Hostname must be 1-63 chars (letters, digits, hyphens, not starting/ending with '-').")

    pw = cfg.get("password") or ""
    pw2 = cfg.get("password_confirm")
    if not pw:
        errors.append("Password is required.")
    elif len(pw) < 4:
        errors.append("Password must be at least 4 characters.")
    elif any(ch in pw for ch in ("\r", "\n", "\x00")):
        errors.append("Password cannot contain control characters or newlines.")
    elif pw2 is not None and pw != pw2:
        errors.append("User passwords do not match.")

    realname = (cfg.get("realname") or "").strip()
    if any(ch in realname for ch in (":", "\r", "\n", "\x00")):
        errors.append("Full Name cannot contain ':' or control characters.")

    if not cfg.get("root_same_password", True):
        rpw = cfg.get("root_password") or ""
        rpw2 = cfg.get("root_password_confirm")
        if not rpw or len(rpw) < 4:
            errors.append("Root password must be at least 4 characters.")
        elif any(ch in rpw for ch in ("\r", "\n", "\x00")):
            errors.append("Root password cannot contain control characters or newlines.")
        elif rpw2 is not None and rpw != rpw2:
            errors.append("Root passwords do not match.")

    tz = cfg.get("timezone") or "UTC"
    if not TIMEZONE_RE.match(tz) or not (Path("/usr/share/zoneinfo") / tz).exists():
        errors.append(f"Invalid timezone: {tz}")

    loc = cfg.get("locale") or "en_US.UTF-8"
    if not LOCALE_RE.match(loc):
        errors.append(f"Invalid locale: {loc}")

    kb = cfg.get("keyboard") or "us"
    if not KEYMAP_RE.match(kb):
        errors.append(f"Invalid keyboard layout: {kb}")

    mode = cfg.get("partition_mode", "erase")
    boot_disk = detect_boot_disk()
    if mode == "erase":
        disk = (cfg.get("disk") or "").strip()
        if not disk or not Path(disk).exists():
            errors.append("No valid target disk selected.")
        elif boot_disk and disk == boot_disk:
            errors.append(f"Cannot erase live boot disk {disk}.")
        if cfg.get("filesystem", "ext4") not in ("ext4", "btrfs"):
            errors.append("Filesystem must be 'ext4' or 'btrfs'.")
    elif mode == "custom":
        root_part = (cfg.get("root_part") or "").strip()
        if not root_part or not Path(root_part).exists():
            errors.append("No valid root partition selected for custom partitioning.")
        if is_uefi():
            efi_part = (cfg.get("efi_part") or "").strip()
            if not efi_part or not Path(efi_part).exists():
                errors.append("An EFI System Partition is required on UEFI systems.")
    else:
        errors.append(f"Unsupported partition mode: {mode}")

    return errors


# ──────────────────────────────────────────────────────────────────────────────
# Subprocess Execution Helpers
# ──────────────────────────────────────────────────────────────────────────────

def _run(
    cmd: list[str],
    log_cb: Callable[[str], None],
    check: bool = True,
    stdin_text: Optional[str] = None,
) -> int:
    log_cb(f"$ {' '.join(cmd)}")
    if stdin_text is not None:
        proc = subprocess.run(
            cmd,
            input=stdin_text,
            text=True,
            stdout=subprocess.PIPE,
            stderr=subprocess.STDOUT,
        )
        for line in (proc.stdout or "").splitlines():
            log_cb(line)
        if check and proc.returncode != 0:
            raise RuntimeError(f"Command failed ({proc.returncode}): {' '.join(cmd)}")
        return proc.returncode

    proc = subprocess.Popen(
        cmd,
        stdout=subprocess.PIPE,
        stderr=subprocess.STDOUT,
        text=True,
        bufsize=1,
    )
    assert proc.stdout is not None
    for line in proc.stdout:
        log_cb(line.rstrip("\r\n"))
    rc = proc.wait()
    if check and rc != 0:
        raise RuntimeError(f"Command failed ({rc}): {' '.join(cmd)}")
    return rc


def _terminate_mount_holders(mount_root: Path) -> None:
    """Stop gpg-agent or stray processes still holding open handles under /mnt."""
    gnupg_dir = mount_root / "etc/pacman.d/gnupg"
    if gnupg_dir.is_dir():
        subprocess.run(["gpgconf", "--homedir", str(gnupg_dir), "--kill", "all"], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

    prefix = str(mount_root.resolve())
    my_pid = os.getpid()
    pids: list[int] = []
    for entry in Path("/proc").iterdir():
        if not entry.name.isdigit():
            continue
        pid = int(entry.name)
        if pid in (1, my_pid):
            continue
        matched = False
        for link_name in ("root", "cwd", "exe"):
            try:
                target = os.readlink(entry / link_name)
                if target == prefix or target.startswith(prefix + "/"):
                    matched = True
                    break
            except OSError:
                pass
        if not matched:
            try:
                for fd in (entry / "fd").iterdir():
                    try:
                        target = os.readlink(fd)
                        if target == prefix or target.startswith(prefix + "/"):
                            matched = True
                            break
                    except OSError:
                        pass
            except OSError:
                pass
        if matched:
            pids.append(pid)

    for sig in (signal.SIGTERM, signal.SIGKILL):
        alive: list[int] = []
        for pid in pids:
            try:
                os.kill(pid, sig)
                alive.append(pid)
            except ProcessLookupError:
                pass
            except OSError:
                pass
        if not alive:
            break
        time.sleep(0.5)


def _cleanup_mounts(log_cb: Callable[[str], None], disk: Optional[str] = None) -> None:
    if disk:
        try:
            out = subprocess.check_output(
                ["lsblk", "-rn", "-o", "PATH,TYPE", disk],
                text=True, stderr=subprocess.DEVNULL,
            )
            for line in out.splitlines():
                cols = line.split()
                if len(cols) >= 2 and cols[1] == "part":
                    subprocess.run(["swapoff", cols[0]], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
                    subprocess.run(["umount", "-lf", cols[0]], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        except Exception:
            pass
    if subprocess.run(["mountpoint", "-q", str(MOUNT_ROOT)], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL).returncode == 0:
        _terminate_mount_holders(MOUNT_ROOT)
        rc = _run(["umount", "-R", str(MOUNT_ROOT)], log_cb, check=False)
        if rc != 0:
            _run(["umount", "-R", "-l", str(MOUNT_ROOT)], log_cb, check=False)


def _wait_for_pacman_init(log_cb: Callable[[str], None]) -> None:
    for _ in range(45):
        res = subprocess.run(
            ["systemctl", "is-active", "pacman-init.service"],
            capture_output=True, text=True,
        )
        state = res.stdout.strip()
        if state in ("active", "inactive", "failed", "unknown", ""):
            break
        log_cb("Waiting for pacman keyring initialization (pacman-init.service)...")
        time.sleep(2)


def _ensure_mirrors(log_cb: Callable[[str], None]) -> None:
    mirrorlist = Path("/etc/pacman.d/mirrorlist")
    if mirrorlist.is_file():
        lines = [
            ln.strip() for ln in mirrorlist.read_text(encoding="utf-8", errors="ignore").splitlines()
            if ln.strip().startswith("Server =")
        ]
        if lines:
            return
    log_cb("No active mirrors found; adding GeoIP fallback package mirror...")
    if is_x86():
        mirrorlist.write_text(
            "Server = https://fastly.mirror.pkgbuild.com/$repo/os/$arch\n"
            "Server = https://geo.mirror.pkgbuild.com/$repo/os/$arch\n",
            encoding="utf-8",
        )
    else:
        mirrorlist.write_text("Server = http://mirror.archlinuxarm.org/aarch64/$repo\n", encoding="utf-8")


def _enable_parallel_downloads(pacman_conf: Path, count: int = 4) -> None:
    if not pacman_conf.is_file():
        return
    txt = pacman_conf.read_text(encoding="utf-8")
    if re.search(r"^[# ]*ParallelDownloads\s*=", txt, flags=re.MULTILINE):
        new_txt = re.sub(
            r"^[# ]*ParallelDownloads\s*=.*",
            f"ParallelDownloads = {count}",
            txt,
            flags=re.MULTILINE,
        )
    else:
        new_txt = txt.replace("[options]\n", f"[options]\nParallelDownloads = {count}\n", 1)
    if not re.search(r"^\s*DisableDownloadTimeout\b", new_txt, flags=re.MULTILINE):
        if re.search(r"^#\s*DisableDownloadTimeout\b", new_txt, flags=re.MULTILINE):
            new_txt = re.sub(r"^#\s*DisableDownloadTimeout\b", "DisableDownloadTimeout", new_txt, flags=re.MULTILINE)
        else:
            new_txt = new_txt.replace("[options]\n", "[options]\nDisableDownloadTimeout\n", 1)
    if new_txt != txt:
        pacman_conf.write_text(new_txt, encoding="utf-8")


def _enable_multilib(pacman_conf: Path) -> None:
    if not pacman_conf.is_file():
        return
    txt = pacman_conf.read_text(encoding="utf-8")
    new_txt = re.sub(
        r"^#\[multilib\]\n#Include\s*=",
        "[multilib]\nInclude =",
        txt,
        flags=re.MULTILINE,
    )
    if new_txt != txt:
        pacman_conf.write_text(new_txt, encoding="utf-8")


def _partition_and_mount(cfg: dict, log_cb: Callable[[str], None]) -> tuple[str, Optional[str]]:
    """Partition/format/mount target root (and ESP on UEFI). Returns (disk, efi_part)."""
    mode = cfg.get("partition_mode", "erase")
    fs = cfg.get("filesystem", "ext4")
    uefi = is_uefi()

    if mode == "erase":
        disk = cfg["disk"]
        _cleanup_mounts(log_cb, disk)

        size_bytes = int(subprocess.check_output(
            ["blockdev", "--getsize64", disk], text=True
        ).strip())

        _run(["wipefs", "-af", disk], log_cb, check=False)

        if uefi:
            _run(["parted", "-s", disk, "mklabel", "gpt"], log_cb)
            _run(["parted", "-s", disk, "mkpart", "ESP", "fat32", "1MiB", "513MiB"], log_cb)
            _run(["parted", "-s", disk, "set", "1", "esp", "on"], log_cb)
            _run(["parted", "-s", disk, "mkpart", "TwilightRoot", fs, "513MiB", "100%"], log_cb)
            efi_part = part_path(disk, 1)
            root_part = part_path(disk, 2)
        elif size_bytes > 2 * 1024**4:
            _run(["parted", "-s", disk, "mklabel", "gpt"], log_cb)
            _run(["parted", "-s", disk, "mkpart", "biosgrub", "1MiB", "3MiB"], log_cb)
            _run(["parted", "-s", disk, "set", "1", "bios_grub", "on"], log_cb)
            _run(["parted", "-s", disk, "mkpart", "TwilightRoot", fs, "3MiB", "100%"], log_cb)
            efi_part = None
            root_part = part_path(disk, 2)
        else:
            _run(["parted", "-s", disk, "mklabel", "msdos"], log_cb)
            _run(["parted", "-s", disk, "mkpart", "primary", fs, "1MiB", "100%"], log_cb)
            _run(["parted", "-s", disk, "set", "1", "boot", "on"], log_cb)
            efi_part = None
            root_part = part_path(disk, 1)

        _run(["partprobe", disk], log_cb, check=False)
        _run(["udevadm", "settle", "--timeout=10"], log_cb, check=False)

        if efi_part:
            _run(["mkfs.fat", "-F", "32", "-n", "TWILIGHTEFI", efi_part], log_cb)
        if fs == "btrfs":
            _run(["mkfs.btrfs", "-f", "-L", "TWILIGHTROOT", root_part], log_cb)
        else:
            _run(["mkfs.ext4", "-F", "-L", "TWILIGHTROOT", root_part], log_cb)
    else:
        _cleanup_mounts(log_cb)
        root_part = cfg["root_part"]
        efi_part = cfg.get("efi_part") if uefi else None
        for p in (root_part, efi_part):
            if p:
                subprocess.run(["swapoff", p], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
                subprocess.run(["umount", "-lf", p], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        disk = detect_parent_disk(root_part) or ""
        if cfg.get("format_root", True):
            if fs == "btrfs":
                _run(["mkfs.btrfs", "-f", "-L", "TWILIGHTROOT", root_part], log_cb)
            else:
                _run(["mkfs.ext4", "-F", "-L", "TWILIGHTROOT", root_part], log_cb)
        if efi_part and cfg.get("format_efi", False):
            _run(["mkfs.fat", "-F", "32", "-n", "TWILIGHTEFI", efi_part], log_cb)

    # Mount root (with @ / @home subvolumes for btrfs)
    MOUNT_ROOT.mkdir(parents=True, exist_ok=True)
    if fs == "btrfs":
        _run(["mount", root_part, str(MOUNT_ROOT)], log_cb)
        if not (MOUNT_ROOT / "@").exists():
            _run(["btrfs", "subvolume", "create", str(MOUNT_ROOT / "@")], log_cb)
        if not (MOUNT_ROOT / "@home").exists():
            _run(["btrfs", "subvolume", "create", str(MOUNT_ROOT / "@home")], log_cb)
        _run(["umount", str(MOUNT_ROOT)], log_cb)
        _run(["mount", "-o", "subvol=@,compress=zstd,noatime", root_part, str(MOUNT_ROOT)], log_cb)
        (MOUNT_ROOT / "home").mkdir(parents=True, exist_ok=True)
        _run(["mount", "-o", "subvol=@home,compress=zstd,noatime", root_part, str(MOUNT_ROOT / "home")], log_cb)
    else:
        _run(["mount", root_part, str(MOUNT_ROOT)], log_cb)

    if efi_part:
        efi_dir = MOUNT_ROOT / "boot" / "efi"
        efi_dir.mkdir(parents=True, exist_ok=True)
        _run(["mount", efi_part, str(efi_dir)], log_cb)

    return disk, efi_part


def detect_parent_disk(part: str) -> Optional[str]:
    try:
        pk = subprocess.check_output(
            ["lsblk", "-no", "PKNAME", part], text=True, stderr=subprocess.DEVNULL
        ).strip()
        if pk:
            return f"/dev/{pk.splitlines()[0].strip()}"
    except Exception:
        pass
    return None


def _deploy_target_branding(username: str, keyboard: str, log_cb: Callable[[str], None]) -> None:
    """Copy Twilight OS branding, Look-and-Feel, SDDM theme, and user configs to /mnt (without live autologin)."""
    copies = [
        ("/usr/share/wallpapers/Twilight", MOUNT_ROOT / "usr/share/wallpapers/Twilight", True),
        ("/usr/share/plasma/look-and-feel/org.twilightos.desktop",
         MOUNT_ROOT / "usr/share/plasma/look-and-feel/org.twilightos.desktop", True),
        ("/usr/share/twilight", MOUNT_ROOT / "usr/share/twilight", True),
        ("/usr/share/sddm/themes/breeze/theme.conf.user",
         MOUNT_ROOT / "usr/share/sddm/themes/breeze/theme.conf.user", False),
        ("/etc/systemd/system-preset/00-twilight.preset",
         MOUNT_ROOT / "etc/systemd/system-preset/00-twilight.preset", False),
        ("/etc/nftables.conf", MOUNT_ROOT / "etc/nftables.conf", False),
        ("/etc/sysctl.d/99-twilight-hardening.conf",
         MOUNT_ROOT / "etc/sysctl.d/99-twilight-hardening.conf", False),
        ("/etc/sddm.conf.d/10-twilight.conf", MOUNT_ROOT / "etc/sddm.conf.d/10-twilight.conf", False),
        ("/etc/xdg/kdeglobals", MOUNT_ROOT / "etc/xdg/kdeglobals", False),
        ("/etc/xdg/kcm-about-distrorc", MOUNT_ROOT / "etc/xdg/kcm-about-distrorc", False),
        ("/etc/xdg/kscreenlockerrc", MOUNT_ROOT / "etc/xdg/kscreenlockerrc", False),
        ("/etc/xdg/autostart/twilight-wallpaper.desktop",
         MOUNT_ROOT / "etc/xdg/autostart/twilight-wallpaper.desktop", False),
        ("/usr/local/bin/twilight-wallpaper-init",
         MOUNT_ROOT / "usr/local/bin/twilight-wallpaper-init", False),
        ("/usr/local/bin/apply-twilight-branding",
         MOUNT_ROOT / "usr/local/bin/apply-twilight-branding", False),
        ("/etc/pacman.d/hooks/99-twilight-branding.hook",
         MOUNT_ROOT / "etc/pacman.d/hooks/99-twilight-branding.hook", False),
        ("/usr/share/icons/hicolor/scalable/apps/twilight-os.svg",
         MOUNT_ROOT / "usr/share/icons/hicolor/scalable/apps/twilight-os.svg", False),
        ("/usr/share/pixmaps/twilight-os.svg",
         MOUNT_ROOT / "usr/share/pixmaps/twilight-os.svg", False),
    ]

    for src_s, dst, is_dir in copies:
        src = Path(src_s)
        if not src.exists():
            continue
        if is_dir:
            dst.parent.mkdir(parents=True, exist_ok=True)
            if dst.exists():
                shutil.rmtree(dst)
            shutil.copytree(src, dst, symlinks=True)
        else:
            dst.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(src, dst)

    for exe in ("apply-twilight-branding", "twilight-wallpaper-init"):
        p = MOUNT_ROOT / "usr/local/bin" / exe
        if p.exists():
            p.chmod(0o755)
    for cfg_path in (
        MOUNT_ROOT / "etc/nftables.conf",
        MOUNT_ROOT / "etc/sysctl.d/99-twilight-hardening.conf",
        MOUNT_ROOT / "etc/xdg/kcm-about-distrorc",
    ):
        if cfg_path.exists():
            cfg_path.chmod(0o644)

    # Ensure autologin and live-only files are NOT present on target
    for live_only in (
        MOUNT_ROOT / "etc/sddm.conf.d/autologin.conf",
        MOUNT_ROOT / "etc/twilight-live",
        MOUNT_ROOT / "etc/sudoers.d/liveuser",
        MOUNT_ROOT / "etc/polkit-1/rules.d/49-twilight-live.rules",
        MOUNT_ROOT / "etc/xdg/autostart/twilight-installer-autostart.desktop",
    ):
        if live_only.exists():
            live_only.unlink()

    # Copy skel dotfiles (.bashrc, .bash_profile, fastfetch, lockscreen) cleanly without live autolock disable
    skel_target = MOUNT_ROOT / "etc/skel"
    (skel_target / ".config/fastfetch").mkdir(parents=True, exist_ok=True)
    if Path("/etc/skel/.config/fastfetch/config.jsonc").exists():
        shutil.copy2("/etc/skel/.config/fastfetch/config.jsonc", skel_target / ".config/fastfetch/config.jsonc")
    if Path("/etc/xdg/kscreenlockerrc").exists():
        shutil.copy2("/etc/xdg/kscreenlockerrc", skel_target / ".config/kscreenlockerrc")
    if Path("/usr/share/twilight/branding/bashrc").exists():
        shutil.copy2("/usr/share/twilight/branding/bashrc", skel_target / ".bashrc")
    if Path("/etc/skel/.bash_profile").exists():
        shutil.copy2("/etc/skel/.bash_profile", skel_target / ".bash_profile")

    # Configure KDE keyboard layout in skel & target user home
    (skel_target / ".config").mkdir(parents=True, exist_ok=True)
    (skel_target / ".config/kxkbrc").write_text(
        f"[Layout]\nDisplayNames=\nLayoutList={keyboard}\nUse=true\n",
        encoding="utf-8",
    )

    user_home = MOUNT_ROOT / "home" / username
    if user_home.is_dir():
        shutil.copytree(skel_target, user_home, dirs_exist_ok=True, symlinks=True)
        _run(["arch-chroot", str(MOUNT_ROOT), "chown", "-R", f"{username}:{username}", f"/home/{username}"], log_cb, check=False)
        user_home.chmod(0o750)

    _run(["arch-chroot", str(MOUNT_ROOT), "/usr/local/bin/apply-twilight-branding"], log_cb, check=False)


def run_installation(
    cfg: dict,
    progress_cb: Optional[Callable[[int, str], None]] = None,
    log_cb: Optional[Callable[[str], None]] = None,
) -> None:
    """Execute complete Twilight OS installation onto target disk."""
    def emit_progress(pct: int, msg: str) -> None:
        if progress_cb:
            progress_cb(pct, msg)

    def emit_log(line: str) -> None:
        if log_cb:
            log_cb(line)

    if os.geteuid() != 0:
        raise PermissionError("Installation requires root privileges.")

    errors = validate_config(cfg)
    if errors:
        raise ValueError("Invalid configuration:\n- " + "\n- ".join(errors))

    emit_progress(2, "Running pre-flight checks...")
    ok, net_msg = check_network()
    if not ok:
        raise RuntimeError(f"Internet connection required for package installation: {net_msg}")

    _run(["timedatectl", "set-ntp", "true"], emit_log, check=False)
    _wait_for_pacman_init(emit_log)
    _ensure_mirrors(emit_log)
    _enable_parallel_downloads(Path("/etc/pacman.conf"), 4)

    if is_x86() and cfg.get("multilib", True):
        _enable_multilib(Path("/etc/pacman.conf"))

    emit_progress(6, "Refreshing live package databases...")
    _run(["pacman", "-Sy", "--noconfirm"], emit_log)

    install_succeeded = False
    try:
        emit_progress(12, "Partitioning and formatting storage...")
        disk, _efi_part = _partition_and_mount(cfg, emit_log)

        emit_progress(22, "Installing base system and KDE Plasma 6 (this may take several minutes)...")
        arch = "x86_64" if is_x86() else "aarch64"
        base_pkgs = [
            "base",
            "linux" if arch == "x86_64" else "linux-aarch64",
            "linux-firmware",
            "sudo",
            "nano",
            "networkmanager",
            "nftables",
            "dosfstools",
            "e2fsprogs",
            "ntfs-3g",
            "zram-generator",
            "grub",
            "os-prober",
        ]
        if arch == "x86_64":
            base_pkgs.extend(["amd-ucode", "intel-ucode"])
        else:
            base_pkgs.append("archlinuxarm-keyring")
        if is_uefi():
            base_pkgs.append("efibootmgr")
        if cfg.get("filesystem", "ext4") == "btrfs":
            base_pkgs.append("btrfs-progs")

        desktop_pkgs = [
            "plasma-desktop", "plasma-workspace", "plasma-nm", "plasma-pa",
            "kscreen", "sddm", "sddm-kcm", "systemsettings", "kinfocenter",
            "polkit-kde-agent", "konsole", "dolphin", "ark",
            "noto-fonts", "breeze", "breeze-icons", "breeze-gtk", "kde-gtk-config",
            "qt6-wayland", "xdg-desktop-portal", "xdg-desktop-portal-kde",
            "mesa", "pipewire", "pipewire-pulse", "pipewire-alsa", "wireplumber",
            "fastfetch", "htop",
        ]

        for attempt in range(1, 4):
            rc_pac = _run(["pacstrap", "-K", str(MOUNT_ROOT), *base_pkgs, *desktop_pkgs], emit_log, check=False)
            if rc_pac == 0:
                break
            if attempt == 3:
                raise RuntimeError(f"pacstrap failed after 3 attempts (exit code {rc_pac})")
            emit_log(f"pacstrap attempt {attempt} failed (exit {rc_pac}); retrying with cached packages...")
            time.sleep(3)

        emit_progress(60, "Generating fstab and configuring system identity...")
        fstab_out = subprocess.check_output(["genfstab", "-U", str(MOUNT_ROOT)], text=True)
        (MOUNT_ROOT / "etc/fstab").write_text(fstab_out, encoding="utf-8")

        # Ensure /mnt/etc/resolv.conf is not a dangling symlink so chroot DNS & NetworkManager work reliably
        target_resolv = MOUNT_ROOT / "etc/resolv.conf"
        if target_resolv.is_symlink() or target_resolv.exists():
            target_resolv.unlink()
        if Path("/etc/resolv.conf").exists():
            shutil.copy2("/etc/resolv.conf", target_resolv)
        else:
            target_resolv.write_text("nameserver 1.1.1.1\nnameserver 8.8.8.8\n", encoding="utf-8")

        # Timezone
        tz = cfg.get("timezone", "UTC")
        _run(["arch-chroot", str(MOUNT_ROOT), "ln", "-sf", f"/usr/share/zoneinfo/{tz}", "/etc/localtime"], emit_log)
        _run(["arch-chroot", str(MOUNT_ROOT), "hwclock", "--systohc"], emit_log, check=False)

        # Locale
        locale = cfg.get("locale", "en_US.UTF-8")
        locale_gen = MOUNT_ROOT / "etc/locale.gen"
        lg_txt = locale_gen.read_text(encoding="utf-8")
        for loc in {locale, "en_US.UTF-8"}:
            pattern = rf"^#\s*{re.escape(loc)}\b"
            if re.search(pattern, lg_txt, flags=re.MULTILINE):
                lg_txt = re.sub(pattern, loc, lg_txt, flags=re.MULTILINE)
            elif not re.search(rf"^{re.escape(loc)}\b", lg_txt, flags=re.MULTILINE):
                lg_txt += f"\n{loc} UTF-8\n"
        locale_gen.write_text(lg_txt, encoding="utf-8")
        _run(["arch-chroot", str(MOUNT_ROOT), "locale-gen"], emit_log)
        (MOUNT_ROOT / "etc/locale.conf").write_text(f"LANG={locale}\n", encoding="utf-8")

        # Keyboard & Console + X11/SDDM layout
        kb = cfg.get("keyboard", "us")
        vconsole_km = resolve_vconsole_keymap(kb)
        (MOUNT_ROOT / "etc/vconsole.conf").write_text(f"KEYMAP={vconsole_km}\n", encoding="utf-8")
        x11_kbd = MOUNT_ROOT / "etc/X11/xorg.conf.d/00-keyboard.conf"
        x11_kbd.parent.mkdir(parents=True, exist_ok=True)
        x11_kbd.write_text(
            'Section "InputClass"\n'
            '        Identifier "system-keyboard"\n'
            '        MatchIsKeyboard "on"\n'
            f'        Option "XkbLayout" "{kb}"\n'
            'EndSection\n',
            encoding="utf-8",
        )

        # Hostname & hosts
        hostname = cfg["hostname"].strip()
        (MOUNT_ROOT / "etc/hostname").write_text(f"{hostname}\n", encoding="utf-8")
        (MOUNT_ROOT / "etc/hosts").write_text(
            f"127.0.0.1\tlocalhost\n::1\t\tlocalhost\n127.0.1.1\t{hostname}.localdomain\t{hostname}\n",
            encoding="utf-8",
        )

        # ZRAM swap
        zram_alg = "zstd" if is_x86() else "lzo-rle"
        (MOUNT_ROOT / "etc/systemd/zram-generator.conf").write_text(
            f"[zram0]\nzram-size = min(ram / 2, 4096)\ncompression-algorithm = {zram_alg}\n",
            encoding="utf-8",
        )

        # Enable multilib in target if selected on x86_64 and preserve ParallelDownloads
        _enable_parallel_downloads(MOUNT_ROOT / "etc/pacman.conf", 4)
        use_multilib = is_x86() and bool(cfg.get("multilib", True))
        if use_multilib:
            _enable_multilib(MOUNT_ROOT / "etc/pacman.conf")
            _run(["arch-chroot", str(MOUNT_ROOT), "pacman", "-Sy", "--noconfirm"], emit_log)

        emit_progress(68, "Creating user account and security configuration...")
        username = cfg["username"].strip()
        realname = (cfg.get("realname") or username).strip()
        groups = "audio,video,render,storage,optical,input,power"
        if cfg.get("sudo", True):
            groups = f"wheel,{groups}"

        _run(
            ["arch-chroot", str(MOUNT_ROOT), "useradd", "-m", "-G", groups, "-c", realname, "-s", "/bin/bash", username],
            emit_log,
        )
        # Set passwords safely via stdin (never written to disk)
        _run(
            ["arch-chroot", str(MOUNT_ROOT), "chpasswd"],
            emit_log,
            stdin_text=f"{username}:{cfg['password']}\n",
        )
        root_pw = cfg["password"] if cfg.get("root_same_password", True) else cfg["root_password"]
        _run(
            ["arch-chroot", str(MOUNT_ROOT), "chpasswd"],
            emit_log,
            stdin_text=f"root:{root_pw}\n",
        )

        if cfg.get("sudo", True):
            sudoers_file = MOUNT_ROOT / "etc/sudoers.d/10-wheel"
            sudoers_file.parent.mkdir(parents=True, exist_ok=True)
            sudoers_file.write_text("%wheel ALL=(ALL:ALL) ALL\n", encoding="utf-8")
            sudoers_file.chmod(0o440)
            _run(["arch-chroot", str(MOUNT_ROOT), "visudo", "-cf", "/etc/sudoers.d/10-wheel"], emit_log)

        emit_progress(75, "Installing selected GPU drivers and software suites...")
        selected_pkgs = [p for p in cfg.get("packages", []) if p not in FLATPAK_IDS]
        selected_flatpaks = [p for p in cfg.get("packages", []) if p in FLATPAK_IDS]

        if not use_multilib:
            selected_pkgs = [p for p in selected_pkgs if p not in MULTILIB_PKGS]

        drv_map = DRIVER_PACKAGES_X86 if is_x86() else DRIVER_PACKAGES_ARM64
        selected_drivers = list(cfg.get("drivers", []))
        drv_pkgs: list[str] = []
        for d in selected_drivers:
            drv_pkgs.extend(drv_map.get(d, []))
            if use_multilib:
                drv_pkgs.extend(DRIVER_MULTILIB_X86.get(d, []))

        extra_pkgs = list(dict.fromkeys(drv_pkgs + selected_pkgs))
        if extra_pkgs:
            try:
                avail_pkgs = subprocess.check_output(
                    ["arch-chroot", str(MOUNT_ROOT), "pacman", "-Slq"],
                    text=True, timeout=30, stderr=subprocess.DEVNULL,
                )
                avail_grps = subprocess.check_output(
                    ["arch-chroot", str(MOUNT_ROOT), "pacman", "-Sgq"],
                    text=True, timeout=30, stderr=subprocess.DEVNULL,
                )
                avail_set = set(avail_pkgs.splitlines()) | set(avail_grps.splitlines())
                filtered = [p for p in extra_pkgs if p in avail_set]
                skipped = [p for p in extra_pkgs if p not in avail_set]
                if skipped:
                    emit_log(f"Skipping packages unavailable in configured repos: {', '.join(skipped)}")
                extra_pkgs = filtered
            except Exception:
                pass
        if extra_pkgs:
            rc = _run(
                ["arch-chroot", str(MOUNT_ROOT), "pacman", "-S", "--noconfirm", "--needed", *extra_pkgs],
                emit_log,
                check=False,
            )
            if rc != 0:
                emit_log("Batch install encountered an issue; retrying packages individually...")
                for pkg in extra_pkgs:
                    _run(
                        ["arch-chroot", str(MOUNT_ROOT), "pacman", "-S", "--noconfirm", "--needed", pkg],
                        emit_log,
                        check=False,
                    )

        if cfg.get("flatpak", True):
            emit_progress(84, "Configuring Flatpak & Flathub...")
            _run(["arch-chroot", str(MOUNT_ROOT), "pacman", "-S", "--noconfirm", "--needed", "flatpak"], emit_log, check=False)
            _run(
                ["arch-chroot", str(MOUNT_ROOT), "flatpak", "remote-add", "--if-not-exists",
                 "flathub", "https://dl.flathub.org/repo/flathub.flatpakrepo"],
                emit_log,
                check=False,
            )
            for app_id in selected_flatpaks:
                _run(["arch-chroot", str(MOUNT_ROOT), "flatpak", "install", "--noninteractive", "-y", "flathub", app_id], emit_log, check=False)

        emit_progress(89, "Configuring initramfs and installing GRUB bootloader...")
        _run(["arch-chroot", str(MOUNT_ROOT), "mkinitcpio", "-P"], emit_log)

        grub_default = MOUNT_ROOT / "etc/default/grub"
        if grub_default.is_file():
            gtxt = grub_default.read_text(encoding="utf-8")
            gtxt = re.sub(r'^GRUB_DISTRIBUTOR=.*', 'GRUB_DISTRIBUTOR="Twilight OS"', gtxt, flags=re.MULTILINE)
            extra_kopts: list[str] = []
            if "nvidia" in selected_drivers and is_x86() and "nvidia_drm.modeset=1" not in gtxt:
                extra_kopts.append("nvidia_drm.modeset=1")
            if cfg.get("filesystem") == "btrfs" and "rootfstype=btrfs" not in gtxt:
                extra_kopts.append("rootfstype=btrfs")
            if extra_kopts:
                opts_str = " ".join(extra_kopts)
                gtxt = re.sub(
                    r'^GRUB_CMDLINE_LINUX_DEFAULT="([^"]*)"',
                    lambda m: f'GRUB_CMDLINE_LINUX_DEFAULT="{(m.group(1) + " " + opts_str).strip()}"',
                    gtxt,
                    flags=re.MULTILINE,
                )
            if re.search(r'^#?GRUB_DISABLE_OS_PROBER=', gtxt, flags=re.MULTILINE):
                gtxt = re.sub(r'^#?GRUB_DISABLE_OS_PROBER=.*', 'GRUB_DISABLE_OS_PROBER=false', gtxt, flags=re.MULTILINE)
            else:
                gtxt += "\nGRUB_DISABLE_OS_PROBER=false\n"
            grub_default.write_text(gtxt, encoding="utf-8")

        if is_uefi():
            efi_target = "x86_64-efi" if is_x86() else "arm64-efi"
            rc_nvram = _run([
                "arch-chroot", str(MOUNT_ROOT), "grub-install",
                f"--target={efi_target}",
                "--efi-directory=/boot/efi",
                "--bootloader-id=Twilight OS",
                "--recheck",
            ], emit_log, check=False)
            # Always also install fallback EFI path so VMs / strict UEFI firmwares always find it
            _run([
                "arch-chroot", str(MOUNT_ROOT), "grub-install",
                f"--target={efi_target}",
                "--efi-directory=/boot/efi",
                "--removable",
                "--recheck",
            ], emit_log, check=(rc_nvram != 0))
        else:
            if not disk:
                raise RuntimeError("Target disk unknown for BIOS GRUB installation.")
            _run([
                "arch-chroot", str(MOUNT_ROOT), "grub-install",
                "--target=i386-pc",
                "--recheck",
                disk,
            ], emit_log)

        _run(["arch-chroot", str(MOUNT_ROOT), "grub-mkconfig", "-o", "/boot/grub/grub.cfg"], emit_log)

        grub_cfg = MOUNT_ROOT / "boot/grub/grub.cfg"
        if not grub_cfg.is_file():
            raise RuntimeError("GRUB configuration file was not generated!")

        # Fallback safeguard on ARM64 if upstream 10_linux skips /boot/Image
        if not is_x86() and "menuentry " not in grub_cfg.read_text(encoding="utf-8", errors="ignore"):
            emit_log("No menuentry detected in ARM64 grub.cfg; generating /boot/Image fallback menuentry.")
            root_uuid = subprocess.check_output(
                ["findmnt", "-no", "UUID", str(MOUNT_ROOT)], text=True, stderr=subprocess.DEVNULL
            ).strip()
            root_arg = f"UUID={root_uuid}" if root_uuid else subprocess.check_output(
                ["findmnt", "-no", "SOURCE", str(MOUNT_ROOT)], text=True
            ).split("[", 1)[0].strip()
            subvol_opt = " rootfstype=btrfs rootflags=subvol=@" if cfg.get("filesystem") == "btrfs" else ""
            grub_cfg.write_text(
                'set default="0"\n'
                'set timeout=5\n\n'
                'menuentry "Twilight OS (ARM64 - KDE Plasma 6)" {\n'
                f'    linux /boot/Image root={root_arg}{subvol_opt} rw quiet loglevel=3\n'
                '    initrd /boot/initramfs-linux.img\n'
                '}\n',
                encoding="utf-8",
            )

        emit_progress(95, "Applying Twilight OS branding, desktop presets, and services...")
        _deploy_target_branding(username, kb, emit_log)

        _run(
            ["arch-chroot", str(MOUNT_ROOT), "systemctl", "disable",
             "sshd.service", "sshd.socket",
             "systemd-networkd.service", "systemd-networkd.socket", "systemd-networkd-wait-online.service",
             "plasma-login-manager.service"],
            emit_log,
            check=False,
        )
        _run(
            ["arch-chroot", str(MOUNT_ROOT), "systemctl", "enable", "--force",
             "sddm.service", "NetworkManager.service", "systemd-timesyncd.service"],
            emit_log,
        )
        _run(["arch-chroot", str(MOUNT_ROOT), "systemctl", "enable", "nftables.service"], emit_log, check=False)
        _run(["arch-chroot", str(MOUNT_ROOT), "systemctl", "enable", "fstrim.timer"], emit_log, check=False)
        _run(["arch-chroot", str(MOUNT_ROOT), "systemctl", "set-default", "graphical.target"], emit_log)

        emit_progress(98, "Syncing disks and unmounting target filesystems...")
        _run(["sync"], emit_log, check=False)
        _cleanup_mounts(emit_log)
        install_succeeded = True
        emit_progress(100, "Twilight OS installation completed successfully!")
    finally:
        if not install_succeeded:
            _cleanup_mounts(emit_log)


def main() -> int:
    if len(sys.argv) >= 2 and sys.argv[1] == "--apply":
        cfg = json.loads(sys.stdin.read())

        def on_progress(pct: int, msg: str) -> None:
            print(json.dumps({"type": "progress", "pct": pct, "msg": msg}), flush=True)

        def on_log(line: str) -> None:
            print(json.dumps({"type": "log", "line": line}), flush=True)

        try:
            run_installation(cfg, progress_cb=on_progress, log_cb=on_log)
            return 0
        except Exception as exc:
            print(json.dumps({"type": "error", "error": str(exc)}), flush=True)
            return 1

    print("Usage: installer_core.py --apply < config.json")
    return 1


if __name__ == "__main__":
    sys.exit(main())
