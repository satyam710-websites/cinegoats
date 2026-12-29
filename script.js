/* =====================================================
   MTF — edit these to update the site
   ===================================================== */
const CONFIG = {
  email: "your-email@example.com",                    // TODO: your contact email
  instagram: "https://www.instagram.com/morethanfilmsmtf?evlk=MXBweWRwb3FuNHB6Yw==",            // TODO: your Instagram profile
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

// On-set photos, in wall order. Every row is 2 landscape + 1 portrait ("tall"),
// so keep that mix when swapping photos and the rows stay flush.
// "wide" = the one that fills the full width on phones (must be first or last in its row).
const PHOTOS = [
  { n: 9, tall: true, alt: "Crew and camera on a stony riverbed at sunset, mountains behind" },
  { n: 3, alt: "Green screen setup inside a black studio" },
  { n: 10, wide: true, alt: "Warm window light falling across a studio set" },

  { n: 6, wide: true, alt: "Crew under a blue key light in a period room" },
  { n: 15, tall: true, alt: "Stage draped in red cloth with a drum kit and camera" },
  { n: 5, alt: "Two-person interview lit with softboxes" },

  { n: 8, wide: true, alt: "Lighting a painted backdrop in an old indoor court, seen from above" },
  { n: 1, alt: "Crew working on a riverbed below a forested hill" },
  { n: 14, tall: true, alt: "Night shoot by a pool under a clouded moon" },

  { n: 11, tall: true, alt: "Camera operator framing a bedroom scene" },
  { n: 13, alt: "Cast and crew packed around a leather sofa" },
  { n: 2, wide: true, alt: "Boom operator and crew filming in a sunlit living room" },

  { n: 4, alt: "Crew around a pool with palm trees at dusk" },
  { n: 16, tall: true, alt: "Jeep and crew in a green clearing at the edge of a forest" },
  { n: 12, wide: true, alt: "Setting up inside a large green warehouse" },
].map((p) => ({ ...p, src: `assets/${p.n}.jpeg` }));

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
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
};
menuBtn.addEventListener("click", () => setMenu(!document.body.classList.contains("menu-open")));
document.querySelectorAll(".menu a").forEach((a) => a.addEventListener("click", () => setMenu(false)));

/* ---------- portfolio grid ---------- */
// Not every video has the HD thumbnail. YouTube answers with a 120px grey placeholder
// that still counts as "loaded", so check the size and step down until a real one arrives.
const THUMBS = ["maxresdefault", "sddefault", "hqdefault"];
const ytThumb = (id, size = 0) => `https://i.ytimg.com/vi/${id}/${THUMBS[size]}.jpg`;
function thumbFallback(img, id) {
  let size = 0;
  const next = () => { if (++size < THUMBS.length) img.src = ytThumb(id, size); };
  img.addEventListener("error", next);
  img.addEventListener("load", () => { if (img.naturalWidth <= 120) next(); });
}
const grid = document.getElementById("grid");

VIDEOS.forEach((v, i) => {
  const card = document.createElement("article");
  card.className = "card reveal";
  const media =
    v.type === "yt"
      ? `<img src="${ytThumb(v.id)}" alt="${v.title}" loading="lazy">`
      : `<div class="ig-thumb"><div><b>WATCH<br>THE REEL</b><small>ON INSTAGRAM</small></div></div>`;
  card.innerHTML = `
    <div class="thumb">
      ${media}
      <span class="tag">${String(i + 1).padStart(2, "0")}</span>
      <span class="play"></span>
    </div>
    <h3>${v.title}</h3>
    <p>${v.by}</p>`;
  if (v.type === "yt") thumbFallback(card.querySelector("img"), v.id);
  card.tabIndex = 0;
  card.setAttribute("role", "button");
  card.setAttribute("aria-label", `Play ${v.title}`);
  card.addEventListener("click", () => openVideo(v));
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openVideo(v); }
  });
  grid.appendChild(card);
});

/* ---------- on-set photo wall ---------- */
const wall = document.getElementById("wall");
PHOTOS.forEach((p, i) => {
  const btn = document.createElement("button");
  btn.className = "shot reveal" + (p.tall ? " tall" : "") + (p.wide ? " wide" : "");
  btn.setAttribute("aria-label", `View photo: ${p.alt}`);
  btn.innerHTML = `<img src="${p.src}" alt="${p.alt}" loading="lazy">`;
  btn.addEventListener("click", () => openPhoto(i));
  wall.appendChild(btn);
});
// the big philosophy photo joins the same viewer as the last slide
const whoImg = document.getElementById("whoImg");
const whoPhoto = whoImg.querySelector("img");
const SLIDES = [...PHOTOS, { src: whoPhoto.getAttribute("src"), alt: whoPhoto.alt }];
whoImg.addEventListener("click", () => openPhoto(SLIDES.length - 1));

/* ---------- modal: videos and photos ---------- */
const modal = document.getElementById("modal");
const frame = document.getElementById("modalFrame");
const countLabel = document.getElementById("modalCount");
const closeBtn = document.getElementById("modalClose");
let slide = -1;          // index of the open photo, -1 when a video is showing
let returnFocus = null;  // what to focus again after closing
let clearTimer;

function showModal() {
  clearTimeout(clearTimer);
  if (!modal.classList.contains("open")) returnFocus = document.activeElement;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.documentElement.classList.add("locked");
  closeBtn.focus({ preventScroll: true });
}
function openVideo(v) {
  const src =
    v.type === "yt"
      ? `https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0`
      : `https://www.instagram.com/reel/${v.id}/embed`;
  slide = -1;
  modal.classList.remove("photos");
  frame.className = "modal-frame" + (v.type === "ig" ? " vertical" : "");
  frame.innerHTML = `<iframe src="${src}" title="${v.title}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
  showModal();
}
function openPhoto(i) {
  slide = (i + SLIDES.length) % SLIDES.length;
  const p = SLIDES[slide];
  modal.classList.add("photos");
  frame.className = "modal-frame photo";
  frame.innerHTML = `<img src="${p.src}" alt="${p.alt}">`;
  countLabel.textContent = `${String(slide + 1).padStart(2, "0")} / ${SLIDES.length}`;
  showModal();
}
function closeModal() {
  if (!modal.classList.contains("open")) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.documentElement.classList.remove("locked");
  clearTimer = setTimeout(() => (frame.innerHTML = ""), 350);
  if (returnFocus) returnFocus.focus({ preventScroll: true });
}
closeBtn.addEventListener("click", closeModal);
document.getElementById("prevPhoto").addEventListener("click", () => openPhoto(slide - 1));
document.getElementById("nextPhoto").addEventListener("click", () => openPhoto(slide + 1));
modal.addEventListener("click", (e) => e.target === modal && closeModal());
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") { closeModal(); setMenu(false); }
  if (slide < 0 || !modal.classList.contains("open")) return;
  if (e.key === "ArrowLeft") openPhoto(slide - 1);
  if (e.key === "ArrowRight") openPhoto(slide + 1);
});
// swipe between photos on phones
let touchX = null;
modal.addEventListener("touchstart", (e) => { touchX = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
modal.addEventListener("touchend", (e) => {
  if (touchX === null || slide < 0) return;
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 50) openPhoto(slide + (dx < 0 ? 1 : -1));
  touchX = null;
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
quote.querySelectorAll("p").forEach((line) => {
  line.innerHTML = line.textContent.trim().split(/\s+/).map((w) => `<span class="w">${w}</span>`).join(" ");
});
const words = [...quote.querySelectorAll(".w")];

/* ---------- floating images in the voice section ---------- */
const floaters = document.getElementById("floaters");
const FLOAT = [
  // [photo number, left %, start top %, width vw, speed]
  [3, 3, 75, 22, 1.2], [15, 76, 60, 17, 0.9], [8, 36, 110, 18, 1.5],
  [6, 74, 130, 22, 1.1], [14, 4, 150, 16, 1.3], [10, 54, 175, 18, 1.6],
];
const floatEls = FLOAT.map(([n, left, top, w, speed]) => {
  const img = document.createElement("img");
  const photo = PHOTOS.find((p) => p.n === n);
  img.src = photo.src;
  img.alt = "";
  img.style.left = left + "%";
  img.style.top = top + "%";
  img.style.width = `clamp(120px, ${w}vw, 360px)`;
  img.style.aspectRatio = photo.tall ? "3 / 4" : "4 / 3";
  floaters.appendChild(img);
  return { img, speed };
});

/* ---------- scroll-driven effects ---------- */
const heroImg = document.querySelector(".hero-cover img");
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
