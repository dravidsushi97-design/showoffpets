/* Showoff Pets storefront
   - Catalog, filters, quick view, search, order list
   - Orders are sent to WhatsApp (the business takes enquiries on WhatsApp only)

   >>> SET YOUR WHATSAPP NUMBER HERE (country code + number, digits only, e.g. 919876543210) <<< */
const WHATSAPP_NUMBER = "910000000000";
const WA_IS_PLACEHOLDER = /^910+$/.test(WHATSAPP_NUMBER);

/* Products and prices below are PLACEHOLDERS. Replace them with real stock and pricing. */
const PRODUCTS = [
  { id: "p1", name: "Kohaku Koi", cat: "koi", art: "kohaku", bg: "linear-gradient(160deg,#C9F3EE,#7FD3DA)", badge: "Imported", sub: "Classic red-on-white koi",
    variants: [["3–4 in", 650], ["4–5 in", 1200], ["6–8 in", 2800]],
    desc: "The most iconic koi variety: a snow-white body with bold red markings. Hardy, friendly and a centrepiece for any pond.",
    specs: { "Best for": "Ponds", "Adult size": "Up to 24 in", "Temperament": "Peaceful", "Care level": "Moderate" } },
  { id: "p2", name: "Showa Koi", cat: "koi", art: "showa", bg: "linear-gradient(160deg,#D8EFFF,#8CC3E8)", badge: "Imported", sub: "Black, red and white tri-colour",
    variants: [["4–5 in", 1500], ["6–8 in", 3400]],
    desc: "A striking tri-colour koi with a black base, red and white patterns. Colours deepen beautifully as they grow.",
    specs: { "Best for": "Ponds", "Adult size": "Up to 24 in", "Temperament": "Peaceful", "Care level": "Moderate" } },
  { id: "p3", name: "Yamabuki Ogon Koi", cat: "koi", art: "ogon", bg: "linear-gradient(160deg,#D6F5E6,#86D1B0)", badge: "New", sub: "Metallic solid gold",
    variants: [["4–5 in", 1100], ["6–8 in", 2600]],
    desc: "A shimmering, metallic gold koi that catches the light from every angle. Often the friendliest fish in the pond.",
    specs: { "Best for": "Ponds", "Adult size": "Up to 24 in", "Temperament": "Very friendly", "Care level": "Easy" } },
  { id: "p4", name: "Red Turquoise Discus", cat: "exotic", art: "discus", bg: "linear-gradient(160deg,#FFE4D6,#F7B79A)", badge: "Imported", sub: "The king of the aquarium",
    variants: [["3 in", 1400], ["4 in", 2200]],
    desc: "Vivid red with electric turquoise striping. Best kept in groups in a warm, well-planted aquarium.",
    specs: { "Best for": "Planted aquarium", "Adult size": "6 in", "Temperament": "Peaceful, shy", "Care level": "Advanced" } },
  { id: "p5", name: "Silver Arowana", cat: "exotic", art: "arowana", bg: "linear-gradient(160deg,#DDE8F2,#9DB6CC)", badge: "Imported", sub: "Sleek, prehistoric predator",
    variants: [["4–6 in", 2500]],
    desc: "A long, shimmering silver fish that cruises near the surface. Needs a large tank with a tight-fitting lid.",
    specs: { "Best for": "Large aquarium", "Adult size": "Up to 36 in", "Temperament": "Predatory", "Care level": "Advanced" } },
  { id: "p6", name: "Flowerhorn", cat: "exotic", art: "flowerhorn", bg: "linear-gradient(160deg,#FFE0EA,#F2A3BE)", badge: "Popular", sub: "Bold colour, big personality",
    variants: [["3 in", 1800], ["5 in", 3500]],
    desc: "Famous for its head hump (kok), vibrant colour and interactive nature. Best kept as a solo showpiece.",
    specs: { "Best for": "Solo aquarium", "Adult size": "12 in", "Temperament": "Territorial", "Care level": "Moderate" } },
  { id: "p7", name: "Halfmoon Betta (male)", cat: "bred", art: "betta", bg: "linear-gradient(160deg,#E4E4FF,#ABABF2)", badge: "Bred in Chennai", sub: "Flowing 180° fins",
    variants: [["Adult male", 350]],
    desc: "A dazzling betta with a full half-moon tail. Easy to keep in a small heated, filtered aquarium.",
    specs: { "Best for": "Nano tank", "Adult size": "2.5 in", "Temperament": "Keep males alone", "Care level": "Easy" } },
  { id: "p8", name: "Tiger Oscar", cat: "bred", art: "oscar", bg: "linear-gradient(160deg,#FFEBD1,#F4C08A)", badge: "Bred in Chennai", sub: "Smart, interactive cichlid",
    variants: [["2–3 in", 450], ["4–5 in", 900]],
    desc: "Oscars recognise their owners and love to interact. Grows fast and needs a roomy tank.",
    specs: { "Best for": "Large aquarium", "Adult size": "12 in", "Temperament": "Semi-aggressive", "Care level": "Moderate" } },
  { id: "p9", name: "Red Cap Oranda", cat: "bred", art: "oranda", bg: "linear-gradient(160deg,#D8F4FF,#93D2EC)", badge: "Bred in Chennai", sub: "Fancy goldfish with a crown",
    variants: [["2–3 in", 300], ["4 in", 650]],
    desc: "A pearly-white fancy goldfish with a bright red head cap (wen) and flowing double tail.",
    specs: { "Best for": "Cool aquarium", "Adult size": "7 in", "Temperament": "Peaceful", "Care level": "Easy" } },
  { id: "p10", name: "Koi Growth Pellets", cat: "care", art: "pellets", bg: "linear-gradient(160deg,#FFF1D0,#F7D27A)", badge: "Popular", sub: "Floating pellets for colour & growth",
    variants: [["500 g", 520], ["1 kg", 950]],
    desc: "High-protein floating pellets that support healthy growth and vibrant colour in koi and goldfish.",
    specs: { "For": "Koi, goldfish", "Type": "Floating pellet", "Feed": "2–3 times daily", "Pack": "Resealable" } },
  { id: "p11", name: "Tropical Colour Flakes", cat: "care", art: "flakes", bg: "linear-gradient(160deg,#E2F7EC,#9ADDB8)", sub: "Daily food for tropical fish",
    variants: [["100 g", 320], ["250 g", 690]],
    desc: "Balanced daily flakes with colour enhancers for discus, bettas and community tropical fish.",
    specs: { "For": "Tropical fish", "Type": "Flake", "Feed": "Once or twice daily", "Pack": "Jar" } },
  { id: "p12", name: "Water Conditioner", cat: "care", art: "bottle", bg: "linear-gradient(160deg,#DDEFFF,#94C4F0)", sub: "Makes tap water safe instantly",
    variants: [["250 ml", 280], ["500 ml", 480]],
    desc: "Removes chlorine and chloramine and detoxifies heavy metals. Use with every water change.",
    specs: { "For": "Aquariums & ponds", "Dose": "See label", "Use": "Every water change", "Pack": "Bottle" } },
];

const CAT_LABEL = { koi: "Koi", exotic: "Exotic fish", bred: "Bred in Chennai", care: "Food & care" };
const inr = (n) => "₹" + n.toLocaleString("en-IN");
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const byId = (id) => PRODUCTS.find((p) => p.id === id);
const fromPrice = (p) => Math.min(...p.variants.map((v) => v[1]));

/* ---------- Fish illustrations (SVG) ---------- */
let svgUid = 0;
const SHAPES = {
  koi: {
    body: "M40 60 C62 30 125 28 172 56 C125 90 62 90 40 60Z",
    tail: "M46 60 L8 32 C17 50 17 70 8 88Z",
    fins: ["M88 38 C100 16 132 20 140 41Z", "M118 74 C124 92 104 98 98 84Z"],
    eye: [156, 54], whisker: true,
  },
  long: {
    body: "M26 60 C60 40 140 38 184 54 C152 78 60 82 26 60Z",
    tail: "M32 60 L4 40 C9 52 9 68 4 80Z",
    fins: ["M44 50 C56 34 82 38 84 52Z", "M44 70 C58 86 84 82 86 70Z", "M134 70 C138 82 124 86 118 76Z"],
    eye: [168, 52], whisker: true,
  },
  round: {
    body: "M48 60 C52 18 150 16 164 60 C150 104 52 102 48 60Z",
    tail: "M54 60 L24 40 C29 52 29 68 24 80Z",
    fins: ["M58 36 C88 2 140 6 158 44Z", "M58 84 C88 118 140 114 158 76Z"],
    eye: [146, 52],
  },
  hump: {
    body: "M44 62 C50 30 106 24 132 30 C142 14 172 18 174 44 C178 64 160 84 130 92 C90 102 50 94 44 62Z",
    tail: "M50 62 L14 38 C21 54 21 72 14 88Z",
    fins: ["M66 36 C84 16 116 18 124 32Z", "M66 88 C84 110 118 104 122 90Z"],
    eye: [158, 52],
  },
  betta: {
    body: "M62 60 C78 44 122 42 162 56 C122 76 78 76 62 60Z",
    tail: "M68 60 C30 0 -6 26 0 60 C-6 94 30 120 68 60Z",
    fins: ["M80 49 C76 14 112 14 122 46Z", "M76 70 C64 116 124 116 132 68Z"],
    eye: [150, 55],
  },
  oval: {
    body: "M42 60 C54 26 130 22 168 54 C134 92 56 96 42 60Z",
    tail: "M48 60 L14 36 C22 52 22 68 14 84Z",
    fins: ["M70 36 C90 14 130 20 138 38Z", "M70 84 C90 104 124 98 130 82Z"],
    eye: [154, 52],
  },
  fancy: {
    body: "M64 64 C62 30 138 28 152 60 C150 98 66 100 64 64Z",
    tail: "M68 62 C34 14 6 34 18 62 C6 90 34 112 68 66Z",
    fins: ["M86 36 C98 14 126 18 130 36Z", "M104 88 C110 102 94 104 90 94Z"],
    eye: [146, 60],
  },
};

const FISH = {
  kohaku: { shape: "koi", body: "#FFFDF8", fin: "rgba(255,255,255,.85)", patches: [["#E8331C", 92, 44, 22, 13], ["#E8331C", 128, 58, 16, 18], ["#E8331C", 64, 64, 12, 9]] },
  showa: { shape: "koi", body: "#1B1B22", fin: "rgba(40,40,48,.9)", patches: [["#E8331C", 100, 46, 24, 14], ["#FFFDF8", 132, 66, 18, 12], ["#E8331C", 66, 62, 14, 10], ["#FFFDF8", 80, 74, 14, 7]] },
  ogon: { shape: "koi", body: "#F4B51E", fin: "rgba(255,214,102,.9)", patches: [["#FFE07A", 110, 44, 40, 8]], shine: true },
  arowana: { shape: "long", body: "#D7E0E8", fin: "rgba(200,212,224,.95)", scales: true, patches: [["#F0C3A4", 150, 66, 18, 6]] },
  discus: { shape: "round", body: "#D9472A", fin: "rgba(217,71,42,.92)", stripes: "#2FC5C0" },
  flowerhorn: { shape: "hump", body: "#E2476E", fin: "rgba(226,71,110,.9)", spots: "#1C1C24", patches: [["#FF8A5B", 140, 34, 24, 14]] },
  betta: { shape: "betta", body: "#2B4CE0", fin: "rgba(110,60,240,.85)", patches: [["#4FB5FF", 118, 54, 30, 8]] },
  oscar: { shape: "oval", body: "#34352F", fin: "rgba(52,53,47,.95)", patches: [["#F07A1A", 86, 52, 12, 18], ["#F07A1A", 112, 46, 10, 14], ["#F07A1A", 66, 64, 10, 10], ["#F07A1A", 120, 70, 12, 7]], ocellus: true },
  oranda: { shape: "fancy", body: "#FFF6EE", fin: "rgba(255,240,228,.85)", wen: "#E8331C", patches: [["#FFB38A", 100, 78, 26, 8]] },
};

function fishSVG(key) {
  const f = FISH[key];
  if (!f) return "";
  const s = SHAPES[f.shape];
  const id = `c${++svgUid}`;
  const patches = (f.patches || []).map(([c, cx, cy, rx, ry]) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${c}" transform="rotate(-8 ${cx} ${cy})"/>`).join("");
  const stripes = f.stripes ? [30, 44, 58, 72, 86].map((y) => `<path d="M40 ${y} C70 ${y - 8} 100 ${y + 8} 130 ${y - 4} S 160 ${y + 4} 170 ${y}" stroke="${f.stripes}" stroke-width="3.5" fill="none" opacity=".9"/>`).join("") : "";
  const spots = f.spots ? [[70, 64, 3], [82, 59, 4.5], [95, 63, 3.5], [106, 56, 5], [119, 62, 4], [130, 57, 3], [90, 72, 2.5], [112, 70, 2.5]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f.spots}" opacity=".8"/>`).join("") : "";
  const scales = f.scales ? Array.from({ length: 7 }, (_, i) => `<path d="M${60 + i * 16} 46 q8 8 0 16 M${60 + i * 16} 62 q8 8 0 16" stroke="rgba(120,140,160,.45)" stroke-width="1.6" fill="none"/>`).join("") : "";
  const ocellus = f.ocellus ? `<circle cx="52" cy="58" r="6" fill="#F07A1A"/><circle cx="52" cy="58" r="2.6" fill="#1C1C24"/>` : "";
  const wen = f.wen ? `<g fill="${f.wen}"><circle cx="134" cy="38" r="9"/><circle cx="146" cy="40" r="8"/><circle cx="140" cy="31" r="7"/><circle cx="127" cy="44" r="6"/><circle cx="151" cy="48" r="6"/></g>` : "";
  const [ex, ey] = s.eye;
  return `<svg class="art" viewBox="-6 -6 196 132" aria-hidden="true">
    <defs><clipPath id="${id}"><path d="${s.body}"/></clipPath></defs>
    <path class="tail" d="${s.tail}" fill="${f.fin}"/>
    ${s.fins.map((d) => `<path d="${d}" fill="${f.fin}"/>`).join("")}
    <path d="${s.body}" fill="${f.body}"/>
    <g clip-path="url(#${id})">
      ${patches}${stripes}${spots}${scales}${ocellus}
      <ellipse cx="110" cy="36" rx="70" ry="14" fill="#fff" opacity="${f.shine ? 0.45 : 0.22}"/>
      <ellipse cx="105" cy="92" rx="80" ry="18" fill="#000" opacity=".12"/>
    </g>
    ${wen}
    <path d="${s.body}" fill="none" stroke="rgba(0,0,0,.12)" stroke-width="1.2"/>
    <circle cx="${ex}" cy="${ey}" r="5.2" fill="#fff"/><circle cx="${ex + 1}" cy="${ey}" r="3" fill="#111"/><circle cx="${ex + 2}" cy="${ey - 1.4}" r="1" fill="#fff"/>
    ${s.whisker ? `<path d="M${ex + 14} ${ey + 8} q6 6 2 12" stroke="${f.body === "#1B1B22" ? "#444" : "rgba(0,0,0,.25)"}" stroke-width="1.4" fill="none"/>` : ""}
  </svg>`;
}

const PRODUCT_ART = {
  pellets: `<svg class="art" viewBox="0 0 120 160" aria-hidden="true"><path d="M22 28 h76 l8 118 a8 8 0 0 1-8 8 H22 a8 8 0 0 1-8-8Z" fill="#0A4D68"/><rect x="18" y="14" width="84" height="18" rx="4" fill="#083B50"/><rect x="26" y="20" width="68" height="4" rx="2" fill="#0FA3A0"/><rect x="26" y="52" width="68" height="62" rx="10" fill="#FFB938"/><path d="M38 84c8-12 24-16 38-10 4 2 7 6 8 10-1 4-4 8-8 10-14 6-30 2-38-10Z" fill="#FF6A3D"/><path d="M39 84l-9-7c2 4 2 10 0 14Z" fill="#FF6A3D"/><circle cx="74" cy="82" r="2" fill="#fff"/><rect x="30" y="124" width="60" height="6" rx="3" fill="rgba(255,255,255,.5)"/><rect x="38" y="136" width="44" height="5" rx="2.5" fill="rgba(255,255,255,.3)"/></svg>`,
  flakes: `<svg class="art" viewBox="0 0 120 160" aria-hidden="true"><rect x="22" y="20" width="76" height="24" rx="6" fill="#FF6A3D"/><rect x="18" y="40" width="84" height="110" rx="14" fill="#E9F7F4" stroke="#0FA3A0" stroke-width="3"/><rect x="26" y="70" width="68" height="50" rx="8" fill="#0FA3A0"/><circle cx="40" cy="58" r="4" fill="#FFB938"/><circle cx="58" cy="54" r="3" fill="#FF6A3D"/><circle cx="76" cy="58" r="4" fill="#5EE6D0"/><circle cx="66" cy="132" r="3" fill="#FFB938"/><circle cx="46" cy="134" r="4" fill="#FF6A3D"/><text x="60" y="101" text-anchor="middle" font-family="Sora,sans-serif" font-weight="800" font-size="13" fill="#fff">FLAKES</text></svg>`,
  bottle: `<svg class="art" viewBox="0 0 120 160" aria-hidden="true"><rect x="46" y="8" width="28" height="22" rx="4" fill="#0B1B2B"/><path d="M40 30 h40 v10 c12 6 16 14 16 26 v76 a10 10 0 0 1-10 10 H34 a10 10 0 0 1-10-10 V66 c0-12 4-20 16-26Z" fill="#5EE6D0"/><rect x="30" y="72" width="60" height="58" rx="8" fill="#fff"/><path d="M60 82c8 10 12 16 12 22a12 12 0 0 1-24 0c0-6 4-12 12-22Z" fill="#0FA3A0"/><rect x="40" y="120" width="40" height="4" rx="2" fill="#0A4D68" opacity=".5"/></svg>`,
};

function artFor(p) {
  return PRODUCT_ART[p.art]
    ? `<div class="card__art card__art--product">${PRODUCT_ART[p.art]}</div>`
    : `<div class="card__art">${fishSVG(p.art)}</div>`;
}
function thumbFor(p) { return PRODUCT_ART[p.art] || fishSVG(p.art); }

// Fill static fish placeholders in the page
$$("[data-fish]").forEach((el) => (el.innerHTML = fishSVG(el.dataset.fish)));
$$("[data-product-art]").forEach((el) => (el.innerHTML = PRODUCT_ART[el.dataset.productArt]));

/* ---------- WhatsApp ---------- */
function waLink(msg) { return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`; }
function openWhatsApp(msg) {
  if (WA_IS_PLACEHOLDER) {
    console.info("[Showoff Pets] WhatsApp message preview:\n\n" + msg);
    toast("⚙️ Demo mode: set WHATSAPP_NUMBER in app.js to go live. Message preview is in the console.");
    return;
  }
  window.open(waLink(msg), "_blank", "noopener");
}
$$("[data-wa]").forEach((a) => {
  a.href = waLink(a.dataset.wa);
  a.addEventListener("click", (e) => { if (WA_IS_PLACEHOLDER) { e.preventDefault(); openWhatsApp(a.dataset.wa); } });
});

/* ---------- Storage ---------- */
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
};
let cart = store.get("sop_order", []).filter((l) => byId(l.id));
const wishlist = new Set(store.get("sop_wish2", []));

/* ---------- Product grid ---------- */
const grid = $("#products");
let currentFilter = "all";

function badgeClass(b) {
  return { "Bred in Chennai": "badge--bred", Imported: "badge--import", New: "badge--new" }[b] || "";
}

function cardHTML(p, i) {
  const multi = p.variants.length > 1;
  return `
  <article class="card" style="animation-delay:${i * 50}ms">
    <div class="card__media" style="--bg:${p.bg}">
      ${p.badge ? `<span class="badge ${badgeClass(p.badge)}">${p.badge}</span>` : ""}
      <button class="card__wish ${wishlist.has(p.id) ? "is-on" : ""}" data-wish="${p.id}" aria-label="Save ${p.name}">
        <svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/></svg>
      </button>
      <div class="card__bubbles" aria-hidden="true"><span></span><span></span><span></span></div>
      ${artFor(p)}
      <button class="card__quick" data-quick="${p.id}">Quick view</button>
    </div>
    <div class="card__body">
      <div class="card__meta"><span>${CAT_LABEL[p.cat]}</span><span>${p.variants.map((v) => v[0]).join(" · ")}</span></div>
      <h3 class="card__title"><a href="#" data-quick="${p.id}">${p.name}</a></h3>
      <p class="card__sub">${p.sub}</p>
      <div class="card__foot">
        <span class="price">${multi ? "<small>from</small>" : ""}${inr(fromPrice(p))}</span>
        <button class="add-btn" data-add="${p.id}">Add to order</button>
      </div>
    </div>
  </article>`;
}

function renderProducts() {
  const list = PRODUCTS.filter((p) => currentFilter === "all" || p.cat === currentFilter);
  grid.innerHTML = list.length ? list.map(cardHTML).join("") : `<p class="empty">Nothing here right now. Ask us on WhatsApp!</p>`;
}
function setFilter(f) {
  currentFilter = f;
  $$(".chip").forEach((c) => c.classList.toggle("is-active", c.dataset.filter === f));
  renderProducts();
}
$$(".chip").forEach((c) => c.addEventListener("click", () => setFilter(c.dataset.filter)));
$$("[data-filter-link]").forEach((a) => a.addEventListener("click", () => setFilter(a.dataset.filterLink)));

/* ---------- Order list ---------- */
function saveCart() { store.set("sop_order", cart); renderCart(); }

function addToCart(id, vIndex = 0) {
  const p = byId(id);
  if (!p) return;
  const [label, price] = p.variants[vIndex] || p.variants[0];
  const key = `${id}|${label}`;
  const line = cart.find((l) => l.key === key);
  line ? line.qty++ : cart.push({ key, id, variant: label, price, qty: 1 });
  saveCart();
  const badge = $("#cartCount");
  badge.classList.remove("bump"); void badge.offsetWidth; badge.classList.add("bump");
  toast(`🐟 ${p.name} (${label}) added. <a href="#" data-open-cart>View order</a>`);
}

function changeQty(key, d) {
  const line = cart.find((l) => l.key === key);
  if (!line) return;
  line.qty += d;
  if (line.qty <= 0) cart = cart.filter((l) => l.key !== key);
  saveCart();
}

function renderCart() {
  const count = cart.reduce((s, l) => s + l.qty, 0);
  const total = cart.reduce((s, l) => s + l.price * l.qty, 0);
  $("#cartCount").textContent = count;
  $("#cartHeadCount").textContent = count ? `(${count})` : "";
  $("#subtotal").textContent = inr(total);
  $("#checkoutBtn").disabled = !count;
  $("#cartItems").innerHTML = count
    ? cart.map((l) => {
        const p = byId(l.id);
        return `<div class="line">
          <div class="line__img" style="--bg:${p.bg}">${thumbFor(p)}</div>
          <div>
            <h4>${p.name}</h4><small>${l.variant} · ${inr(l.price)} each</small>
            <div class="qty"><button data-qty="-1" data-key="${l.key}" aria-label="Decrease">−</button><span>${l.qty}</span><button data-qty="1" data-key="${l.key}" aria-label="Increase">+</button></div>
          </div>
          <div class="line__right"><b>${inr(l.price * l.qty)}</b><br/><button class="line__remove" data-remove="${l.key}">Remove</button></div>
        </div>`;
      }).join("")
    : `<div class="cart-empty"><div>🐠</div><p>Your order list is empty.<br/>Find a fish worth showing off.</p><a href="#shop" class="btn btn--dark" data-close>Browse fish</a></div>`;
}

function orderMessage() {
  const lines = cart.map((l) => `• ${l.qty} × ${byId(l.id).name} (${l.variant}): ${inr(l.price * l.qty)}`);
  const total = cart.reduce((s, l) => s + l.price * l.qty, 0);
  return `Hi Showoff Pets! I'd like to order:\n\n${lines.join("\n")}\n\nEstimated total: ${inr(total)}\n\nPlease confirm availability, final price and delivery/pickup. Thank you!`;
}
$("#checkoutBtn").addEventListener("click", () => cart.length && openWhatsApp(orderMessage()));

/* ---------- Overlays ---------- */
const overlay = $("#overlay"), drawer = $("#cart"), modal = $("#modal"), search = $("#search");
function openCart() { drawer.classList.add("is-open"); overlay.classList.add("is-open"); drawer.setAttribute("aria-hidden", "false"); }
function closeAll() {
  [drawer, modal, search, overlay].forEach((el) => el.classList.remove("is-open"));
  [drawer, modal, search].forEach((el) => el.setAttribute("aria-hidden", "true"));
  $("#nav").classList.remove("is-open");
}

function openQuick(id) {
  const p = byId(id);
  let v = 0;
  const priceHTML = () => inr(p.variants[v][1]);
  $("#modalCard").innerHTML = `
    <button class="icon-btn modal__close" data-close aria-label="Close"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
    <div class="modal__media" style="--bg:${p.bg}">${artFor(p).replace('class="card__art', 'class="modal__art card__art')}</div>
    <div class="modal__info">
      <span class="eyebrow">${CAT_LABEL[p.cat]}${p.badge ? ` · ${p.badge}` : ""}</span>
      <h3>${p.name}</h3>
      <span class="price" id="qvPrice">${priceHTML()}</span>
      <p>${p.desc}</p>
      <div class="specs">${Object.entries(p.specs).map(([k, val]) => `<div><small>${k}</small>${val}</div>`).join("")}</div>
      <div class="opt-label">${p.cat === "care" ? "Pack size" : "Fish size"}</div>
      <div class="opts">${p.variants.map((x, i) => `<button class="opt ${i === 0 ? "is-active" : ""}" data-v="${i}">${x[0]}</button>`).join("")}</div>
      <button class="btn btn--primary btn--block btn--lg" style="margin-top:1.6rem" id="qvAdd">Add to order · ${priceHTML()}</button>
      <div class="modal__perks"><span>✅ Availability confirmed on WhatsApp before payment</span><span>📦 Packed in oxygenated bags</span><span>🧑‍🔬 Free care guidance from our team</span></div>
    </div>`;
  $(".opts", modal).addEventListener("click", (e) => {
    const b = e.target.closest(".opt"); if (!b) return;
    v = +b.dataset.v;
    $$(".opt", modal).forEach((o) => o.classList.toggle("is-active", o === b));
    $("#qvPrice").textContent = priceHTML();
    $("#qvAdd").textContent = `Add to order · ${priceHTML()}`;
  });
  $("#qvAdd").addEventListener("click", () => { addToCart(id, v); closeAll(); });
  modal.classList.add("is-open"); overlay.classList.add("is-open"); modal.setAttribute("aria-hidden", "false");
}

/* ---------- Search ---------- */
const searchInput = $("#searchInput");
function renderSearch(q) {
  const term = q.trim().toLowerCase();
  const hits = PRODUCTS.filter((p) => !term || [p.name, p.sub, CAT_LABEL[p.cat]].join(" ").toLowerCase().includes(term)).slice(0, 6);
  $("#searchResults").innerHTML = hits.length
    ? hits.map((p) => `<button data-quick="${p.id}"><span class="line__img" style="--bg:${p.bg}">${thumbFor(p)}</span><span><b>${p.name}</b><br/><small class="muted">${CAT_LABEL[p.cat]} · from ${inr(fromPrice(p))}</small></span></button>`).join("")
    : `<p class="muted" style="padding:10px">No matches. Ask us on WhatsApp, we may have it in stock.</p>`;
}
searchInput.addEventListener("input", (e) => renderSearch(e.target.value));

/* ---------- Click delegation ---------- */
document.addEventListener("click", (e) => {
  const t = e.target;
  const add = t.closest("[data-add]");
  if (add) {
    addToCart(add.dataset.add, +(add.dataset.variant || 0));
    if (add.classList.contains("add-btn")) {
      add.classList.add("is-added"); add.textContent = "Added ✓";
      setTimeout(() => { add.classList.remove("is-added"); add.textContent = "Add to order"; }, 1400);
    }
    return;
  }
  const quick = t.closest("[data-quick]");
  if (quick) { e.preventDefault(); closeAll(); openQuick(quick.dataset.quick); return; }
  if (t.closest("[data-open-cart]")) { e.preventDefault(); closeAll(); openCart(); return; }
  if (t.closest("[data-open-search]")) {
    search.classList.add("is-open"); search.setAttribute("aria-hidden", "false");
    renderSearch(""); setTimeout(() => searchInput.focus(), 50); return;
  }
  if (t.closest("[data-close]") || t === overlay || t === modal || t === search) { closeAll(); return; }
  const wish = t.closest("[data-wish]");
  if (wish) {
    const id = wish.dataset.wish;
    wishlist.has(id) ? wishlist.delete(id) : wishlist.add(id);
    wish.classList.toggle("is-on");
    store.set("sop_wish2", [...wishlist]);
    toast(wishlist.has(id) ? "💙 Saved to your wishlist" : "Removed from wishlist");
    return;
  }
  const qty = t.closest("[data-qty]");
  if (qty) { changeQty(qty.dataset.key, +qty.dataset.qty); return; }
  const rm = t.closest("[data-remove]");
  if (rm) { cart = cart.filter((l) => l.key !== rm.dataset.remove); saveCart(); }
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeAll();
  if (e.key === "k" && (e.metaKey || e.ctrlKey)) { e.preventDefault(); $("[data-open-search]").click(); }
});

/* ---------- Planner ---------- */
$("#planForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const d = new FormData(e.target);
  openWhatsApp(`Hi Showoff Pets! I'm planning a new setup:\n\n• Type: ${d.get("type")}\n• Size: ${d.get("size")}\n• Fish I like: ${d.get("fish")}\n\nCould you suggest a design, equipment and fish?`);
});

/* ---------- Toast ---------- */
let toastTimer;
function toast(html) {
  const el = $("#toast");
  el.innerHTML = html;
  el.classList.add("is-show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("is-show"), 3200);
}

/* ---------- Header & menu ---------- */
const header = $("#header");
const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 10);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();
$("#menuBtn").addEventListener("click", () => $("#nav").classList.toggle("is-open"));
$$("#nav a").forEach((a) => a.addEventListener("click", () => $("#nav").classList.remove("is-open")));

/* ---------- Scroll reveal ---------- */
const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } });
}, { threshold: 0.12 });
$$(".reveal").forEach((el, i) => { el.style.transitionDelay = `${(i % 4) * 80}ms`; io.observe(el); });

/* ---------- Hero parallax layers ---------- */
const stage = $("[data-parallax-root]");
if (stage && matchMedia("(hover: hover)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  stage.addEventListener("mousemove", (e) => {
    const r = stage.getBoundingClientRect();
    const x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
    $$("[data-depth]", stage).forEach((el) => (el.style.transform = `translate(${x * el.dataset.depth}px, ${y * el.dataset.depth}px)`));
  });
  stage.addEventListener("mouseleave", () => $$("[data-depth]", stage).forEach((el) => (el.style.transform = "")));
}

$("#year").textContent = new Date().getFullYear();
renderProducts();
renderCart();
