/* ==========================================================================
   Bharath Reddy K — Portfolio Application & Editorial Motion Choreography
   Zero external JS dependencies
   ========================================================================== */

(() => {
  const DATA = window.PORTFOLIO_DATA;
  const SCHOLAR_API =
    "https://us-central1-dotted-tube-348605.cloudfunctions.net/get-scholar-api/publications";
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const prefersDarkOS = window.matchMedia("(prefers-color-scheme: dark)");

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function escapeHTML(str = "") {
    return String(str).replace(/[&<>"']/g, (ch) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[ch]);
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-visible"), 2200);
  }

  const ICONS = {
    arrowUpRight: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>`,
    gamepad: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="6" x2="10" y1="12" y2="12"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="15" x2="15.01" y1="13" y2="13"/><line x1="18" x2="18.01" y1="11" y2="11"/><rect width="20" height="12" x="2" y="6" rx="2"/></svg>`,
    type: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="4 7 4 4 20 4 20 7"/><line x1="9" x2="15" y1="20" y2="20"/><line x1="12" x2="12" y1="4" y2="20"/></svg>`,
    grid: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M3 15h18"/><path d="M9 3v18"/><path d="M15 3v18"/></svg>`,
    swap: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m16 3 4 4-4 4"/><path d="M20 7H4"/><path d="m8 21-4-4 4-4"/><path d="M4 17h16"/></svg>`
  };

  /* ---------- Discrete Display Transition Probe (for dialog exit fallback) ---------- */
  let supportsDisplayTransition;
  function canTransitionDisplay() {
    if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
    if (!window.CSS?.supports?.("transition-behavior", "allow-discrete") || !document.body) {
      return false;
    }
    const probe = document.createElement("div");
    probe.style.cssText = "transition: display 1s allow-discrete !important; display: block;";
    document.body.appendChild(probe);
    getComputedStyle(probe).display;
    probe.style.display = "none";
    supportsDisplayTransition = getComputedStyle(probe).display === "block";
    probe.remove();
    return supportsDisplayTransition;
  }

  async function closeTopLayer(element) {
    const nativeExit = window.CSS?.supports?.("overlay", "auto") && canTransitionDisplay();
    if (!nativeExit && !prefersReducedMotion.matches) {
      element.setAttribute("data-closing", "");
      const anims = element.getAnimations({ subtree: true });
      if (anims.length > 0) {
        await Promise.race([
          Promise.allSettled(anims.map((a) => a.finished)),
          new Promise((r) => setTimeout(r, 500))
        ]);
      }
      if (!element.hasAttribute("data-closing")) return;
      element.removeAttribute("data-closing");
    }
    element.close();
  }

  /* ---------- Theme Toggle (OS-syncing + animated icon turn) ---------- */
  function initThemeToggle() {
    const meta = document.querySelector('meta[name="color-scheme"]');
    const btn = $("#theme-toggle");
    if (!meta || !btn) return;

    const getStored = () => {
      try {
        const val = localStorage.getItem("color-scheme");
        return val === "light" || val === "dark" ? val : null;
      } catch {
        return null;
      }
    };

    const getEffective = () => getStored() || (prefersDarkOS.matches ? "dark" : "light");

    const syncLabel = () => {
      const next = getEffective() === "dark" ? "light" : "dark";
      btn.setAttribute("aria-label", `Switch to ${next} theme`);
      btn.title = `Switch to ${next} theme`;
    };

    syncLabel();

    btn.addEventListener("click", () => {
      const target = getEffective() === "dark" ? "light" : "dark";
      const osScheme = prefersDarkOS.matches ? "dark" : "light";
      try {
        if (target === osScheme) {
          localStorage.removeItem("color-scheme");
          meta.content = "light dark";
        } else {
          localStorage.setItem("color-scheme", target);
          meta.content = target;
        }
      } catch {
        meta.content = target;
      }
      btn.classList.remove("is-spinning");
      void btn.offsetWidth;
      btn.classList.add("is-spinning");
      syncLabel();
    });

    prefersDarkOS.addEventListener("change", syncLabel);
    window.addEventListener("storage", (e) => {
      if (e.key === "color-scheme") {
        meta.content = getStored() ?? "light dark";
        syncLabel();
      }
    });
  }

  /* ---------- Smooth Rotating Focus Line ---------- */
  function initRoleRotator() {
    const words = $$(".role-rotator-word");
    if (words.length < 2 || prefersReducedMotion.matches) return;

    let idx = 0;
    setInterval(() => {
      const current = words[idx];
      idx = (idx + 1) % words.length;
      const next = words[idx];

      current.classList.remove("is-active");
      current.classList.add("is-exit");
      next.classList.remove("is-exit");
      void next.offsetWidth;
      next.classList.add("is-active");

      setTimeout(() => {
        current.classList.remove("is-exit");
      }, 600);
    }, 2800);
  }

  /* ---------- Navigation, Scroll Progress, Parallax & Timeline Rail ---------- */
  function initNavigationAndScroll() {
    const header = $("#site-header");
    const menuBtn = $("#menu-toggle");
    const mobileNav = $("#mobile-nav");
    const navLinks = $$(".primary-nav .nav-link");
    const contours = $("#hero-contours");
    const hero = $("#intro");
    const timeline = $("#experience-timeline");
    const rail = $("#timeline-rail-progress");
    const parallaxEls = $$("[data-parallax]");

    let ticking = false;
    const updateScrollEffects = () => {
      ticking = false;
      const y = window.scrollY;
      if (header) header.classList.toggle("is-scrolled", y > 18);

      // Reading progress fallback
      if (!CSS.supports("animation-timeline: scroll()")) {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
        document.documentElement.style.setProperty("--scroll-ratio", ratio.toFixed(4));
      }

      if (prefersReducedMotion.matches) return;

      // Subtle vertical scroll parallax on hero contours
      if (contours && hero && y < hero.offsetHeight + 120) {
        contours.style.setProperty("--sy", `${(y * 0.16).toFixed(1)}px`);
      }

      // Draw Experience timeline progress rail downward as user scrolls through it
      if (timeline && rail) {
        const rect = timeline.getBoundingClientRect();
        const vh = window.innerHeight;
        const progress = Math.min(1, Math.max(0, (vh * 0.72 - rect.top) / rect.height));
        rail.style.setProperty("--rail-progress", progress.toFixed(3));
      }

      // Subtle parallax on portrait frame
      parallaxEls.forEach((el) => {
        const factor = parseFloat(el.dataset.parallax) || 0.05;
        const rect = el.getBoundingClientRect();
        const offset = (rect.top + rect.height / 2 - window.innerHeight / 2) * factor;
        el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
      });
    };

    const requestTick = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateScrollEffects);
      }
    };

    window.addEventListener("scroll", requestTick, { passive: true });
    window.addEventListener("resize", requestTick, { passive: true });
    updateScrollEffects();

    // Pointer contour drift in hero
    if (hero && contours && !prefersReducedMotion.matches && window.matchMedia("(pointer: fine)").matches) {
      let rafId = null;
      hero.addEventListener(
        "pointermove",
        (e) => {
          const rect = hero.getBoundingClientRect();
          const dx = ((e.clientX - rect.left) / rect.width - 0.5) * -22;
          const dy = ((e.clientY - rect.top) / rect.height - 0.5) * -14;
          if (rafId) cancelAnimationFrame(rafId);
          rafId = requestAnimationFrame(() => {
            contours.style.setProperty("--px", `${dx.toFixed(1)}px`);
            contours.style.setProperty("--py", `${dy.toFixed(1)}px`);
          });
        },
        { passive: true }
      );
    }

    // Mobile drawer
    if (menuBtn && mobileNav) {
      const setOpen = (open) => {
        mobileNav.hidden = !open;
        menuBtn.setAttribute("aria-expanded", String(open));
        menuBtn.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
      };
      menuBtn.addEventListener("click", () => setOpen(mobileNav.hidden));
      $$("a", mobileNav).forEach((a) => a.addEventListener("click", () => setOpen(false)));
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !mobileNav.hidden) {
          setOpen(false);
          menuBtn.focus();
        }
      });
      window.addEventListener("resize", () => {
        if (window.innerWidth >= 900 && !mobileNav.hidden) setOpen(false);
      });
    }

    // Scroll-spy active nav underline
    const sections = navLinks
      .map((l) => {
        const id = l.getAttribute("href");
        return id && id.startsWith("#") ? document.querySelector(id) : null;
      })
      .filter(Boolean);

    if ("IntersectionObserver" in window && sections.length) {
      const spy = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              const targetHref = `#${entry.target.id}`;
              navLinks.forEach((l) =>
                l.classList.toggle("is-active", l.getAttribute("href") === targetHref)
              );
            }
          }
        },
        { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
      );
      sections.forEach((s) => spy.observe(s));
    }
  }

  /* ---------- Reliable Staggered Scroll Reveals (EVERY element) ---------- */
  let revealObserver = null;
  function observeReveals(root = document) {
    const targets = $$(".reveal:not(.is-visible)", root);
    if (!targets.length) return;

    if (prefersReducedMotion.matches || !("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              revealObserver.unobserve(entry.target);
            }
          }
        },
        { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
      );
    }

    targets.forEach((el) => revealObserver.observe(el));
  }

  /* ---------- Subtle Magnetic Pull on Hero Primary CTA ---------- */
  function initMagneticCTA() {
    const btn = $(".btn-magnetic");
    if (!btn || prefersReducedMotion.matches || !window.matchMedia("(pointer: fine)").matches) {
      return;
    }
    btn.addEventListener("pointermove", (e) => {
      const rect = btn.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
      btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
    });
    btn.addEventListener("pointerleave", () => {
      btn.style.transform = "";
    });
  }

  /* ---------- 3D Terrain Minimalist Controls + Scroll-Linked Orbit ---------- */
  let terrainScrollLocked = false;
  function initTerrainViewer() {
    const viewer = $("#terrain-viewer");
    const hero = $("#intro");
    const progressWrap = $(".terrain-progress");
    const progressFill = $("#terrain-progress-fill");
    const loadingLabel = $("#terrain-loading-label");
    const rotateToggle = $("#terrain-rotate-toggle");
    const presetBtns = $$("[data-orbit]");
    if (!viewer) return;

    const presets = {
      overview: { orbit: "35deg 64deg 105%", target: "auto auto auto" },
      ridge: { orbit: "-42deg 74deg 86%", target: "auto auto auto" },
      top: { orbit: "0deg 14deg 112%", target: "auto auto auto" }
    };

    const syncSpinBtn = (spinning) => {
      if (!rotateToggle) return;
      rotateToggle.classList.toggle("is-paused", !spinning);
      rotateToggle.setAttribute("aria-label", spinning ? "Pause terrain rotation" : "Play terrain rotation");
      rotateToggle.title = spinning ? "Pause rotation" : "Play rotation";
    };

    if (prefersReducedMotion.matches) {
      viewer.removeAttribute("auto-rotate");
      syncSpinBtn(false);
    }

    // Yield scroll-linked orbit immediately once the user drags or interacts
    const lockManual = () => {
      terrainScrollLocked = true;
    };
    viewer.addEventListener("pointerdown", lockManual, { once: true });
    viewer.addEventListener("wheel", lockManual, { once: true, passive: true });
    viewer.addEventListener("touchstart", lockManual, { once: true, passive: true });

    // Gentle scroll-linked terrain camera glide as user leaves hero
    if (hero && !prefersReducedMotion.matches) {
      let ticking = false;
      window.addEventListener(
        "scroll",
        () => {
          if (terrainScrollLocked || ticking) return;
          ticking = true;
          requestAnimationFrame(() => {
            ticking = false;
            const max = Math.max(hero.offsetHeight * 0.9, 360);
            const t = Math.min(1, Math.max(0, window.scrollY / max));
            if (t > 0 && t < 1) {
              const theta = (35 + t * 34).toFixed(1);
              const phi = (64 - t * 14).toFixed(1);
              const radius = (105 - t * 7).toFixed(1);
              viewer.cameraOrbit = `${theta}deg ${phi}deg ${radius}%`;
            }
          });
        },
        { passive: true }
      );
    }

    viewer.addEventListener("progress", (e) => {
      const pct = Math.round((e.detail?.totalProgress || 0) * 100);
      if (progressFill) progressFill.style.width = `${pct}%`;
    });

    viewer.addEventListener("load", () => {
      if (progressFill) progressFill.style.width = "100%";
      setTimeout(() => {
        if (progressWrap) progressWrap.style.opacity = "0";
      }, 300);
      if (loadingLabel) loadingLabel.classList.add("is-hidden");
    });

    viewer.addEventListener("error", () => {
      if (loadingLabel) loadingLabel.textContent = "3D preview unavailable on this device";
    });

    presetBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const preset = presets[btn.dataset.orbit];
        if (!preset) return;
        terrainScrollLocked = true;
        viewer.cameraOrbit = preset.orbit;
        viewer.cameraTarget = preset.target;
        presetBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      });
    });

    if (rotateToggle) {
      rotateToggle.addEventListener("click", () => {
        const spinning = viewer.hasAttribute("auto-rotate");
        if (spinning) {
          viewer.removeAttribute("auto-rotate");
          syncSpinBtn(false);
        } else {
          viewer.setAttribute("auto-rotate", "");
          syncSpinBtn(true);
        }
      });
    }
  }

  /* ---------- Accessible Filter Tabs with Sliding Indicator ---------- */
  function wireTablist(tablistEl, onChange) {
    if (!tablistEl) return;
    const tabs = $$('[role="tab"]', tablistEl);
    const indicator = $(".tab-indicator", tablistEl);

    const moveIndicator = (activeTab) => {
      if (!indicator || !activeTab) return;
      indicator.style.width = `${activeTab.offsetWidth}px`;
      indicator.style.transform = `translateX(${activeTab.offsetLeft}px)`;
    };

    const select = (targetTab, moveFocus = false) => {
      tabs.forEach((t) => {
        const active = t === targetTab;
        t.setAttribute("aria-selected", String(active));
        t.tabIndex = active ? 0 : -1;
      });
      moveIndicator(targetTab);
      if (moveFocus) targetTab.focus();
      targetTab.scrollIntoView({ block: "nearest", inline: "nearest" });
      onChange(targetTab.dataset.filter);
    };

    // Initial indicator placement once fonts/layout settle
    const initial = tabs.find((t) => t.getAttribute("aria-selected") === "true") || tabs[0];
    requestAnimationFrame(() => moveIndicator(initial));
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        const active = tabs.find((t) => t.getAttribute("aria-selected") === "true") || tabs[0];
        moveIndicator(active);
      });
    }
    window.addEventListener("resize", () => {
      const active = tabs.find((t) => t.getAttribute("aria-selected") === "true") || tabs[0];
      moveIndicator(active);
    });

    tabs.forEach((tab, idx) => {
      tab.addEventListener("click", () => select(tab, false));
      tab.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          select(tabs[(idx + 1) % tabs.length], true);
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          select(tabs[(idx - 1 + tabs.length) % tabs.length], true);
        } else if (e.key === "Home") {
          e.preventDefault();
          select(tabs[0], true);
        } else if (e.key === "End") {
          e.preventDefault();
          select(tabs[tabs.length - 1], true);
        }
      });
    });
  }

  /* ---------- Render Experience ---------- */
  function renderExperience() {
    const container = $("#experience-timeline");
    if (!container) return;
    const html = DATA.experience
      .map(
        (item, idx) => `
      <article class="timeline-item ${idx === 0 ? "is-current" : ""} reveal" style="--stagger:${idx}">
        <div class="timeline-dot" aria-hidden="true"></div>
        <div class="timeline-meta">
          <span class="timeline-period">${escapeHTML(item.period)}</span>
          <span class="timeline-org">${escapeHTML(item.shortName || item.company)}</span>
          <span class="timeline-loc">${escapeHTML(item.location)}</span>
        </div>
        <div class="timeline-card">
          <div class="timeline-card-head">
            <div>
              <h3 class="timeline-role">${escapeHTML(item.role)}</h3>
              <p class="mono" style="margin:0.2rem 0 0;font-size:0.74rem;color:var(--ink-subtle);">${escapeHTML(item.company)}</p>
            </div>
            <img src="assets/img/isro-logo-1.png" alt="ISRO Emblem" class="timeline-emblem" loading="lazy" width="40" height="40">
          </div>
          <ul class="timeline-bullets">
            ${item.details.map((d) => `<li>${escapeHTML(d)}</li>`).join("")}
          </ul>
        </div>
      </article>`
      )
      .join("");
    container.insertAdjacentHTML("beforeend", html);
  }

  /* ---------- Render Projects & Animated Filter / Modal ---------- */
  function initProjects() {
    const grid = $("#projects-grid");
    const tablist = $("#project-filters");
    const modal = $("#case-modal");
    const modalTitle = $("#modal-title");
    const modalSensor = $("#modal-sensor");
    const modalImg = $("#modal-image");
    const modalDesc = $("#modal-desc");
    const modalTags = $("#modal-tags");
    const modalLink = $("#modal-link");
    const modalClose = $("#modal-close");
    if (!grid) return;

    grid.innerHTML = DATA.projects
      .map(
        (p, idx) => `
      <article class="project-card ${p.featured ? "is-featured" : ""} reveal reveal-scale" style="--stagger:${idx % 4}" data-category="${escapeHTML(p.category)}" data-project-id="${escapeHTML(p.id)}">
        <div class="project-media">
          <img src="${escapeHTML(p.image)}" alt="${escapeHTML(p.title)} preview" loading="lazy">
          <span class="project-sensor-tag">${escapeHTML(p.sensor)}</span>
        </div>
        <div class="project-body">
          <h3 class="project-title">${escapeHTML(p.title)}</h3>
          <p class="project-desc">${escapeHTML(p.description)}</p>
          <div class="tag-row">
            ${p.tags.map((t) => `<span class="tag">${escapeHTML(t)}</span>`).join("")}
          </div>
          <div class="project-actions">
            ${
              p.link
                ? `<a class="text-link" href="${escapeHTML(p.link)}" target="_blank" rel="noopener noreferrer">${escapeHTML(p.cta || "Open")} ${ICONS.arrowUpRight}</a>`
                : `<span class="mono" style="font-size:0.72rem;color:var(--ink-subtle);">Internal QC System</span>`
            }
            <button type="button" class="inspect-btn" data-inspect="${escapeHTML(p.id)}">Inspect</button>
          </div>
        </div>
      </article>`
      )
      .join("");

    const cards = $$(".project-card", grid);
    wireTablist(tablist, (filter) => {
      let visibleIdx = 0;
      cards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.hidden = !match;
        card.classList.remove("is-filtering-in");
        if (match) {
          card.classList.add("is-visible");
          card.style.setProperty("--stagger", String(visibleIdx++));
          void card.offsetWidth;
          card.classList.add("is-filtering-in");
        }
      });
    });

    if (modal) {
      grid.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-inspect]");
        if (!btn) return;
        const proj = DATA.projects.find((p) => p.id === btn.dataset.inspect);
        if (!proj) return;
        modalTitle.textContent = proj.title;
        modalSensor.textContent = proj.sensor;
        modalImg.src = proj.image;
        modalImg.alt = `${proj.title} screenshot`;
        modalDesc.textContent = proj.description;
        modalTags.innerHTML = proj.tags
          .map((t) => `<span class="tag">${escapeHTML(t)}</span>`)
          .join("");
        if (proj.link) {
          modalLink.href = proj.link;
          modalLink.textContent = proj.cta || "Open Project";
          modalLink.hidden = false;
        } else {
          modalLink.hidden = true;
        }
        modal.showModal();
      });

      if (modalClose) modalClose.addEventListener("click", () => closeTopLayer(modal));
      modal.addEventListener("cancel", (e) => {
        e.preventDefault();
        closeTopLayer(modal);
      });
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeTopLayer(modal);
      });
    }
  }

  /* ---------- Render Tools & Games ---------- */
  function renderLab() {
    const toolsGrid = $("#tools-grid");
    const gamesGrid = $("#games-grid");

    if (toolsGrid) {
      toolsGrid.innerHTML = DATA.tools
        .map((tool, idx) => {
          const visual = tool.image
            ? `<div class="tool-visual is-logo"><img src="${escapeHTML(tool.image)}" alt="${escapeHTML(tool.title)} logo" loading="lazy"></div>`
            : `<div class="tool-visual is-terminal" aria-hidden="true">
                <div>
                  <div class="term-line"><span class="term-prompt">$</span> draftgen build report.pdf --out deck.pptx</div>
                  <div class="term-line term-dim">  [1/3] extracting text, tables &amp; figures...</div>
                  <div class="term-line term-dim">  [2/3] structuring narrative via LLM...</div>
                  <div class="term-line">  <span class="term-amber">✓</span> generated deck.pptx <span class="term-dim">(12 slides)</span></div>
                  <div class="term-line">  <span class="term-amber">✓</span> ready for review<span class="term-cursor"></span></div>
                </div>
              </div>`;
          return `
          <article class="tool-card reveal reveal-scale" style="--stagger:${idx}">
            ${visual}
            <div class="tool-body">
              <span class="tool-kind">${escapeHTML(tool.kind)}</span>
              <h4 style="font-size:1.25rem;font-weight:700;">${escapeHTML(tool.title)}</h4>
              <p style="margin:0;color:var(--ink-muted);font-size:0.93rem;">${escapeHTML(tool.description)}</p>
              <div class="tag-row" style="margin-top:0.3rem;">
                ${tool.tags.map((t) => `<span class="tag">${escapeHTML(t)}</span>`).join("")}
              </div>
              <div style="margin-top:auto;padding-top:0.8rem;">
                <a class="text-link" href="${escapeHTML(tool.link)}" target="_blank" rel="noopener noreferrer">${escapeHTML(tool.cta)} ${ICONS.arrowUpRight}</a>
              </div>
            </div>
          </article>`;
        })
        .join("");
    }

    if (gamesGrid) {
      gamesGrid.innerHTML = DATA.games
        .map(
          (g, idx) => `
        <a class="game-card reveal" style="--stagger:${idx}" href="${escapeHTML(g.link)}" target="_blank" rel="noopener noreferrer">
          <div class="game-top">
            <span class="game-icon">${ICONS[g.icon] || ICONS.gamepad}</span>
            <span class="game-code">${escapeHTML(g.code)}</span>
          </div>
          <h4>${escapeHTML(g.title)}</h4>
          <p>${escapeHTML(g.description)}</p>
          <span class="text-link" style="margin-top:0.3rem;">Play now ${ICONS.arrowUpRight}</span>
        </a>`
        )
        .join("");
    }
  }

  /* ---------- Render Skills, Education & Achievements ---------- */
  function renderCredentials() {
    const skillsGrid = $("#skills-grid");
    if (skillsGrid) {
      skillsGrid.innerHTML = DATA.skills
        .map(
          (grp, idx) => `
        <div class="skill-group reveal" style="--stagger:${idx}">
          <h3>${escapeHTML(grp.group)}</h3>
          <ul class="skill-list">
            ${grp.items
              .map(
                (i) =>
                  `<li><span class="skill-name">${escapeHTML(i.name)}</span><span class="skill-note">${escapeHTML(i.note)}</span></li>`
              )
              .join("")}
          </ul>
        </div>`
        )
        .join("");
    }

    const eduGrid = $("#edu-grid");
    if (eduGrid) {
      eduGrid.innerHTML = DATA.education
        .map(
          (e, idx) => `
        <article class="edu-card reveal" style="--stagger:${idx}">
          <div class="edu-school">${escapeHTML(e.school)}</div>
          <h3 class="edu-degree">${escapeHTML(e.degree)}</h3>
          <div class="edu-loc">${escapeHTML(e.fullName ? `${e.fullName} · ${e.location}` : e.location)}</div>
          <p class="edu-courses">${escapeHTML(e.courses)}</p>
        </article>`
        )
        .join("");
    }

    const awardsList = $("#awards-list");
    if (awardsList) {
      awardsList.innerHTML = DATA.achievements
        .map(
          (a, idx) => `
        <div class="award-row reveal" style="--stagger:${idx}">
          <div class="award-year">${escapeHTML(a.year)}</div>
          <div>
            <h3>${escapeHTML(a.title)}</h3>
            <p>${escapeHTML(a.description)}</p>
          </div>
        </div>`
        )
        .join("");
    }
  }

  /* ---------- Publications ---------- */
  function inferPubType(pub) {
    if (pub.type) return pub.type;
    const j = `${pub.journal || ""} ${pub.title || ""}`.toLowerCase();
    if (j.includes("internal report") || j.includes("atbd") || j.includes("theoretical basis")) {
      return "Report";
    }
    if (j.includes("conference") || j.includes("symposium") || j.includes("proceedings")) {
      return "Conference";
    }
    return "Journal";
  }

  async function initPublications() {
    const list = $("#pub-list");
    const statusText = $("#pub-status-text");
    const searchInput = $("#pub-search");
    const tablist = $("#pub-filters");
    if (!list) return;

    let publications = DATA.publications.map((p) => ({ ...p, type: inferPubType(p) }));
    let activeFilter = "all";
    let searchTerm = "";
    let sortBy = "citations";
    const sortBtns = $$(".sort-btn");

    const parseYear = (val) => {
      const m = String(val || "").match(/\d{4}/);
      return m ? Number(m[0]) : 0;
    };

    const render = (animate = false) => {
      const q = searchTerm.trim().toLowerCase();
      const filtered = publications
        .filter((p) => {
          const typeOk = activeFilter === "all" || p.type.toLowerCase() === activeFilter;
          const textOk =
            !q ||
            `${p.title} ${p.journal || ""} ${p.authors || ""} ${p.year || ""}`
              .toLowerCase()
              .includes(q);
          return typeOk && textOk;
        })
        .sort((a, b) => {
          const citeDiff = (Number(b.citations) || 0) - (Number(a.citations) || 0);
          const yearDiff = parseYear(b.year) - parseYear(a.year);
          return sortBy === "citations" ? citeDiff || yearDiff : yearDiff || citeDiff;
        });

      if (filtered.length === 0) {
        list.innerHTML = `<li class="pub-empty">No publications match your current filter.</li>`;
        return;
      }

      list.innerHTML = filtered
        .map((p, i) => {
          const titleHtml = p.link
            ? `<a class="pub-title" href="${escapeHTML(p.link)}" target="_blank" rel="noopener noreferrer">${escapeHTML(p.title)}</a>`
            : `<span class="pub-title">${escapeHTML(p.title)}</span>`;
          const citePart =
            p.citations > 0
              ? ` · <span class="mono" style="color:var(--accent);">${p.citations} citation${p.citations === 1 ? "" : "s"}</span>`
              : "";
          return `
          <li class="pub-item ${animate ? "is-visible" : "reveal"}" style="--stagger:${Math.min(i, 6)}">
            <span class="pub-year">${escapeHTML(String(p.year || "—"))}</span>
            <div>
              ${titleHtml}
              <div class="pub-meta">
                ${escapeHTML(p.journal || "Publication")}${citePart}
              </div>
            </div>
            <div class="pub-actions">
              <span class="pub-type">${escapeHTML(p.type)}</span>
              <button type="button" class="inspect-btn" data-copy-pub="${i}" title="Copy citation">Cite</button>
            </div>
          </li>`;
        })
        .join("");

      list._renderedItems = filtered;
      if (!animate) observeReveals(list);
    };

    render(false);

    wireTablist(tablist, (filter) => {
      activeFilter = filter;
      render(true);
    });

    sortBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextSort = btn.dataset.sort;
        if (!nextSort || nextSort === sortBy) return;
        sortBy = nextSort;
        sortBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
        render(true);
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", () => {
        searchTerm = searchInput.value;
        render(true);
      });
    }

    list.addEventListener("click", async (e) => {
      const btn = e.target.closest("[data-copy-pub]");
      if (!btn || !list._renderedItems) return;
      const pub = list._renderedItems[Number(btn.dataset.copyPub)];
      if (!pub) return;
      const citation = `${pub.authors ? pub.authors + " " : ""}"${pub.title}" ${pub.journal || ""} (${pub.year || ""}).${pub.link ? " " + pub.link : ""}`;
      try {
        await navigator.clipboard.writeText(citation.trim());
        showToast("Citation copied");
      } catch {
        showToast("Copy unavailable — select text manually");
      }
    });

    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 5500);
      const res = await fetch(SCHOLAR_API, { signal: controller.signal });
      clearTimeout(timeout);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const live = await res.json();
      if (Array.isArray(live) && live.length > 0) {
        publications = live.map((p) => {
          const citationLink = p.citationLink
            ? p.citationLink.startsWith("/")
              ? `https://scholar.google.com${p.citationLink}`
              : p.citationLink
            : null;
          return {
            title: p.title || "Untitled",
            journal: p.journal || "Journal / Proceedings",
            year: p.year || "—",
            citations: Number(p.citations) || 0,
            link: p.link || citationLink,
            type: inferPubType(p)
          };
        });
        if (statusText) statusText.textContent = `Synced with Google Scholar (${publications.length} entries).`;
        render(true);
      }
    } catch {
      if (statusText) statusText.textContent = `Showing verified archive (${publications.length} entries).`;
    }
  }

  /* ---------- Copy Email Helper ---------- */
  function initContactCopy() {
    const btn = $("#copy-email-btn");
    if (!btn) return;
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(DATA.profile.email);
        showToast("Email address copied");
      } catch {
        showToast(DATA.profile.email);
      }
    });
  }

  /* ---------- Local Knowledge-Base Assistant ---------- */
  function initAssistant() {
    const fab = $("#assistant-fab");
    const drawer = $("#assistant-drawer");
    const closeBtn = $("#assistant-close");
    const form = $("#assistant-form");
    const input = $("#assistant-input");
    const messages = $("#assistant-messages");
    const chips = $$("[data-ask]");
    if (!fab || !drawer || !form || !input || !messages) return;

    const setOpen = (open) => {
      drawer.hidden = !open;
      fab.setAttribute("aria-expanded", String(open));
      if (open) setTimeout(() => input.focus(), 60);
      else fab.focus();
    };

    fab.addEventListener("click", () => setOpen(drawer.hidden));
    if (closeBtn) closeBtn.addEventListener("click", () => setOpen(false));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !drawer.hidden) setOpen(false);
    });

    const addMsg = (text, sender) => {
      const div = document.createElement("div");
      div.className = `chat-msg ${sender === "user" ? "is-user" : "is-bot"}`;
      div.textContent = text;
      messages.appendChild(div);
      messages.scrollTop = messages.scrollHeight;
    };

    const answerQuestion = (raw) => {
      const q = raw.toLowerCase();
      if (q.includes("tank") || q.includes("capacity") || q.includes("pleiades") || q.includes("shamirpet") || q.includes("isrs")) {
        return "In the ISRS 2026 study (doi:10.1007/s12524-026-02613-9), Bharath estimated irrigation tank capacity using Pleiades-1A 0.5 m stereo satellite DSMs and UAV photogrammetry (2.66 cm/px GSD), validated against 4,286 echo-sounder measurements (R² = 0.943, RMSE = 0.455 m).";
      }
      if (q.includes("sar") || q.includes("segformer") || q.includes("eos-04") || q.includes("sentinel")) {
        return "SAR SegFormer applies a Transformer-based semantic segmentation model to Sentinel-1 / EOS-04 Synthetic Aperture Radar imagery for all-weather surface water body detection using PyTorch.";
      }
      if (q.includes("sri") || q.includes("sgwi") || q.includes("drought") || q.includes("groundwater")) {
        return "Bharath built both SRI Explorer (grid-wise Standardized Runoff Index for hydrological drought) and SGWI Explorer (Standardized Groundwater Index tailored for small observational samples), alongside the national Hydrological Drought Assessment at NRSC.";
      }
      if (q.includes("publication") || q.includes("paper") || q.includes("research") || q.includes("scholar")) {
        const top = DATA.publications
          .slice(0, 3)
          .map((p) => `• ${p.title} (${p.year})`)
          .join("\n");
        return `Bharath has ${DATA.publications.length} archived publications & technical reports, including:\n${top}\n\nUse the Publications section to search, filter, or copy full citations.`;
      }
      if (q.includes("experience") || q.includes("isro") || q.includes("nrsc") || q.includes("job") || q.includes("work")) {
        return `He is a Scientist/Engineer — "SE" at the National Remote Sensing Centre (ISRO), Hyderabad (July 2016–Present), building operational drought models, ETL pipelines, and satellite-ML workflows. Earlier, he trained at RRSC (ISRO), Bengaluru on object-based orchard classification.`;
      }
      if (q.includes("skill") || q.includes("tech") || q.includes("python") || q.includes("stack") || q.includes("gis")) {
        return "Core stack: Python, PostgreSQL/PostGIS, PyTorch, NumPy, SciPy, scikit-learn, OpenCV, Numba, GDAL/OGR, QGIS, ArcGIS, ERDAS Imagine, PCI Geomatica, eCognition, Orfeo Toolbox, and LaTeX/Beamer.";
      }
      if (q.includes("education") || q.includes("degree") || q.includes("bits") || q.includes("iist") || q.includes("college")) {
        return "M.Tech in Data Science & Engineering from BITS Pilani (Hyderabad) and B.Tech in Physical Sciences from IIST (Thiruvananthapuram).";
      }
      if (q.includes("award") || q.includes("achievement") || q.includes("rating") || q.includes("scholarship")) {
        return "Highlights: Dept. of Space Student Merit Scholarship (120 / 150,000 applicants), National Water Mission Award 2019 (2nd Prize for TWRIS), and consistent Brilliant (10/10) & Outstanding (9/10) ratings (2016–2024).";
      }
      if (q.includes("game") || q.includes("hobby") || q.includes("draftgen") || q.includes("data capture")) {
        return "Outside core research, Bharath builds tools like Data Capture (offline-first GT field GIS web app) and DraftGen (Python LLM CLI generating decks & reports), plus browser games: Tappy Bird, Guess the Word, Indian Bingo, and Sodaswap.";
      }
      if (q.includes("project") || q.includes("portfolio")) {
        return `Major projects include ${DATA.projects.slice(0, 6).map((p) => p.title).join(", ")}, and more. Click "Inspect" on any project card above for details.`;
      }
      if (q.includes("contact") || q.includes("email") || q.includes("linkedin") || q.includes("github") || q.includes("hire")) {
        return `Reach Bharath at ${DATA.profile.email}, GitHub (github.com/bharathk113), or LinkedIn (linkedin.com/in/bharath-reddy-k).`;
      }
      if (q.includes("who") || q.includes("about") || q.includes("hello") || q.includes("hi")) {
        return DATA.profile.about;
      }
      return "I can answer questions about Bharath's ISRO/NRSC experience, major projects (SAR SegFormer, SRI/SGWI, WBIS), publications, skills, education, awards, tools/games, or contact details.";
    };

    const handleAsk = (text) => {
      const clean = text.trim();
      if (!clean) return;
      addMsg(clean, "user");
      input.value = "";
      addMsg(answerQuestion(clean), "bot");
    };

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      handleAsk(input.value);
    });
    chips.forEach((chip) => chip.addEventListener("click", () => handleAsk(chip.dataset.ask)));
  }

  /* ---------- Boot ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    const yearEl = $("#year");
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    initThemeToggle();
    initRoleRotator();
    renderExperience();
    initProjects();
    renderLab();
    renderCredentials();
    initPublications();
    initTerrainViewer();
    initMagneticCTA();
    initContactCopy();
    initAssistant();
    observeReveals(document);
    initNavigationAndScroll();
  });
})();
