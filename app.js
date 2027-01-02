/* Atlas AI Skills Hub — Interactive Controller (Zero Dependencies) */
(function () {
  "use strict";

  const data = window.ATLAS_SITE;
  if (!data) return;

  const ICONS = {
    download: '<svg class="ico" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2v8m-3-3 3 3 3-3M3 11v3h10v-3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    external: '<svg class="ico" viewBox="0 0 16 16" aria-hidden="true"><path d="M6.5 3.5H3.8A1.3 1.3 0 0 0 2.5 4.8v7.4a1.3 1.3 0 0 0 1.3 1.3h7.4a1.3 1.3 0 0 0 1.3-1.3V9.5M9.5 2.5h4v4M13.5 2.5 7 9" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    play: '<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z"/></svg>',
    copy: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8.5" y="8.5" width="11" height="11" rx="2.5"/><path d="M15.5 8.5V6.5a2 2 0 0 0-2-2h-7a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h2"/></svg>',
    check: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5.5 12.5l4.2 4.2L18.5 8"/></svg>',
    sun: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6"/></svg>',
    moon: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A8.8 8.8 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
  };

  let state = {
    lang: localStorage.getItem("atlas_lang") || "ar",
    theme: localStorage.getItem("atlas_theme") || "light",
    category: "all",
    query: "",
    platform: "antigravity",
    heroIndex: 0,
  };

  const t = (obj) => (obj && typeof obj === "object" ? obj[state.lang] || obj.ar : obj || "");

  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("atlas_theme", theme);
    const btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.innerHTML = theme === "dark" ? ICONS.sun : ICONS.moon;
      btn.setAttribute(
        "aria-label",
        theme === "dark"
          ? state.lang === "ar" ? "تبديل للوضع الفاتح" : "Switch to light mode"
          : state.lang === "ar" ? "تبديل للوضع الداكن" : "Switch to dark mode"
      );
      btn.title = btn.getAttribute("aria-label");
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute("content", theme === "dark" ? "#020817" : "#e2e8f0");
  }

  function applyLanguage(lang) {
    state.lang = lang;
    localStorage.setItem("atlas_lang", lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = data.ui[key];
      if (val) el.innerHTML = t(val);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      const val = data.ui[key];
      if (val) el.setAttribute("placeholder", t(val));
    });
    document.querySelectorAll("[data-i18n-label]").forEach((el) => {
      const key = el.getAttribute("data-i18n-label");
      const val = data.ui[key];
      if (val) el.setAttribute("aria-label", t(val));
    });

    const langBtn = document.getElementById("lang-toggle");
    if (langBtn) langBtn.textContent = lang === "ar" ? "English" : "العربية";

    const titleEl = document.querySelector("title");
    if (titleEl) {
      titleEl.textContent =
        lang === "ar"
          ? "اطلس AI | مكتبة المهارات المجانية"
          : "Atlas AI | Free AI Skills Hub";
    }

    renderHeroFrames();
    renderFilters();
    renderSkills();
    renderTutorials();
    renderInstallPath();
    applyTheme(state.theme);
  }

  function renderHeroFrames() {
    const stack = document.getElementById("frames");
    const cap = document.getElementById("frame-caption");
    if (!stack || !cap) return;
    const frames = data.heroFrames;
    if (!stack.children.length) {
      stack.innerHTML = frames
        .map(
          (fr, i) => `
          <figure class="cel" data-idx="${i}" data-pos="0">
            <div class="cel-art">
              <img src="${fr.img}" alt="${t(fr.alt)}" decoding="sync" fetchpriority="${i === 0 ? "high" : "auto"}">
            </div>
          </figure>`
        )
        .join("");
    }
    const len = frames.length;
    Array.from(stack.children).forEach((el, i) => {
      const pos = (i - state.heroIndex + len) % len;
      el.setAttribute("data-pos", String(Math.min(pos, 3)));
      el.setAttribute("aria-hidden", pos === 0 ? "false" : "true");
      const img = el.querySelector("img");
      if (img) img.setAttribute("alt", t(frames[i].alt));
    });
    cap.textContent = t(frames[state.heroIndex].caption);
  }

  function stepHero(delta) {
    const len = data.heroFrames.length;
    state.heroIndex = (state.heroIndex + delta + len) % len;
    renderHeroFrames();
  }

  function renderFilters() {
    const wrap = document.getElementById("filter-pills");
    if (!wrap) return;
    wrap.innerHTML = data.categories
      .map(
        (cat) => `
        <button type="button" class="filter-btn ${state.category === cat.id ? "is-active" : ""}" data-cat="${cat.id}">
          <span>${t(cat.label)}</span>
        </button>`
      )
      .join("");
    wrap.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.category = btn.getAttribute("data-cat") || "all";
        renderFilters();
        renderSkills();
      });
    });
  }

  function matchesSkill(skill) {
    const catOk = state.category === "all" || skill.categories.includes(state.category);
    if (!catOk) return false;
    const q = state.query.trim().toLowerCase();
    if (!q) return true;
    const hay = [
      skill.title.ar,
      skill.title.en,
      skill.desc.ar,
      skill.desc.en,
      skill.id,
      (skill.reqs || []).join(" "),
    ]
      .join(" ")
      .toLowerCase();
    return hay.includes(q);
  }

  function renderSkills() {
    const grid = document.getElementById("skills-grid");
    const banner = document.getElementById("prompts-banner");
    if (!grid) return;
    const allItems = data.skills.filter(matchesSkill);
    const items = allItems.filter((s) => s.id !== "atlas-prompts-pack");
    const pack = allItems.find((s) => s.id === "atlas-prompts-pack");

    if (!allItems.length) {
      grid.innerHTML = `<div class="empty-state">${t(data.ui.emptySearch)}</div>`;
      if (banner) banner.innerHTML = "";
      return;
    }

    if (!items.length && pack) {
      grid.innerHTML = "";
    } else {
      grid.innerHTML = items
        .map((s) => {
          const hasVideo = Boolean(s.demoVideo);
          const isWide = s.aspect === "wide";
          const reqList = (s.reqs || []).map((r) => `<li>${r}</li>`).join("");
          return `
          <article id="skill-${s.id}" class="skill-card" aria-labelledby="title-${s.id}">
            <div class="media-frame ${isWide ? "is-wide-framed" : ""}">
              <div class="badge-row">
                ${s.isNew ? `<span class="new-badge">${t(data.ui.badgeNew)}</span>` : ""}
                <span class="fmt-badge" dir="ltr">${s.formatLabel}</span>
              </div>
              <img src="${s.poster}" alt="${t(s.title)}" decoding="sync">
              ${
                hasVideo
                  ? `<button type="button" class="play-btn" data-video="${s.demoVideo}" data-title="${t(s.title)}" aria-label="${t(data.ui.playDemo)}">
                      <span class="play-circle">${ICONS.play}</span>
                     </button>`
                  : ""
              }
            </div>
            <div class="skill-body">
              <h3 id="title-${s.id}">${t(s.title)}</h3>
              <p class="skill-meta">${t(s.meta)}</p>
              <p class="skill-desc">${t(s.desc)}</p>
              <details class="requirements">
                <summary>${t(data.ui.requirements)}</summary>
                <ul class="needs" dir="ltr">${reqList}</ul>
              </details>
              ${
                s.externalUrl
                  ? `<a class="pill dark download" href="${s.externalUrl}" target="_blank" rel="noopener">
                      <span class="dl-left">${ICONS.external}<span>${t(data.ui.openSource)}</span></span>
                      <span class="dl-size" dir="ltr">${s.sourceLabel || "Official"}</span>
                     </a>`
                  : `<a class="pill dark download" href="${s.downloadUrl}" download>
                      <span class="dl-left">${ICONS.download}<span>${t(data.ui.downloadFree)}</span></span>
                      <span class="dl-size" dir="ltr">ZIP · ${s.sizeLabel}</span>
                     </a>`
              }
            </div>
          </article>`;
        })
        .join("");

      grid.querySelectorAll(".play-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          openVideoDialog(btn.getAttribute("data-video"), btn.getAttribute("data-title"), false);
        });
      });
    }

    if (banner) {
      if (pack) {
        banner.innerHTML = `
        <article id="skill-${pack.id}" class="bonus-banner">
          <div class="bonus-info">
            <div class="bonus-tags">
              <span class="new-badge">${t(data.ui.badgeNew)}</span>
              <span class="fmt-badge" dir="ltr">${pack.formatLabel}</span>
            </div>
            <h3>${t(pack.title)}</h3>
            <p>${t(pack.desc)}</p>
          </div>
          <div class="bonus-action">
            <a class="pill primary" href="${pack.downloadUrl}" download>
              ${ICONS.download}<span>${t(data.ui.downloadFree)}</span>
              <span class="dl-size" dir="ltr">ZIP · ${pack.sizeLabel}</span>
            </a>
          </div>
        </article>`;
      } else {
        banner.innerHTML = "";
      }
    }
  }

  function renderTutorials() {
    const grid = document.getElementById("tutorials-grid");
    if (!grid) return;
    grid.innerHTML = data.tutorials
      .map((tut) => {
        const isYt = Boolean(tut.youtubeId);
        return `
        <article class="skill-card">
          <div class="tut-frame">
            <div class="badge-row">
              <span class="fmt-badge" dir="ltr">${tut.duration}</span>
            </div>
            <img src="${tut.poster}" alt="${t(tut.title)}" decoding="sync">
            <button type="button" class="play-btn"
              data-src="${isYt ? tut.youtubeId : tut.localVideo}"
              data-is-yt="${isYt ? "1" : "0"}"
              data-title="${t(tut.title)}"
              aria-label="${t(data.ui.playTutorial)}">
              <span class="play-circle">${ICONS.play}</span>
            </button>
          </div>
          <div class="skill-body">
            <h3>${t(tut.title)}</h3>
            <p class="skill-meta">${t(tut.meta)}</p>
            <p class="skill-desc">${t(tut.desc)}</p>
            <a class="pill ghost download" href="${tut.watchUrl}" target="_blank" rel="noopener">
              <span class="dl-left">${t(data.ui.watchChannel)}</span>
              <span class="dl-size" dir="ltr">${tut.duration}</span>
            </a>
          </div>
        </article>`;
      })
      .join("");

    grid.querySelectorAll(".play-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const isYt = btn.getAttribute("data-is-yt") === "1";
        openVideoDialog(btn.getAttribute("data-src"), btn.getAttribute("data-title"), isYt);
      });
    });
  }

  function renderInstallPath() {
    const pathCode = document.getElementById("install-path");
    const promptCode = document.getElementById("install-prompt");
    const step2 = document.getElementById("install-step2");
    if (!pathCode || !promptCode || !step2) return;

    if (state.platform === "antigravity") {
      pathCode.textContent = "~/.gemini/config/plugins/";
      step2.textContent = t(data.ui.step2Ag);
      promptCode.textContent = t(data.ui.promptAg);
    } else {
      pathCode.textContent = "~/.claude/skills/";
      step2.textContent = t(data.ui.step2Claude);
      promptCode.textContent = t(data.ui.promptClaude);
    }
    document.querySelectorAll(".install-tab").forEach((tab) => {
      tab.classList.toggle("is-active", tab.getAttribute("data-platform") === state.platform);
    });
  }

  function openVideoDialog(src, title, isYoutube) {
    const dlg = document.getElementById("demo-dialog");
    const titleEl = document.getElementById("demo-title");
    const body = document.getElementById("demo-body");
    if (!dlg || !titleEl || !body) return;
    titleEl.textContent = title || "";
    if (isYoutube) {
      body.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${src}?autoplay=1&rel=0" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen title="${title}"></iframe>`;
    } else {
      body.innerHTML = `<video src="${src}" controls autoplay playsinline></video>`;
    }
    dlg.showModal();
  }

  function closeVideoDialog() {
    const body = document.getElementById("demo-body");
    if (body) body.innerHTML = "";
  }

  function bindEvents() {
    const langBtn = document.getElementById("lang-toggle");
    if (langBtn) {
      langBtn.addEventListener("click", () => applyLanguage(state.lang === "ar" ? "en" : "ar"));
    }

    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => applyTheme(state.theme === "dark" ? "light" : "dark"));
    }

    const prev = document.getElementById("hero-prev");
    const next = document.getElementById("hero-next");
    if (prev) prev.addEventListener("click", () => stepHero(-1));
    if (next) next.addEventListener("click", () => stepHero(1));

    const search = document.getElementById("skill-search");
    if (search) {
      search.addEventListener("input", (e) => {
        state.query = e.target.value || "";
        renderSkills();
      });
    }

    document.querySelectorAll(".install-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        state.platform = tab.getAttribute("data-platform") || "antigravity";
        renderInstallPath();
      });
    });

    document.querySelectorAll("[data-copy-target]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const target = document.getElementById(btn.getAttribute("data-copy-target"));
        if (!target) return;
        try {
          await navigator.clipboard.writeText(target.textContent.trim());
        } catch {
          const r = document.createRange();
          r.selectNodeContents(target);
          const sel = window.getSelection();
          sel.removeAllRanges();
          sel.addRange(r);
          document.execCommand("copy");
          sel.removeAllRanges();
        }
        const orig = btn.innerHTML;
        btn.classList.add("is-copied");
        btn.innerHTML = `${ICONS.check}<span>${t(data.ui.copied)}</span>`;
        const status = document.getElementById("copy-status");
        if (status) status.textContent = t(data.ui.copied);
        setTimeout(() => {
          btn.classList.remove("is-copied");
          btn.innerHTML = orig;
        }, 1600);
      });
    });

    const dlg = document.getElementById("demo-dialog");
    if (dlg) {
      dlg.addEventListener("close", closeVideoDialog);
      dlg.addEventListener("click", (e) => {
        if (e.target === dlg) dlg.close();
      });
    }

    // Apply configurable social links
    document.querySelectorAll("[data-social]").forEach((a) => {
      const key = a.getAttribute("data-social");
      if (data.site.links[key]) a.setAttribute("href", data.site.links[key]);
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    bindEvents();
    applyLanguage(state.lang);
  });
})();
