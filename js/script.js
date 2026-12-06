(() => {
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  const prime7Shorts = [
    { title: "Ronaldo Short #1", note: "Prime 7 Karotra Official Edit", videoId: "THmL4WK8Igk", tag: "classic" },
    { title: "Ronaldo Short #2", note: "Prime 7 Karotra Official Edit", videoId: "UYHXhve0c_o", tag: "classic" },
    { title: "Ronaldo Short #3", note: "Prime 7 Karotra Official Edit", videoId: "gOJrpcNSicw", tag: "classic" },
    { title: "Ronaldo Short #4", note: "Prime 7 Karotra Official Edit", videoId: "jS0yrAlH_z0", tag: "new" },
    { title: "Ronaldo Short #5", note: "Prime 7 Karotra Official Edit", videoId: "QMUjrgi62EI", tag: "new" },
    { title: "Ronaldo Short #6", note: "Prime 7 Karotra Official Edit", videoId: "ZSl4_J1Cj_M", tag: "new" },
    { title: "Ronaldo Short #7", note: "Prime 7 Karotra Official Edit", videoId: "P6V1Y4L012Y", tag: "new" }
  ];

  const cr7Slides = [
    { title: "CR7 Moment #1", src: "./images (5).jpeg", glow: "rgba(239, 68, 68, 0.72)", accent: "#ef4444" },
    { title: "CR7 Moment #2", src: "./images (6).jpeg", glow: "rgba(59, 130, 246, 0.72)", accent: "#3b82f6" },
    { title: "CR7 Moment #3", src: "./images (7).jpeg", glow: "rgba(234, 179, 8, 0.72)", accent: "#eab308" },
    { title: "CR7 Moment #4", src: "./images (8).jpeg", glow: "rgba(16, 185, 129, 0.72)", accent: "#10b981" },
    { title: "CR7 Moment #5", src: "./images (9).jpeg", glow: "rgba(168, 85, 247, 0.72)", accent: "#a855f7" },
    { title: "CR7 Moment #6", src: "./images (10).jpeg", glow: "rgba(249, 115, 22, 0.72)", accent: "#f97316" },
    {
      title: "CR7 Goal Celebration",
      src: "./pngtree-cristiano-ronaldo-football-player-celebrating-goal-illustration-png-image_13305749.png",
      glow: "rgba(249, 115, 22, 0.72)",
      accent: "#f97316"
    }
  ];

  const injectHighFiStyles = () => {
    if (document.getElementById("prime7-highfi-style")) return;
    const style = document.createElement("style");
    style.id = "prime7-highfi-style";
    style.textContent = `
      #prime7-progress {
        position: fixed;
        top: 0;
        left: 0;
        height: 3.5px;
        width: 0%;
        z-index: 9999;
        background: linear-gradient(90deg, #ef4444, #f97316, #eab308, #3b82f6);
        box-shadow: 0 0 12px rgba(249, 115, 22, 0.65);
        transition: width 0.12s linear;
        pointer-events: none;
      }
      #prime7-top-btn {
        position: fixed;
        right: 18px;
        bottom: 18px;
        z-index: 9998;
        padding: 10px 16px;
        border-radius: 999px;
        border: 1px solid rgba(255, 255, 255, 0.22);
        background: rgba(15, 23, 42, 0.9);
        color: #f8fafc;
        font-size: 13px;
        font-weight: 700;
        letter-spacing: 0.4px;
        cursor: pointer;
        opacity: 0;
        transform: translateY(12px);
        transition: opacity 0.25s ease, transform 0.25s ease, background 0.2s ease;
        pointer-events: none;
        backdrop-filter: blur(10px);
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.35);
      }
      #prime7-top-btn.visible {
        opacity: 1;
        transform: translateY(0);
        pointer-events: auto;
      }
      #prime7-top-btn:hover {
        background: rgba(30, 41, 59, 0.98);
      }
      #prime7-filter-bar {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin: 0 0 16px 0;
      }
      .prime7-filter-btn {
        padding: 7px 14px;
        border-radius: 999px;
        border: 1px solid rgba(148, 163, 184, 0.35);
        background: rgba(15, 23, 42, 0.72);
        color: #e2e8f0;
        font-size: 13px;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.2s ease;
      }
      .prime7-filter-btn.active,
      .prime7-filter-btn:hover {
        background: linear-gradient(135deg, #ef4444, #f97316);
        border-color: transparent;
        color: #ffffff;
        box-shadow: 0 6px 18px rgba(239, 68, 68, 0.32);
      }
      .prime7-badge {
        display: inline-block;
        margin-bottom: 6px;
        padding: 2px 8px;
        border-radius: 999px;
        font-size: 11px;
        font-weight: 700;
        text-transform: uppercase;
        background: rgba(249, 115, 22, 0.16);
        color: #fb923c;
      }
      #cr7-stage {
        transition: transform 0.18s ease-out, box-shadow 0.35s ease;
        box-shadow: 0 18px 45px var(--cr7-glow, rgba(239, 68, 68, 0.45));
        border-radius: 16px;
      }
      #cr7-counter {
        margin-left: 8px;
        font-size: 0.85em;
        opacity: 0.8;
        font-weight: 700;
      }
    `;
    document.head.appendChild(style);
  };

  const renderShortsGrid = (filter = "all") => {
    const gridEl = document.getElementById("video-grid");
    if (!gridEl) return;

    let bar = document.getElementById("prime7-filter-bar");
    if (!bar && gridEl.parentElement) {
      bar = document.createElement("div");
      bar.id = "prime7-filter-bar";
      const filters = [
        { id: "all", label: `All Shorts (${prime7Shorts.length})` },
        { id: "new", label: "New 4 Shorts" },
        { id: "classic", label: "First 3 Shorts" }
      ];
      filters.forEach((f) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `prime7-filter-btn${f.id === filter ? " active" : ""}`;
        btn.dataset.filter = f.id;
        btn.textContent = f.label;
        btn.addEventListener("click", () => {
          bar.querySelectorAll(".prime7-filter-btn").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          renderShortsGrid(f.id);
        });
        bar.appendChild(btn);
      });
      gridEl.parentElement.insertBefore(bar, gridEl);
    }

    const items = filter === "all" ? prime7Shorts : prime7Shorts.filter((v) => v.tag === filter);
    gridEl.innerHTML = items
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
          <span class="prime7-badge">${vid.tag === "new" ? "New Drop" : "Prime Edit"}</span>
          <h3>${vid.title}</h3>
          <p>${vid.note}</p>
        </div>
      </article>
    `
      )
      .join("");
  };

  const initScrollUi = () => {
    const progress = document.createElement("div");
    progress.id = "prime7-progress";
    document.body.appendChild(progress);

    const topBtn = document.createElement("button");
    topBtn.id = "prime7-top-btn";
    topBtn.type = "button";
    topBtn.textContent = "↑ Top";
    topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    document.body.appendChild(topBtn);

    const updateScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100)) : 0;
      progress.style.width = `${ratio}%`;
      topBtn.classList.toggle("visible", window.scrollY > 300);
    };

    window.addEventListener("scroll", updateScroll, { passive: true });
    updateScroll();
  };

  const initCr7Carousel = () => {
    const track = document.getElementById("cr7-track");
    const titleEl = document.getElementById("cr7-slide-title");
    const stageEl = document.getElementById("cr7-stage");
    const prevBtn = document.getElementById("cr7-prev");
    const nextBtn = document.getElementById("cr7-next");
    if (!track || !stageEl || !prevBtn || !nextBtn) return;

    let current = 0;
    let timer = null;

    const counterEl = document.createElement("span");
    counterEl.id = "cr7-counter";
    if (titleEl && titleEl.parentElement) {
      titleEl.parentElement.appendChild(counterEl);
    }

    const renderSlides = () => {
      const total = cr7Slides.length;
      track.innerHTML = "";

      cr7Slides.forEach((slide, idx) => {
        const img = document.createElement("img");
        img.onerror = () => img.classList.add("hidden");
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
      counterEl.textContent = `(${current + 1}/${total})`;
      stageEl.style.setProperty("--cr7-glow", active.glow);
      stageEl.style.setProperty("--cr7-accent", active.accent);
    };

    const stopTimer = () => {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    };

    const startTimer = () => {
      stopTimer();
      timer = window.setInterval(() => {
        current = (current + 1) % cr7Slides.length;
        renderSlides();
      }, 4500);
    };

    prevBtn.addEventListener("click", () => {
      current = (current - 1 + cr7Slides.length) % cr7Slides.length;
      renderSlides();
      startTimer();
    });

    nextBtn.addEventListener("click", () => {
      current = (current + 1) % cr7Slides.length;
      renderSlides();
      startTimer();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") {
        current = (current - 1 + cr7Slides.length) % cr7Slides.length;
        renderSlides();
        startTimer();
      } else if (e.key === "ArrowRight") {
        current = (current + 1) % cr7Slides.length;
        renderSlides();
        startTimer();
      }
    });

    stageEl.addEventListener("mousemove", (e) => {
      const rect = stageEl.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      stageEl.style.transform = `perspective(950px) rotateY(${(x * 7).toFixed(2)}deg) rotateX(${(-y * 7).toFixed(2)}deg)`;
    });

    stageEl.addEventListener("mouseleave", () => {
      stageEl.style.transform = "";
      startTimer();
    });

    stageEl.addEventListener("mouseenter", stopTimer);

    renderSlides();
    startTimer();
  };

  injectHighFiStyles();
  initScrollUi();
  renderShortsGrid("all");
  initCr7Carousel();
})();
