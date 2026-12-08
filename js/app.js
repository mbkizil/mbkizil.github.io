/* ============================================================================
   Burak Kizil — Academic Website Renderer
   Zero dependencies · Pure static HTML/CSS/JS · GitHub Pages ready
   ============================================================================ */

(function () {
  "use strict";

  const DATA = window.SITE_DATA;
  const ROOT = document.getElementById("site-root");
  const TOAST = document.getElementById("toast");
  const LIGHTBOX = document.getElementById("lightbox");
  const LIGHTBOX_IMG = document.getElementById("lightbox-img");
  const LIGHTBOX_CAP = document.getElementById("lightbox-caption");

  let toastTimer = null;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(message) {
    if (!TOAST) return;
    TOAST.textContent = message;
    TOAST.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      TOAST.classList.remove("is-visible");
    }, 1800);
  }

  function copyToClipboard(text, message) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(message),
        () => fallbackCopy(text, message)
      );
    } else {
      fallbackCopy(text, message);
    }
  }

  function fallbackCopy(text, message) {
    const area = document.createElement("textarea");
    area.value = text;
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand("copy");
      showToast(message);
    } catch (_) {
      showToast("Copy failed");
    }
    document.body.removeChild(area);
  }

  function openLightbox(src, alt, caption) {
    if (!LIGHTBOX || !LIGHTBOX_IMG) return;
    LIGHTBOX_IMG.src = src;
    LIGHTBOX_IMG.alt = alt || caption || "";
    if (LIGHTBOX_CAP) LIGHTBOX_CAP.textContent = caption || "";
    LIGHTBOX.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!LIGHTBOX) return;
    LIGHTBOX.hidden = true;
    document.body.style.overflow = "";
  }

  const ICONS = {
    mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
    scholar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`,
    github: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>`,
    linkedin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>`,
    cv: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`,
    pin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
    copy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`
  };

  function renderAuthors(authors) {
    return authors
      .map((name) => {
        if (name.toLowerCase().includes("burak kizil")) {
          return `<span class="pub-author-self">${escapeHtml(name)}</span>`;
        }
        return escapeHtml(name);
      })
      .join(", ");
  }

  function renderPubMedia(pub) {
    if (!pub.media || !pub.media.src) return "";
    if (pub.media.type === "video") {
      const posterAttr = pub.media.poster ? `poster="${escapeHtml(pub.media.poster)}"` : "";
      return `
        <div class="pub-figure-plate" data-video-wrap>
          <video src="${escapeHtml(pub.media.src)}" ${posterAttr} muted loop playsinline preload="metadata"></video>
          <span class="pub-media-badge">Video</span>
        </div>
      `;
    }
    return `
      <div class="pub-figure-plate is-zoomable"
           role="button"
           tabindex="0"
           data-zoom-src="${escapeHtml(pub.media.src)}"
           data-zoom-alt="${escapeHtml(pub.media.alt || pub.title)}"
           data-zoom-caption="${escapeHtml(pub.title)}"
           title="Click to enlarge figure">
        <img src="${escapeHtml(pub.media.src)}" alt="${escapeHtml(pub.media.alt || pub.title)}" loading="lazy" decoding="async" />
      </div>
    `;
  }

  function renderPubActions(pub) {
    const linkButtons = pub.links
      .map(
        (item) =>
          `<a class="pub-action" href="${escapeHtml(item.href)}" target="_blank" rel="noopener">${escapeHtml(item.label)}</a>`
      )
      .join("");
    return `
      <div class="pub-actions">
        ${linkButtons}
        <button class="pub-action" type="button" data-bibtex-toggle="${escapeHtml(pub.id)}" aria-expanded="false">BibTeX</button>
      </div>
      <div class="bibtex-drawer" id="bib-${escapeHtml(pub.id)}" hidden>
        <div class="bibtex-header">
          <span>BibTeX</span>
          <button class="bibtex-copy" type="button" data-copy-bibtex="${escapeHtml(pub.id)}">Copy</button>
        </div>
        <pre class="bibtex-code">${escapeHtml(pub.bibtex)}</pre>
      </div>
    `;
  }

  function renderPage() {
    const { profile, news, publications, footer } = DATA;
    const primaryHref = (pub) => (pub.links[0] ? pub.links[0].href : "#");

    const linksHtml = profile.links
      .map((link) => {
        const isExternal = link.href.startsWith("http");
        const attrs = isExternal ? `target="_blank" rel="noopener"` : "";
        const icon = ICONS[link.icon] || "";
        const copyBtn = link.copyValue
          ? `<button class="copy-email-btn" type="button" data-copy="${escapeHtml(link.copyValue)}" title="Copy email address" aria-label="Copy email address">${ICONS.copy}</button>`
          : "";
        return `
          <span class="profile-link-wrap">
            <a class="profile-link" href="${escapeHtml(link.href)}" ${attrs}>
              ${icon}
              <span>${escapeHtml(link.label)}</span>
            </a>
            ${copyBtn}
          </span>
        `;
      })
      .join("");

    const newsHtml = news
      .map(
        (item) => `
        <li class="mono-news-item">
          <span class="mono-news-date">${escapeHtml(item.date)}</span>
          <span class="prose">${item.text}</span>
        </li>
      `
      )
      .join("");

    const pubsHtml = publications
      .map((pub) => {
        const mediaHtml = renderPubMedia(pub);
        const mediaClass = mediaHtml ? "" : "no-media";
        return `
          <article class="pub-item ${mediaClass}">
            ${mediaHtml}
            <div>
              <a class="mono-pub-title" href="${escapeHtml(primaryHref(pub))}" target="_blank" rel="noopener">
                ${escapeHtml(pub.title)}
              </a>
              <p class="mono-pub-authors">${renderAuthors(pub.authors)}</p>
              <div class="mono-pub-meta">
                <span class="mono-pub-venue">${escapeHtml(pub.venue)}</span>
              </div>
              <p class="mono-pub-tldr">${escapeHtml(pub.tldr)}</p>
              ${renderPubActions(pub)}
            </div>
          </article>
        `;
      })
      .join("");

    ROOT.innerHTML = `
      <div class="monograph-page">
        <header class="mono-header">
          <a class="mono-brand" href="#top">${escapeHtml(profile.name)}</a>
          <nav class="mono-nav" aria-label="Primary navigation">
            <a href="#news">News</a>
            <a href="#publications">Publications</a>
          </nav>
        </header>

        <main id="top">
          <section class="mono-hero" aria-label="Introduction">
            <div>
              <h1 class="mono-name">${escapeHtml(profile.name)}</h1>
              <p class="mono-role">${escapeHtml(profile.role)}</p>
              <div class="mono-bio prose">
                ${profile.bioParagraphs.map((p) => `<p>${p}</p>`).join("")}
              </div>
              <div class="profile-links">${linksHtml}</div>
            </div>

            <div class="mono-portrait-col">
              <div class="mono-portrait">
                <img src="${escapeHtml(profile.photo.src)}" alt="${escapeHtml(profile.photo.alt)}" loading="eager" decoding="async" />
              </div>
              <span class="mono-location">${ICONS.pin}<span>${escapeHtml(profile.location)}</span></span>
            </div>
          </section>

          <section id="news" class="mono-section">
            <div class="mono-section-head">
              <h2 class="mono-section-title">News</h2>
            </div>
            <ul class="mono-news-list">${newsHtml}</ul>
          </section>

          <section id="publications" class="mono-section">
            <div class="mono-section-head">
              <h2 class="mono-section-title">Publications</h2>
            </div>
            <div class="mono-pub-list">${pubsHtml}</div>
          </section>
        </main>

        <footer class="mono-footer">
          <span>${escapeHtml(footer.copyright)}</span>
          <a class="footer-suits" href="${escapeHtml(footer.bridgeUrl)}" target="_blank" rel="noopener" title="Cuebids" aria-label="Add on Cuebids">
            <span class="suit-dark">&#9824;&#xFE0E;</span>
            <span class="suit-red">&#9829;&#xFE0E;</span>
            <span class="suit-red">&#9830;&#xFE0E;</span>
            <span class="suit-dark">&#9827;&#xFE0E;</span>
          </a>
        </footer>
      </div>
    `;

    bindVideoHover();
  }

  function bindVideoHover() {
    document.querySelectorAll("[data-video-wrap]").forEach((wrap) => {
      const video = wrap.querySelector("video");
      if (!video) return;
      wrap.addEventListener("mouseenter", () => {
        video.play().catch(() => {});
      });
      wrap.addEventListener("mouseleave", () => {
        video.pause();
      });
    });
  }

  document.addEventListener("click", (event) => {
    const closeBtn = event.target.closest("[data-lightbox-close]");
    if (closeBtn || event.target === LIGHTBOX) {
      closeLightbox();
      return;
    }

    const zoomPlate = event.target.closest("[data-zoom-src]");
    if (zoomPlate) {
      openLightbox(
        zoomPlate.getAttribute("data-zoom-src"),
        zoomPlate.getAttribute("data-zoom-alt"),
        zoomPlate.getAttribute("data-zoom-caption")
      );
      return;
    }

    const bibToggle = event.target.closest("[data-bibtex-toggle]");
    if (bibToggle) {
      const id = bibToggle.getAttribute("data-bibtex-toggle");
      const drawer = document.getElementById(`bib-${id}`);
      if (drawer) {
        const nextOpen = drawer.hidden;
        drawer.hidden = !nextOpen;
        bibToggle.setAttribute("aria-expanded", String(nextOpen));
      }
      return;
    }

    const bibCopy = event.target.closest("[data-copy-bibtex]");
    if (bibCopy) {
      const id = bibCopy.getAttribute("data-copy-bibtex");
      const pub = DATA.publications.find((p) => p.id === id);
      if (pub) copyToClipboard(pub.bibtex, "BibTeX copied to clipboard");
      return;
    }

    const copyBtn = event.target.closest("[data-copy]");
    if (copyBtn) {
      copyToClipboard(copyBtn.getAttribute("data-copy"), "Email address copied");
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && LIGHTBOX && !LIGHTBOX.hidden) {
      closeLightbox();
      return;
    }
    if ((event.key === "Enter" || event.key === " ") && document.activeElement) {
      const zoomPlate = document.activeElement.closest("[data-zoom-src]");
      if (zoomPlate) {
        event.preventDefault();
        openLightbox(
          zoomPlate.getAttribute("data-zoom-src"),
          zoomPlate.getAttribute("data-zoom-alt"),
          zoomPlate.getAttribute("data-zoom-caption")
        );
      }
    }
  });

  renderPage();
})();
