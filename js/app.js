/* =========================================================
   AERONORD — kopīgā loģika: valoda, izkārtojums, grozs, kartiņas
   ========================================================= */
(function () {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  /* ---------- Admin pārrakstījumi (tikai priekšskatījumam šajā pārlūkā) ---------- */
  try {
    const ov = JSON.parse(localStorage.getItem("an_admin") || "null");
    if (ov) {
      if (ov.tiers) CONFIG.markupTiers = ov.tiers.map(t => ({ upTo: t.upTo === null ? Infinity : t.upTo, pct: t.pct }));
      if (ov.minMarginPct != null) CONFIG.minMarginPct = ov.minMarginPct;
      if (ov.msrpCapFactor != null) CONFIG.msrpCapFactor = ov.msrpCapFactor;
      if (ov.costs) PRODUCTS.forEach(p => { if (ov.costs[p.id] != null) p.cost = ov.costs[p.id]; });
      if (ov.hidden) PRODUCTS.forEach(p => { p.hidden = !!ov.hidden[p.id]; });
    }
  } catch (e) {}

  /* ---------- i18n ---------- */
  let LANG = localStorage.getItem("an_lang") || "lv";
  const T = {
    lv: {
      shop: "Veikals", drones: "Droni", fpv: "FPV", enterprise: "Industriālie", agro: "Agro", accessories: "Aksesuāri", info: "Palīdzība",
      search: "Meklēt dronu…", cart: "Grozs", empty: "Grozs ir tukšs", checkout: "Noformēt pasūtījumu", subtotal: "Starpsumma",
      freeShipLeft: "Līdz bezmaksas piegādei vēl", freeShipOk: "Tev ir bezmaksas piegāde! 🎉", added: "Pievienots grozam", remove: "Noņemt",
      addToCart: "Pievienot grozam", requestQuote: "Pieprasīt piedāvājumu", from: "no", vatIncl: "ar PVN", vatExcl: "bez PVN",
      shipFrom: "Nosūta no", days: "d.", min: "min", km: "km", inStock: "Noliktavā ES",
      top1: "🚚 Bezmaksas piegāde no 99 €", top2: "🇪🇺 Visi droni no ES noliktavām — bez muitas", top3: "↩️ 14 dienu atgriešana", top4: "🛡️ Ražotāja garantija",
      viewAll: "Skatīt visus", continue: "Turpināt iepirkties", total: "Kopā", shipping: "Piegāde", free: "Bezmaksas",
      footAbout: "Moderns dronu veikals Baltijai. Droni no iesācēju līdz industriālajiem — piegāde no ES noliktavām 3–9 dienās.",
      fShop: "Veikals", fHelp: "Palīdzība", fCompany: "Uzņēmums", terms: "Lietošanas noteikumi", privacy: "Privātuma politika",
      shippingReturns: "Piegāde un atgriešana", rules: "Dronu likumi Latvijā", faq: "BUJ", b2b: "Biznesa klientiem", contact: "Kontakti"
    },
    en: {
      shop: "Shop", drones: "Drones", fpv: "FPV", enterprise: "Enterprise", agro: "Agri", accessories: "Accessories", info: "Help",
      search: "Search drones…", cart: "Cart", empty: "Your cart is empty", checkout: "Checkout", subtotal: "Subtotal",
      freeShipLeft: "Free shipping in", freeShipOk: "You've unlocked free shipping! 🎉", added: "Added to cart", remove: "Remove",
      addToCart: "Add to cart", requestQuote: "Request a quote", from: "from", vatIncl: "incl. VAT", vatExcl: "excl. VAT",
      shipFrom: "Ships from", days: "d", min: "min", km: "km", inStock: "In stock in EU",
      top1: "🚚 Free shipping over €99", top2: "🇪🇺 All drones ship from EU warehouses — no customs", top3: "↩️ 14-day returns", top4: "🛡️ Manufacturer warranty",
      viewAll: "View all", continue: "Continue shopping", total: "Total", shipping: "Shipping", free: "Free",
      footAbout: "A modern drone store for the Baltics. From beginner to enterprise — shipped from EU warehouses in 3–9 days.",
      fShop: "Shop", fHelp: "Help", fCompany: "Company", terms: "Terms of service", privacy: "Privacy policy",
      shippingReturns: "Shipping & returns", rules: "Drone rules in Latvia", faq: "FAQ", b2b: "For business", contact: "Contact"
    }
  };
  const t = k => (T[LANG] && T[LANG][k]) || T.lv[k] || k;
  const L = obj => (obj && (obj[LANG] || obj.lv)) || "";

  /* ---------- formatēšana ---------- */
  const fmt = v => new Intl.NumberFormat(LANG === "lv" ? "lv-LV" : "en-IE", { style: "currency", currency: "EUR", minimumFractionDigits: v % 1 ? 2 : 0 }).format(v);
  const FLAGS = { ES: "🇪🇸 Spānija", PL: "🇵🇱 Polija", CZ: "🇨🇿 Čehija", DE: "🇩🇪 Vācija", FR: "🇫🇷 Francija", LV: "🇱🇻 Latvija" };
  const FLAGS_EN = { ES: "🇪🇸 Spain", PL: "🇵🇱 Poland", CZ: "🇨🇿 Czechia", DE: "🇩🇪 Germany", FR: "🇫🇷 France", LV: "🇱🇻 Latvia" };
  const flag = c => (LANG === "lv" ? FLAGS : FLAGS_EN)[c] || c;
  const catOf = id => CATEGORIES.find(c => c.id === id);
  const imgOf = p => p.img || (catOf(p.cat) || {}).img;
  const price = p => priceFor(p).price;
  const byId = id => PRODUCTS.find(p => p.id === id);
  const visible = () => PRODUCTS.filter(p => !p.hidden);

  /* ---------- grozs ---------- */
  const Cart = {
    items: JSON.parse(localStorage.getItem("an_cart") || "[]"),
    save() { localStorage.setItem("an_cart", JSON.stringify(this.items)); renderCart(); },
    add(id, q = 1) {
      const p = byId(id); if (!p) return;
      if (p.quoteOnly) { location.href = "b2b.html?p=" + id; return; }
      const it = this.items.find(i => i.id === id);
      it ? it.q += q : this.items.push({ id, q });
      this.save(); toast("✓ " + t("added")); openCart();
      bump();
    },
    set(id, q) { const it = this.items.find(i => i.id === id); if (!it) return; it.q = Math.max(0, q); this.items = this.items.filter(i => i.q > 0); this.save(); },
    clear() { this.items = []; this.save(); },
    lines() { return this.items.map(i => ({ ...i, p: byId(i.id) })).filter(l => l.p); },
    count() { return this.items.reduce((a, i) => a + i.q, 0); },
    subtotal() { return this.lines().reduce((a, l) => a + price(l.p) * l.q, 0); }
  };

  /* ---------- ikonas ---------- */
  const I = {
    cart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 8H6"/><circle cx="10" cy="20" r="1.4"/><circle cx="17" cy="20" r="1.4"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M12 5v14M5 12h14"/></svg>',
    search: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    close: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    logo: '<svg viewBox="0 0 40 40" fill="none"><defs><linearGradient id="lg" x1="0" y1="0" x2="40" y2="40"><stop stop-color="#22d3ee"/><stop offset="1" stop-color="#8b5cf6"/></linearGradient></defs><rect x="1" y="1" width="38" height="38" rx="11" stroke="url(#lg)" stroke-width="2"/><path d="M12 12l16 16M28 12 12 28" stroke="url(#lg)" stroke-width="2.4" stroke-linecap="round"/><circle cx="12" cy="12" r="3.5" stroke="#22d3ee" stroke-width="1.6"/><circle cx="28" cy="12" r="3.5" stroke="#8b5cf6" stroke-width="1.6"/><circle cx="12" cy="28" r="3.5" stroke="#8b5cf6" stroke-width="1.6"/><circle cx="28" cy="28" r="3.5" stroke="#22d3ee" stroke-width="1.6"/><rect x="16.5" y="16.5" width="7" height="7" rx="2" fill="url(#lg)"/></svg>'
  };

  /* ---------- izkārtojums ---------- */
  function layout() {
    const page = document.body.dataset.page || "";
    const links = [
      ["shop.html", t("shop"), "shop"],
      ["shop.html?cat=mini", t("drones"), "mini"],
      ["shop.html?cat=fpv", t("fpv"), "fpv"],
      ["b2b.html", t("enterprise"), "b2b"],
      ["shop.html?cat=accessories", t("accessories"), "acc"],
      ["info.html", t("info"), "info"]
    ];
    const head = `
      <div class="topbar"><div class="container"><span>${t("top1")}</span><span>${t("top2")}</span><span>${t("top3")}</span><span>${t("top4")}</span></div></div>
      <header class="nav"><div class="container">
        <a href="index.html" class="logo">${I.logo}<span>${CONFIG.brand}</span></a>
        <nav class="nav-links" id="navLinks">${links.map(l => `<a href="${l[0]}" class="${page === l[2] ? "active" : ""}">${l[1]}</a>`).join("")}</nav>
        <div class="nav-right">
          <form class="search-mini" action="shop.html">${I.search}<input name="q" placeholder="${t("search")}" autocomplete="off"></form>
          <button class="icon-btn lang" id="langBtn" title="Language">${LANG === "lv" ? "EN" : "LV"}</button>
          <button class="icon-btn" id="cartBtn" aria-label="${t("cart")}">${I.cart}<span class="badge-count" id="cartCount" style="display:none">0</span></button>
          <button class="icon-btn burger" id="burger" aria-label="Menu">${I.menu}</button>
        </div>
      </div></header>`;
    const foot = `
      <footer><div class="container">
        <div class="foot-grid">
          <div><a href="index.html" class="logo">${I.logo}<span>${CONFIG.brand}</span></a><p style="margin-top:14px;max-width:340px">${t("footAbout")}</p>
            <div class="pay-icons"><span>VISA</span><span>Mastercard</span><span>Apple Pay</span><span>Google Pay</span><span>SEPA</span></div></div>
          <div><h5>${t("fShop")}</h5><ul>${CATEGORIES.map(c => `<li><a href="${c.b2b ? "b2b.html" : "shop.html?cat=" + c.id}">${L(c)}</a></li>`).join("")}</ul></div>
          <div><h5>${t("fHelp")}</h5><ul>
            <li><a href="info.html#piegade">${t("shippingReturns")}</a></li><li><a href="info.html#likumi">${t("rules")}</a></li>
            <li><a href="info.html#buj">${t("faq")}</a></li><li><a href="b2b.html">${t("b2b")}</a></li></ul></div>
          <div><h5>${t("fCompany")}</h5><ul>
            <li><a href="info.html#noteikumi">${t("terms")}</a></li><li><a href="info.html#privatums">${t("privacy")}</a></li>
            <li><a href="mailto:${CONFIG.company.email}">${CONFIG.company.email}</a></li><li><a href="tel:${CONFIG.company.phone.replace(/\s/g, "")}">${CONFIG.company.phone}</a></li></ul></div>
        </div>
        <div class="copy"><span>© ${new Date().getFullYear()} ${CONFIG.company.name} · Reģ. nr. ${CONFIG.company.regNo}</span><span>${CONFIG.company.address}</span></div>
      </div></footer>
      <div class="overlay" id="overlay"></div>
      <aside class="drawer" id="drawer" aria-label="${t("cart")}">
        <div class="drawer-head"><h3>${t("cart")}</h3><button class="icon-btn" id="closeCart">${I.close}</button></div>
        <div class="drawer-body" id="cartBody"></div>
        <div class="drawer-foot" id="cartFoot"></div>
      </aside>
      <div class="toast" id="toast"></div>`;
    document.body.insertAdjacentHTML("afterbegin", head);
    document.body.insertAdjacentHTML("beforeend", foot);

    $("#cartBtn").onclick = openCart;
    $("#closeCart").onclick = closeCart;
    $("#overlay").onclick = closeCart;
    $("#burger").onclick = () => $("#navLinks").classList.toggle("open");
    $("#langBtn").onclick = () => { localStorage.setItem("an_lang", LANG === "lv" ? "en" : "lv"); location.reload(); };
    document.documentElement.lang = LANG;
    applyI18n();
    renderCart();
  }

  // Statiskais teksts ar data-en="..." atribūtiem
  function applyI18n() {
    if (LANG === "lv") return;
    $$("[data-en]").forEach(el => { el.innerHTML = el.dataset.en; });
    $$("[data-en-ph]").forEach(el => { el.placeholder = el.dataset.enPh; });
  }

  function openCart() { $("#drawer").classList.add("on"); $("#overlay").classList.add("on"); }
  function closeCart() { $("#drawer").classList.remove("on"); $("#overlay").classList.remove("on"); }
  function bump() { const b = $("#cartBtn"); b.animate([{ transform: "scale(1)" }, { transform: "scale(1.2)" }, { transform: "scale(1)" }], { duration: 350 }); }

  function renderCart() {
    const body = $("#cartBody"); if (!body) return;
    const n = Cart.count(), c = $("#cartCount");
    c.textContent = n; c.style.display = n ? "grid" : "none";
    const lines = Cart.lines();
    if (!lines.length) {
      body.innerHTML = `<div class="empty"><div style="font-size:46px">🛸</div><p>${t("empty")}</p><a class="btn btn-sm" style="margin-top:16px" href="shop.html">${t("viewAll")}</a></div>`;
      $("#cartFoot").innerHTML = ""; return;
    }
    body.innerHTML = lines.map(l => `
      <div class="ci"><img src="${imgOf(l.p)}" referrerpolicy="no-referrer" onerror="this.onerror=null;this.src='${(catOf(l.p.cat)||{}).img}'" alt="">
        <div><h4>${l.p.name}</h4><div class="mut" style="font-size:13px">${fmt(price(l.p))}</div>
          <div class="qty"><button data-q="${l.id}" data-d="-1">−</button><span>${l.q}</span><button data-q="${l.id}" data-d="1">+</button></div></div>
        <div style="text-align:right"><b>${fmt(price(l.p) * l.q)}</b><br><button class="rm" data-rm="${l.id}">${t("remove")}</button></div>
      </div>`).join("");
    const sub = Cart.subtotal(), left = CONFIG.shipping.freeOver - sub;
    $("#cartFoot").innerHTML = `
      <div style="font-size:13px" class="mut">${left > 0 ? `${t("freeShipLeft")} <b style="color:var(--txt)">${fmt(left)}</b>` : t("freeShipOk")}</div>
      <div class="progress"><i style="width:${Math.min(100, sub / CONFIG.shipping.freeOver * 100)}%"></i></div>
      <div class="row"><span class="mut">${t("subtotal")} <small>(${t("vatIncl")})</small></span><span class="total">${fmt(sub)}</span></div>
      <a class="btn btn-pri btn-block" href="checkout.html">${t("checkout")} →</a>`;
    $$("[data-q]", body).forEach(b => b.onclick = () => { const it = Cart.items.find(i => i.id === b.dataset.q); Cart.set(b.dataset.q, it.q + +b.dataset.d); });
    $$("[data-rm]", body).forEach(b => b.onclick = () => Cart.set(b.dataset.rm, 0));
  }

  let tt;
  function toast(msg) { const el = $("#toast"); el.textContent = msg; el.classList.add("on"); clearTimeout(tt); tt = setTimeout(() => el.classList.remove("on"), 2200); }

  /* ---------- produkta kartiņa ---------- */
  function stars(r, n) { const f = Math.round(r); return `<span class="stars">${"★".repeat(f)}${"☆".repeat(5 - f)}<em>${r.toFixed(1)} (${n.toLocaleString()})</em></span>`; }
  function badgeHtml(p) {
    const m = { hit: ["hit", "🔥 HIT"], new: ["new", LANG === "lv" ? "JAUNS" : "NEW"], eu: ["eu", "EU"], b2b: ["b2b", "B2B"] };
    let h = p.badges.map(b => m[b] ? `<span class="pill ${m[b][0]}">${m[b][1]}</span>` : "").join("");
    if (p.cls) h += `<span class="pill cls">${p.cls}</span>`;
    return h;
  }
  function card(p) {
    const pr = priceFor(p);
    const showOld = p.msrp && p.msrp - pr.price >= 5 && !p.b2b;
    const priceHtml = p.quoteOnly
      ? `<div class="price" style="font-size:18px">${t("requestQuote")}</div>`
      : p.b2b
        ? `<div class="price"><small>${t("from")}</small>${fmt(Math.round(pr.price / (1 + CONFIG.vatRate)))}<small>${t("vatExcl")}</small></div>`
        : `<div class="price">${fmt(pr.price)}${showOld ? `<span class="old">${fmt(p.msrp)}</span>` : ""}</div>`;
    const specs = [];
    if (p.time) specs.push(`⏱ ${p.time} ${t("min")}`);
    if (p.range) specs.push(`📡 ${p.range} ${t("km")}`);
    if (p.weight) specs.push(`⚖ ${p.weight >= 1000 ? (p.weight / 1000).toFixed(1) + " kg" : p.weight + " g"}`);
    return `
      <article class="card rv">
        <a href="product.html?id=${p.id}" class="thumb"><div class="badges">${badgeHtml(p)}</div><img loading="lazy" referrerpolicy="no-referrer" src="${imgOf(p)}" onerror="this.onerror=null;this.src='${(catOf(p.cat)||{}).img}'" alt="${p.name}"></a>
        <div class="body">
          <div class="brand">${p.brand}</div>
          <a href="product.html?id=${p.id}"><h3>${p.name}</h3></a>
          ${p.rating ? stars(p.rating, p.reviews) : ""}
          <div class="specs">${specs.map(s => `<span>${s}</span>`).join("")}</div>
          <div class="ship">● ${LANG === "lv" ? "Piegāde" : "Delivery"}: ${p.days} ${t("days")}</div>
          <div class="foot">${priceHtml}
            <button class="add-btn" data-add="${p.id}" aria-label="${p.quoteOnly ? t("requestQuote") : t("addToCart")}">${p.quoteOnly ? "→" : I.plus}</button></div>
        </div>
      </article>`;
  }
  function bindAdd(root = document) { $$("[data-add]", root).forEach(b => b.onclick = e => { e.preventDefault(); Cart.add(b.dataset.add); }); }

  /* ---------- parādīšanās animācija ---------- */
  const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .08 }) : null;
  function reveal(root = document) { $$(".rv:not(.in)", root).forEach(el => io ? io.observe(el) : el.classList.add("in")); }

  window.AN = { $, $$, t, L, fmt, flag, catOf, imgOf, price, byId, visible, Cart, card, bindAdd, reveal, toast, stars, badgeHtml, I, get lang() { return LANG; } };

  document.addEventListener("DOMContentLoaded", () => { layout(); reveal(); });
})();
