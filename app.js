(() => {
  const OWNER = "MrWoonGG";
  const REPO = "NibAxis";
  const API_RELEASES = `https://api.github.com/repos/${OWNER}/${REPO}/releases?per_page=10`;

  const I18N = {
    uk: {
      page_title: "NibAxis — 2D плоттер із вашого 3D-принтера",
      nav_features: "Можливості",
      nav_release: "Реліз",
      nav_download: "Завантажити",
      hero_title: "Перетворіть свій 3D-принтер на 2D плоттер.",
      hero_lead:
        "Імпорт SVG, растрових зображень і векторного тексту, концентрична EDT-заливка, безпечне калібрування Z та пряме керування принтером.",
      dl_installer: "Завантажити інсталлер",
      dl_portable: "Portable (.zip)",
      click_zoom: "Натисніть, щоб збільшити",
      cap_heading: "Можливості",
      cap1_title: "SVG, растр і векторний текст",
      cap1_desc:
        "Імпортуйте SVG-контури, трасуйте PNG/JPG із порогом яскравості або набирайте текст вбудованим однолінійним EN / UK / RU шрифтом.",
      cap2_title: "Концентрична EDT-заливка",
      cap2_desc:
        "Заливка на базі Euclidean Distance Transform рівномірно заповнює фігури до самого центру та об'єднує контури у неперервну спіраль.",
      cap3_title: "5-етапний оптимізатор шляхів",
      cap3_desc:
        "Дедуплікація, спрощення RDP, зшивання мікророзривів, неперервний прохід по вже намальованих лініях і сортування найближчих контурів.",
      cap4_title: "Калібрування Z та захист",
      cap4_desc:
        "Інтерактивний майстер висоти Z, жорстка перевірка нижньої межі Z у кожному G-code, блокування після відпускання моторів та миттєвий E-STOP.",
      cap5_title: "Універсальний стіл і пресети",
      cap5_desc:
        "Налаштовуваний розмір столу (180×180 — 300×300 або власний), окремі JSON-пресети для кожної ручки та компенсація люфту на дрібних деталях.",
      cap6_title: "Прямий друк і розмітка рамки",
      cap6_desc:
        "Пряма відправка по LAN, живий статус, камера та розмітка кутів на принтерах Bambu Lab, а також експорт стандартного .gcode для будь-яких інших 3D-принтерів.",
      compat_label: "Сумісність",
      compat_text:
        "Протестовано на принтерах Bambu Lab (пряме завантаження по LAN, живе керування та камера). На інших 3D-принтерах (Marlin, Klipper тощо) працює через ручний експорт .gcode на SD-карту, Fluidd, Mainsail чи OctoPrint.",
      rel_heading: "Останній реліз",
      rel_loading: "Завантаження інформації про реліз…",
      rel_empty: "Публічних релізів поки немає.",
      rel_error: "Не вдалося завантажити дані релізу.",
      rel_no_notes: "Опис змін не вказано.",
      rel_assets: "Файли релізу",
      rel_older_title: "Попередні релізи",
      rel_older_empty: "Попередніх релізів поки немає — це перший публічний реліз.",
      kind_installer: "Інсталлер Windows",
      kind_portable: "Портативна версія",
      kind_other: "Файл релізу",
      dl_action: "Завантажити ↓",
      dl_count: "завант.",
      footer_license: "Ліцензія",
      license_file: "LICENSE_uk.md",
      locale: "uk-UA",
    },
    en: {
      page_title: "NibAxis — 2D Pen Plotter Control for 3D Printers",
      nav_features: "Capabilities",
      nav_release: "Release",
      nav_download: "Download",
      hero_title: "Turn your 3D printer into a 2D pen plotter.",
      hero_lead:
        "Import SVG, raster images, or vector text, optimize toolpaths with concentric EDT fill, calibrate pen height safely, and send G-code straight to your printer.",
      dl_installer: "Download Installer",
      dl_portable: "Portable (.zip)",
      click_zoom: "Click to expand",
      cap_heading: "Capabilities",
      cap1_title: "SVG, Raster & Vector Text",
      cap1_desc:
        "Load SVG paths, trace PNG/JPG bitmaps with threshold control, or lay out text using the built-in EN / UK / RU single-line vector font.",
      cap2_title: "Concentric EDT Fill",
      cap2_desc:
        "Euclidean distance transform fills closed shapes evenly down to the center spine and chains contours into continuous spiral moves.",
      cap3_title: "5-Stage Path Optimizer",
      cap3_desc:
        "Deduplication, RDP simplification, micro-gap joining, continuous backtracking over drawn strokes, and nearest-neighbor sorting.",
      cap4_title: "Z-Calibration & Safety Guard",
      cap4_desc:
        "Interactive Z-height wizard, hard Z-floor validation in every G-code job, motor-hold safety lock, and instant hard E-STOP.",
      cap5_title: "Universal Bed & Pen Presets",
      cap5_desc:
        "Configurable bed dimensions (180×180 to 300×300 or custom), reusable JSON pen presets, and small-detail backlash compensation.",
      cap6_title: "Direct Control & Frame Alignment",
      cap6_desc:
        "Direct LAN printing, live status, camera, and corner-frame alignment on Bambu Lab printers — plus standard .gcode export for any other 3D printer.",
      compat_label: "Compatibility",
      compat_text:
        "Tested on Bambu Lab printers (direct LAN upload, live control & camera). For any other 3D printer (Marlin, Klipper, etc.), use manual .gcode export and load it via SD card, Fluidd, Mainsail, or OctoPrint.",
      rel_heading: "Latest Release",
      rel_loading: "Loading release info…",
      rel_empty: "No public releases yet.",
      rel_error: "Could not load release info.",
      rel_no_notes: "No changelog provided.",
      rel_assets: "Downloads",
      rel_older_title: "Previous Releases",
      rel_older_empty: "No previous releases yet — this is the initial public release.",
      kind_installer: "Windows Installer",
      kind_portable: "Portable",
      kind_other: "Release file",
      dl_action: "Download ↓",
      dl_count: "dl",
      footer_license: "License",
      license_file: "LICENSE.md",
      locale: "en-US",
    },
    ru: {
      page_title: "NibAxis — 2D плоттер из вашего 3D-принтера",
      nav_features: "Возможности",
      nav_release: "Релиз",
      nav_download: "Скачать",
      hero_title: "Превратите ваш 3D-принтер в 2D плоттер.",
      hero_lead:
        "Импорт SVG, растровых изображений и векторного текста, концентрическая EDT-заливка, безопасная калибровка Z и прямое управление принтером.",
      dl_installer: "Скачать установщик",
      dl_portable: "Portable (.zip)",
      click_zoom: "Нажмите, чтобы увеличить",
      cap_heading: "Возможности",
      cap1_title: "SVG, растр и векторный текст",
      cap1_desc:
        "Импортируйте SVG-контуры, трассируйте PNG/JPG с настройкой порога или набирайте текст встроенным однолинейным EN / UK / RU шрифтом.",
      cap2_title: "Концентрическая EDT-заливка",
      cap2_desc:
        "Заливка на базе Euclidean Distance Transform равномерно заполняет фигуры до центра и соединяет контуры в непрерывную спираль.",
      cap3_title: "5-этапный оптимизатор путей",
      cap3_desc:
        "Дедупликация, упрощение RDP, сшивание микроразрывов, непрерывный проход по уже нарисованным линиям и сортировка ближайших контуров.",
      cap4_title: "Калибровка Z и защита",
      cap4_desc:
        "Интерактивный мастер высоты Z, жёсткая проверка нижней границы Z в каждом G-code, блокировка после отключения моторов и мгновенный E-STOP.",
      cap5_title: "Универсальный стол и пресеты",
      cap5_desc:
        "Настраиваемый размер стола (180×180 — 300×300 или свой), отдельные JSON-пресеты для каждой ручки и компенсация люфта на мелких деталях.",
      cap6_title: "Прямая печать и разметка рамки",
      cap6_desc:
        "Прямая отправка по LAN, живой статус, камера и разметка углов на принтерах Bambu Lab, а также экспорт стандартного .gcode для любых других 3D-принтеров.",
      compat_label: "Совместимость",
      compat_text:
        "Протестировано на принтерах Bambu Lab (прямая загрузка по LAN, живое управление и камера). На других 3D-принтерах (Marlin, Klipper и др.) работает через ручной экспорт .gcode на SD-карту, Fluidd, Mainsail или OctoPrint.",
      rel_heading: "Последний релиз",
      rel_loading: "Загрузка информации о релизе…",
      rel_empty: "Публичных релизов пока нет.",
      rel_error: "Не удалось загрузить данные релиза.",
      rel_no_notes: "Описание изменений не указано.",
      rel_assets: "Файлы релиза",
      rel_older_title: "Предыдущие релизы",
      rel_older_empty: "Предыдущих релизов пока нет — это первый публичный релиз.",
      kind_installer: "Установщик Windows",
      kind_portable: "Портативная версия",
      kind_other: "Файл релиза",
      dl_action: "Скачать ↓",
      dl_count: "скач.",
      footer_license: "Лицензия",
      license_file: "LICENSE_ru.md",
      locale: "ru-RU",
    },
  };

  let currentLang = detectLanguage();
  let cachedReleases = null;
  let releaseError = false;
  const licenseCache = {};

  const heroVersion = document.getElementById("hero-version");
  const btnInstaller = document.getElementById("btn-installer");
  const btnInstallerLabel = document.getElementById("btn-installer-label");
  const btnPortable = document.getElementById("btn-portable");
  const btnPortableLabel = document.getElementById("btn-portable-label");
  const navDownload = document.getElementById("nav-download");
  const downloadMeta = document.getElementById("download-meta");
  const releaseCard = document.getElementById("release-card");
  const olderBox = document.getElementById("older-releases");
  const licenseModal = document.getElementById("license-modal");
  const licenseBody = document.getElementById("license-body");

  function detectLanguage() {
    const saved = localStorage.getItem("nibaxis_lang");
    if (saved && I18N[saved]) return saved;
    const langs =
      navigator.languages && navigator.languages.length
        ? navigator.languages
        : [navigator.language || "en"];
    for (const raw of langs) {
      const code = String(raw).toLowerCase().slice(0, 2);
      if (code === "uk") return "uk";
      if (code === "ru" || code === "be") return "ru";
      if (code === "en") return "en";
    }
    return "en";
  }

  function t(key) {
    return (I18N[currentLang] && I18N[currentLang][key]) || I18N.en[key] || key;
  }

  function extractLangBlock(body, lang) {
    if (!body) return "";
    const text = body.replace(/\r\n/g, "\n");
    const norm = (c) => (c === "ua" ? "uk" : c);

    // Supports clean headers on their own line: "EN:", "## EN:", "UK:", "UA:", "RU:"
    // as well as "<!-- lang:en -->"
    const headerRe = /^(?:#{1,4}\s*(en|uk|ua|ru)\s*:?\s*|(en|uk|ua|ru)\s*:\s*|<!--\s*lang:(en|uk|ua|ru)\s*-->\s*)$/gim;
    const markers = [];
    let m;
    while ((m = headerRe.exec(text)) !== null) {
      const code = norm((m[1] || m[2] || m[3]).toLowerCase());
      markers.push({ code, start: m.index, contentStart: headerRe.lastIndex });
    }
    if (markers.length === 0) return text;

    const map = {};
    for (let i = 0; i < markers.length; i++) {
      const end = i + 1 < markers.length ? markers[i + 1].start : text.length;
      map[markers[i].code] = text.slice(markers[i].contentStart, end).trim();
    }
    return map[norm(lang)] || map.en || Object.values(map)[0] || text;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatInline(text) {
    let out = escapeHtml(text);
    out = out.replace(/`([^`]+)`/g, "<code>$1</code>");
    out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    out = out.replace(/(^|[^*])\*([^*]+)\*/g, "$1<em>$2</em>");
    return out;
  }

  function renderMarkdown(md) {
    if (!md || !md.trim()) {
      return `<p>${escapeHtml(t("rel_no_notes"))}</p>`;
    }

    const lines = md.replace(/\r\n/g, "\n").split("\n");
    const html = [];
    let listType = null;

    const closeList = () => {
      if (listType) {
        html.push(`</${listType}>`);
        listType = null;
      }
    };

    for (const raw of lines) {
      const line = raw.trim();
      if (!line) {
        closeList();
        continue;
      }
      if (/^---+$/.test(line)) {
        closeList();
        html.push("<hr>");
        continue;
      }
      const hMatch = line.match(/^#{1,4}\s+(.+)$/);
      if (hMatch) {
        closeList();
        html.push(`<h3>${formatInline(hMatch[1])}</h3>`);
        continue;
      }
      const ulMatch = line.match(/^[-*•]\s+(.+)$/);
      if (ulMatch) {
        if (listType !== "ul") {
          closeList();
          html.push("<ul>");
          listType = "ul";
        }
        html.push(`<li>${formatInline(ulMatch[1])}</li>`);
        continue;
      }
      const olMatch = line.match(/^\d+\.\s+(.+)$/);
      if (olMatch) {
        if (listType !== "ol") {
          closeList();
          html.push("<ol>");
          listType = "ol";
        }
        html.push(`<li>${formatInline(olMatch[1])}</li>`);
        continue;
      }
      closeList();
      html.push(`<p>${formatInline(line)}</p>`);
    }

    closeList();
    return html.join("\n");
  }

  function formatBytes(bytes) {
    if (!bytes || bytes <= 0) return "";
    const mb = bytes / (1024 * 1024);
    return mb >= 1 ? `${mb.toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`;
  }

  function formatDate(iso) {
    if (!iso) return "";
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return "";
    return d.toLocaleDateString(t("locale"), {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  }

  function classifyAsset(asset) {
    const n = asset.name.toLowerCase();
    if (n.endsWith(".exe") || n.endsWith(".msi")) return "installer";
    if (n.endsWith(".zip") || n.endsWith(".7z")) return "portable";
    return "other";
  }

  function assetLabel(kind) {
    if (kind === "installer") return t("kind_installer");
    if (kind === "portable") return t("kind_portable");
    return t("kind_other");
  }

  function renderEmpty(message) {
    heroVersion.textContent = "—";
    downloadMeta.textContent = "";
    releaseCard.innerHTML = `<div class="release-empty">${escapeHtml(message)}</div>`;
  }

  function renderReleases(list) {
    if (!Array.isArray(list) || list.length === 0) {
      renderEmpty(t("rel_empty"));
      return;
    }

    const rel = list[0];
    const tag = rel.tag_name || "v1.0.0";
    const title = rel.name && rel.name !== tag ? rel.name : `NibAxis ${tag}`;
    const dateStr = formatDate(rel.published_at || rel.created_at);
    const assets = Array.isArray(rel.assets) ? rel.assets : [];

    const installer = assets.find((a) => classifyAsset(a) === "installer") || null;
    const portable = assets.find((a) => classifyAsset(a) === "portable") || null;
    const primary = installer || portable || assets[0] || null;

    heroVersion.textContent = dateStr ? `${tag} · ${dateStr}` : tag;

    if (installer) {
      btnInstaller.href = installer.browser_download_url;
      btnInstallerLabel.textContent = `${t("dl_installer")} (${tag})`;
      navDownload.href = installer.browser_download_url;
    } else if (primary) {
      btnInstaller.href = primary.browser_download_url;
      btnInstallerLabel.textContent = `${t("nav_download")} (${tag})`;
      navDownload.href = primary.browser_download_url;
    }

    if (portable && portable !== primary) {
      btnPortable.href = portable.browser_download_url;
      btnPortableLabel.textContent = `${t("dl_portable")} · ${formatBytes(portable.size)}`;
      btnPortable.hidden = false;
    } else {
      btnPortable.hidden = true;
    }

    const metaParts = [];
    if (installer) metaParts.push(`${installer.name} · ${formatBytes(installer.size)}`);
    else if (primary) metaParts.push(`${primary.name} · ${formatBytes(primary.size)}`);
    downloadMeta.textContent = metaParts.join(" · ");

    const renderAssetsBlock = (relAssets) => {
      if (!Array.isArray(relAssets) || relAssets.length === 0) return "";
      const sorted = [...relAssets].sort((a, b) => {
        const order = { installer: 0, portable: 1, other: 2 };
        return order[classifyAsset(a)] - order[classifyAsset(b)];
      });
      return `
        <div class="release-assets">
          <div class="assets-label">${escapeHtml(t("rel_assets"))}</div>
          <div class="asset-list">
            ${sorted
              .map((a) => {
                const kind = classifyAsset(a);
                const size = formatBytes(a.size);
                const dl =
                  typeof a.download_count === "number"
                    ? `${a.download_count} ${t("dl_count")}`
                    : "";
                return `
                  <a class="asset-row" href="${escapeHtml(a.browser_download_url)}">
                    <span class="asset-left">
                      <span class="asset-kind">${escapeHtml(assetLabel(kind))}</span>
                      <span class="asset-name">${escapeHtml(a.name)}</span>
                    </span>
                    <span class="asset-meta">
                      ${size ? `<span>${escapeHtml(size)}</span>` : ""}
                      ${dl ? `<span>${escapeHtml(dl)}</span>` : ""}
                      <span class="asset-dl">${escapeHtml(t("dl_action"))}</span>
                    </span>
                  </a>
                `;
              })
              .join("")}
          </div>
        </div>
      `;
    };

    const prereleaseBadge = rel.prerelease
      ? `<span class="tag-pill prerelease">pre-release</span>`
      : "";

    const localizedNotes = extractLangBlock(rel.body, currentLang);
    const assetsHtml = renderAssetsBlock(assets);

    releaseCard.innerHTML = `
      <div class="release-header">
        <div class="release-title-group">
          <span class="tag-pill">${escapeHtml(tag)}</span>
          ${prereleaseBadge}
          <h3 class="release-name">${escapeHtml(title)}</h3>
        </div>
        ${dateStr ? `<span class="release-date">${escapeHtml(dateStr)}</span>` : ""}
      </div>
      <div class="release-notes">
        ${renderMarkdown(localizedNotes)}
      </div>
      ${assetsHtml}
    `;

    olderBox.hidden = false;
    if (list.length > 1) {
      olderBox.innerHTML = `
        <div class="older-head">${escapeHtml(t("rel_older_title"))}</div>
        ${list
          .slice(1)
          .map((r) => {
            const rTag = r.tag_name || "";
            const rDate = formatDate(r.published_at || r.created_at);
            const rPre = r.prerelease
              ? `<span class="tag-pill prerelease">pre-release</span>`
              : "";
            return `
              <details class="older-item">
                <summary>
                  <span class="release-title-group">
                    <span class="tag-pill">${escapeHtml(rTag)}</span>
                    ${rPre}
                    <span>${escapeHtml(r.name || rTag)}</span>
                  </span>
                  <span class="older-right">
                    <span class="release-date">${escapeHtml(rDate)}</span>
                    <span class="older-chevron">▾</span>
                  </span>
                </summary>
                <div class="release-notes">${renderMarkdown(extractLangBlock(r.body, currentLang))}</div>
                ${renderAssetsBlock(r.assets)}
              </details>
            `;
          })
          .join("")}
      `;
    } else {
      olderBox.innerHTML = `
        <div class="older-head">${escapeHtml(t("rel_older_title"))}</div>
        <div class="older-empty">${escapeHtml(t("rel_older_empty"))}</div>
      `;
    }
  }

  async function loadLicenseForLang(lang) {
    const file = (I18N[lang] && I18N[lang].license_file) || "LICENSE.md";
    if (licenseCache[file]) {
      licenseBody.innerHTML = licenseCache[file];
      return;
    }
    licenseBody.innerHTML = "<p>…</p>";
    try {
      let res = await fetch(file);
      if (!res.ok && file !== "LICENSE.md") {
        res = await fetch("LICENSE.md");
      }
      const text = await res.text();
      const html = renderMarkdown(text);
      licenseCache[file] = html;
      licenseBody.innerHTML = html;
    } catch {
      licenseBody.innerHTML = "<p>Copyright (c) 2026 NibAxis. All rights reserved.</p>";
    }
  }

  function applyLanguage(lang) {
    currentLang = I18N[lang] ? lang : "en";
    localStorage.setItem("nibaxis_lang", currentLang);
    document.documentElement.lang = currentLang;
    document.title = t("page_title");

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key) el.textContent = t(key);
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-lang") === currentLang);
    });

    // Switch hero and feature screenshots to match active language
    const imgVer = "v=9";
    const heroImg = document.getElementById("hero-img");
    if (heroImg) {
      heroImg.src = `img/${currentLang}/hero.png?${imgVer}`;
    }
    document.querySelectorAll("[data-cap-img]").forEach((img) => {
      const cap = img.getAttribute("data-cap-img");
      img.src = `img/${currentLang}/${cap}.png?${imgVer}`;
    });

    if (cachedReleases !== null) {
      renderReleases(cachedReleases);
    } else if (releaseError) {
      renderEmpty(t("rel_error"));
    }

    if (!licenseModal.hidden) {
      loadLicenseForLang(currentLang);
    }
  }

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.getAttribute("data-lang")));
  });

  document.getElementById("open-license").addEventListener("click", () => {
    licenseModal.hidden = false;
    loadLicenseForLang(currentLang);
  });

  const zoomModal = document.getElementById("zoom-modal");
  const zoomImg = document.getElementById("zoom-img");
  document.getElementById("preview").addEventListener("click", () => {
    zoomImg.src = `img/${currentLang}/hero.png?v=9`;
    zoomModal.hidden = false;
  });
  document.querySelectorAll("[data-cap]").forEach((el) => {
    el.addEventListener("click", () => {
      const cap = el.getAttribute("data-cap");
      zoomImg.src = `img/${currentLang}/${cap}.png?v=9`;
      zoomModal.hidden = false;
    });
  });

  document.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", () => {
      licenseModal.hidden = true;
      zoomModal.hidden = true;
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      licenseModal.hidden = true;
      zoomModal.hidden = true;
    }
  });

  applyLanguage(currentLang);

  const CACHE_KEY = "nibaxis_releases_v1";
  const CACHE_TTL = 5 * 60 * 1000;

  function loadCachedReleases() {
    try {
      const raw = sessionStorage.getItem(CACHE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (Date.now() - parsed.ts < CACHE_TTL && Array.isArray(parsed.data)) {
        return parsed.data;
      }
    } catch {}
    return null;
  }

  const fromCache = loadCachedReleases();
  if (fromCache) {
    cachedReleases = fromCache;
    renderReleases(cachedReleases);
  } else {
    fetch(API_RELEASES, { headers: { Accept: "application/vnd.github+json" } })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        cachedReleases = Array.isArray(data) ? data.filter((r) => !r.draft) : [];
        try {
          sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data: cachedReleases }));
        } catch {}
        renderReleases(cachedReleases);
      })
      .catch(() => {
        releaseError = true;
        renderEmpty(t("rel_error"));
      });
  }
})();
