const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

const prime7Shorts = [
  { title: "Ronaldo Short #1", note: "Prime 7 Karotra Official Edit", videoId: "THmL4WK8Igk" },
  { title: "Ronaldo Short #2", note: "Prime 7 Karotra Official Edit", videoId: "UYHXhve0c_o" },
  { title: "Ronaldo Short #3", note: "Prime 7 Karotra Official Edit", videoId: "gOJtgCNSicw" }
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
