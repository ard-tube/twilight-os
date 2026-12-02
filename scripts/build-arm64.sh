#!/usr/bin/env bash
# ==============================================================================
# Twilight OS ARM64 (AArch64) Builder — v1.4
# Builds a bootable UEFI live ISO and a pre-configured QCOW2 disk image for:
#   - UTM (Apple Silicon M1/M2/M3/M4)
#   - VMware Fusion (Apple Silicon)
#   - VirtualBox 7+ (ARM preview)
# ==============================================================================
set -euo pipefail

PURPLE='\033[0;35m'
CYAN='\033[0;36m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

RAW_VER="${1:-${TWILIGHT_VERSION:-v1.4}}"
if [[ -z "$RAW_VER" || "$RAW_VER" == "main" ]]; then
    VERSION="v1.4"
else
    VERSION="${RAW_VER//\//-}"
fi

log_info()    { echo -e "${CYAN}→ $1${NC}"; }
log_success() { echo -e "${GREEN}✓ $1${NC}"; }
log_warn()    { echo -e "${YELLOW}⚠ $1${NC}"; }
log_error()   { echo -e "${RED}✗ $1${NC}"; }

if [[ $EUID -ne 0 ]]; then
    log_error "This script must be run as root (or with sudo)."
    exit 1
fi

ARCH=$(uname -m)
log_info "Running on architecture: $ARCH"

WORK_DIR="/tmp/twilight-arm-build"
OUT_DIR="$(pwd)/out"
ROOTFS="$WORK_DIR/rootfs"
ISO_DIR="$WORK_DIR/iso"
MNT_DISK="$WORK_DIR/mnt-disk"
EFI_IMG="$WORK_DIR/efi.img"

mkdir -p "$WORK_DIR" "$OUT_DIR"

unmount_chroot() {
    for m in "$ROOTFS/run" "$ROOTFS/dev/pts" "$ROOTFS/dev/shm" "$ROOTFS/dev" "$ROOTFS/sys" "$ROOTFS/proc"; do
        if mountpoint -q "$m" 2>/dev/null; then
            umount -R "$m" 2>/dev/null || umount -l "$m" 2>/dev/null || true
        fi
    done
}

cleanup() {
    log_info "Cleaning up temporary mounts..."
    unmount_chroot
    if mountpoint -q "$MNT_DISK/boot" 2>/dev/null; then umount "$MNT_DISK/boot" || true; fi
    if mountpoint -q "$MNT_DISK" 2>/dev/null; then umount "$MNT_DISK" || true; fi
    if [[ -n "${LOOP:-}" ]] && losetup "$LOOP" 2>/dev/null; then losetup -d "$LOOP" || true; fi
}
trap cleanup EXIT

echo -e "${PURPLE}"
echo "╔════════════════════════════════════════════════════════════╗"
echo "║       Twilight OS ARM64 (AArch64) Image Builder $VERSION       ║"
echo "╚════════════════════════════════════════════════════════════╝"
echo -e "${NC}"

mount_chroot() {
    mkdir -p "$ROOTFS/proc" "$ROOTFS/sys" "$ROOTFS/dev" "$ROOTFS/dev/pts" "$ROOTFS/dev/shm" "$ROOTFS/run"
    mountpoint -q "$ROOTFS/proc" || mount -t proc /proc "$ROOTFS/proc"
    mountpoint -q "$ROOTFS/sys" || mount -t sysfs /sys "$ROOTFS/sys"
    mountpoint -q "$ROOTFS/dev" || mount --bind /dev "$ROOTFS/dev"
    mountpoint -q "$ROOTFS/dev/pts" || mount --bind /dev/pts "$ROOTFS/dev/pts"
    mountpoint -q "$ROOTFS/dev/shm" || mount -t tmpfs tmpfs "$ROOTFS/dev/shm" 2>/dev/null || true
    mountpoint -q "$ROOTFS/run" || mount --bind /run "$ROOTFS/run"

    [[ -e "$ROOTFS/dev/fd" ]] || ln -sf /proc/self/fd "$ROOTFS/dev/fd" 2>/dev/null || true
    [[ -e "$ROOTFS/dev/stdin" ]] || ln -sf /proc/self/fd/0 "$ROOTFS/dev/stdin" 2>/dev/null || true
    [[ -e "$ROOTFS/dev/stdout" ]] || ln -sf /proc/self/fd/1 "$ROOTFS/dev/stdout" 2>/dev/null || true
    [[ -e "$ROOTFS/dev/stderr" ]] || ln -sf /proc/self/fd/2 "$ROOTFS/dev/stderr" 2>/dev/null || true
}

run_in_chroot() {
    mount_chroot
    chroot "$ROOTFS" "$@"
}

# ──────────────────────────────────────────────────────────────────────────────
# 1. Download Arch Linux ARM Generic AArch64 Rootfs
# ──────────────────────────────────────────────────────────────────────────────
TARBALL="$WORK_DIR/ArchLinuxARM-aarch64-latest.tar.gz"
if [[ ! -f "$TARBALL" ]]; then
    log_info "Downloading Arch Linux ARM rootfs..."
    curl -fL --retry 3 --retry-delay 3 -o "$TARBALL" \
        "http://os.archlinuxarm.org/os/ArchLinuxARM-aarch64-latest.tar.gz"
    log_success "Downloaded Arch Linux ARM rootfs tarball"
else
    log_info "Using existing tarball: $TARBALL"
fi

# ──────────────────────────────────────────────────────────────────────────────
# 2. Extract Rootfs
# ──────────────────────────────────────────────────────────────────────────────
log_info "Extracting rootfs to $ROOTFS..."
rm -rf "$ROOTFS"
mkdir -p "$ROOTFS"
bsdtar -xpf "$TARBALL" -C "$ROOTFS"
log_success "Rootfs extracted successfully"

rm -f "$ROOTFS/etc/resolv.conf"
mkdir -p "$ROOTFS/etc"
cat > "$ROOTFS/etc/resolv.conf" << 'EOF'
nameserver 1.1.1.1
nameserver 8.8.8.8
EOF

mkdir -p "$ROOTFS/etc/pacman.d"
cat > "$ROOTFS/etc/pacman.d/mirrorlist" << 'EOF'
Server = http://mirror.archlinuxarm.org/aarch64/$repo
Server = http://fl.us.mirror.archlinuxarm.org/aarch64/$repo
Server = http://nj.us.mirror.archlinuxarm.org/aarch64/$repo
EOF

sed -i 's/^[[:space:]]*CheckSpace/#CheckSpace/' "$ROOTFS/etc/pacman.conf" 2>/dev/null || true
sed -i -E 's/^[#[:space:]]*ParallelDownloads.*/ParallelDownloads = 4/' "$ROOTFS/etc/pacman.conf" 2>/dev/null || true
sed -i 's/^SigLevel.*/SigLevel = Never/' "$ROOTFS/etc/pacman.conf" 2>/dev/null || true
sed -i 's/^LocalFileSigLevel.*/LocalFileSigLevel = Never/' "$ROOTFS/etc/pacman.conf" 2>/dev/null || true

log_info "Initializing pacman keys for Arch Linux ARM..."
run_in_chroot pacman-key --init || true
run_in_chroot pacman-key --populate archlinuxarm || true

# ──────────────────────────────────────────────────────────────────────────────
# 3. Install Packages inside AArch64 chroot
# ──────────────────────────────────────────────────────────────────────────────
log_info "Updating system and installing desktop packages..."

PKGS=(
    linux-aarch64
    grub
    efibootmgr
    dosfstools
    e2fsprogs
    btrfs-progs
    parted
    gptfdisk
    arch-install-scripts
    pciutils
    pv
    ntfs-3g
    os-prober
    zram-generator
    mkinitcpio-archiso
    plasma-desktop
    plasma-workspace
    plasma-nm
    plasma-pa
    kscreen
    sddm
    sddm-kcm
    systemsettings
    kinfocenter
    polkit-kde-agent
    konsole
    dolphin
    ark
    partitionmanager
    breeze
    breeze-icons
    breeze-gtk
    kde-gtk-config
    mesa
    qt6-wayland
    xdg-desktop-portal
    xdg-desktop-portal-kde
    pipewire
    pipewire-pulse
    pipewire-alsa
    wireplumber
    networkmanager
    nftables
    sudo
    nano
    htop
    fastfetch
    noto-fonts
    dialog
    python-pyqt6
    archlinuxarm-keyring
)

run_in_chroot pacman -Syu --noconfirm
run_in_chroot pacman -S --noconfirm --needed "${PKGS[@]}" || {
    log_warn "Some non-essential packages failed to install. Continuing..."
}
run_in_chroot pacman -S --noconfirm --needed archinstall 2>/dev/null || true

sed -i 's/^SigLevel = Never/SigLevel = Required DatabaseOptional/' "$ROOTFS/etc/pacman.conf" 2>/dev/null || true
sed -i 's/^LocalFileSigLevel = Never/LocalFileSigLevel = Optional/' "$ROOTFS/etc/pacman.conf" 2>/dev/null || true
run_in_chroot pacman-key --populate archlinuxarm || true

run_in_chroot mkinitcpio -P 2>/dev/null || true
log_success "Packages and kernel ready in ARM64 rootfs"

# ──────────────────────────────────────────────────────────────────────────────
# 4. Apply Twilight OS Branding, Themes & Overlays
# ──────────────────────────────────────────────────────────────────────────────
log_info "Deploying Twilight OS overlay, branding, and configs..."

if [[ -d "overlay/airootfs" ]]; then
    cp -r overlay/airootfs/. "$ROOTFS/"
    find "$ROOTFS" \( -name '.DS_Store' -o -name '*.pyc' -o -name '__pycache__' \) -exec rm -rf {} + 2>/dev/null || true
    chmod +x "$ROOTFS"/usr/local/bin/* 2>/dev/null || true
    chmod +x "$ROOTFS"/usr/local/lib/twilight/* 2>/dev/null || true
fi

# Configure UTF-8 locale on ARM64 rootfs (prevents SDDM C-locale fallback warnings)
sed -i 's/^#en_US\.UTF-8/en_US.UTF-8/' "$ROOTFS/etc/locale.gen" 2>/dev/null || true
grep -q '^en_US\.UTF-8 UTF-8' "$ROOTFS/etc/locale.gen" || echo 'en_US.UTF-8 UTF-8' >> "$ROOTFS/etc/locale.gen"
run_in_chroot locale-gen
echo 'LANG=en_US.UTF-8' > "$ROOTFS/etc/locale.conf"

# Live user setup (replace ArchLinuxARM default 'alarm' UID/GID 1000 so liveuser reliably owns 1000:1000)
log_info "Configuring liveuser account and autologin..."
run_in_chroot userdel -r alarm 2>/dev/null || true
run_in_chroot groupdel alarm 2>/dev/null || true
run_in_chroot groupadd -f -g 1000 liveuser
if ! run_in_chroot id liveuser >/dev/null 2>&1; then
    run_in_chroot useradd -m -u 1000 -g 1000 -s /bin/bash liveuser
fi
for grp in wheel audio video render storage optical input power network; do
    run_in_chroot groupadd -r "$grp" 2>/dev/null || true
    run_in_chroot usermod -aG "$grp" liveuser 2>/dev/null || true
done
run_in_chroot passwd -d root
run_in_chroot passwd -d liveuser
run_in_chroot id liveuser

mkdir -p "$ROOTFS/etc/sudoers.d"
echo 'liveuser ALL=(ALL:ALL) NOPASSWD: ALL' > "$ROOTFS/etc/sudoers.d/liveuser"
chmod 0750 "$ROOTFS/etc/sudoers.d"
chmod 0440 "$ROOTFS/etc/sudoers.d/liveuser"

if [[ -d "$ROOTFS/etc/polkit-1/rules.d" ]]; then
    run_in_chroot chown -R root:polkitd /etc/polkit-1/rules.d 2>/dev/null || chown -R 0:0 "$ROOTFS/etc/polkit-1/rules.d"
    chmod 0750 "$ROOTFS/etc/polkit-1/rules.d"
    chmod 0644 "$ROOTFS"/etc/polkit-1/rules.d/*.rules 2>/dev/null || true
fi

mkdir -p "$ROOTFS/etc/systemd"
cat > "$ROOTFS/etc/systemd/zram-generator.conf" << 'EOF'
[zram0]
zram-size = min(ram / 2, 4096)
compression-algorithm = lzo-rle
EOF

if [[ -d "$ROOTFS/etc/skel" ]]; then
    mkdir -p "$ROOTFS/home/liveuser"
    cp -a "$ROOTFS"/etc/skel/. "$ROOTFS/home/liveuser/"
    run_in_chroot chown -R 1000:1000 /home/liveuser 2>/dev/null || true
    chmod 750 "$ROOTFS/home/liveuser"
    chmod 755 "$ROOTFS"/home/liveuser/Desktop/*.desktop 2>/dev/null || true
fi

# Disable systemd-networkd and sshd from ArchLinuxARM tarball so NetworkManager & nftables own networking cleanly
run_in_chroot systemctl disable sshd.service sshd.socket systemd-networkd.service systemd-networkd.socket systemd-networkd-wait-online.service 2>/dev/null || true
run_in_chroot systemctl enable --force sddm.service NetworkManager.service systemd-timesyncd.service 2>/dev/null || true
run_in_chroot systemctl enable nftables.service 2>/dev/null || true
run_in_chroot systemctl set-default graphical.target 2>/dev/null || true

if [[ -x "$ROOTFS/usr/local/bin/apply-twilight-branding" ]]; then
    run_in_chroot /usr/local/bin/apply-twilight-branding || true
fi

log_info "Pruning caches and documentation to optimize size..."
rm -rf "$ROOTFS"/var/cache/pacman/pkg/* 2>/dev/null || true
rm -rf "$ROOTFS"/usr/share/doc/* 2>/dev/null || true
rm -rf "$ROOTFS"/usr/share/man/* 2>/dev/null || true

# Build separate live initramfs with archiso hook for the bootable ISO
KVER=$(basename "$(find "$ROOTFS/usr/lib/modules" -mindepth 1 -maxdepth 1 -type d | head -n 1)")
cat > "$ROOTFS/etc/mkinitcpio-archiso.conf" << 'EOF'
HOOKS=(base udev modconf kms archiso archiso_loop_mnt block filesystems keyboard)
COMPRESSION="xz"
EOF
if [[ -n "$KVER" ]]; then
    run_in_chroot mkinitcpio -k "$KVER" -c /etc/mkinitcpio-archiso.conf -g /boot/initramfs-live.img
fi

unmount_chroot

# ──────────────────────────────────────────────────────────────────────────────
# 5. Build Bootable UEFI Live ISO (twilight-os-v1.4-arm.iso)
# ──────────────────────────────────────────────────────────────────────────────
log_info "Building bootable UEFI ARM64 ISO..."

rm -rf "$ISO_DIR"
mkdir -p "$ISO_DIR/boot/grub" "$ISO_DIR/EFI/BOOT" "$ISO_DIR/arch/aarch64"

KERNEL_IMG=""
if [[ -f "$ROOTFS/boot/Image" ]]; then
    KERNEL_IMG="$ROOTFS/boot/Image"
elif [[ -f "$ROOTFS/boot/vmlinuz-linux" ]]; then
    KERNEL_IMG="$ROOTFS/boot/vmlinuz-linux"
elif [[ -f "$ROOTFS/boot/vmlinuz-linux-aarch64" ]]; then
    KERNEL_IMG="$ROOTFS/boot/vmlinuz-linux-aarch64"
else
    KERNEL_IMG=$(find "$ROOTFS/boot" -maxdepth 1 \( -name "Image*" -o -name "vmlinuz*" \) | head -n 1)
fi

cp "$KERNEL_IMG" "$ISO_DIR/boot/Image"
if [[ -f "$ROOTFS/boot/initramfs-live.img" ]]; then
    cp "$ROOTFS/boot/initramfs-live.img" "$ISO_DIR/boot/initramfs-linux.img"
    rm -f "$ROOTFS/boot/initramfs-live.img" "$ROOTFS/etc/mkinitcpio-archiso.conf"
else
    cp "$ROOTFS/boot/initramfs-linux.img" "$ISO_DIR/boot/initramfs-linux.img"
fi

# Mark live environment inside SquashFS only
touch "$ROOTFS/etc/twilight-live"
log_info "Compressing rootfs into SquashFS..."
mksquashfs "$ROOTFS" "$ISO_DIR/arch/aarch64/airootfs.sfs" -comp xz -b 1M -Xdict-size 1M -noappend
(cd "$ISO_DIR/arch/aarch64" && sha512sum airootfs.sfs > airootfs.sfs.sha512)
rm -f "$ROOTFS/etc/twilight-live"

cat > "$ISO_DIR/boot/grub/grub.cfg" << EOF
set default="0"
set timeout=5
set color_normal=light-gray/black
set color_highlight=white/magenta
set menu_color_normal=light-gray/black
set menu_color_highlight=white/magenta

menuentry "Twilight OS $VERSION (ARM64 Live Session - Wayland)" {
    linux /boot/Image archisobasedir=arch archisolabel=TWILIGHT_ARM console=tty0 console=ttyAMA0,115200 rw quiet loglevel=3
    initrd /boot/initramfs-linux.img
}

menuentry "Twilight OS $VERSION (ARM64 Safe Graphics)" {
    linux /boot/Image archisobasedir=arch archisolabel=TWILIGHT_ARM console=tty0 console=ttyAMA0,115200 nomodeset rw
    initrd /boot/initramfs-linux.img
}
EOF

cat > "$WORK_DIR/iso-grub-early.cfg" << 'EOF'
insmod part_gpt
insmod part_msdos
insmod iso9660
insmod fat
insmod search
insmod search_fs_file
if search --no-floppy --file --set=iso_root /arch/aarch64/airootfs.sfs; then
    set root=$iso_root
    configfile ($iso_root)/boot/grub/grub.cfg
else
    echo "Twilight OS live medium (/arch/aarch64/airootfs.sfs) not found."
    ls
fi
EOF

log_info "Generating standalone GRUB EFI binary (BOOTAA64.EFI)..."
grub-mkstandalone \
    --format=arm64-efi \
    --output="$ISO_DIR/EFI/BOOT/BOOTAA64.EFI" \
    --locales="" \
    --fonts="" \
    --modules="part_gpt part_msdos iso9660 fat ext2 btrfs search search_fs_file search_fs_uuid normal linux boot configfile echo ls cat" \
    "boot/grub/grub.cfg=$WORK_DIR/iso-grub-early.cfg"

truncate -s 40M "$EFI_IMG"
mkfs.vfat -F32 -n "TWILIGHTEFI" "$EFI_IMG"
mcopy -s -i "$EFI_IMG" "$ISO_DIR/EFI" ::/
cp "$EFI_IMG" "$ISO_DIR/boot/grub/efi.img"

ISO_FILE="$OUT_DIR/twilight-os-${VERSION}-arm.iso"
log_info "Creating ISO image: $ISO_FILE..."
xorriso -as mkisofs \
    -iso-level 3 \
    -full-iso9660-filenames \
    -r -V "TWILIGHT_ARM" \
    -J -joliet-long \
    -partition_offset 16 \
    -append_partition 2 C12A7328-F81F-11D2-BA4B-00A0C93EC93B "$EFI_IMG" \
    -appended_part_as_gpt \
    -c boot/grub/boot.cat \
    -e boot/grub/efi.img \
    -no-emul-boot \
    -o "$ISO_FILE" \
    "$ISO_DIR"

xorriso -indev "$ISO_FILE" -report_el_torito plain -report_system_area plain || true

log_success "Bootable ARM64 ISO created: $ISO_FILE"

# ──────────────────────────────────────────────────────────────────────────────
# 6. Build UTM / VMware Pre-Configured Virtual Disk (twilight-os-v1.4-arm.qcow2)
# ──────────────────────────────────────────────────────────────────────────────
log_info "Creating pre-configured virtual disk image for UTM / VMware..."

RAW_DISK="$WORK_DIR/disk.raw"
truncate -s 10G "$RAW_DISK"

parted -s "$RAW_DISK" mklabel gpt
parted -s "$RAW_DISK" mkpart ESP fat32 1MiB 512MiB
parted -s "$RAW_DISK" set 1 esp on
parted -s "$RAW_DISK" mkpart root ext4 512MiB 100%

LOOP=$(losetup -Pf --show "$RAW_DISK")
mkfs.vfat -F32 "${LOOP}p1"
mkfs.ext4 -F "${LOOP}p2"

mkdir -p "$MNT_DISK"
mount "${LOOP}p2" "$MNT_DISK"
mkdir -p "$MNT_DISK/boot"
mount "${LOOP}p1" "$MNT_DISK/boot"

log_info "Copying system to virtual disk..."
cp -a "$ROOTFS/." "$MNT_DISK/"

# On pre-installed VM disk, update /etc/issue & /etc/motd and remove live-installer autostart
printf 'Twilight OS (\\l)\n\n' > "$MNT_DISK/etc/issue"
printf 'Twilight OS — KDE Plasma 6 (Wayland) • Rolling Release\n' > "$MNT_DISK/etc/motd"
rm -f "$MNT_DISK/etc/xdg/autostart/twilight-installer-autostart.desktop"

ROOT_UUID=$(blkid -s UUID -o value "${LOOP}p2")
BOOT_UUID=$(blkid -s UUID -o value "${LOOP}p1")
cat > "$MNT_DISK/etc/fstab" << EOF
UUID=$ROOT_UUID / ext4 defaults,noatime 0 1
UUID=$BOOT_UUID /boot vfat defaults 0 2
EOF

log_info "Installing GRUB bootloader on virtual disk..."
mkdir -p "$MNT_DISK/boot/EFI/BOOT"
mkdir -p "$MNT_DISK/boot/grub"

cat > "$MNT_DISK/boot/grub/grub.cfg" << EOF
set default="0"
set timeout=5
set color_normal=light-gray/black
set color_highlight=white/magenta
set menu_color_normal=light-gray/black
set menu_color_highlight=white/magenta

menuentry "Twilight OS $VERSION (ARM64 - KDE Plasma 6)" {
    linux /Image root=UUID=$ROOT_UUID rw quiet loglevel=3 console=tty0 console=ttyAMA0,115200
    initrd /initramfs-linux.img
}

menuentry "Twilight OS $VERSION (ARM64 Safe Mode)" {
    linux /Image root=UUID=$ROOT_UUID nomodeset rw console=tty0 console=ttyAMA0,115200
    initrd /initramfs-linux.img
}
EOF

cat > "$WORK_DIR/disk-grub-early.cfg" << EOF
insmod part_gpt
insmod part_msdos
insmod fat
insmod ext2
insmod search
insmod search_fs_uuid
if search --no-floppy --fs-uuid --set=boot_part $BOOT_UUID; then
    set root=\$boot_part
    configfile (\$boot_part)/grub/grub.cfg
elif search --no-floppy --fs-uuid --set=root_part $ROOT_UUID; then
    set root=\$root_part
    configfile (\$root_part)/boot/grub/grub.cfg
else
    echo "Twilight OS boot disk partition not found ($BOOT_UUID / $ROOT_UUID)."
    ls
fi
EOF

grub-mkstandalone \
    --format=arm64-efi \
    --output="$MNT_DISK/boot/EFI/BOOT/BOOTAA64.EFI" \
    --locales="" \
    --fonts="" \
    --modules="part_gpt part_msdos fat ext2 btrfs search search_fs_uuid search_fs_file normal linux boot configfile echo ls cat" \
    "boot/grub/grub.cfg=$WORK_DIR/disk-grub-early.cfg"

umount "$MNT_DISK/boot"
umount "$MNT_DISK"
losetup -d "$LOOP"
LOOP=""

QCOW2_FILE="$OUT_DIR/twilight-os-${VERSION}-arm.qcow2"
log_info "Compressing disk image into QCOW2 format..."
qemu-img convert -c -f raw -O qcow2 "$RAW_DISK" "$QCOW2_FILE"
log_success "Created UTM QCOW2 disk image: $QCOW2_FILE"

echo ""
echo -e "${PURPLE}════════════════════════════════════════════════════════════${NC}"
echo -e "${GREEN}  🎉 Twilight OS ARM64 Build Complete!                      ${NC}"
echo -e "${PURPLE}════════════════════════════════════════════════════════════${NC}"
ls -lh "$OUT_DIR"/*arm* 2>/dev/null || true
echo ""
