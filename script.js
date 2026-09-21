/* =====================================================
   CINEGOATS — edit these to update the site
   ===================================================== */
const CONFIG = {
  email: "your-email@example.com",                    // TODO: your contact email
  instagram: "https://www.instagram.com/",            // TODO: your Instagram profile
  timezone: "Asia/Kolkata",
};

// type: "yt" (YouTube id) or "ig" (Instagram reel id)
const VIDEOS = [
  { type: "yt", id: "2MomCbsf2Rc", title: "Art Samajh Aata Nahi | IKKA | Sez on the Beat", by: "Ikka" },
  { type: "yt", id: "9IGWFpBpHWY", title: "Shor | Vichaar x Sez on the Beat", by: "Vichaar Music" },
  { type: "yt", id: "NS9C13SOfuk", title: "RATAN TATA | Flyboy S & Wamp", by: "Flyboy S" },
  { type: "yt", id: "t3s51m5i0lw", title: "HOMEH - SAMA | Official Video", by: "NorthWest Music" },
  { type: "yt", id: "1IJ3tD-Iils", title: "Young Aytee - 2026 Flow | Official Music Video", by: "Young Aytee" },
  { type: "yt", id: "e0F-du2hKC4", title: "SMKALC | Suno Mujhe Kahin Aur Le Chalo", by: "Sense - Mai Qala · Svatantra Records" },
  { type: "yt", id: "g6jL-W_wUoE", title: "BLOW UP | Vichaar", by: "Vichaar Music" },
  { type: "yt", id: "0QkD-KnDY58", title: "Laying Low | Vichaar", by: "Vichaar Music" },
  { type: "yt", id: "TApgcyhLpkY", title: "HOMEFOIL | Mother's Day Film", by: "Homefoil · Brand Film" },
  { type: "ig", id: "DRj68aTiTG-", title: "Jubin Nautiyal | Instagram Reel", by: "Jubin Nautiyal" },
];

/* ---------- clock ---------- */
const clockEl = document.getElementById("clock");
const fmt = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false, timeZone: CONFIG.timezone,
});
const tick = () => (clockEl.textContent = fmt.format(new Date()));
tick();
setInterval(tick, 1000);

/* ---------- links ---------- */
document.getElementById("mailLink").href = `mailto:${CONFIG.email}`;
document.getElementById("instaLink").href = CONFIG.instagram;
document.getElementById("year").textContent = new Date().getFullYear();

/* ---------- menu ---------- */
const menuBtn = document.getElementById("menuBtn");
const setMenu = (open) => {
  document.body.classList.toggle("menu-open", open);
  document.getElementById("menu").setAttribute("aria-hidden", String(!open));
};
menuBtn.addEventListener("click", () => setMenu(!document.body.classList.contains("menu-open")));
document.querySelectorAll(".menu a").forEach((a) => a.addEventListener("click", () => setMenu(false)));

/* ---------- portfolio grid ---------- */
const ytThumb = (id) => `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;
const grid = document.getElementById("grid");

VIDEOS.forEach((v, i) => {
  const card = document.createElement("article");
  card.className = "card reveal";
  const media =
    v.type === "yt"
      ? `<img src="${ytThumb(v.id)}" alt="${v.title}" loading="lazy"
           onerror="this.onerror=null;this.src='https://i.ytimg.com/vi/${v.id}/hqdefault.jpg'">`
      : `<div class="ig-thumb"><div><b>WATCH<br>THE REEL</b><small>ON INSTAGRAM</small></div></div>`;
  card.innerHTML = `
    <div class="thumb">
      ${media}
      <span class="tag">${String(i + 1).padStart(2, "0")}</span>
      <span class="play"></span>
    </div>
    <h3>${v.title}</h3>
    <p>${v.by}</p>`;
  card.addEventListener("click", () => openVideo(v));
  grid.appendChild(card);
});

/* ---------- modal ---------- */
const modal = document.getElementById("modal");
const frame = document.getElementById("modalFrame");
function openVideo(v) {
  const src =
    v.type === "yt"
      ? `https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0`
      : `https://www.instagram.com/reel/${v.id}/embed`;
  frame.className = "modal-frame" + (v.type === "ig" ? " vertical" : "");
  frame.innerHTML = `<iframe src="${src}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}
function closeVideo() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  setTimeout(() => (frame.innerHTML = ""), 350);
}
document.getElementById("modalClose").addEventListener("click", closeVideo);
modal.addEventListener("click", (e) => e.target === modal && closeVideo());
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") { closeVideo(); setMenu(false); }
});

/* ---------- reveal on scroll ---------- */
const io = new IntersectionObserver(
  (entries) => entries.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
  }),
  { threshold: 0.15 }
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

/* ---------- counters ---------- */
const countIO = new IntersectionObserver((entries) => entries.forEach((en) => {
  if (!en.isIntersecting) return;
  const el = en.target, to = +el.dataset.to, t0 = performance.now(), dur = 1600;
  const step = (t) => {
    const p = Math.min((t - t0) / dur, 1);
    el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
  countIO.unobserve(el);
}), { threshold: 0.6 });
document.querySelectorAll(".count").forEach((el) => countIO.observe(el));

/* ---------- quote: split into words ---------- */
const quote = document.getElementById("quote");
quote.innerHTML = quote.textContent.trim().split(/\s+/).map((w) => `<span class="w">${w}</span> `).join("");
const words = [...quote.querySelectorAll(".w")];

/* ---------- floating images in the voice section ---------- */
const floaters = document.getElementById("floaters");
const FLOAT = [
  // [video index, left %, start top %, width vw, speed]
  [0, 4, 70, 22, 1.2], [3, 72, 55, 18, 0.9], [1, 36, 95, 16, 1.5],
  [6, 78, 110, 20, 1.1], [4, 2, 130, 17, 1.3], [7, 58, 150, 15, 1.6],
];
const floatEls = FLOAT.map(([vi, left, top, w, speed]) => {
  const img = document.createElement("img");
  img.src = `https://i.ytimg.com/vi/${VIDEOS[vi].id}/hqdefault.jpg`;
  img.alt = "";
  img.style.left = left + "%";
  img.style.top = top + "%";
  img.style.width = `clamp(120px, ${w}vw, 360px)`;
  img.style.aspectRatio = "4 / 3";
  floaters.appendChild(img);
  return { img, speed };
});

/* ---------- scroll-driven effects ---------- */
const heroImg = document.querySelector(".hero-cover img");
const whoImg = document.querySelector(".who-img");
const stage = document.getElementById("voiceStage");
const clamp01 = (x) => Math.max(0, Math.min(1, x));

function onScroll() {
  const vh = innerHeight;

  // hero cover parallax
  const hr = heroImg.parentElement.getBoundingClientRect();
  if (hr.bottom > 0 && hr.top < vh) {
    const p = (vh - hr.top) / (vh + hr.height);
    heroImg.style.transform = `translateY(${-p * 13}%)`;
  }

  // "who" image un-crops as it enters
  const wr = whoImg.getBoundingClientRect();
  const wp = clamp01((vh - wr.top) / (vh * 0.9));
  const inset = 12 * (1 - wp);
  whoImg.style.clipPath = `inset(${inset}% ${inset}% round 28px)`;

  // quote words light up + floaters drift upward
  const sr = stage.getBoundingClientRect();
  const sp = clamp01(-sr.top / (sr.height - vh));
  const lit = sp * 1.15 * words.length;
  words.forEach((w, i) => {
    w.classList.toggle("on", i < lit - 2);
    w.classList.toggle("half", i >= lit - 2 && i < lit);
  });
  floatEls.forEach(({ img, speed }) => {
    img.style.transform = `translateY(${-sp * 190 * speed}vh)`;
  });
}
addEventListener("scroll", onScroll, { passive: true });
addEventListener("resize", onScroll);
onScroll();
