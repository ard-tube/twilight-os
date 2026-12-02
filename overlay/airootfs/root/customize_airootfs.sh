#!/usr/bin/env bash
# ==============================================================================
# Twilight OS Live Environment Customizer
# Executed inside the chroot by mkarchiso
# ==============================================================================
set -e

# Mark live environment for boot-time detection
touch /etc/twilight-live

# 1. Unlock root password for live environment
passwd -d root 2>/dev/null || true

# 2. Setup liveuser account with hardware & administrator groups
if ! id -u liveuser >/dev/null 2>&1; then
    groupadd -g 1000 liveuser 2>/dev/null || true
    useradd -m -u 1000 -g 1000 -s /bin/bash liveuser 2>/dev/null || true
fi

for grp in wheel audio video render storage optical input power network; do
    groupadd -r "$grp" 2>/dev/null || true
    usermod -aG "$grp" liveuser 2>/dev/null || true
done
passwd -d liveuser 2>/dev/null || true

# 3. Ensure liveuser home and desktop permissions
mkdir -p /home/liveuser
cp -a /etc/skel/. /home/liveuser/ 2>/dev/null || true
chown -R 1000:1000 /home/liveuser
chmod 750 /home/liveuser
chmod 755 /home/liveuser/Desktop/*.desktop 2>/dev/null || true

# 4. Configure ZRAM compressed swap for low-RAM live boots & VMs
mkdir -p /etc/systemd
cat > /etc/systemd/zram-generator.conf << 'EOF'
[zram0]
zram-size = min(ram / 2, 4096)
compression-algorithm = zstd
EOF

# 4a. Harden polkit & sudoers directory permissions
chown -R root:polkitd /etc/polkit-1/rules.d 2>/dev/null || chown -R root:root /etc/polkit-1/rules.d
chmod 0750 /etc/polkit-1/rules.d 2>/dev/null || true
chmod 0644 /etc/polkit-1/rules.d/*.rules 2>/dev/null || true
chmod 0750 /etc/sudoers.d 2>/dev/null || true
chmod 0440 /etc/sudoers.d/* 2>/dev/null || true

# 5. Ensure systemd services are cleanly enabled (avoiding systemd-networkd/iwd/sshd clashes)
systemctl disable systemd-networkd.service systemd-networkd.socket systemd-networkd-wait-online.service iwd.service sshd.service sshd.socket 2>/dev/null || true
systemctl enable --force sddm.service NetworkManager.service systemd-timesyncd.service 2>/dev/null || true
systemctl enable nftables.service 2>/dev/null || true
systemctl enable qemu-guest-agent.service spice-vdagentd.service 2>/dev/null || true
systemctl set-default graphical.target 2>/dev/null || true

# 6. Run branding script
if [[ -x /usr/local/bin/apply-twilight-branding ]]; then
    /usr/local/bin/apply-twilight-branding
fi

# 7. Clean up caches and docs to reduce live SquashFS size
rm -rf /var/cache/pacman/pkg/* 2>/dev/null || true
rm -rf /usr/share/doc/* 2>/dev/null || true
rm -rf /usr/share/man/* 2>/dev/null || true
