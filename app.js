(function () {
  const SUPPORTED = ["ru", "en"];

  const root = document.getElementById("resume-root");
  const spotlight = document.getElementById("spotlight");

  let activeObserver = null;
  let lastVideoTrigger = null;
  let activeLang = SUPPORTED.includes(document.documentElement.lang)
    ? document.documentElement.lang
    : "ru";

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

  function isEnPath() {
    return /\/en(\/index\.html|\/)?$/.test(window.location.pathname);
  }

  function getUrlLangOverride() {
    try {
      const params = new URLSearchParams(window.location.search);
      const urlLang = params.get("lang");
      if (SUPPORTED.includes(urlLang)) {
        return urlLang;
      }
    } catch (_) {
      // ignore URL parsing errors
    }
    return null;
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
          </article>
        `;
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
          </article>
        `;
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
          </div>
        `;
      })
      .join("");
  }

  function setActiveNavLink(id) {
    const links = root.querySelectorAll(".side-nav-link");
    links.forEach((link) => {
      link.classList.toggle("is-active", link.dataset.section === id);
    });
  }

  function setupScrollSpy() {
    if (activeObserver) {
      activeObserver.disconnect();
      activeObserver = null;
    }

    const sections = Array.from(root.querySelectorAll(".content-section"));
    if (!sections.length) return;

    setActiveNavLink(sections[0].id);

    if ("IntersectionObserver" in window) {
      activeObserver = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((e) => e.isIntersecting)
            .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
          if (visible.length > 0) {
            setActiveNavLink(visible[0].target.id);
          }
        },
        {
          rootMargin: "-20% 0px -60% 0px",
          threshold: 0
        }
      );

      sections.forEach((sec) => activeObserver.observe(sec));
    }
  }

  function openVideoModal(src, title, triggerEl) {
    const modal = document.getElementById("video-modal");
    const player = document.getElementById("video-modal-player");
    const titleEl = document.getElementById("video-modal-title");
    if (!modal || !player || !src) return;

    lastVideoTrigger = triggerEl || document.activeElement;
    if (titleEl) {
      titleEl.textContent = title || "";
    }
    if (player.getAttribute("src") !== src) {
      player.setAttribute("src", src);
      player.load();
    }

    modal.hidden = false;
    modal.classList.add("is-open");
    document.body.classList.add("modal-open");

    const closeBtn = modal.querySelector(".video-modal-close");
    if (closeBtn) {
      closeBtn.focus();
    }
    player.play().catch(() => {});
  }

  function closeVideoModal() {
    const modal = document.getElementById("video-modal");
    const player = document.getElementById("video-modal-player");
    if (!modal || modal.hidden) return;

    if (player) {
      player.pause();
    }
    modal.classList.remove("is-open");
    modal.hidden = true;
    document.body.classList.remove("modal-open");

    if (lastVideoTrigger && typeof lastVideoTrigger.focus === "function") {
      lastVideoTrigger.focus();
    }
    lastVideoTrigger = null;
  }

  function initVideoModal() {
    const modal = document.getElementById("video-modal");
    if (!modal) return;

    modal.querySelectorAll("[data-modal-close]").forEach((el) => {
      el.addEventListener("click", closeVideoModal);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modal.hidden) {
        closeVideoModal();
      }
    });
  }

  function bindEvents() {
    const isFileProtocol = window.location.protocol === "file:";

    root.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const targetLang = btn.dataset.lang;
        if (!SUPPORTED.includes(targetLang)) return;

        if (isFileProtocol) {
          e.preventDefault();
          if (targetLang !== activeLang) {
            renderResume(targetLang);
          }
          return;
        }

        if (targetLang === activeLang && !getUrlLangOverride()) {
          e.preventDefault();
        }
      });
    });

    root.querySelectorAll(".side-nav-link").forEach((link) => {
      link.addEventListener("click", () => setActiveNavLink(link.dataset.section));
    });

    root.querySelectorAll(".card-video-trigger").forEach((btn) => {
      btn.addEventListener("click", () => {
        openVideoModal(btn.dataset.videoSrc, btn.dataset.videoTitle, btn);
      });
    });

    setupScrollSpy();
  }

  function renderResume(lang) {
    activeLang = SUPPORTED.includes(lang) ? lang : "ru";
    const data = window.RESUME_CONTENT[activeLang] || window.RESUME_CONTENT.ru;
    const stackLabel = activeLang === "ru" ? "Стек:" : "Stack:";
    const enPath = isEnPath();
    const assetPrefix = enPath ? "../" : "";
    const ruHref = enPath ? "../" : "./";
    const enHref = enPath ? "./" : "en/";
    const pdfFilename = activeLang === "ru" ? "Nikita_Bykov_CV_RU.pdf" : "Nikita_Bykov_CV_EN.pdf";
    const pdfHref = `${assetPrefix}assets/${pdfFilename}`;

    document.documentElement.lang = activeLang;
    document.title = data.meta.title;
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) {
      descMeta.setAttribute("content", data.meta.description);
    }

    const navHtml = data.ui.nav
      .map(
        (item, idx) => `
          <li>
            <a class="side-nav-link${idx === 0 ? " is-active" : ""}" href="#${escapeHtml(item.id)}" data-section="${escapeHtml(item.id)}">
              <span class="nav-indicator" aria-hidden="true"></span>
              <span class="nav-text">${escapeHtml(item.label)}</span>
            </a>
          </li>
        `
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
          </li>
        `;
      })
      .join("");

    const printContactsHtml = data.header.contacts
      .map((c) => {
        const cleanText = c.href.replace(/^https?:\/\/(www\.)?|^mailto:/, "").replace(/\/$/, "");
        return `<li><a href="${escapeHtml(c.href)}">${escapeHtml(cleanText)}</a></li>`;
      })
      .join("");

    root.innerHTML = `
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

          <nav class="side-nav" aria-label="${activeLang === "ru" ? "Навигация по разделам" : "In-page jump links"}">
            <ul>${navHtml}</ul>
          </nav>
        </div>

        <div class="sidebar-footer">
          <ul class="social-links" aria-label="${activeLang === "ru" ? "Контакты и профили" : "Social links"}">
            ${socialHtml}
          </ul>

          <div class="sidebar-controls">
            <div class="lang-switch" role="group" aria-label="${activeLang === "ru" ? "Выбор языка" : "Language switcher"}">
              <a class="lang-btn" href="${escapeHtml(ruHref)}" data-lang="ru"${activeLang === "ru" ? ' aria-current="page"' : ""}>RU</a>
              <a class="lang-btn" href="${escapeHtml(enHref)}" data-lang="en"${activeLang === "en" ? ' aria-current="page"' : ""}>EN</a>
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
          <div class="card-list edu-list">
            ${(data.education.items || [])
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
                  </div>
                `
              )
              .join("")}
          </div>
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
      </main>
    `;

    bindEvents();
  }

  function initSpotlight() {
    if (!spotlight || !window.matchMedia("(pointer: fine)").matches) return;
    let rafId = null;
    let nextX = 0;
    let nextY = 0;

    window.addEventListener(
      "mousemove",
      (e) => {
        nextX = e.clientX;
        nextY = e.clientY;
        if (rafId !== null) return;
        rafId = window.requestAnimationFrame(() => {
          spotlight.style.setProperty("--mx", `${nextX}px`);
          spotlight.style.setProperty("--my", `${nextY}px`);
          rafId = null;
        });
      },
      { passive: true }
    );
  }

  window.addEventListener(
    "scroll",
    () => {
      const scrollBottom = window.scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      if (window.scrollY < 80) {
        setActiveNavLink("about");
      } else if (docHeight - scrollBottom < 40) {
        setActiveNavLink("education");
      }
    },
    { passive: true }
  );

  initSpotlight();
  initVideoModal();

  const urlLang = getUrlLangOverride();
  const hasPrerendered = root && root.children.length > 0;

  if (hasPrerendered && (!urlLang || urlLang === activeLang)) {
    bindEvents();
  } else {
    renderResume(urlLang || activeLang);
  }
})();
