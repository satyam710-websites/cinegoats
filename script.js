/* =====================================================
   MTF — edit these to update the site
   ===================================================== */
const CONFIG = {
  email: "rishabhpandey2302@gmail.com",  // if emptied, "Get in touch" opens Instagram instead
  instagram: "https://www.instagram.com/morethanfilmsmtf",
  timezone: "Asia/Kolkata",
};

// type: "ig" marks an Instagram reel; everything else is a YouTube id.
// featured: shown on the home page as well as the portfolio page.
// kind: "music", "brand", or both.
const VIDEOS = [
  { id: "gzkkE-wQGSY", featured: true, kind: "music", title: "Enigma 2 Icon", by: "Ikka, Sez on the Beat" },
  { id: "i8GxFcE-1XE", featured: true, kind: "music", title: "Aabhaari Hoon", by: "Vichaar" },
  { id: "0SqNxWSdX94", featured: true, kind: "music", title: "Sab Set Hai", by: "Raga x Panther" },
  { id: "U7AdDdqJWUg", featured: true, kind: "music", title: "Marz", by: "Abir · T-Series" },
  { id: "ctJmboUzD9o", featured: true, kind: "music", title: "Mudda", by: "Yung Sammy ft. Seedhe Maut · Desi Trill" },
  { id: "yKy3Vzn8mek", featured: true, kind: "music", title: "Ghost", by: "Young Aytee x Ikka" },
  { id: "C8TqGcWpWok", featured: true, kind: "music", title: "Mr. Rambo", by: "Yung Sammy · Desi Trill" },
  { id: "g6jL-W_wUoE", featured: true, kind: "music", title: "Blow Up", by: "Vichaar" },
  { id: "H_mvN6jMvhQ", featured: true, kind: "music", title: "Kato", by: "Deepa Kaler" },
  { id: "wHB-ohWbs1k", featured: true, kind: "music", title: "Filam", by: "Raga x Siyaahi x izer x Akbr x Rakht" },
  { id: "zQUnZPSDm6c", featured: true, kind: "music", title: "Hua", by: "Jubin Nautiyal" },
  { id: "4h5TjHP_ZMs", featured: true, kind: "music", title: "Ben 10", by: "Flyboy S ft. Boyblanck" },

  { id: "BdQ7PKhbJ2M", kind: "music", title: "Dard-E-Dil", by: "Panther · Sony Music India" },
  { id: "NNwZnzrzj6E", kind: "music", title: "Road Rash", by: "Vichaar ft. Chauhan G" },
  { id: "Mji5cPEaqQA", kind: "music", title: "Bairiya", by: "Kushagra · UR Debut" },
  { id: "zORpq5D_FbI", featured: true, kind: "music brand", title: "India Leads The World", by: "UPES" },
  { id: "6XGPA8iGC9Y", kind: "music", title: "Desi Trill (Remix)", by: "DJ Lyan ft. Chip, Malkit Singh & Yung Sammy" },
  { id: "30QNzAMrenE", kind: "music", title: "Mehndi", by: "MEMBA x Tisoki x Yung Sammy" },
  { id: "8iT6Uo8XOIs", kind: "music", title: "Ambitions", by: "Tansen x Urban Poet" },
  { id: "1UFQA0_fzeY", kind: "music", title: "Heavy", by: "Yung Sammy ft. Boyblanck, BBB & Urban Poet" },
  { id: "ERFhtBHVZas", kind: "music", title: "Battak", by: "Flyboy S ft. Raga" },
  { id: "eCwQ_nS7ZS0", kind: "music", title: "G Class", by: "Yung Sammy ft. Urban Poet" },
  { id: "J5LXoaIlVas", kind: "music", title: "Diwali", by: "Aditya Bhardwaj" },
  { id: "MnFbC3hKp9E", kind: "music", title: "Don't Reckon", by: "Young Aytee" },
  { id: "NIHqBfGw3SU", kind: "music", title: "Lassi", by: "Ridi" },
  { id: "9IGWFpBpHWY", kind: "music", title: "Shor", by: "Vichaar x Sez on the Beat" },
  { id: "0QkD-KnDY58", kind: "music", title: "Laying Low", by: "Vichaar" },
  { id: "t3s51m5i0lw", kind: "music", title: "Homeh", by: "Sama · NorthWest Music" },
  { id: "lRmbJGeBECo", kind: "music", title: "War Ready", by: "Ra Zha" },
  { id: "udNYdM3EwSA", kind: "music", title: "Infamous", by: "Ra Zha" },
  { id: "vih5jaxj8FY", kind: "music", title: "Mila Tu", by: "Apoorvv · T-Series" },
  { id: "OzgWr19PQ-M", kind: "music", title: "Musafir", by: "Kaustav Mahapatra · T-Series" },
  { id: "wovJdbMKq-Q", kind: "music", title: "Tu Chahiye", by: "Abir · T-Series" },
  { id: "qJWysCaxZyo", kind: "music", title: "Shiv Kailasho Ke Vasi", by: "Jubin Nautiyal · T-Series" },
  { id: "UIiXTvd0sSI", kind: "music", title: "Chatkan", by: "Raga x Akbr x izer" },
  { id: "uz9AH1bzrOU", kind: "music", title: "Ishqa", by: "Parth Srivastava · T-Series" },
  { id: "98XRiWTTBrM", kind: "music", title: "Zaalma", by: "Deepa Kaler" },
  { id: "3e0L7EheGUw", kind: "music", title: "Mujhe Pyaar", by: "PHO x Lambo Drive x Mendus" },
  { id: "dzW5AXsQebo", kind: "music", title: "Tap Out", by: "PHO x Lambo Drive" },
  { id: "2Ci018ZZ8M4", kind: "music", title: "Humdum Mere", by: "Garvit-Priyansh · T-Series" },
  { id: "pIcaB6MsmdA", kind: "music", title: "Ek Naya Dil", by: "MYNK · T-Series" },
  { id: "Uk64WCqW6j4", kind: "brand", title: "Meet the Experts: Rahul Nainwal", by: "UPES" },
  { id: "xsVyxYHTes4", kind: "brand", title: "Meet the Experts: Phani Tetali", by: "UPES" },
  { id: "Ux4O7tTEP38", kind: "brand", title: "Meet the Experts: Dr. Ram Sharma", by: "UPES" },
  { id: "HfH15PbfD9Y", kind: "brand", title: "Meet the Experts: Dr. Padma Venkat", by: "UPES" },
  { id: "4We4eTX5kvs", kind: "brand", title: "Resilience and Leadership", by: "UPES" },
  { id: "TApgcyhLpkY", kind: "brand", title: "Mother's Day Film", by: "Homefoil" },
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
document.querySelectorAll("[data-instagram]").forEach((a) => (a.href = CONFIG.instagram));
document.querySelectorAll("[data-contact]").forEach((a) => {
  if (CONFIG.email) { a.href = `mailto:${CONFIG.email}`; return; }
  a.href = CONFIG.instagram;
  a.target = "_blank";
  a.rel = "noopener";
});
document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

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

/* ---------- video grids ---------- */
// Not every video has the HD thumbnail. YouTube answers with a 120px grey placeholder
// that still counts as "loaded", so check the size and step down until a real one arrives.
const ytThumb = (id, name) => `https://i.ytimg.com/vi/${id}/${name}.jpg`;
function thumbFallback(img, id, names) {
  let size = 0;
  const next = () => { if (++size < names.length) img.src = ytThumb(id, names[size]); };
  img.addEventListener("error", next);
  img.addEventListener("load", () => { if (img.naturalWidth <= 120) next(); });
}
function videoCard(v, compact) {
  const names = compact ? ["sddefault", "hqdefault"] : ["maxresdefault", "sddefault", "hqdefault"];
  const card = document.createElement("article");
  card.className = "card reveal";
  card.dataset.kind = v.kind;
  const media =
    v.type === "ig"
      ? `<div class="ig-thumb">INSTAGRAM REEL</div>`
      : `<img src="${ytThumb(v.id, names[0])}" alt="" loading="lazy">`;
  card.innerHTML = `
    <div class="thumb">${media}<span class="play"></span></div>
    <h3>${v.title}</h3>
    <p>${v.by}</p>`;
  if (v.type !== "ig") thumbFallback(card.querySelector("img"), v.id, names);
  card.tabIndex = 0;
  card.setAttribute("role", "button");
  card.setAttribute("aria-label", `Play ${v.title}, ${v.by}`);
  card.addEventListener("click", () => openVideo(v));
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openVideo(v); }
  });
  return card;
}
document.querySelectorAll("[data-videos]").forEach((grid) => {
  const all = grid.dataset.videos === "all";
  VIDEOS.filter((v) => all || v.featured).forEach((v) => grid.appendChild(videoCard(v, all)));
});

/* ---------- portfolio filter ---------- */
const filters = document.getElementById("filters");
if (filters) {
  const buttons = [...filters.querySelectorAll("button")];
  buttons.forEach((b) => {
    const kind = b.dataset.kind;
    const count = VIDEOS.filter((v) => v.kind.includes(kind)).length;
    b.insertAdjacentHTML("beforeend", ` <sup>${count}</sup>`);
    b.addEventListener("click", () => {
      buttons.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      document.querySelectorAll(".compact .card").forEach((c) => { c.hidden = !c.dataset.kind.includes(kind); });
    });
  });
}

/* ---------- poster row: arrows and counter on phones ---------- */
const postersNav = document.getElementById("postersNav");
if (postersNav) {
  const row = document.querySelector(".posters");
  const cards = [...row.children];
  const [prev, next] = postersNav.querySelectorAll("button");
  const label = postersNav.querySelector("span");
  const middle = (el) => el.offsetLeft + el.offsetWidth / 2;
  const current = () => {
    const x = row.scrollLeft + middle(row);
    return cards.reduce((best, c, i) => (Math.abs(middle(c) - x) < Math.abs(middle(cards[best]) - x) ? i : best), 0);
  };
  // past either end it wraps round to the other
  const step = (d) => {
    const card = cards[(current() + d + cards.length) % cards.length];
    row.scrollTo({ left: middle(card) - middle(row), behavior: "smooth" });
  };
  prev.addEventListener("click", () => step(-1));
  next.addEventListener("click", () => step(1));
  row.addEventListener("scroll", () => { label.textContent = `${current() + 1} / ${cards.length}`; }, { passive: true });
}

/* ---------- photos: every .shot on the page opens in the viewer ---------- */
const shots = [...document.querySelectorAll(".shot")];
const SLIDES = shots.map((s) => {
  const img = s.querySelector("img");
  return { src: img.getAttribute("src"), alt: img.alt };
});
shots.forEach((s, i) => s.addEventListener("click", () => openPhoto(i)));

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
    v.type === "ig"
      ? `https://www.instagram.com/reel/${v.id}/embed`
      : `https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0`;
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

/* ---------- philosophy: scenes light up word by word, one at a time ---------- */
const stage = document.getElementById("stage");
const scenes = stage ? [...stage.querySelectorAll(".scene")].map((el) => {
  const p = el.querySelector("p");
  p.innerHTML = p.textContent.trim().split(/\s+/).map((w) => `<span class="w">${w}</span>`).join(" ");
  return { el, words: [...p.querySelectorAll(".w")] };
}) : [];

const FLOAT = [
  // [photo number, portrait?, left %, start top %, width vw, speed]
  [16, 0, 4, 70, 24, 1], [15, 1, 77, 110, 17, 0.9], [2, 0, 34, 165, 22, 1.15],
  [12, 1, 6, 205, 16, 0.95], [7, 0, 70, 235, 24, 1.05], [1, 1, 40, 300, 16, 1.1],
  [14, 0, 3, 325, 25, 1], [9, 1, 78, 345, 16, 1.05],
];
const floatEls = stage ? FLOAT.map(([n, tall, left, top, w, speed]) => {
  const img = document.createElement("img");
  img.src = `assets/${n}.jpeg`;
  img.alt = "";
  img.loading = "lazy";
  img.style.cssText = `left:${left}%;top:${top}%;width:clamp(120px,${w}vw,380px);aspect-ratio:${tall ? "3/4" : "4/3"}`;
  document.getElementById("floaters").appendChild(img);
  return { img, speed };
}) : [];

/* ---------- scroll-driven effects ---------- */
const coverImg = document.querySelector(".hero-cover img");
const clamp01 = (x) => Math.max(0, Math.min(1, x));

function onScroll() {
  const vh = innerHeight;

  // cover drifts slower than the page
  const cr = coverImg.parentElement.getBoundingClientRect();
  if (cr.bottom > 0 && cr.top < vh) {
    coverImg.style.transform = `translateY(${-7 * clamp01((vh - cr.top) / (vh + cr.height))}%)`;
  }

  // scenes
  const sr = stage.getBoundingClientRect();
  if (sr.bottom < 0 || sr.top > vh) return;
  const sp = clamp01(-sr.top / (sr.height - vh));
  scenes.forEach(({ el, words }, i) => {
    const t = sp * scenes.length - i;  // 0 → 1 while this scene is on
    const fadeIn = i === 0 ? 1 : clamp01(t / 0.14);
    const fadeOut = i === scenes.length - 1 ? 1 : clamp01((1 - t) / 0.12);
    el.style.opacity = Math.min(fadeIn, fadeOut);
    const lit = clamp01((t - 0.06) / 0.6) * (words.length + 1);
    words.forEach((w, k) => w.classList.toggle("on", k + 1 <= lit));
  });
  floatEls.forEach(({ img, speed }) => {
    img.style.transform = `translateY(${-sp * 400 * speed}vh)`;
  });
}
if (stage) {
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll);
  onScroll();
}
