"use strict";

const SUPPORTED_LANGS = ["en", "tr", "de", "fr"];

const KNOWN_HASHES = {
  "f3a7b07979ed03e4342a29f484610630131b8b23bc868abea672af9d0d0da62d": "twilight-os-v1.3-x86.iso",
  "a6dc5dde85c681f64cdaee383a6bf4ca7415fdfa609c24f350f3034aaf54fd54": "twilight-os-v1.3-arm.iso",
  "bf1745904747db2ec499826bd60f88f4635ad43533da3ca327b1a26947a1679a": "twilight-os-v1.3-arm.qcow2"
};

let currentLang = "en";
let currentBentoArch = "x86";
let currentPipeStep = 0;
let currentCategory = "office";
let currentGuide = "dd";
let latestCiState = "passing";

function getI18n() {
  return window.TWILIGHT_I18N || { meta: {}, ui: {}, bentoSpecs: {}, pipeline: {}, apps: {}, guides: {} };
}

function t(key) {
  const ui = getI18n().ui;
  return (ui[currentLang] && ui[currentLang][key]) || (ui.en && ui.en[key]) || "";
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function detectInitialLang() {
  try {
    const param = new URLSearchParams(window.location.search).get("lang");
    if (param && SUPPORTED_LANGS.includes(param.toLowerCase())) {
      return param.toLowerCase();
    }
  } catch (_) {}

  try {
    const saved = localStorage.getItem("twilight_lang");
    if (saved && SUPPORTED_LANGS.includes(saved)) {
      return saved;
    }
  } catch (_) {}

  const navLang = ((navigator.language || "en").slice(0, 2) || "en").toLowerCase();
  return SUPPORTED_LANGS.includes(navLang) ? navLang : "en";
}

function showToast(message) {
  const container = document.getElementById("toast-container");
  if (!container) return;
  const toast = document.createElement("div");
  toast.className = "toast-item";
  toast.innerHTML = `
    <svg class="h-4 w-4 shrink-0 text-sky-400" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
    </svg>
    <span>${escapeHtml(message)}</span>
  `;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(8px)";
    toast.style.transition = "all 0.25s ease";
    setTimeout(() => toast.remove(), 260);
  }, 2400);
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
    showToast(t("toastCopied"));
    if (triggerBtn) {
      triggerBtn.textContent = t("copiedBtn");
      setTimeout(() => {
        const i18nKey = triggerBtn.getAttribute("data-i18n");
        triggerBtn.textContent = i18nKey ? t(i18nKey) : t("copyBtn");
      }, 1500);
    }
  } catch (_) {
    showToast(t("toastFallback"));
  }
}

/* --------------------------------------------------------------------------
   1. Interactive 60fps Aurora Mesh & Particle Constellation Canvas
   -------------------------------------------------------------------------- */
function initAuroraCanvas() {
  const canvas = document.getElementById("aurora-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let width = 0;
  let height = 0;
  const mouse = { x: 0.5, y: 0.5, targetX: 0.5, targetY: 0.5 };
  const particles = [];
  const PARTICLE_COUNT = prefersReduced ? 20 : 52;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  window.addEventListener("resize", resize);
  resize();

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      r: Math.random() * 1.5 + 0.6,
      alpha: Math.random() * 0.4 + 0.14
    });
  }

  window.addEventListener("mousemove", e => {
    mouse.targetX = e.clientX / Math.max(width, 1);
    mouse.targetY = e.clientY / Math.max(height, 1);
  });

  let time = 0;
  function renderFrame() {
    time += 0.006;
    mouse.x += (mouse.targetX - mouse.x) * 0.04;
    mouse.y += (mouse.targetY - mouse.y) * 0.04;

    ctx.clearRect(0, 0, width, height);

    const orbs = [
      {
        x: width * (0.22 + Math.sin(time) * 0.06) + (mouse.x - 0.5) * 60,
        y: height * (0.2 + Math.cos(time * 0.8) * 0.05) + (mouse.y - 0.5) * 40,
        r: Math.max(width, height) * 0.42,
        color: "rgba(0, 168, 255, 0.095)"
      },
      {
        x: width * (0.78 + Math.cos(time * 0.9) * 0.05) - (mouse.x - 0.5) * 50,
        y: height * (0.32 + Math.sin(time * 0.7) * 0.06) - (mouse.y - 0.5) * 40,
        r: Math.max(width, height) * 0.38,
        color: "rgba(99, 102, 241, 0.09)"
      }
    ];

    for (const orb of orbs) {
      const grad = ctx.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, orb.r);
      grad.addColorStop(0, orb.color);
      grad.addColorStop(1, "rgba(3, 4, 8, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);
    }

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      if (!prefersReduced) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(148, 197, 255, ${p.alpha})`;
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
        if (dist < 115) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `rgba(0, 168, 255, ${(1 - dist / 115) * 0.08})`;
          ctx.lineWidth = 0.7;
          ctx.stroke();
        }
      }
    }

    if (!prefersReduced) {
      requestAnimationFrame(renderFrame);
    }
  }

  renderFrame();
}

/* --------------------------------------------------------------------------
   2. Scroll Reveal, Spotlight Cards, 3D Tilt & Magnetic Buttons
   -------------------------------------------------------------------------- */
function initVisualEffects() {
  const revealObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );
  document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

  document.querySelectorAll(".spotlight-card").forEach(card => {
    card.addEventListener("mousemove", e => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
      card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    });
  });

  const mockup = document.getElementById("desktop-mockup");
  if (mockup) {
    mockup.addEventListener("mousemove", e => {
      const rect = mockup.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      mockup.style.transform = `rotateY(${x * 9}deg) rotateX(${-y * 9}deg)`;
    });
    mockup.addEventListener("mouseleave", () => {
      mockup.style.transform = "rotateY(0deg) rotateX(0deg)";
    });
  }

  document.querySelectorAll(".magnetic-btn").forEach(btn => {
    btn.addEventListener("mousemove", e => {
      const rect = btn.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) * 0.14;
      const y = (e.clientY - rect.top - rect.height / 2) * 0.14;
      btn.style.transform = `translate(${x}px, ${y}px)`;
    });
    btn.addEventListener("mouseleave", () => {
      btn.style.transform = "translate(0px, 0px)";
    });
  });

  function updateClock() {
    const el = document.getElementById("mockup-clock");
    if (el) el.textContent = new Date().toTimeString().slice(0, 5);
  }
  updateClock();
  setInterval(updateClock, 15000);
}

/* --------------------------------------------------------------------------
   3. Interactive Live Terminal Simulator (Accurate v1.3 Facts + XSS Safe)
   -------------------------------------------------------------------------- */
function initTerminalSimulator() {
  const termOutput = document.getElementById("terminal-output");
  const termForm = document.getElementById("terminal-form");
  const termInput = document.getElementById("terminal-input");
  if (!termOutput || !termForm || !termInput) return;

  let activeTimers = [];
  function clearTermTimers() {
    activeTimers.forEach(id => clearTimeout(id));
    activeTimers = [];
  }

  function appendLine(html) {
    const div = document.createElement("div");
    div.className = "mb-1 whitespace-pre-wrap break-words";
    div.innerHTML = html;
    termOutput.appendChild(div);
    termOutput.scrollTop = termOutput.scrollHeight;
  }

  function streamLines(lines, delay = 85) {
    clearTermTimers();
    lines.forEach((line, idx) => {
      activeTimers.push(setTimeout(() => appendLine(line), idx * delay));
    });
  }

  const PRESET_OUTPUTS = {
    fastfetch: [
      '<span class="text-sky-400">liveuser@twilight-os</span> <span class="text-slate-500">~</span> <span class="text-indigo-400">$</span> fastfetch',
      '<span class="text-sky-400">          *             .</span>      <span class="font-bold text-white">liveuser@twilight-os</span>',
      '<span class="text-sky-400">               .---.           *</span>  --------------------',
      '<span class="text-sky-400">              /     \\</span>             <span class="text-sky-300">OS:</span> Twilight OS (x86_64 / aarch64)',
      '<span class="text-indigo-400">             |   /\\  \\     .</span>      <span class="text-sky-300">Kernel:</span> Linux 7.3.6 (Arch Rolling)',
      '<span class="text-indigo-400">             |  /  \\  \\</span>           <span class="text-sky-300">Shell:</span> bash 5.3.20',
      '<span class="text-indigo-400">              \\ \'._ \\  \\</span>          <span class="text-sky-300">DE:</span> KDE Plasma 6 (Wayland)',
      '<span class="text-indigo-400">               \'--\'  `--\'</span>         <span class="text-sky-300">Audio:</span> PipeWire + WirePlumber',
      '<span class="text-sky-300">        ~~~~~~~~~~~~~~~~~~~~~~</span>    <span class="text-sky-300">Memory:</span> ZRAM (zstd / lzo-rle)',
      '<span class="text-indigo-300">             TWILIGHT OS</span>          <span class="text-sky-300">Status:</span> <span class="text-emerald-400">UEFI &amp; QEMU Verified</span>'
    ],
    "twilight-installer-cli": [
      '<span class="text-sky-400">liveuser@twilight-os</span> <span class="text-slate-500">~</span> <span class="text-indigo-400">$</span> sudo twilight-installer-cli',
      '<span class="text-indigo-300">Welcome to the Twilight OS Terminal Setup Assistant! (v1.3)</span>',
      '<span class="text-slate-400">1) Guided Installation  2) Expert (archinstall)  3) Partitions  4) GUI</span>',
      '<span class="text-sky-300">Select an option [1-6]:</span> 1',
      '<span class="text-slate-400">[installer_core.py]</span> Partitioning /dev/vda (GPT: 512M EFI + Btrfs @, @home, @var_log)',
      '<span class="text-slate-400">[installer_core.py]</span> Applying ParallelDownloads = 4 &amp; DisableDownloadTimeout',
      '<span class="text-slate-400">[installer_core.py]</span> Pre-filtering optional suites via pacman -Slq / -Sgq...',
      '<span class="text-sky-300">[installer_core.py]</span> Running pacstrap -K /mnt (with 3-attempt mirror retry guard)...',
      '<span class="text-sky-300">[installer_core.py]</span> Running mkinitcpio -P, grub-install &amp; apply-twilight-branding...',
      '<span class="text-emerald-400">[100%] Installation complete! liveuser/autologin omitted on target disk.</span>'
    ],
    "qemu-verify": [
      '<span class="text-sky-400">qemu@host</span> <span class="text-slate-500">~</span> <span class="text-indigo-400">$</span> python3 qemu_v13_verify.py arm-qcow2 &amp;&amp; python3 qemu_v13_verify.py x86-iso',
      '<span class="text-indigo-300">[arm-qcow2]</span> Unassisted UEFI GRUB 2.12 -> Linux 7.3.6-1-aarch64-ARCH',
      '<span class="text-emerald-400">[ OK ]</span> LANG=en_US.UTF-8 • NetworkManager: active • sddm: active',
      '<span class="text-emerald-400">[ OK ]</span> ARM64 QCOW2 / ISO systemctl --failed: <span class="font-bold text-white">0 loaded units listed</span>',
      '<span class="text-indigo-300">[x86-iso]</span> Unassisted UEFI systemd-boot -> Linux 7.3.6-arch1-2',
      '<span class="text-emerald-400">[ OK ]</span> Plasma 6 Wayland + twilight-installer-gui running • CLI option 1 stdin verified',
      '<span class="text-sky-300">[PASS] All v1.3 release images verified under 2 GiB (1.69 / 1.46 / 1.75 GiB).</span>'
    ],
    sha256sum: [
      '<span class="text-sky-400">liveuser@twilight-os</span> <span class="text-slate-500">~</span> <span class="text-indigo-400">$</span> sha256sum -c SHA256SUMS.txt',
      '<span class="text-emerald-300">f3a7b07979ed03e4342a29f484610630131b8b23bc868abea672af9d0d0da62d</span>  twilight-os-v1.3-x86.iso   (1.69 GiB)',
      '<span class="text-emerald-300">a6dc5dde85c681f64cdaee383a6bf4ca7415fdfa609c24f350f3034aaf54fd54</span>  twilight-os-v1.3-arm.iso   (1.46 GiB)',
      '<span class="text-emerald-300">bf1745904747db2ec499826bd60f88f4635ad43533da3ca327b1a26947a1679a</span>  twilight-os-v1.3-arm.qcow2 (1.75 GiB)'
    ]
  };

  function runPreset(name) {
    document.querySelectorAll(".term-tab").forEach(btn => {
      const selected = btn.dataset.preset === name;
      btn.className = selected
        ? "term-tab rounded-lg border border-sky-400/40 bg-sky-500/15 px-3 py-1.5 font-mono text-xs font-medium text-sky-300 transition hover:bg-sky-500/25"
        : "term-tab rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-xs font-medium text-slate-300 transition hover:border-sky-400/40 hover:text-white";
    });
    termOutput.innerHTML = "";
    streamLines(PRESET_OUTPUTS[name] || [], 80);
  }

  document.querySelectorAll(".term-tab").forEach(btn => {
    btn.addEventListener("click", () => runPreset(btn.dataset.preset));
  });

  termForm.addEventListener("submit", e => {
    e.preventDefault();
    const raw = termInput.value.trim();
    if (!raw) return;
    const cmd = raw.toLowerCase();
    termInput.value = "";

    if (cmd === "clear") {
      clearTermTimers();
      termOutput.innerHTML = "";
      return;
    }

    if (PRESET_OUTPUTS[cmd]) {
      termOutput.innerHTML = "";
      streamLines(PRESET_OUTPUTS[cmd], 70);
      return;
    }

    if (cmd === "install") {
      termOutput.innerHTML = "";
      streamLines(PRESET_OUTPUTS["twilight-installer-cli"], 75);
      return;
    }

    const safeRaw = escapeHtml(raw);
    appendLine(`<span class="text-sky-400">liveuser@twilight-os</span> <span class="text-slate-500">~</span> <span class="text-indigo-400">$</span> ${safeRaw}`);

    if (cmd === "help") {
      appendLine('<span class="text-sky-300">Available commands:</span> help, fastfetch, uname -a, lsblk, status, install, twilight-installer-cli, qemu-verify, sha256sum, clear');
    } else if (cmd === "uname -a") {
      appendLine("Linux twilight-os 7.3.6-arch1-2 #1 SMP PREEMPT_DYNAMIC x86_64 / aarch64 GNU/Linux");
    } else if (cmd === "lsblk") {
      appendLine("NAME   MAJ:MIN RM  SIZE RO TYPE MOUNTPOINTS\nvda    254:0    0   20G  0 disk\n├─vda1 254:1    0  512M  0 part /boot/efi\n└─vda2 254:2    0 19.5G  0 part / (btrfs / ext4)\nzram0  253:0    0    4G  0 disk [SWAP]");
    } else if (cmd === "status") {
      appendLine('<span class="text-emerald-400">● twilight-os</span> — NetworkManager: <span class="text-emerald-300">active</span> | sddm: <span class="text-emerald-300">active</span> | systemd-networkd: inactive');
    } else {
      appendLine(`<span class="text-rose-400">bash: command not found:</span> ${safeRaw} — type <span class="text-sky-300">help</span> for available commands.`);
    }
  });

  runPreset("fastfetch");
}

/* --------------------------------------------------------------------------
   4. Localized Dynamic Widgets (Bento, Pipeline, Download Hub, Apps, Guides)
   -------------------------------------------------------------------------- */
function renderBentoArch(archKey) {
  currentBentoArch = archKey;
  const x86Btn = document.getElementById("bento-x86-btn");
  const armBtn = document.getElementById("bento-arm-btn");
  const bootEl = document.getElementById("bento-spec-boot");
  const hwEl = document.getElementById("bento-spec-hw");
  const sizeEl = document.getElementById("bento-spec-size");

  const specs = (getI18n().bentoSpecs && getI18n().bentoSpecs[currentLang]) || getI18n().bentoSpecs.en || {};
  const data = specs[archKey] || specs.x86;

  if (x86Btn && armBtn) {
    if (archKey === "x86") {
      x86Btn.className = "rounded-md bg-sky-500/25 px-2.5 py-1 text-sky-200 transition";
      armBtn.className = "rounded-md px-2.5 py-1 text-slate-400 transition hover:text-white";
    } else {
      armBtn.className = "rounded-md bg-indigo-500/30 px-2.5 py-1 text-indigo-200 transition";
      x86Btn.className = "rounded-md px-2.5 py-1 text-slate-400 transition hover:text-white";
    }
  }
  if (data) {
    if (bootEl) bootEl.textContent = data.boot;
    if (hwEl) hwEl.textContent = data.hw;
    if (sizeEl) sizeEl.textContent = data.size;
  }
}

function selectPipelineStep(index) {
  currentPipeStep = index;
  const steps = (getI18n().pipeline && getI18n().pipeline[currentLang]) || getI18n().pipeline.en || [];
  const data = steps[index];
  if (!data) return;

  document.querySelectorAll(".pipeline-node").forEach((node, i) => {
    node.classList.toggle("active-node", i === index);
  });

  const tagEl = document.getElementById("pipe-readout-tag");
  const titleEl = document.getElementById("pipe-readout-title");
  const badgeEl = document.getElementById("pipe-readout-badge");
  const metricsEl = document.getElementById("pipe-readout-metrics");

  if (tagEl) tagEl.textContent = data.tag;
  if (titleEl) titleEl.textContent = data.title;
  if (badgeEl) badgeEl.textContent = data.badge;
  if (metricsEl) {
    metricsEl.innerHTML = data.metrics
      .map(
        m => `
        <div class="rounded-xl border border-white/[0.07] bg-black/45 p-3.5">
          <div class="text-[10px] text-slate-500">${escapeHtml(m.label)}</div>
          <div class="mt-1 text-slate-100">${escapeHtml(m.val)}</div>
        </div>`
      )
      .join("");
  }
}

function setDownloadArch(arch) {
  const track = document.getElementById("arch-pill-track");
  const btnX86 = document.getElementById("btn-arch-x86");
  const btnArm = document.getElementById("btn-arch-arm");
  const panelX86 = document.getElementById("panel-x86");
  const panelArm = document.getElementById("panel-arm");
  if (!track || !btnX86 || !btnArm || !panelX86 || !panelArm) return;

  track.dataset.active = arch;
  const isX86 = arch === "x86_64";
  btnX86.setAttribute("aria-selected", String(isX86));
  btnArm.setAttribute("aria-selected", String(!isX86));
  btnX86.classList.toggle("text-white", isX86);
  btnX86.classList.toggle("text-slate-400", !isX86);
  btnArm.classList.toggle("text-white", !isX86);
  btnArm.classList.toggle("text-slate-400", isX86);

  panelX86.classList.toggle("hidden", !isX86);
  panelArm.classList.toggle("hidden", isX86);
}

function updateChecksumVerifier() {
  const input = document.getElementById("checksum-verify-input");
  const status = document.getElementById("checksum-verify-status");
  if (!input || !status) return;

  const val = input.value.trim().toLowerCase().split(/\s+/)[0];
  if (!val) {
    status.textContent = t("verifyAwaiting");
    status.className = "flex shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 font-mono text-xs text-slate-400";
    return;
  }

  if (KNOWN_HASHES[val]) {
    status.textContent = `${t("verifyMatchedPrefix")}: ${KNOWN_HASHES[val]}`;
    status.className = "flex shrink-0 items-center justify-center rounded-xl border border-emerald-400/40 bg-emerald-500/15 px-4 py-2.5 font-mono text-xs font-semibold text-emerald-300";
  } else {
    status.textContent = t("verifyNoMatch");
    status.className = "flex shrink-0 items-center justify-center rounded-xl border border-rose-400/40 bg-rose-500/15 px-4 py-2.5 font-mono text-xs font-semibold text-rose-300";
  }
}

function renderApps(category, query = "") {
  currentCategory = category;
  const container = document.getElementById("appsContainer");
  if (!container) return;

  const appDict = getI18n().apps || {};
  const trimmed = query.trim().toLowerCase();
  let items = [];

  if (trimmed) {
    items = Object.values(appDict)
      .flat()
      .filter(app => {
        const localDesc = (app.desc && (app.desc[currentLang] || app.desc.en)) || "";
        return (
          app.name.toLowerCase().includes(trimmed) ||
          app.pkg.toLowerCase().includes(trimmed) ||
          localDesc.toLowerCase().includes(trimmed)
        );
      });
  } else {
    items = appDict[category] || [];
  }

  if (items.length === 0) {
    container.innerHTML = `<div class="col-span-full rounded-2xl border border-dashed border-white/10 bg-white/[0.02] p-8 text-center text-sm text-slate-400">${escapeHtml(t("appsEmpty"))} "${escapeHtml(trimmed)}"</div>`;
    return;
  }

  container.innerHTML = items
    .map(app => {
      const localDesc = (app.desc && (app.desc[currentLang] || app.desc.en)) || "";
      return `
        <article class="rounded-xl border border-white/10 bg-[#0A0D16]/80 p-4 transition hover:border-sky-400/40">
          <div class="font-display text-sm font-bold text-white">${escapeHtml(app.name)}</div>
          <div class="mt-0.5 font-mono text-[11px] text-sky-300">${escapeHtml(app.pkg)}</div>
          <p class="mt-2 text-xs leading-relaxed text-slate-400">${escapeHtml(localDesc)}</p>
        </article>`;
    })
    .join("");
}

function renderGuide(guideKey) {
  currentGuide = guideKey;
  const panel = document.getElementById("guidePanel");
  const guidesDict = getI18n().guides || {};
  const langGuides = guidesDict[currentLang] || guidesDict.en || {};
  const data = langGuides[guideKey];
  if (!panel || !data) return;

  document.querySelectorAll(".guide-tab").forEach(btn => {
    const active = btn.dataset.guide === guideKey;
    btn.className = active
      ? "guide-tab rounded-xl border border-sky-400/45 bg-sky-500/20 px-4 py-2 text-xs font-semibold text-sky-200 shadow-[0_0_20px_rgba(0,168,255,0.2)] transition sm:text-sm"
      : "guide-tab rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2 text-xs font-semibold text-slate-300 transition hover:border-sky-400/40 hover:text-white sm:text-sm";
  });

  const copyLabel = t("copyBtn");
  const stepsHtml = data.steps.map(step => `<li class="text-sm text-slate-300">${escapeHtml(step)}</li>`).join("");
  const blocksHtml = data.blocks
    .map(
      block => `
      <div class="overflow-hidden rounded-xl border border-white/10 bg-black/55">
        <div class="flex items-center justify-between gap-3 border-b border-white/[0.08] px-4 py-2.5 text-xs text-slate-400">
          <span>${escapeHtml(block.label)}</span>
          <button type="button" class="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-sky-300 transition hover:bg-sky-500/20" data-copy="${escapeHtml(block.cmd)}">${escapeHtml(copyLabel)}</button>
        </div>
        <pre class="overflow-x-auto p-4 font-mono text-xs text-emerald-300"><code>${escapeHtml(block.cmd)}</code></pre>
      </div>`
    )
    .join("");

  panel.innerHTML = `
    <h3 class="font-display text-xl font-bold text-white">${escapeHtml(data.title)}</h3>
    <p class="mt-1.5 text-sm text-slate-400">${escapeHtml(data.subtitle)}</p>
    <ol class="mt-5 list-decimal space-y-2 pl-5">${stepsHtml}</ol>
    <div class="mt-5 space-y-3">${blocksHtml}</div>
    <div class="mt-5 rounded-xl border-l-2 border-sky-400 bg-sky-500/[0.08] px-4 py-3 text-xs leading-relaxed text-slate-300 sm:text-sm">💡 ${escapeHtml(data.note)}</div>
  `;
}

function updateCiHeaderBadge() {
  const el = document.getElementById("headerCiLabel");
  if (!el) return;
  el.textContent = latestCiState === "building" ? t("ciBuilding") : t("ciPassing");
}

function setLanguage(lang) {
  currentLang = SUPPORTED_LANGS.includes(lang) ? lang : "en";
  document.documentElement.lang = currentLang;

  try {
    localStorage.setItem("twilight_lang", currentLang);
  } catch (_) {}

  const i18n = getI18n();
  const meta = (i18n.meta && i18n.meta[currentLang]) || (i18n.meta && i18n.meta.en);
  if (meta) {
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute("content", meta.desc);
  }

  document.querySelectorAll(".lang-btn").forEach(btn => {
    const active = btn.dataset.lang === currentLang;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", String(active));
  });

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const val = t(el.getAttribute("data-i18n"));
    if (val) el.textContent = val;
  });

  document.querySelectorAll("[data-i18n-html]").forEach(el => {
    const val = t(el.getAttribute("data-i18n-html"));
    if (val) el.innerHTML = val;
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const val = t(el.getAttribute("data-i18n-placeholder"));
    if (val) el.setAttribute("placeholder", val);
  });

  const appSearch = document.getElementById("appSearchInput");
  renderBentoArch(currentBentoArch);
  selectPipelineStep(currentPipeStep);
  renderApps(currentCategory, appSearch ? appSearch.value : "");
  renderGuide(currentGuide);
  updateChecksumVerifier();
  updateCiHeaderBadge();
}

function initMobileNav() {
  const btn = document.getElementById("mobileMenuBtn");
  const drawer = document.getElementById("mobileDrawer");
  if (!btn || !drawer) return;

  const close = () => {
    drawer.classList.remove("open");
    btn.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-locked");
  };

  btn.addEventListener("click", () => {
    const isOpen = drawer.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(isOpen));
    document.body.classList.toggle("menu-locked", isOpen);
  });

  drawer.querySelectorAll("a").forEach(link => link.addEventListener("click", close));
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") close();
  });
}

function hydrateLiveCi() {
  fetch("https://api.github.com/repos/ard-tube/twilight-os/actions/workflows/build.yml/runs?per_page=1")
    .then(res => (res.ok ? res.json() : null))
    .then(data => {
      if (!data || !Array.isArray(data.workflow_runs) || !data.workflow_runs.length) return;
      const latest = data.workflow_runs[0];
      latestCiState = latest.status === "in_progress" || latest.status === "queued" ? "building" : "passing";
      updateCiHeaderBadge();
    })
    .catch(() => {});
}

document.addEventListener("DOMContentLoaded", () => {
  initAuroraCanvas();
  initVisualEffects();
  initTerminalSimulator();
  initMobileNav();

  setLanguage(detectInitialLang());
  setDownloadArch("x86_64");
  hydrateLiveCi();

  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
  });

  const bentoX86 = document.getElementById("bento-x86-btn");
  const bentoArm = document.getElementById("bento-arm-btn");
  if (bentoX86) bentoX86.addEventListener("click", () => renderBentoArch("x86"));
  if (bentoArm) bentoArm.addEventListener("click", () => renderBentoArch("arm"));

  document.querySelectorAll(".pipeline-node").forEach(node => {
    const idx = Number(node.dataset.step);
    node.addEventListener("click", () => selectPipelineStep(idx));
    node.addEventListener("mouseenter", () => selectPipelineStep(idx));
  });

  const btnArchX86 = document.getElementById("btn-arch-x86");
  const btnArchArm = document.getElementById("btn-arch-arm");
  if (btnArchX86) btnArchX86.addEventListener("click", () => setDownloadArch("x86_64"));
  if (btnArchArm) btnArchArm.addEventListener("click", () => setDownloadArch("arm64"));

  const verifyInput = document.getElementById("checksum-verify-input");
  if (verifyInput) verifyInput.addEventListener("input", updateChecksumVerifier);

  document.querySelectorAll(".app-tab").forEach(tabBtn => {
    tabBtn.addEventListener("click", () => {
      document.querySelectorAll(".app-tab").forEach(tbtn => {
        tbtn.className = "app-tab rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2 text-xs font-semibold text-slate-300 transition hover:border-sky-400/40 hover:text-white sm:text-sm";
      });
      tabBtn.className = "app-tab active rounded-xl border border-sky-400/45 bg-sky-500/20 px-4 py-2 text-xs font-semibold text-sky-200 shadow-[0_0_20px_rgba(0,168,255,0.2)] transition sm:text-sm";
      const searchInput = document.getElementById("appSearchInput");
      if (searchInput) searchInput.value = "";
      renderApps(tabBtn.dataset.category);
    });
  });

  const appSearch = document.getElementById("appSearchInput");
  if (appSearch) {
    appSearch.addEventListener("input", e => renderApps(currentCategory, e.target.value));
  }

  document.querySelectorAll(".guide-tab").forEach(tabBtn => {
    tabBtn.addEventListener("click", () => renderGuide(tabBtn.dataset.guide));
  });

  document.addEventListener("click", e => {
    const copyBtn = e.target.closest("[data-copy]");
    if (copyBtn) copyText(copyBtn.dataset.copy, copyBtn);
  });
});
