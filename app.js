(() => {
  const OWNER = "MrWoonGG";
  const REPO = "NibAxis";
  const RELEASES_URL = `https://github.com/${OWNER}/${REPO}/releases`;
  const API_LATEST = `https://api.github.com/repos/${OWNER}/${REPO}/releases/latest`;
  const API_LIST = `https://api.github.com/repos/${OWNER}/${REPO}/releases?per_page=1`;

  const heroVersion = document.getElementById("hero-version");
  const downloadBtn = document.getElementById("download-btn");
  const downloadLabel = document.getElementById("download-label");
  const downloadMeta = document.getElementById("download-meta");
  const releaseCard = document.getElementById("release-card");

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatInline(text) {
    let out = escapeHtml(text);
    // Inline code
    out = out.replace(/`([^`]+)`/g, "<code>$1</code>");
    // Links [text](https://...)
    out = out.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
    // Bold
    out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    // Italic
    out = out.replace(/(^|[^*])\*([^*]+)\*/g, "$1<em>$2</em>");
    return out;
  }

  function renderMarkdown(md) {
    if (!md || !md.trim()) {
      return "<p>No changelog provided for this release.</p>";
    }

    const lines = md.replace(/\r\n/g, "\n").split("\n");
    const html = [];
    let inList = false;

    const closeList = () => {
      if (inList) {
        html.push("</ul>");
        inList = false;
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

      const liMatch = line.match(/^[-*•]\s+(.+)$/);
      if (liMatch) {
        if (!inList) {
          html.push("<ul>");
          inList = true;
        }
        html.push(`<li>${formatInline(liMatch[1])}</li>`);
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
    if (mb >= 1) return `${mb.toFixed(1)} MB`;
    return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  }

  function formatDate(iso) {
    if (!iso) return "";
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return "";
    return d.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  }

  function pickPrimaryAsset(assets) {
    if (!Array.isArray(assets) || assets.length === 0) return null;
    const priority = [
      (n) => n.endsWith(".exe") && n.includes("setup"),
      (n) => n.endsWith(".msi"),
      (n) => n.endsWith(".exe"),
      (n) => n.endsWith(".zip"),
    ];
    for (const test of priority) {
      const match = assets.find((a) => test(a.name.toLowerCase()));
      if (match) return match;
    }
    return assets[0];
  }

  async function fetchLatestRelease() {
    let res = await fetch(API_LATEST, { headers: { Accept: "application/vnd.github+json" } });
    if (res.ok) return res.json();

    // Fallback to releases list (catches prereleases when no stable release exists yet)
    if (res.status === 404) {
      res = await fetch(API_LIST, { headers: { Accept: "application/vnd.github+json" } });
      if (res.ok) {
        const list = await res.json();
        return Array.isArray(list) && list.length > 0 ? list[0] : null;
      }
    }
    throw new Error(`GitHub API ${res.status}`);
  }

  function renderEmpty(message) {
    heroVersion.textContent = "No release yet";
    downloadBtn.href = RELEASES_URL;
    downloadLabel.textContent = "Open Releases";
    downloadMeta.textContent = "";
    releaseCard.innerHTML = `
      <div class="release-empty">
        ${escapeHtml(message)}
        <a href="${RELEASES_URL}" target="_blank" rel="noopener">Check GitHub Releases</a>.
      </div>
    `;
  }

  function renderRelease(rel) {
    const tag = rel.tag_name || "Release";
    const title = rel.name && rel.name !== tag ? rel.name : `NibAxis ${tag}`;
    const dateStr = formatDate(rel.published_at || rel.created_at);
    const assets = Array.isArray(rel.assets) ? rel.assets : [];
    const primary = pickPrimaryAsset(assets);

    heroVersion.textContent = dateStr ? `${tag} · ${dateStr}` : tag;

    if (primary) {
      downloadBtn.href = primary.browser_download_url;
      downloadLabel.textContent = `Download ${tag}`;
      const sizeStr = formatBytes(primary.size);
      downloadMeta.textContent = sizeStr ? `${primary.name} · ${sizeStr}` : primary.name;
    } else {
      downloadBtn.href = rel.html_url || RELEASES_URL;
      downloadLabel.textContent = `View ${tag}`;
      downloadMeta.textContent = "No binary asset attached to this release yet.";
    }

    const prereleaseBadge = rel.prerelease
      ? `<span class="tag-pill prerelease">pre-release</span>`
      : "";

    const assetsHtml = assets.length
      ? `
        <div class="release-assets">
          <div class="assets-label">Downloads</div>
          <div class="asset-list">
            ${assets
              .map((a) => {
                const size = formatBytes(a.size);
                const dlCount = typeof a.download_count === "number" ? `${a.download_count} dl` : "";
                return `
                  <a class="asset-row" href="${escapeHtml(a.browser_download_url)}" target="_blank" rel="noopener">
                    <span class="asset-name">${escapeHtml(a.name)}</span>
                    <span class="asset-meta">
                      ${size ? `<span>${escapeHtml(size)}</span>` : ""}
                      ${dlCount ? `<span>${escapeHtml(dlCount)}</span>` : ""}
                      <span class="asset-dl">Download ↓</span>
                    </span>
                  </a>
                `;
              })
              .join("")}
          </div>
        </div>
      `
      : "";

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
        ${renderMarkdown(rel.body)}
      </div>
      ${assetsHtml}
    `;
  }

  fetchLatestRelease()
    .then((rel) => {
      if (!rel) {
        renderEmpty("No public release has been published yet.");
      } else {
        renderRelease(rel);
      }
    })
    .catch(() => {
      renderEmpty("Could not load release info right now.");
    });
})();
