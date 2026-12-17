import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const contentSrc = fs.readFileSync(path.join(__dirname, "content.js"), "utf8");

const sandbox = { window: {} };
vm.runInNewContext(contentSrc, sandbox);
const RESUME_CONTENT = sandbox.window.RESUME_CONTENT;

const ICONS = {
  github:
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>',
  linkedin:
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>',
  telegram:
    '<svg width="20" height="20" viewBox="-2 -2 28 28" fill="currentColor" aria-hidden="true"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>',
  email:
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><polyline points="3 7 12 13 21 7"/></svg>',
  arrowUpRight:
    '<svg class="arrow-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>',
  play:
    '<svg class="play-icon" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg>',
  download:
    '<svg class="download-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>'
};

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatPeriod(str) {
  return String(str).replace(/\s+(?=\d{4}\b)/g, "\u00A0");
}

function renderAboutParagraphs(paragraphs) {
  return paragraphs
    .map((segments) => {
      const inner = segments
        .map((seg) => {
          if (seg.href) {
            return `<a class="about-link" href="${escapeHtml(seg.href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(seg.text)}</a>`;
          }
          if (seg.highlight) {
            return `<strong class="about-highlight">${escapeHtml(seg.text)}</strong>`;
          }
          return escapeHtml(seg.text);
        })
        .join("");
      return `<p class="about-p">${inner}</p>`;
    })
    .join("");
}

function renderExperience(items, stackLabel) {
  return items
    .map((item) => {
      const badgeHtml = item.badge
        ? `<span class="card-badge">${escapeHtml(item.badge)}</span>`
        : "";
      const contextHtml = item.context
        ? `<p class="card-context">${escapeHtml(item.context)}</p>`
        : "";
      const bulletsHtml = item.bullets
        .map((b) => `<li>${escapeHtml(b)}</li>`)
        .join("");
      const stackHtml = item.stack
        .map((tag) => `<li class="tag">${escapeHtml(tag)}</li>`)
        .join("");

      return `
          <article class="card exp-card">
            <header class="card-meta">
              <span class="card-period">${escapeHtml(formatPeriod(item.period))}</span>
              ${badgeHtml}
            </header>
            <div class="card-body">
              <h3 class="card-title">
                <span>${escapeHtml(item.role)}</span>
                <span class="card-dot">·</span>
                <span class="card-company">${escapeHtml(item.company)}</span>
              </h3>
              ${contextHtml}
              <ul class="card-bullets">${bulletsHtml}</ul>
              <ul class="tag-list" data-stack-label="${escapeHtml(stackLabel)}">${stackHtml}</ul>
            </div>
          </article>`;
    })
    .join("");
}

function renderProjects(items, stackLabel, assetPrefix = "") {
  return items
    .map((proj) => {
      const hasLink = Boolean(proj.href);
      const hasVideo = Boolean(proj.videoSrc);
      const isInteractive = hasLink || hasVideo;
      const resolvedVideoSrc = hasVideo ? `${assetPrefix}${proj.videoSrc}` : "";
      const badgeHtml = proj.badge
        ? `<span class="card-badge">${escapeHtml(proj.badge)}</span>`
        : "";
      const titleHtml = hasLink
        ? `<a class="card-link-title" href="${escapeHtml(proj.href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(proj.title)}${ICONS.arrowUpRight}</a>`
        : hasVideo
          ? `<button type="button" class="card-link-title card-video-trigger" data-video-src="${escapeHtml(resolvedVideoSrc)}" data-video-title="${escapeHtml(proj.videoTitle || proj.title)}" aria-haspopup="dialog">${escapeHtml(proj.title)}${ICONS.play}</button>`
          : `<span>${escapeHtml(proj.title)}</span>`;
      const baseMetaHtml = [proj.role, proj.linkText]
        .filter(Boolean)
        .map(escapeHtml)
        .join(" · ");
      const videoHintHtml =
        hasVideo && proj.videoLabel
          ? `<span class="video-hint">${baseMetaHtml ? " · " : ""}${escapeHtml(proj.videoLabel)}</span>`
          : "";
      const subMetaHtml = `${baseMetaHtml}${videoHintHtml}`;
      const bodyHtml =
        Array.isArray(proj.bullets) && proj.bullets.length > 0
          ? `<ul class="card-bullets">${proj.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>`
          : `<p class="card-desc">${escapeHtml(proj.description)}</p>`;
      const extraLinksHtml =
        Array.isArray(proj.extraLinks) && proj.extraLinks.length > 0
          ? `<ul class="card-links">${proj.extraLinks
              .map(
                (lnk) =>
                  `<li><a class="card-inline-link" href="${escapeHtml(lnk.href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(lnk.label)}${ICONS.arrowUpRight}</a></li>`
              )
              .join("")}</ul>`
          : "";
      const stackHtml = (proj.stack || [])
        .map((tag) => `<li class="tag">${escapeHtml(tag)}</li>`)
        .join("");

      return `
          <article class="card proj-card${isInteractive ? " is-linked" : ""}">
            <header class="card-meta">
              <span class="card-period">${escapeHtml(formatPeriod(proj.period))}</span>
              ${badgeHtml}
            </header>
            <div class="card-body">
              <h3 class="card-title">${titleHtml}</h3>
              ${subMetaHtml ? `<p class="card-context">${subMetaHtml}</p>` : ""}
              ${bodyHtml}
              ${extraLinksHtml}
              ${stackHtml ? `<ul class="tag-list" data-stack-label="${escapeHtml(stackLabel)}">${stackHtml}</ul>` : ""}
            </div>
          </article>`;
    })
    .join("");
}

function renderSkills(groups) {
  return groups
    .map((group) => {
      const tagsHtml = group.items
        .map((t) => `<li class="tag">${escapeHtml(t)}</li>`)
        .join("");
      return `
          <div class="skill-group">
            <h3 class="skill-group-title">${escapeHtml(group.group)}</h3>
            <ul class="tag-list">${tagsHtml}</ul>
          </div>`;
    })
    .join("");
}

function renderBody({ lang, data, ruHref, enHref, assetPrefix = "" }) {
  const stackLabel = lang === "ru" ? "Стек:" : "Stack:";
  const pdfFilename = lang === "ru" ? "Nikita_Bykov_CV_RU.pdf" : "Nikita_Bykov_CV_EN.pdf";
  const pdfHref = `${assetPrefix}assets/${pdfFilename}`;

  const navHtml = data.ui.nav
    .map(
      (item, idx) => `
          <li>
            <a class="side-nav-link${idx === 0 ? " is-active" : ""}" href="#${escapeHtml(item.id)}" data-section="${escapeHtml(item.id)}">
              <span class="nav-indicator" aria-hidden="true"></span>
              <span class="nav-text">${escapeHtml(item.label)}</span>
            </a>
          </li>`
    )
    .join("");

  const socialHtml = data.header.contacts
    .map((c) => {
      const external = c.href.startsWith("http")
        ? ' target="_blank" rel="noopener noreferrer"'
        : "";
      return `
          <li>
            <a class="social-link" href="${escapeHtml(c.href)}"${external} aria-label="${escapeHtml(c.label)}: ${escapeHtml(c.text)}" title="${escapeHtml(c.label)} · ${escapeHtml(c.text)}">
              ${ICONS[c.key] || ""}
            </a>
          </li>`;
    })
    .join("");

  const printContactsHtml = data.header.contacts
    .map((c) => {
      const cleanText = c.href
        .replace(/^https?:\/\/(www\.)?|^mailto:/, "")
        .replace(/\/$/, "");
      return `<li><a href="${escapeHtml(c.href)}">${escapeHtml(cleanText)}</a></li>`;
    })
    .join("");

  const eduHtml = (data.education.items || [])
    .map(
      (edu) => `
          <div class="card edu-card">
            <header class="card-meta">
              <span class="card-period">${escapeHtml(formatPeriod(edu.period))}</span>
            </header>
            <div class="card-body">
              <h3 class="card-title">${escapeHtml(edu.school)}</h3>
              <p class="card-desc">${escapeHtml(edu.degree)}</p>
            </div>
          </div>`
    )
    .join("");

  return `
      <header class="sidebar">
        <div class="sidebar-top">
          <div class="hero-print-grid">
            <div class="hero-main">
              <h1 class="hero-name"><a href="#about">${escapeHtml(data.header.name)}</a></h1>
              <h2 class="hero-role">${escapeHtml(data.header.role)}</h2>
              <p class="hero-tagline">${escapeHtml(data.header.tagline)}</p>
            </div>
            <ul class="print-contacts">${printContactsHtml}</ul>
          </div>

          <nav class="side-nav" aria-label="${lang === "ru" ? "Навигация по разделам" : "In-page jump links"}">
            <ul>${navHtml}</ul>
          </nav>
        </div>

        <div class="sidebar-footer">
          <ul class="social-links" aria-label="${lang === "ru" ? "Контакты и профили" : "Social links"}">
            ${socialHtml}
          </ul>

          <div class="sidebar-controls">
            <div class="lang-switch" role="group" aria-label="${lang === "ru" ? "Выбор языка" : "Language switcher"}">
              <a class="lang-btn" href="${escapeHtml(ruHref)}" data-lang="ru"${lang === "ru" ? ' aria-current="page"' : ""}>RU</a>
              <a class="lang-btn" href="${escapeHtml(enHref)}" data-lang="en"${lang === "en" ? ' aria-current="page"' : ""}>EN</a>
            </div>
            <a class="pdf-btn" href="${escapeHtml(pdfHref)}" download="${escapeHtml(pdfFilename)}">
              <span>${escapeHtml(data.ui.printLabel)}</span>
              ${ICONS.download}
            </a>
          </div>
        </div>
      </header>

      <main class="content">
        <section class="content-section" id="about" aria-label="${escapeHtml(data.sections.about)}">
          <div class="section-header-sticky">
            <h2 class="section-heading">${escapeHtml(data.sections.about)}</h2>
          </div>
          <div class="about-body">
            ${renderAboutParagraphs(data.about)}
          </div>
        </section>

        <section class="content-section" id="experience" aria-label="${escapeHtml(data.sections.experience)}">
          <div class="section-header-sticky">
            <h2 class="section-heading">${escapeHtml(data.sections.experience)}</h2>
          </div>
          <div class="card-list">${renderExperience(data.experience, stackLabel)}</div>
        </section>

        <section class="content-section" id="projects" aria-label="${escapeHtml(data.sections.projects)}">
          <div class="section-header-sticky">
            <h2 class="section-heading">${escapeHtml(data.sections.projects)}</h2>
          </div>
          <div class="card-list">${renderProjects(data.projects, stackLabel, assetPrefix)}</div>
        </section>

        <section class="content-section" id="skills" aria-label="${escapeHtml(data.sections.skills)}">
          <div class="section-header-sticky">
            <h2 class="section-heading">${escapeHtml(data.sections.skills)}</h2>
          </div>
          <div class="skills-grid">${renderSkills(data.skills)}</div>
        </section>

        <section class="content-section" id="education" aria-label="${escapeHtml(data.sections.education)}">
          <div class="section-header-sticky">
            <h2 class="section-heading">${escapeHtml(data.sections.education)}</h2>
          </div>
          <div class="card-list edu-list">${eduHtml}</div>
          ${
            data.education.languagesValue
              ? `<div class="card edu-card edu-lang-card">
            <header class="card-meta">
              <span class="card-period">${escapeHtml(data.education.languagesLabel)}</span>
            </header>
            <div class="card-body">
              <p class="card-desc edu-lang-text">${escapeHtml(data.education.languagesValue)}</p>
            </div>
          </div>`
              : ""
          }
        </section>
      </main>`;
}

function buildPage({ lang, assetPrefix, canonicalUrl, ruHref, enHref, outPath }) {
  const data = RESUME_CONTENT[lang];
  const locale = lang === "ru" ? "ru_RU" : "en_US";
  const ogImage = "https://n-bykoff.github.io/og-card.png";

  const html = `<!DOCTYPE html>
<html lang="${escapeHtml(lang)}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(data.meta.title)}</title>
  <meta name="description" content="${escapeHtml(data.meta.description)}">
  <link rel="canonical" href="${escapeHtml(canonicalUrl)}">
  <link rel="alternate" hreflang="ru" href="https://n-bykoff.github.io/">
  <link rel="alternate" hreflang="en" href="https://n-bykoff.github.io/en/">
  <link rel="alternate" hreflang="x-default" href="https://n-bykoff.github.io/">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="${locale}">
  <meta property="og:title" content="${escapeHtml(data.meta.title)}">
  <meta property="og:description" content="${escapeHtml(data.meta.description)}">
  <meta property="og:url" content="${escapeHtml(canonicalUrl)}">
  <meta property="og:image" content="${ogImage}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(data.meta.title)}">
  <meta name="twitter:description" content="${escapeHtml(data.meta.description)}">
  <meta name="twitter:image" content="${ogImage}">
  <meta name="theme-color" content="#0f172a">
  <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%230f172a'/%3E%3Crect x='2' y='2' width='60' height='60' rx='12' fill='none' stroke='%235eead4' stroke-opacity='0.35' stroke-width='2'/%3E%3Ctext x='50%25' y='54%25' dominant-baseline='middle' text-anchor='middle' fill='%235eead4' font-family='system-ui,-apple-system,sans-serif' font-weight='700' font-size='25' letter-spacing='-1'%3ENB%3C/text%3E%3C/svg%3E">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="${assetPrefix}styles.css">
</head>
<body>
  <div class="spotlight" id="spotlight" aria-hidden="true"></div>
  <div class="layout" id="resume-root" aria-live="polite">${renderBody({ lang, data, ruHref, enHref, assetPrefix })}
  </div>

  <div class="video-modal" id="video-modal" role="dialog" aria-modal="true" aria-labelledby="video-modal-title" hidden>
    <div class="video-modal-backdrop" data-modal-close></div>
    <div class="video-modal-dialog">
      <header class="video-modal-header">
        <h3 class="video-modal-title" id="video-modal-title"></h3>
        <button type="button" class="video-modal-close" data-modal-close aria-label="${lang === "ru" ? "Закрыть видео" : "Close video"}">&times;</button>
      </header>
      <div class="video-modal-stage">
        <video class="video-modal-player" id="video-modal-player" controls playsinline preload="none"></video>
      </div>
    </div>
  </div>

  <script src="${assetPrefix}content.js"></script>
  <script src="${assetPrefix}app.js"></script>
</body>
</html>
`;

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, html, "utf8");
  console.log(`Built ${path.relative(__dirname, outPath)} (${Buffer.byteLength(html)} bytes)`);
}

buildPage({
  lang: "ru",
  assetPrefix: "",
  canonicalUrl: "https://n-bykoff.github.io/",
  ruHref: "./",
  enHref: "en/",
  outPath: path.join(__dirname, "index.html")
});

buildPage({
  lang: "en",
  assetPrefix: "../",
  canonicalUrl: "https://n-bykoff.github.io/en/",
  ruHref: "../",
  enHref: "./",
  outPath: path.join(__dirname, "en/index.html")
});
