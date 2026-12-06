const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

const prime7Shorts = [
  { title: "Ronaldo Short #1", note: "Prime 7 Karotra Official Edit", videoId: "THmL4WK8Igk" },
  { title: "Ronaldo Short #2", note: "Prime 7 Karotra Official Edit", videoId: "UYHXhve0c_o" },
  { title: "Ronaldo Short #3", note: "Prime 7 Karotra Official Edit", videoId: "gOJrpcNSicw" }
];

const gridEl = document.getElementById("video-grid");
if (gridEl) {
  gridEl.innerHTML = prime7Shorts.map((vid) => `
    <article class="card">
      <div class="card-short-wrap">
        <iframe
          src="https://www.youtube.com/embed/${vid.videoId}"
          title="${vid.title}"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen
        ></iframe>
      </div>
      <div class="card-body">
        <h3>${vid.title}</h3>
        <p>${vid.note}</p>
      </div>
    </article>
  `).join("");
}

(() => {
  const track = document.getElementById("cr7-track");
  const titleEl = document.getElementById("cr7-slide-title");
  const stageEl = document.getElementById("cr7-stage");
  const prevBtn = document.getElementById("cr7-prev");
  const nextBtn = document.getElementById("cr7-next");
  if (!track || !stageEl || !prevBtn || !nextBtn) return;

  const cr7Slides = [
    { title: "CR7 Moment #1", src: "./images (5).jpeg", glow: "rgba(239, 68, 68, 0.65)", accent: "#ef4444" },
    { title: "CR7 Moment #2", src: "./images (6).jpeg", glow: "rgba(59, 130, 246, 0.65)", accent: "#3b82f6" },
    { title: "CR7 Moment #3", src: "./images (7).jpeg", glow: "rgba(234, 179, 8, 0.65)", accent: "#eab308" },
    { title: "CR7 Moment #4", src: "./images (8).jpeg", glow: "rgba(16, 185, 129, 0.65)", accent: "#10b981" },
    { title: "CR7 Moment #5", src: "./images (9).jpeg", glow: "rgba(168, 85, 247, 0.65)", accent: "#a855f7" },
    { title: "CR7 Moment #6", src: "./images (10).jpeg", glow: "rgba(249, 115, 22, 0.65)", accent: "#f97316" },
    { title: "CR7 Goal Celebration", src: "./pngtree-cristiano-ronaldo-football-player-celebrating-goal-illustration-png-image_13305749.png", glow: "rgba(249, 115, 22, 0.65)", accent: "#f97316" }
  ];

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
})();
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

const prime7Shorts = [
  { title: "Ronaldo Short #1", note: "Prime 7 Karotra Official Edit", videoId: "THmL4WK8Igk" },
  { title: "Ronaldo Short #2", note: "Prime 7 Karotra Official Edit", videoId: "UYHXhve0c_o" },
  { title: "Ronaldo Short #3", note: "Prime 7 Karotra Official Edit", videoId: "gOJrpcNSicw" }
];

const gridEl = document.getElementById("video-grid");
if (gridEl) {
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

// Scroll Progress Bar + Back to Top Button (no HTML edits required)
(() => {
  const bar = document.createElement("div");
  bar.id = "prime-scroll-progress";
  Object.assign(bar.style, {
    position: "fixed",
    top: "0",
    left: "0",
    height: "3px",
    width: "0%",
    zIndex: "9999",
    background: "linear-gradient(90deg, #ef4444, #f97316, #3b82f6)",
    transition: "width 0.1s linear",
    pointerEvents: "none"
  });
  document.body.appendChild(bar);

  const topBtn = document.createElement("button");
  topBtn.type = "button";
  topBtn.textContent = "↑ Top";
  topBtn.setAttribute("aria-label", "Scroll to top");
  Object.assign(topBtn.style, {
    position: "fixed",
    right: "18px",
    bottom: "18px",
    zIndex: "9998",
    padding: "8px 14px",
    borderRadius: "999px",
    border: "1px solid rgba(255,255,255,0.2)",
    background: "rgba(15, 23, 42, 0.88)",
    color: "#ffffff",
    fontSize: "13px",
    fontWeight: "600",
    cursor: "pointer",
    opacity: "0",
    transform: "translateY(10px)",
    transition: "opacity 0.25s ease, transform 0.25s ease",
    pointerEvents: "none",
    backdropFilter: "blur(8px)"
  });
  document.body.appendChild(topBtn);

  topBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  window.addEventListener(
    "scroll",
    () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
      bar.style.width = `${pct}%`;

      const show = window.scrollY > 320;
      topBtn.style.opacity = show ? "1" : "0";
      topBtn.style.transform = show ? "translateY(0)" : "translateY(10px)";
      topBtn.style.pointerEvents: show ? "auto" : "none";
    },
    { passive: true }
  );
})();

// CR7 Pedestal Carousel with Keyboard, Autoplay & 3D Tilt
(() => {
  const track = document.getElementById("cr7-track");
  const titleEl = document.getElementById("cr7-slide-title");
  const stageEl = document.getElementById("cr7-stage");
  const prevBtn = document.getElementById("cr7-prev");
  const nextBtn = document.getElementById("cr7-next");
  if (!track || !stageEl || !prevBtn || !nextBtn) return;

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

  let current = 0;
  let timer = null;

  const counterEl = document.createElement("span");
  counterEl.id = "cr7-slide-counter";
  Object.assign(counterEl.style, {
    marginLeft: "8px",
    fontSize: "0.85em",
    opacity: "0.75",
    fontWeight: "600"
  });
  if (titleEl && titleEl.parentElement) {
    titleEl.parentElement.appendChild(counterEl);
  }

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
    counterEl.textContent = `(${current + 1}/${total})`;
    stageEl.style.setProperty("--cr7-glow", active.glow);
    stageEl.style.setProperty("--cr7-accent", active.accent);
  }

  function goPrev() {
    current = (current - 1 + cr7Slides.length) % cr7Slides.length;
    renderCr7Slides();
  }

  function goNext() {
    current = (current + 1) % cr7Slides.length;
    renderCr7Slides();
  }

  function startAutoplay() {
    stopAutoplay();
    timer = window.setInterval(goNext, 4500);
  }

  function stopAutoplay() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  prevBtn.addEventListener("click", () => {
    goPrev();
    startAutoplay();
  });

  nextBtn.addEventListener("click", () => {
    goNext();
    startAutoplay();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") {
      goPrev();
      startAutoplay();
    } else if (e.key === "ArrowRight") {
      goNext();
      startAutoplay();
    }
  });

  stageEl.addEventListener("mousemove", (e) => {
    const rect = stageEl.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    stageEl.style.transform = `perspective(900px) rotateY(${(x * 8).toFixed(2)}deg) rotateX(${(-y * 8).toFixed(2)}deg)`;
  });

  stageEl.addEventListener("mouseleave", () => {
    stageEl.style.transform = "";
    startAutoplay();
  });

  stageEl.addEventListener("mouseenter", stopAutoplay);

  renderCr7Slides();
  startAutoplay();
})();const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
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

const gridEl = document.getElementById("video-grid");
if (gridEl) {
  gridEl.innerHTML = prime7Shorts.map((vid) => `
    <article class="card">
      <div class="card-short-wrap">
        <iframe
          src="https://www.youtube.com/embed/${vid.videoId}"
          title="${vid.title}"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen
        ></iframe>
      </div>
      <div class="card-body">
        <h3>${vid.title}</h3>
        <p>${vid.note}</p>
      </div>
    </article>
  `).join("");
}

(() => {
  const track = document.getElementById("cr7-track");
  const titleEl = document.getElementById("cr7-slide-title");
  const stageEl = document.getElementById("cr7-stage");
  const prevBtn = document.getElementById("cr7-prev");
  const nextBtn = document.getElementById("cr7-next");
  if (!track || !stageEl || !prevBtn || !nextBtn) return;

  const cr7Slides = [
    { title: "CR7 Moment #1", src: "./images (5).jpeg", glow: "rgba(239, 68, 68, 0.65)", accent: "#ef4444" },
    { title: "CR7 Moment #2", src: "./images (6).jpeg", glow: "rgba(59, 130, 246, 0.65)", accent: "#3b82f6" },
    { title: "CR7 Moment #3", src: "./images (7).jpeg", glow: "rgba(234, 179, 8, 0.65)", accent: "#eab308" },
    { title: "CR7 Moment #4", src: "./images (8).jpeg", glow: "rgba(16, 185, 129, 0.65)", accent: "#10b981" },
    { title: "CR7 Moment #5", src: "./images (9).jpeg", glow: "rgba(168, 85, 247, 0.65)", accent: "#a855f7" },
    { title: "CR7 Moment #6", src: "./images (10).jpeg", glow: "rgba(249, 115, 22, 0.65)", accent: "#f97316" },
    { title: "CR7 Goal Celebration", src: "./pngtree-cristiano-ronaldo-football-player-celebrating-goal-illustration-png-image_13305749.png", glow: "rgba(249, 115, 22, 0.65)", accent: "#f97316" }
  ];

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
})();
