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
