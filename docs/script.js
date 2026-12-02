"use strict";

const SUPPORTED_LANGS = ["en", "tr", "de", "fr"];

const RELEASE_META = {
    version: "v1.3",
    x86_64: {
        file: "twilight-os-v1.3-x86.iso",
        sizeRaw: "1,818,918,912",
        sha256: "f3a7b07979ed03e4342a29f484610630131b8b23bc868abea672af9d0d0da62d",
        url: "https://github.com/ard-tube/twilight-os/releases/download/v1.3/twilight-os-v1.3-x86.iso",
        primaryKey: "btnHeroX86",
        secondaryKey: "btnHeroNotes",
        secondaryUrl: "https://github.com/ard-tube/twilight-os/releases/tag/v1.3",
        secondaryExternal: true
    },
    arm64: {
        file: "twilight-os-v1.3-arm.qcow2",
        sizeRaw: "1,880,358,912",
        sha256: "bf1745904747db2ec499826bd60f88f4635ad43533da3ca327b1a26947a1679a",
        url: "https://github.com/ard-tube/twilight-os/releases/download/v1.3/twilight-os-v1.3-arm.qcow2",
        primaryKey: "btnHeroArmQcow",
        secondaryKey: "btnHeroArmIso",
        secondaryUrl: "https://github.com/ard-tube/twilight-os/releases/download/v1.3/twilight-os-v1.3-arm.iso",
        secondaryExternal: false
    }
};

let toastTimer = null;
let currentLang = "en";
let currentArch = "x86_64";
let currentCategory = "office";
let currentGuide = "dd";
let latestReleaseTag = RELEASE_META.version;
let latestCiState = "passing";

function getI18n() {
    return window.TWILIGHT_I18N || { meta: {}, ui: {}, apps: {}, guides: {} };
}

function t(key) {
    const dict = getI18n().ui;
    return (dict[currentLang] && dict[currentLang][key]) || (dict.en && dict.en[key]) || "";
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
        showToast(t("copiedToast"));
        if (triggerBtn) {
            triggerBtn.textContent = t("copiedBtn");
            triggerBtn.classList.add("copied");
            setTimeout(() => {
                const i18nKey = triggerBtn.getAttribute("data-i18n");
                triggerBtn.textContent = i18nKey ? t(i18nKey) : t("copyBtn");
                triggerBtn.classList.remove("copied");
            }, 1500);
        }
    } catch (_) {
        showToast(t("copyFallbackToast"));
    }
}

function updateStatusLabels() {
    const releaseTagEl = document.getElementById("releaseTag");
    if (releaseTagEl) {
        releaseTagEl.textContent = `${latestReleaseTag} (${t("statReleaseVerified")})`;
    }

    const ciStatusEl = document.getElementById("ciStatus");
    if (ciStatusEl) {
        if (latestCiState === "building") {
            ciStatusEl.textContent = t("statCiBuilding");
            ciStatusEl.style.color = "#cba6f7";
        } else {
            ciStatusEl.textContent = t("statCiPassing");
            ciStatusEl.style.color = "#a6e3a1";
        }
    }
}

function selectHeroArch(archKey) {
    const meta = RELEASE_META[archKey];
    if (!meta) return;
    currentArch = archKey;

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
    if (primaryLabel) primaryLabel.textContent = t(meta.primaryKey);
    if (secondaryBtn) {
        secondaryBtn.href = meta.secondaryUrl;
        secondaryBtn.textContent = t(meta.secondaryKey);
        if (meta.secondaryExternal) {
            secondaryBtn.setAttribute("target", "_blank");
            secondaryBtn.setAttribute("rel", "noopener");
        } else {
            secondaryBtn.removeAttribute("target");
            secondaryBtn.removeAttribute("rel");
        }
    }
    if (fileChip) fileChip.innerHTML = `<code>${escapeHtml(meta.file)}</code>`;
    if (sizeChip) sizeChip.textContent = `${meta.sizeRaw} ${t("bytesUnit")} (${t("under2Gib")})`;
    if (shaVal) shaVal.textContent = meta.sha256;
    if (copyBtn) copyBtn.dataset.copy = meta.sha256;
}

function renderApps(category, query = "") {
    currentCategory = category;
    const container = document.getElementById("appsContainer");
    if (!container) return;

    const appDict = getI18n().apps;
    const trimmed = query.trim().toLowerCase();
    let items = [];

    if (trimmed) {
        items = Object.values(appDict).flat().filter(app => {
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
        container.innerHTML = `<div class="app-empty">${escapeHtml(t("appsEmpty"))} "${escapeHtml(trimmed)}"</div>`;
        return;
    }

    container.innerHTML = items.map(app => {
        const localDesc = (app.desc && (app.desc[currentLang] || app.desc.en)) || "";
        return `
            <article class="app-item">
                <div class="app-item-head">
                    <div class="app-title">${escapeHtml(app.name)}</div>
                    <span class="app-pkg">${escapeHtml(app.pkg)}</span>
                </div>
                <div class="app-desc">${escapeHtml(localDesc)}</div>
            </article>
        `;
    }).join("");
}

function renderGuide(guideKey) {
    currentGuide = guideKey;
    const panel = document.getElementById("guidePanel");
    const guidesDict = getI18n().guides;
    const langGuides = guidesDict[currentLang] || guidesDict.en || {};
    const data = langGuides[guideKey];
    if (!panel || !data) return;

    document.querySelectorAll(".guide-tab").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.guide === guideKey);
    });

    const copyLabel = t("copyBtn");
    const stepsHtml = data.steps.map(step => `<li>${escapeHtml(step)}</li>`).join("");
    const blocksHtml = data.blocks.map(block => `
        <div class="guide-cmd-block">
            <div class="guide-cmd-head">
                <span>${escapeHtml(block.label)}</span>
                <button type="button" class="btn-copy-inline" data-copy="${escapeHtml(block.cmd)}">${escapeHtml(copyLabel)}</button>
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
        const metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc) metaDesc.setAttribute("content", meta.desc);
    }

    document.querySelectorAll(".lang-btn").forEach(btn => {
        const active = btn.dataset.lang === currentLang;
        btn.classList.toggle("active", active);
        btn.setAttribute("aria-pressed", active ? "true" : "false");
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

    const searchInput = document.getElementById("appSearchInput");
    selectHeroArch(currentArch);
    renderApps(currentCategory, searchInput ? searchInput.value : "");
    renderGuide(currentGuide);
    updateStatusLabels();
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
    fetch("https://api.github.com/repos/ard-tube/twilight-os/releases/latest")
        .then(res => (res.ok ? res.json() : null))
        .then(rel => {
            if (rel && rel.tag_name) {
                latestReleaseTag = rel.tag_name;
                updateStatusLabels();
            }
        })
        .catch(() => {});

    fetch("https://api.github.com/repos/ard-tube/twilight-os/actions/workflows/build.yml/runs?per_page=1")
        .then(res => (res.ok ? res.json() : null))
        .then(data => {
            if (!data || !Array.isArray(data.workflow_runs) || data.workflow_runs.length === 0) return;
            const latestRun = data.workflow_runs[0];
            if (latestRun.status === "in_progress" || latestRun.status === "queued") {
                latestCiState = "building";
            } else if (latestRun.conclusion === "success") {
                latestCiState = "passing";
            }
            updateStatusLabels();
        })
        .catch(() => {});
}

document.addEventListener("DOMContentLoaded", () => {
    setLanguage(detectInitialLang());
    setupMobileNav();
    hydrateLiveStatus();

    document.querySelectorAll(".lang-btn").forEach(btn => {
        btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
    });

    document.querySelectorAll(".arch-tab").forEach(btn => {
        btn.addEventListener("click", () => selectHeroArch(btn.dataset.arch));
    });

    document.querySelectorAll(".app-tab").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".app-tab").forEach(tbtn => tbtn.classList.remove("active"));
            btn.classList.add("active");
            const searchInput = document.getElementById("appSearchInput");
            if (searchInput) searchInput.value = "";
            renderApps(btn.dataset.category);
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
