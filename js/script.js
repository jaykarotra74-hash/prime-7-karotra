(() => {
  "use strict";

  const APP_CONFIG = {
    brandName: "PRIME 7 KAROTRA",
    editionLabel: "2026 VISUAL EDITION",
    scrollSmooth: true,
    autoplayMs: 5200,
    tiltMaxDeg: 6.5,
    parallaxStrength: 36
  };

  const PRIME7_SHORTS = [
    {
      id: "s1",
      title: "Ronaldo Short #1",
      note: "Prime 7 Karotra Official Edit",
      videoId: "THmL4WK8Igk",
      category: "classic"
    },
    {
      id: "s2",
      title: "Ronaldo Short #2",
      note: "Prime 7 Karotra Official Edit",
      videoId: "UYHXhve0c_o",
      category: "classic"
    },
    {
      id: "s3",
      title: "Ronaldo Short #3",
      note: "Prime 7 Karotra Official Edit",
      videoId: "gOJrpcNSicw",
      category: "classic"
    },
    {
      id: "s4",
      title: "Ronaldo Short #4",
      note: "Prime 7 Karotra Official Edit",
      videoId: "jS0yrAlH_z0",
      category: "new"
    },
    {
      id: "s5",
      title: "Ronaldo Short #5",
      note: "Prime 7 Karotra Official Edit",
      videoId: "QMUjrgi62EI",
      category: "new"
    },
    {
      id: "s6",
      title: "Ronaldo Short #6",
      note: "Prime 7 Karotra Official Edit",
      videoId: "ZSl4_J1Cj_M",
      category: "new"
    },
    {
      id: "s7",
      title: "Ronaldo Short #7",
      note: "Prime 7 Karotra Official Edit",
      videoId: "P6V1Y4L012Y",
      category: "new"
    }
  ];

  const CR7_SLIDES = [
    {
      title: "CR7 Moment #1",
      subtitle: "Precision & Speed",
      src: "./images (5).jpeg",
      glow: "rgba(239, 68, 68, 0.58)",
      accent: "#ef4444"
    },
    {
      title: "CR7 Moment #2",
      subtitle: "Matchday Focus",
      src: "./images (6).jpeg",
      glow: "rgba(59, 130, 246, 0.58)",
      accent: "#3b82f6"
    },
    {
      title: "CR7 Moment #3",
      subtitle: "Clutch Finish",
      src: "./images (7).jpeg",
      glow: "rgba(234, 179, 8, 0.58)",
      accent: "#eab308"
    },
    {
      title: "CR7 Moment #4",
      subtitle: "Iconic Presence",
      src: "./images (8).jpeg",
      glow: "rgba(16, 185, 129, 0.58)",
      accent: "#10b981"
    },
    {
      title: "CR7 Moment #5",
      subtitle: "Championship Drive",
      src: "./images (9).jpeg",
      glow: "rgba(168, 85, 247, 0.58)",
      accent: "#a855f7"
    },
    {
      title: "CR7 Moment #6",
      subtitle: "Prime Mentality",
      src: "./images (10).jpeg",
      glow: "rgba(249, 115, 22, 0.58)",
      accent: "#f97316"
    },
    {
      title: "CR7 Goal Celebration",
      subtitle: "Signature Siuu Energy",
      src: "./pngtree-cristiano-ronaldo-football-player-celebrating-goal-illustration-png-image_13305749.png",
      glow: "rgba(249, 115, 22, 0.62)",
      accent: "#f97316"
    }
  ];

  const SHOWCASE_SCENES = [
    {
      id: "horizon",
      kicker: "SCENE 01 / ATMOSPHERE",
      heading: "CINEMATIC MOTION",
      caption: "Atmospheric depth, mist layers, and high-contrast editorial typography.",
      gradient: "radial-gradient(circle at 50% 35%, rgba(249, 115, 22, 0.28), rgba(15, 23, 42, 0.96) 72%)",
      accent: "#f97316"
    },
    {
      id: "velocity",
      kicker: "SCENE 02 / PRECISION",
      heading: "SHORTS & REELS",
      caption: "Curated CR7 edits and high-energy short-form highlights in one grid.",
      gradient: "radial-gradient(circle at 65% 40%, rgba(59, 130, 246, 0.28), rgba(15, 23, 42, 0.96) 72%)",
      accent: "#3b82f6"
    },
    {
      id: "legacy",
      kicker: "SCENE 03 / ICONIC",
      heading: "PRIME 7 LEGACY",
      caption: "Interactive stage transitions with smooth scroll and keyboard controls.",
      gradient: "radial-gradient(circle at 35% 45%, rgba(239, 68, 68, 0.30), rgba(15, 23, 42, 0.96) 72%)",
      accent: "#ef4444"
    }
  ];

  const state = {
    activeFilter: "all",
    activeScene: 0,
    cr7Index: 0,
    scrollRatio: 0,
    autoplayTimer: null,
    isPaused: false
  };

  function setYear() {
    const yearEl = document.getElementById("year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  function injectCinematicStyles() {
    const styleId = "p7-cinematic-2026-style";
    if (document.getElementById(styleId)) return;

    const style = document.createElement("style");
    style.id = styleId;
    style.textContent = `
      :root {
        --p7-bg: #07090e;
        --p7-surface: rgba(15, 20, 32, 0.78);
        --p7-border: rgba(255, 255, 255, 0.14);
        --p7-text: #f8fafc;
        --p7-muted: #94a3b8;
        --p7-accent: #f97316;
      }

      #p7-scroll-meter {
        position: fixed;
        top: 0;
        left: 0;
        height: 3px;
        width: 0%;
        z-index: 9999;
        background: linear-gradient(90deg, #ef4444, #f97316, #eab308, #38bdf8);
        box-shadow: 0 0 14px rgba(249, 115, 22, 0.75);
        pointer-events: none;
        transition: width 0.08s linear;
      }

      #p7-hero-banner {
        position: relative;
        overflow: hidden;
        margin: 16px auto 24px;
        padding: 44px 24px 36px;
        max-width: 1180px;
        border-radius: 22px;
        border: 1px solid var(--p7-border);
        background: var(--p7-bg);
        color: var(--p7-text);
        box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55);
        font-family: inherit;
      }

      #p7-hero-bg {
        position: absolute;
        inset: -24px;
        background: radial-gradient(circle at 50% 35%, rgba(249, 115, 22, 0.28), rgba(15, 23, 42, 0.96) 72%);
        filter: blur(4px);
        transform: translate3d(0, 0, 0) scale(1.06);
        transition: background 0.55s ease, transform 0.16s ease-out;
        pointer-events: none;
        z-index: 0;
      }

      #p7-hero-fog {
        position: absolute;
        inset: 0;
        background:
          linear-gradient(180deg, rgba(7, 9, 14, 0.25) 0%, rgba(7, 9, 14, 0.72) 100%),
          repeating-linear-gradient(
            90deg,
            rgba(255, 255, 255, 0.025) 0px,
            rgba(255, 255, 255, 0.025) 1px,
            transparent 1px,
            transparent 64px
          );
        pointer-events: none;
        z-index: 1;
      }

      #p7-hero-content {
        position: relative;
        z-index: 2;
        display: flex;
        flex-direction: column;
        gap: 14px;
      }

      .p7-top-row {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
      }

      .p7-pill {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        padding: 6px 12px;
        border-radius: 999px;
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.12em;
        text-transform: uppercase;
        background: rgba(255, 255, 255, 0.08);
        border: 1px solid rgba(255, 255, 255, 0.16);
        color: #f8fafc;
      }

      .p7-dot {
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background: var(--p7-accent);
        box-shadow: 0 0 10px var(--p7-accent);
      }

      #p7-scene-title {
        margin: 4px 0;
        font-size: clamp(2rem, 5.2vw, 3.6rem);
        line-height: 1.04;
        letter-spacing: 0.08em;
        font-weight: 800;
        text-transform: uppercase;
        color: #ffffff;
        text-shadow: 0 12px 32px rgba(0, 0, 0, 0.65);
      }

      #p7-scene-caption {
        margin: 0;
        max-width: 640px;
        font-size: 0.98rem;
        line-height: 1.55;
        color: #cbd5e1;
      }

      .p7-scene-switch {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin-top: 8px;
      }

      .p7-scene-btn {
        padding: 8px 14px;
        border-radius: 999px;
        border: 1px solid rgba(255, 255, 255, 0.18);
        background: rgba(15, 23, 42, 0.68);
        color: #e2e8f0;
        font-size: 12px;
        font-weight: 700;
        letter-spacing: 0.06em;
        cursor: pointer;
        transition: all 0.22s ease;
      }

      .p7-scene-btn.is-active,
      .p7-scene-btn:hover {
        background: #ffffff;
        color: #090d16;
        border-color: #ffffff;
      }

      #p7-filter-bar {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
        margin: 0 0 18px;
      }

      .p7-filter-btn {
        padding: 8px 15px;
        border-radius: 999px;
        border: 1px solid rgba(148, 163, 184, 0.35);
        background: rgba(15, 23, 42, 0.78);
        color: #f1f5f9;
        font-size: 13px;
        font-weight: 600;
        cursor: pointer;
        transition: transform 0.18s ease, background 0.2s ease, border-color 0.2s ease;
      }

      .p7-filter-btn:hover {
        transform: translateY(-1px);
        border-color: rgba(255, 255, 255, 0.55);
      }

      .p7-filter-btn.is-active {
        background: linear-gradient(135deg, #ef4444, #f97316);
        border-color: transparent;
        color: #ffffff;
        box-shadow: 0 8px 20px rgba(239, 68, 68, 0.32);
      }

      .p7-card-tag {
        display: inline-block;
        margin-bottom: 6px;
        padding: 3px 9px;
        border-radius: 999px;
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.05em;
        text-transform: uppercase;
        background: rgba(249, 115, 22, 0.16);
        color: #fb923c;
      }

      #cr7-stage {
        border-radius: 18px;
        transition: transform 0.18s ease-out, box-shadow 0.35s ease;
        box-shadow: 0 20px 48px var(--cr7-glow, rgba(239, 68, 68, 0.45));
      }

      #cr7-index-badge {
        margin-left: 8px;
        font-size: 0.85em;
        opacity: 0.8;
        font-weight: 700;
      }

      #p7-back-to-top {
        position: fixed;
        right: 18px;
        bottom: 18px;
        z-index: 9998;
        padding: 10px 16px;
        border-radius: 999px;
        border: 1px solid rgba(255, 255, 255, 0.22);
        background: rgba(15, 23, 42, 0.9);
        color: #ffffff;
        font-size: 13px;
        font-weight: 700;
        cursor: pointer;
        opacity: 0;
        transform: translateY(12px);
        pointer-events: none;
        backdrop-filter: blur(10px);
        transition: opacity 0.25s ease, transform 0.25s ease;
      }

      #p7-back-to-top.is-visible {
        opacity: 1;
        transform: translateY(0);
        pointer-events: auto;
      }
    `;
    document.head.appendChild(style);
  }

  function buildHeroShowcase() {
    if (document.getElementById("p7-hero-banner")) return;

    const anchorTarget =
      document.querySelector("header") ||
      document.querySelector("main") ||
      document.body.firstElementChild;

    if (!anchorTarget || !anchorTarget.parentNode) return;

    const banner = document.createElement("section");
    banner.id = "p7-hero-banner";
    banner.setAttribute("aria-label", "2026 Visual Showcase");

    const bg = document.createElement("div");
    bg.id = "p7-hero-bg";

    const fog = document.createElement("div");
    fog.id = "p7-hero-fog";

    const content = document.createElement("div");
    content.id = "p7-hero-content";

    const topRow = document.createElement("div");
    topRow.className = "p7-top-row";

    const leftPill = document.createElement("span");
    leftPill.className = "p7-pill";
    leftPill.innerHTML = `<span class="p7-dot"></span>${APP_CONFIG.brandName}`;

    const rightPill = document.createElement("span");
    rightPill.className = "p7-pill";
    rightPill.id = "p7-scene-kicker";
    rightPill.textContent = SHOWCASE_SCENES[0].kicker;

    topRow.appendChild(leftPill);
    topRow.appendChild(rightPill);

    const heading = document.createElement("h2");
    heading.id = "p7-scene-title";
    heading.textContent = SHOWCASE_SCENES[0].heading;

    const caption = document.createElement("p");
    caption.id = "p7-scene-caption";
    caption.textContent = SHOWCASE_SCENES[0].caption;

    const switcher = document.createElement("div");
    switcher.className = "p7-scene-switch";

    SHOWCASE_SCENES.forEach((scene, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `p7-scene-btn${idx === 0 ? " is-active" : ""}`;
      btn.textContent = scene.heading;
      btn.addEventListener("click", () => applyScene(idx));
      switcher.appendChild(btn);
    });

    content.appendChild(topRow);
    content.appendChild(heading);
    content.appendChild(caption);
    content.appendChild(switcher);

    banner.appendChild(bg);
    banner.appendChild(fog);
    banner.appendChild(content);

    banner.addEventListener("mousemove", (event) => {
      const rect = banner.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = (event.clientX - rect.left) / rect.width - 0.5;
      const ny = (event.clientY - rect.top) / rect.height - 0.5;
      const moveX = (-nx * APP_CONFIG.parallaxStrength).toFixed(1);
      const moveY = (-ny * APP_CONFIG.parallaxStrength * 0.6).toFixed(1);
      bg.style.transform = `translate3d(${moveX}px, ${moveY}px, 0) scale(1.08)`;
    });

    banner.addEventListener("mouseleave", () => {
      bg.style.transform = "translate3d(0, 0, 0) scale(1.06)";
    });

    if (anchorTarget.tagName === "HEADER" && anchorTarget.nextSibling) {
      anchorTarget.parentNode.insertBefore(banner, anchorTarget.nextSibling);
    } else {
      anchorTarget.parentNode.insertBefore(banner, anchorTarget);
    }
  }

  function applyScene(index) {
    const safeIndex = ((index % SHOWCASE_SCENES.length) + SHOWCASE_SCENES.length) % SHOWCASE_SCENES.length;
    state.activeScene = safeIndex;
    const scene = SHOWCASE_SCENES[safeIndex];

    const bg = document.getElementById("p7-hero-bg");
    const kicker = document.getElementById("p7-scene-kicker");
    const title = document.getElementById("p7-scene-title");
    const caption = document.getElementById("p7-scene-caption");
    const buttons = document.querySelectorAll(".p7-scene-btn");

    if (bg) bg.style.background = scene.gradient;
    if (kicker) kicker.textContent = scene.kicker;
    if (title) title.textContent = scene.heading;
    if (caption) caption.textContent = scene.caption;
    document.documentElement.style.setProperty("--p7-accent", scene.accent);

    buttons.forEach((btn, idx) => {
      btn.classList.toggle("is-active", idx === safeIndex);
    });
  }

  function renderShortsGrid(filterKey) {
    const gridEl = document.getElementById("video-grid");
    if (!gridEl) return;

    state.activeFilter = filterKey || "all";

    let filterBar = document.getElementById("p7-filter-bar");
    if (!filterBar && gridEl.parentElement) {
      filterBar = document.createElement("div");
      filterBar.id = "p7-filter-bar";

      const filterOptions = [
        { key: "all", label: `All Shorts (${PRIME7_SHORTS.length})` },
        { key: "new", label: "New 4 Shorts" },
        { key: "classic", label: "First 3 Shorts" }
      ];

      filterOptions.forEach((opt) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `p7-filter-btn${opt.key === state.activeFilter ? " is-active" : ""}`;
        btn.textContent = opt.label;
        btn.addEventListener("click", () => {
          filterBar.querySelectorAll(".p7-filter-btn").forEach((el) => {
            el.classList.remove("is-active");
          });
          btn.classList.add("is-active");
          renderShortsGrid(opt.key);
        });
        filterBar.appendChild(btn);
      });

      gridEl.parentElement.insertBefore(filterBar, gridEl);
    }

    const filteredList =
      state.activeFilter === "all"
        ? PRIME7_SHORTS
        : PRIME7_SHORTS.filter((item) => item.category === state.activeFilter);

    gridEl.innerHTML = filteredList
      .map(
        (vid) => `
      <article class="card" data-video-id="${vid.videoId}">
        <div class="card-short-wrap">
          <iframe
            src="https://www.youtube.com/embed/${vid.videoId}"
            title="${vid.title}"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen
          ></iframe>
        </div>
        <div class="card-body">
          <span class="p7-card-tag">${vid.category === "new" ? "New Drop" : "Prime 7 Edit"}</span>
          <h3>${vid.title}</h3>
          <p>${vid.note}</p>
        </div>
      </article>
    `
      )
      .join("");
  }

  function renderCr7Slide() {
    const track = document.getElementById("cr7-track");
    const titleEl = document.getElementById("cr7-slide-title");
    const stageEl = document.getElementById("cr7-stage");
    if (!track || !stageEl) return;

    const total = CR7_SLIDES.length;
    const current = ((state.cr7Index % total) + total) % total;
    state.cr7Index = current;

    track.innerHTML = "";

    CR7_SLIDES.forEach((slide, idx) => {
      const img = document.createElement("img");
      img.className = "cr7-card";
      img.alt = slide.title;
      img.decoding = "async";
      img.onerror = () => {
        img.classList.add("hidden");
      };
      img.src = encodeURI(slide.src);

      if (idx === current) {
        img.classList.add("active");
      } else if (idx === (current - 1 + total) % total) {
        img.classList.add("prev");
      } else if (idx === (current + 1) % total) {
        img.classList.add("next");
      } else {
        img.classList.add("hidden");
      }

      track.appendChild(img);
    });

    const activeSlide = CR7_SLIDES[current];
    if (titleEl) {
      titleEl.textContent = activeSlide.title;
      let badge = document.getElementById("cr7-index-badge");
      if (!badge && titleEl.parentElement) {
        badge = document.createElement("span");
        badge.id = "cr7-index-badge";
        titleEl.parentElement.appendChild(badge);
      }
      if (badge) {
        badge.textContent = `(${current + 1}/${total})`;
      }
    }

    stageEl.style.setProperty("--cr7-glow", activeSlide.glow);
    stageEl.style.setProperty("--cr7-accent", activeSlide.accent);
  }

  function stepCr7(delta) {
    state.cr7Index += delta;
    renderCr7Slide();
  }

  function stopAutoplay() {
    if (state.autoplayTimer !== null) {
      window.clearInterval(state.autoplayTimer);
      state.autoplayTimer = null;
    }
  }

  function startAutoplay() {
    stopAutoplay();
    if (state.isPaused) return;
    state.autoplayTimer = window.setInterval(() => {
      stepCr7(1);
    }, APP_CONFIG.autoplayMs);
  }

  function bindCr7Controls() {
    const prevBtn = document.getElementById("cr7-prev");
    const nextBtn = document.getElementById("cr7-next");
    const stageEl = document.getElementById("cr7-stage");

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        stepCr7(-1);
        startAutoplay();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        stepCr7(1);
        startAutoplay();
      });
    }

    if (stageEl) {
      stageEl.addEventListener("mouseenter", () => {
        state.isPaused = true;
        stopAutoplay();
      });

      stageEl.addEventListener("mouseleave", () => {
        state.isPaused = false;
        stageEl.style.transform = "";
        startAutoplay();
      });

      stageEl.addEventListener("mousemove", (event) => {
        const rect = stageEl.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const rx = (event.clientX - rect.left) / rect.width - 0.5;
        const ry = (event.clientY - rect.top) / rect.height - 0.5;
        const rotY = (rx * APP_CONFIG.tiltMaxDeg * 2).toFixed(2);
        const rotX = (-ry * APP_CONFIG.tiltMaxDeg * 2).toFixed(2);
        stageEl.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
      });
    }

    document.addEventListener("keydown", (event) => {
      const tag = event.target && event.target.tagName ? event.target.tagName.toLowerCase() : "";
      if (tag === "input" || tag === "textarea" || tag === "select") return;

      if (event.key === "ArrowLeft") {
        stepCr7(-1);
        startAutoplay();
      } else if (event.key === "ArrowRight") {
        stepCr7(1);
        startAutoplay();
      }
    });
  }

  function initScrollChrome() {
    const meter = document.createElement("div");
    meter.id = "p7-scroll-meter";
    document.body.appendChild(meter);

    const topBtn = document.createElement("button");
    topBtn.id = "p7-back-to-top";
    topBtn.type = "button";
    topBtn.textContent = "↑ Top";
    topBtn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: APP_CONFIG.scrollSmooth ? "smooth" : "auto"
      });
    });
    document.body.appendChild(topBtn);

    const handleScroll = () => {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      const pct = scrollable > 0 ? Math.min(100, Math.max(0, (window.scrollY / scrollable) * 100)) : 0;
      state.scrollRatio = pct / 100;

      meter.style.width = `${pct.toFixed(2)}%`;
      topBtn.classList.toggle("is-visible", window.scrollY > 320);

      const bg = document.getElementById("p7-hero-bg");
      if (bg) {
        const yShift = Math.min(48, window.scrollY * 0.14).toFixed(1);
        bg.style.top = `${yShift}px`;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
  }

  function initApp() {
    setYear();
    injectCinematicStyles();
    buildHeroShowcase();
    initScrollChrome();
    renderShortsGrid("all");
    renderCr7Slide();
    bindCr7Controls();
    startAutoplay();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initApp, { once: true });
  } else {
    initApp();
  }
})();
(() => {
  "use strict";

  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const prime7Shorts = [
    { title: "Ronaldo Short #1", note: "Prime 7 Karotra Official Edit", videoId: "THmL4WK8Igk" },
    { title: "Ronaldo Short #2", note: "Prime 7 Karotra Official Edit", videoId: "UYHXhve0c_o" },
    { title: "Ronaldo Short #3", note: "Prime 7 Karotra Official Edit", videoId: "gOJrpcNSicw" },
    { title: "Ronaldo Short #4", note: "Prime 7 Karotra Official Edit", videoId: "jS0yrAlH_z0" },
    { title: "Ronaldo Short #5", note: "Prime 7 Karotra Official Edit", videoId: "QMUjrgi62EI" },
    { title: "Ronaldo Short #6", note: "Prime 7 Karotra Official Edit", videoId: "ZSl4_J1Cj_M" },
    { title: "Ronaldo Short #7", note: "Prime 7 Karotra Official Edit", videoId: "P6V1Y4L012Y" }
  ];

  const cr7Slides = [
    { title: "CR7 Moment #1", src: "./images (5).jpeg", glow: "rgba(239, 68, 68, 0.65)", accent: "#ef4444" },
    { title: "CR7 Moment #2", src: "./images (6).jpeg", glow: "rgba(59, 130, 246, 0.65)", accent: "#3b82f6" },
    { title: "CR7 Moment #3", src: "./images (7).jpeg", glow: "rgba(234, 179, 8, 0.65)", accent: "#eab308" },
    { title: "CR7 Moment #4", src: "./images (8).jpeg", glow: "rgba(16, 185, 129, 0.65)", accent: "#10b981" },
    { title: "CR7 Moment #5", src: "./images (9).jpeg", glow: "rgba(168, 85, 247, 0.65)", accent: "#a855f7" },
    { title: "CR7 Moment #6", src: "./images (10).jpeg", glow: "rgba(249, 115, 22, 0.65)", accent: "#f97316" },
    {
      title: "CR7 Goal Celebration",
      src: "./pngtree-cristiano-ronaldo-football-player-celebrating-goal-illustration-png-image_13305749.png",
      glow: "rgba(249, 115, 22, 0.65)",
      accent: "#f97316"
    }
  ];

  // Scroll-driven full-screen background photos (Mountain -> Mist Peak -> Ridge -> Valley)
  const bgFrames = [
    {
      label: "MOUNTAIN HORIZON",
      src: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1920&q=80"
    },
    {
      label: "MISTY PEAKS",
      src: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1920&q=80"
    },
    {
      label: "HIGHLAND RIDGE",
      src: "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=1920&q=80"
    },
    {
      label: "ALPINE DAWN",
      src: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1920&q=80"
    }
  ];

  function renderShortsGrid() {
    const gridEl = document.getElementById("video-grid");
    if (!gridEl) return;

    gridEl.innerHTML = prime7Shorts
      .map(
        (vid) => `
      <article class="card">
        <div class="card-short-wrap">
          <iframe
            src="https://www.youtube.com/embed/${vid.videoId}"
            title="${vid.title}"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen
          ></iframe>
        </div>
        <div class="card-body">
          <h3>${vid.title}</h3>
          <p>${vid.note}</p>
        </div>
      </article>
    `
      )
      .join("");
  }

  function initCr7Carousel() {
    const track = document.getElementById("cr7-track");
    const titleEl = document.getElementById("cr7-slide-title");
    const stageEl = document.getElementById("cr7-stage");
    const prevBtn = document.getElementById("cr7-prev");
    const nextBtn = document.getElementById("cr7-next");
    if (!track || !stageEl || !prevBtn || !nextBtn) return;

    let current = 0;

    function renderCr7Slides() {
      const total = cr7Slides.length;
      track.innerHTML = "";
      cr7Slides.forEach((slide, idx) => {
        const img = document.createElement("img");
        img.onerror = () => {
          img.classList.add("hidden");
        };
        img.src = encodeURI(slide.src);
        img.alt = slide.title;
        img.className = "cr7-card";
        if (idx === current) {
          img.classList.add("active");
        } else if (idx === (current - 1 + total) % total) {
          img.classList.add("prev");
        } else if (idx === (current + 1) % total) {
          img.classList.add("next");
        } else {
          img.classList.add("hidden");
        }
        track.appendChild(img);
      });

      const active = cr7Slides[current];
      if (titleEl) titleEl.textContent = active.title;
      stageEl.style.setProperty("--cr7-glow", active.glow);
      stageEl.style.setProperty("--cr7-accent", active.accent);
    }

    prevBtn.addEventListener("click", () => {
      current = (current - 1 + cr7Slides.length) % cr7Slides.length;
      renderCr7Slides();
    });

    nextBtn.addEventListener("click", () => {
      current = (current + 1) % cr7Slides.length;
      renderCr7Slides();
    });

    renderCr7Slides();
  }

  function initFullscreenMountainScroll() {
    if (document.getElementById("p7-fullscreen-bg")) return;

    const style = document.createElement("style");
    style.id = "p7-fullscreen-mountain-style";
    style.textContent = `
      #p7-fullscreen-bg {
        position: fixed;
        inset: 0;
        z-index: -1;
        overflow: hidden;
        pointer-events: none;
        background: #090c12;
      }
      .p7-bg-slide {
        position: absolute;
        inset: -6%;
        background-size: cover;
        background-position: center center;
        opacity: 0;
        transform: scale(1.08) translate3d(0, 0, 0);
        transition: opacity 0.85s ease, transform 0.14s linear;
        will-change: opacity, transform;
      }
      .p7-bg-slide.is-active {
        opacity: 0.42;
      }
      #p7-bg-mist {
        position: absolute;
        inset: 0;
        background:
          linear-gradient(180deg, rgba(248, 250, 252, 0.14) 0%, rgba(15, 23, 42, 0.52) 55%, rgba(9, 12, 18, 0.85) 100%);
        backdrop-filter: blur(0px);
        transition: backdrop-filter 0.2s linear;
      }
      #p7-bg-scene-tag {
        position: fixed;
        left: 16px;
        bottom: 16px;
        z-index: 9990;
        padding: 6px 12px;
        border-radius: 999px;
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.12em;
        color: rgba(255, 255, 255, 0.85);
        background: rgba(15, 23, 42, 0.65);
        border: 1px solid rgba(255, 255, 255, 0.16);
        pointer-events: none;
      }
    `;
    document.head.appendChild(style);

    const container = document.createElement("div");
    container.id = "p7-fullscreen-bg";
    container.setAttribute("aria-hidden", "true");

    const slideElements = bgFrames.map((frame, index) => {
      const div = document.createElement("div");
      div.className = `p7-bg-slide${index === 0 ? " is-active" : ""}`;
      div.style.backgroundImage = `url("${frame.src}")`;
      container.appendChild(div);
      return div;
    });

    const mist = document.createElement("div");
    mist.id = "p7-bg-mist";
    container.appendChild(mist);

    document.body.prepend(container);

    const tag = document.createElement("div");
    tag.id = "p7-bg-scene-tag";
    tag.textContent = bgFrames[0].label;
    document.body.appendChild(tag);

    let activeIdx = 0;

    function updateOnScroll() {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(0.9999, Math.max(0, window.scrollY / maxScroll));
      const nextIdx = Math.min(bgFrames.length - 1, Math.floor(progress * bgFrames.length));

      if (nextIdx !== activeIdx) {
        slideElements[activeIdx].classList.remove("is-active");
        slideElements[nextIdx].classList.add("is-active");
        activeIdx = nextIdx;
        tag.textContent = bgFrames[activeIdx].label;
      }

      const localStep = (progress * bgFrames.length) % 1;
      const scale = (1.06 + localStep * 0.08).toFixed(3);
      const yMove = (-localStep * 24).toFixed(1);
      slideElements[activeIdx].style.transform = `scale(${scale}) translate3d(0, ${yMove}px, 0)`;

      const blurPx = (Math.sin(localStep * Math.PI) * 3.5).toFixed(2);
      mist.style.backdropFilter = `blur(${blurPx}px)`;
    }

    window.addEventListener("scroll", updateOnScroll, { passive: true });
    updateOnScroll();
  }
/* =========================================================
   CINEMATIC WATER / LIQUID FLOW LINK TRANSITION (JS ONLY)
   ========================================================= */
(function initCinematicWaterTransition() {
  // 1. पहले चेक करें कि ओवरले पहले से मौजूद तो नहीं है
  if (document.getElementById("cinematic-water-overlay")) return;

  // 2. आवश्यक CSS को सीधे JS से इंजेक्ट करें
  const style = document.createElement("style");
  style.textContent = `
    #cinematic-water-overlay {
      position: fixed;
      inset: 0;
      z-index: 999999;
      pointer-events: none;
      overflow: hidden;
      opacity: 0;
      transition: opacity 0.25s ease;
    }
    #cinematic-water-overlay.active {
      opacity: 1;
      pointer-events: all;
    }
    #cinematic-water-svg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      display: block;
    }
    .water-ripple-ring {
      position: fixed;
      width: 24px;
      height: 24px;
      border-radius: 50%;
      border: 2px solid rgba(255, 255, 255, 0.75);
      box-shadow: 0 0 20px rgba(56, 189, 248, 0.8), inset 0 0 12px rgba(255, 255, 255, 0.5);
      transform: translate(-50%, -50%) scale(0);
      pointer-events: none;
      z-index: 1000000;
      animation: waterRippleExpand 0.75s cubic-bezier(0.22, 1, 0.36, 1) forwards;
    }
    @keyframes waterRippleExpand {
      0% {
        transform: translate(-50%, -50%) scale(0.2);
        opacity: 0.95;
      }
      100% {
        transform: translate(-50%, -50%) scale(14);
        opacity: 0;
      }
    }
  `;
  document.head.appendChild(style);

  // 3. SVG लिक्विड वेव ओवरले तैयार करें
  const overlay = document.createElement("div");
  overlay.id = "cinematic-water-overlay";
  overlay.innerHTML = `
    <svg id="cinematic-water-svg" viewBox="0 0 100 100" preserveAspectRatio="none">
      <defs>
        <linearGradient id="primeWaterGrad" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#020617" />
          <stop offset="45%" stop-color="#0f172a" />
          <stop offset="80%" stop-color="#0369a1" />
          <stop offset="100%" stop-color="#38bdf8" />
        </linearGradient>
        <linearGradient id="primeWaterFoam" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="rgba(186, 230, 253, 0.15)" />
          <stop offset="50%" stop-color="rgba(255, 255, 255, 0.55)" />
          <stop offset="100%" stop-color="rgba(56, 189, 248, 0.2)" />
        </linearGradient>
      </defs>
      <!-- पीछे की हल्की चमकदार लहर (Foam/Glow Layer) -->
      <path id="water-wave-back" fill="url(#primeWaterFoam)" d="M 0 100 Q 50 100 100 100 L 100 100 L 0 100 Z"></path>
      <!-- मुख्य गहरा लिक्विड फ़्लो (Main Liquid Body) -->
      <path id="water-wave-main" fill="url(#primeWaterGrad)" d="M 0 100 Q 50 100 100 100 L 100 100 L 0 100 Z"></path>
    </svg>
  `;
  document.body.appendChild(overlay);

  const waveMain = document.getElementById("water-wave-main");
  const waveBack = document.getElementById("water-wave-back");
  let isTransitioning = false;

  // 4. स्मूद नेचुरल वेव एनिमेशन फ़ंक्शन
  function triggerWaterFlow(targetUrl, clickX, clickY) {
    if (isTransitioning) return;
    isTransitioning = true;

    // क्लिक वाली जगह पर पानी की रिपल (बूंद गिरने जैसा असर)
    const ripple = document.createElement("div");
    ripple.className = "water-ripple-ring";
    ripple.style.left = `${clickX}px`;
    ripple.style.top = `${clickY}px`;
    document.body.appendChild(ripple);
    setTimeout(() => ripple.remove(), 800);

    overlay.classList.add("active");

    const duration = 750; // मिलीसेकंड (सिनेमैटिक स्पीड)
    const startTime = performance.now();

    function animateWave(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Ease-in-out cubic स्मूद गति के लिए
      const ease = progress < 0.5
        ? 4 * progress * progress * progress
        : 1 - Math.pow(-2 * progress + 2, 3) / 2;

      // नीचे (100) से ऊपर (-15) तक पानी का उठना
      const baseLevel = 105 - ease * 125;

      // नेचुरल लहरों का उतार-चढ़ाव (Sine wave oscillation)
      const waveAmp1 = Math.sin(progress * Math.PI) * 14;
      const waveAmp2 = Math.cos(progress * Math.PI * 1.5) * 10;

      const cp1Y = baseLevel - waveAmp1;
      const cp2Y = baseLevel + waveAmp2;

      // मुख्य लहर का पाथ
      const dMain = `
        M 0 100
        L 0 ${baseLevel}
        C 30 ${cp1Y}, 70 ${cp2Y}, 100 ${baseLevel - 4}
        L 100 100
        Z
      `;

      // पीछे की फोम/ग्लो लहर (थोड़ा आगे चलती हुई)
      const backLevel = baseLevel - 5;
      const dBack = `
        M 0 100
        L 0 ${backLevel}
        C 35 ${backLevel + waveAmp2}, 65 ${backLevel - waveAmp1}, 100 ${backLevel - 2}
        L 100 100
        Z
      `;

      waveMain.setAttribute("d", dMain);
      waveBack.setAttribute("d", dBack);

      if (progress < 1) {
        requestAnimationFrame(animateWave);
      } else {
        // एनिमेशन पूरा होते ही नए लिंक पर जाएँ
        window.location.href = targetUrl;
      }
    }

    requestAnimationFrame(animateWave);
  }

  // 5. पेज लोड होने पर अगर पिछली स्क्रीन से आए हैं तो स्मूद फेड-आउट
  window.addEventListener("pageshow", () => {
    isTransitioning = false;
    overlay.classList.remove("active");
  });

  // 6. सभी लिंक्स पर क्लिक सुनें
  document.addEventListener("click", (e) => {
    const link = e.target.closest("a");
    if (!link) return;

    const href = link.getAttribute("href");
    if (
      !href ||
      href.startsWith("#") ||
      href.startsWith("mailto:") ||
      href.startsWith("tel:") ||
      href.startsWith("javascript:") ||
      link.target === "_blank" ||
      e.ctrlKey ||
      e.metaKey ||
      e.shiftKey
    ) {
      return;
    }

    // केवल उसी वेबसाइट के लिंक्स या सामान्य नेविगेशन पर चलाएँ
    e.preventDefault();
    triggerWaterFlow(link.href, e.clientX, e.clientY);
  });/* =========================================================
   FOOTBALL PITCH & INTERACTIVE BALL INTERFACE (CLEAN JS)
   ========================================================= */
(function initFootballInterface() {
  if (document.getElementById("football-interface-layer")) return;

  const style = document.createElement("style");
  style.textContent = `
    #football-interface-layer {
      position: fixed;
      inset: 0;
      z-index: 99990;
      pointer-events: none;
      overflow: hidden;
    }
    #football-pitch-svg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      opacity: 0.22;
    }
    #interactive-soccer-ball {
      position: fixed;
      width: 64px;
      height: 64px;
      border-radius: 50%;
      pointer-events: auto;
      cursor: grab;
      user-select: none;
      z-index: 99995;
      box-shadow:
        0 14px 28px rgba(0, 0, 0, 0.55),
        inset -8px -8px 16px rgba(0, 0, 0, 0.45),
        inset 6px 6px 14px rgba(255, 255, 255, 0.85);
      background: radial-gradient(circle at 30% 28%, #ffffff 0%, #e2e8f0 65%, #94a3b8 100%);
      display: flex;
      align-items: center;
      justify-content: center;
    }
    #interactive-soccer-ball:active {
      cursor: grabbing;
    }
    #soccer-ball-spinner {
      width: 100%;
      height: 100%;
      border-radius: 50%;
      position: relative;
      transform: rotate(0deg);
    }
    .ball-patch-center {
      position: absolute;
      top: 50%;
      left: 50%;
      width: 18px;
      height: 18px;
      background: #0f172a;
      clip-path: polygon(50% 0%, 98% 35%, 79% 91%, 21% 91%, 2% 35%);
      transform: translate(-50%, -50%);
    }
    .ball-patch-top {
      position: absolute;
      top: 4px;
      left: 50%;
      width: 13px;
      height: 11px;
      background: #0f172a;
      clip-path: polygon(20% 0%, 80% 0%, 100% 100%, 0% 100%);
      transform: translateX(-50%);
    }
    .ball-patch-left {
      position: absolute;
      top: 38%;
      left: 4px;
      width: 11px;
      height: 14px;
      background: #0f172a;
      clip-path: polygon(0% 15%, 100% 0%, 100% 100%, 0% 85%);
    }
    .ball-patch-right {
      position: absolute;
      top: 38%;
      right: 4px;
      width: 11px;
      height: 14px;
      background: #0f172a;
      clip-path: polygon(0% 0%, 100% 15%, 100% 85%, 0% 100%);
    }
    .ball-patch-bottom-left {
      position: absolute;
      bottom: 6px;
      left: 15px;
      width: 12px;
      height: 11px;
      background: #0f172a;
      clip-path: polygon(10% 0%, 100% 15%, 80% 100%, 0% 80%);
    }
    .ball-patch-bottom-right {
      position: absolute;
      bottom: 6px;
      right: 15px;
      width: 12px;
      height: 11px;
      background: #0f172a;
      clip-path: polygon(0% 15%, 90% 0%, 100% 80%, 20% 100%);
    }
    .stadium-hud-badge {
      position: fixed;
      bottom: 18px;
      left: 18px;
      z-index: 99994;
      pointer-events: none;
      background: rgba(2, 6, 23, 0.78);
      color: #f8fafc;
      border: 1px solid rgba(255, 255, 255, 0.18);
      backdrop-filter: blur(8px);
      padding: 8px 14px;
      border-radius: 999px;
      font-family: system-ui, -apple-system, sans-serif;
      font-size: 12px;
      letter-spacing: 0.06em;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .stadium-hud-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #22c55e;
      box-shadow: 0 0 10px #22c55e;
    }
  `;
  document.head.appendChild(style);

  const layer = document.createElement("div");
  layer.id = "football-interface-layer";
  layer.innerHTML = `
    <svg id="football-pitch-svg" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice">
      <rect x="60" y="50" width="1080" height="600" fill="none" stroke="#ffffff" stroke-width="4" />
      <line x1="600" y1="50" x2="600" y2="650" stroke="#ffffff" stroke-width="4" />
      <circle cx="600" cy="350" r="95" fill="none" stroke="#ffffff" stroke-width="4" />
      <circle cx="600" cy="350" r="6" fill="#ffffff" />
      <rect x="60" y="175" width="170" height="350" fill="none" stroke="#ffffff" stroke-width="4" />
      <rect x="60" y="255" width="60" height="190" fill="none" stroke="#ffffff" stroke-width="4" />
      <rect x="970" y="175" width="170" height="350" fill="none" stroke="#ffffff" stroke-width="4" />
      <rect x="1080" y="255" width="60" height="190" fill="none" stroke="#ffffff" stroke-width="4" />
    </svg>
  `;
  document.body.appendChild(layer);

  const ball = document.createElement("div");
  ball.id = "interactive-soccer-ball";
  ball.title = "Drag or click the football";
  ball.innerHTML = `
    <div id="soccer-ball-spinner">
      <div class="ball-patch-center"></div>
      <div class="ball-patch-top"></div>
      <div class="ball-patch-left"></div>
      <div class="ball-patch-right"></div>
      <div class="ball-patch-bottom-left"></div>
      <div class="ball-patch-bottom-right"></div>
    </div>
  `;
  document.body.appendChild(ball);

  const hud = document.createElement("div");
  hud.className = "stadium-hud-badge";
  hud.innerHTML = `
    <span class="stadium-hud-dot"></span>
    <span>PITCH MODE - CLICK OR DRAG BALL</span>
  `;
  document.body.appendChild(hud);

  const spinner = document.getElementById("soccer-ball-spinner");

  let x = Math.max(20, window.innerWidth - 120);
  let y = Math.max(20, window.innerHeight - 140);
  let vx = -2.2;
  let vy = -1.6;
  let angle = 0;
  let isDragging = false;
  let dragOffsetX = 0;
  let dragOffsetY = 0;

  const size = 64;

  ball.addEventListener("pointerdown", (e) => {
    isDragging = true;
    ball.setPointerCapture(e.pointerId);
    const rect = ball.getBoundingClientRect();
    dragOffsetX = e.clientX - rect.left;
    dragOffsetY = e.clientY - rect.top;
    vx = 0;
    vy = 0;
  });

  ball.addEventListener("pointermove", (e) => {
    if (!isDragging) return;
    x = e.clientX - dragOffsetX;
    y = e.clientY - dragOffsetY;
    angle += 6;
  });

  ball.addEventListener("pointerup", (e) => {
    if (!isDragging) return;
    isDragging = false;
    ball.releasePointerCapture(e.pointerId);
    vx = (Math.random() - 0.5) * 10;
    vy = (Math.random() - 0.5) * 10;
  });

  ball.addEventListener("click", () => {
    vx = (Math.random() > 0.5 ? 1 : -1) * (6 + Math.random() * 5);
    vy = -(5 + Math.random() * 5);
  });

  function updateFootball() {
    if (!isDragging) {
      x += vx;
      y += vy;

      vx *= 0.996;
      vy *= 0.996;

      if (Math.abs(vx) < 0.8) vx = vx >= 0 ? 0.9 : -0.9;
      if (Math.abs(vy) < 0.8) vy = vy >= 0 ? 0.9 : -0.9;

      const maxX = Math.max(0, window.innerWidth - size);
      const maxY = Math.max(0, window.innerHeight - size);

      if (x <= 0) {
        x = 0;
        vx = Math.abs(vx);
      } else if (x >= maxX) {
        x = maxX;
        vx = -Math.abs(vx);
      }

      if (y <= 0) {
        y = 0;
        vy = Math.abs(vy);
      } else if (y >= maxY) {
        y = maxY;
        vy = -Math.abs(vy);
      }

      angle += (vx + vy) * 1.4;
    }

    ball.style.left = `${x}px`;
    ball.style.top = `${y}px`;
    spinner.style.transform = `rotate(${angle}deg)`;

    requestAnimationFrame(updateFootball);
  }

  requestAnimationFrame(updateFootball);
})();
})()
  renderShortsGrid();
  initCr7Carousel();/* =========================================================
   INSTANT CINEMATIC WATER FLOOD INTRO TRANSITION (0% HINDI)
   ========================================================= */
(function runWaterFloodIntro() {
  if (document.getElementById("water-flood-screen")) return;

  const style = document.createElement("style");
  style.textContent = `
    #water-flood-screen {
      position: fixed;
      inset: 0;
      z-index: 999999;
      pointer-events: none;
      overflow: hidden;
      opacity: 1;
      transition: opacity 0.45s ease;
    }
    #water-flood-screen.done {
      opacity: 0;
    }
    #water-flood-canvas {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      display: block;
    }
  `;
  document.head.appendChild(style);

  const container = document.createElement("div");
  container.id = "water-flood-screen";
  container.innerHTML = `<canvas id="water-flood-canvas"></canvas>`;
  document.body.appendChild(container);

  const canvas = document.getElementById("water-flood-canvas");
  const ctx = canvas.getContext("2d");

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(window.innerWidth * dpr);
    canvas.height = Math.floor(window.innerHeight * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  const startTime = performance.now();
  const totalDuration = 2200; // ms: flood rise, peak surge, and drain down

  // Subtle floating water droplets / foam bubbles during the flood
  const droplets = Array.from({ length: 36 }, (_, i) => ({
    xRatio: (i * 0.031 + (i % 5) * 0.017) % 1,
    speed: 0.6 + (i % 7) * 0.14,
    radius: 2 + (i % 4) * 1.4,
    phase: i * 0.75
  }));

  function renderFlood(now) {
    const width = window.innerWidth;
    const height = window.innerHeight;
    const elapsed = now - startTime;
    const t = Math.min(elapsed / totalDuration, 1);

    ctx.clearRect(0, 0, width, height);

    // Flood height curve: rises fast from bottom (0 -> 0.45), lingers/surges (0.45 -> 0.62), drains down (0.62 -> 1.0)
    let waterLevelRatio;
    if (t < 0.45) {
      const p = t / 0.45;
      const easeOutCubic = 1 - Math.pow(1 - p, 3);
      waterLevelRatio = easeOutCubic * 1.08;
    } else if (t < 0.62) {
      const p = (t - 0.45) / 0.17;
      waterLevelRatio = 1.08 - Math.sin(p * Math.PI) * 0.05;
    } else {
      const p = (t - 0.62) / 0.38;
      const easeInOutQuad = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      waterLevelRatio = (1.03 - easeInOutQuad * 1.18);
    }

    const baseY = height * (1 - waterLevelRatio);
    const waveDecay = t > 0.75 ? Math.max(0, 1 - (t - 0.75) / 0.25) : 1;
    const ampPrimary = 26 * waveDecay;
    const ampSecondary = 16 * waveDecay;
    const timeSec = elapsed * 0.0065;

    // Back wave layer (deeper teal/cyan)
    ctx.beginPath();
    ctx.moveTo(0, height + 20);
    for (let x = 0; x <= width + 24; x += 24) {
      const nx = x / width;
      const y =
        baseY -
        14 +
        Math.sin(nx * Math.PI * 3 + timeSec * 1.1) * ampSecondary +
        Math.cos(nx * Math.PI * 5 - timeSec * 0.8) * (ampSecondary * 0.45);
      ctx.lineTo(x, y);
    }
    ctx.lineTo(width, height + 20);
    ctx.closePath();

    const backGrad = ctx.createLinearGradient(0, baseY - 60, 0, height);
    backGrad.addColorStop(0, "rgba(56, 189, 248, 0.72)");
    backGrad.addColorStop(0.5, "rgba(2, 132, 199, 0.86)");
    backGrad.addColorStop(1, "rgba(12, 74, 110, 0.96)");
    ctx.fillStyle = backGrad;
    ctx.fill();

    // Main flood water body
    ctx.beginPath();
    ctx.moveTo(0, height + 20);
    for (let x = 0; x <= width + 20; x += 20) {
      const nx = x / width;
      const y =
        baseY +
        Math.sin(nx * Math.PI * 2.5 - timeSec * 1.35) * ampPrimary +
        Math.sin(nx * Math.PI * 6 + timeSec * 1.9) * (ampPrimary * 0.32);
      ctx.lineTo(x, y);
    }
    ctx.lineTo(width, height + 20);
    ctx.closePath();

    const mainGrad = ctx.createLinearGradient(0, baseY - 40, 0, height);
    mainGrad.addColorStop(0, "rgba(125, 211, 252, 0.82)");
    mainGrad.addColorStop(0.25, "rgba(3, 105, 161, 0.92)");
    mainGrad.addColorStop(1, "rgba(2, 6, 23, 0.98)");
    ctx.fillStyle = mainGrad;
    ctx.fill();

    // Bright surface crest highlight
    ctx.beginPath();
    for (let x = 0; x <= width + 20; x += 20) {
      const nx = x / width;
      const y =
        baseY +
        Math.sin(nx * Math.PI * 2.5 - timeSec * 1.35) * ampPrimary +
        Math.sin(nx * Math.PI * 6 + timeSec * 1.9) * (ampPrimary * 0.32);
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = "rgba(224, 242, 254, 0.85)";
    ctx.lineWidth = 3;
    ctx.stroke();

    // Floating spray / droplets near the crest
    for (const d of droplets) {
      const dx =
        d.xRatio * width + Math.sin(timeSec * d.speed + d.phase) * 18;
      const dy =
        baseY -
        12 -
        ((Math.sin(timeSec * d.speed * 1.4 + d.phase) + 1) * 0.5) * 34;

      if (dy < height && waterLevelRatio > 0.05) {
        ctx.beginPath();
        ctx.arc(dx, dy, d.radius * waveDecay, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(240, 249, 255, 0.65)";
        ctx.fill();
      }
    }

    if (t < 1) {
      requestAnimationFrame(renderFlood);
    } else {
      container.classList.add("done");
      setTimeout(() => {
        window.removeEventListener("resize", resizeCanvas);
        container.remove();
        style.remove();
      }, 480);
    }
  }

  requestAnimationFrame(renderFlood);
})();
  initFullscreenMountainScroll();
})();
