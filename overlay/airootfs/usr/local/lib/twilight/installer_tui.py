#!/usr/bin/env python3
"""Guided Twilight OS Terminal Installer powered by installer_core.py."""
import getpass
import sys

sys.path.insert(0, "/usr/local/lib/twilight")
import installer_core as core


def main() -> int:
    print("\n=== Twilight OS Guided Terminal Installer ===\n")
    ok, msg = core.check_network()
    print(f"Network status: {'OK' if ok else 'OFFLINE'} - {msg}")
    if not ok:
        print("Please connect to the internet first (e.g. via nmcli or nmtui).")
        return 1

    disks = [d for d in core.list_disks() if not d["is_boot_disk"]]
    if not disks:
        print("No installable target disks detected.")
        return 1

    print("\nAvailable target disks:")
    for idx, d in enumerate(disks, 1):
        print(f"  {idx}) {d['path']} ({d['size_human']} - {d['model']})")

    choice = input(f"Select disk [1-{len(disks)}]: ").strip()
    try:
        disk = disks[int(choice) - 1]["path"]
    except Exception:
        print("Invalid selection.")
        return 1

    fs = input("Filesystem [ext4/btrfs] (default: ext4): ").strip().lower() or "ext4"
    tz = input(f"Timezone (default: {core.detect_timezone()}): ").strip() or core.detect_timezone()
    loc = input("Locale (default: en_US.UTF-8): ").strip() or "en_US.UTF-8"
    kb = input("Keyboard layout [us/gb/de/fr/es/tr/...] (default: us): ").strip() or "us"
    realname = input("Full Name (default: Twilight User): ").strip() or "Twilight User"
    username = input("Username (lowercase): ").strip()
    hostname = input("Hostname (default: twilight-pc): ").strip() or "twilight-pc"
    while True:
        pw = getpass.getpass("Password (min 4 chars): ")
        pw2 = getpass.getpass("Confirm password: ")
        if len(pw) >= 4 and pw == pw2:
            break
        print("Passwords do not match or are shorter than 4 chars. Try again.")

    install_apps = input("Install recommended software suites? [Y/n] (default: Y): ").strip().lower()
    if install_apps in ("", "y", "yes"):
        pkgs = [
            pkg
            for items in core.SOFTWARE_CATEGORIES.values()
            for pkg, _desc, default, _kind in items
            if default and (_kind != "multilib" or core.is_x86())
        ]
    else:
        pkgs = ["fastfetch", "btop", "firefox"]
    gpus = " ".join(core.detect_gpus()).lower()
    drivers = []
    if core.is_x86() and "nvidia" in gpus:
        drivers.append("nvidia")
    if "amd" in gpus or "ati" in gpus or not gpus:
        drivers.append("amd")
    if core.is_x86() and ("intel" in gpus or not gpus):
        drivers.append("intel")

    cfg = {
        "version": core.VERSION,
        "locale": loc,
        "timezone": tz,
        "keyboard": kb,
        "partition_mode": "erase",
        "disk": disk,
        "filesystem": fs,
        "realname": realname,
        "username": username,
        "hostname": hostname,
        "password": pw,
        "password_confirm": pw2,
        "sudo": True,
        "root_same_password": True,
        "packages": pkgs,
        "drivers": drivers,
        "flatpak": True,
        "multilib": core.is_x86(),
    }

    errs = core.validate_config(cfg)
    if errs:
        print("\nValidation failed:")
        for e in errs:
            print(f"  - {e}")
        return 1

    print(f"\nWARNING: ALL DATA ON {disk} WILL BE PERMANENTLY ERASED!")
    confirm = input("Type YES to start installation: ").strip()
    if confirm != "YES":
        print("Cancelled.")
        return 0

    core.run_installation(
        cfg,
        progress_cb=lambda pct, m: print(f"\n[{pct}%] {m}", flush=True),
        log_cb=lambda line: print(f"  {line}", flush=True),
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
