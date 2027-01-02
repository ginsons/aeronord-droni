/* =========================================================
   Your Toy — veikala konfigurācija + cenu dzinējs
   Šis fails strādā gan pārlūkā, gan Node (Netlify funkcijās),
   lai cenas serverī tiktu pārrēķinātas tieši tāpat kā lapā.
   ========================================================= */
(function (root) {
  const CONFIG = {
    brand: "Your Toy",
    tagline: { lv: "Droni un elektro kvadrocikli no ES noliktavām. Piegāde 2–9 dienās.", en: "Drones & electric quads from EU warehouses. Delivered in 2–9 days." },
    company: {
      name: "Your Toy",
      regNo: "",
      vatNo: "",
      address: "Rīga, Latvija",
      email: "info@clipagentstudio.eu",
      phone: "",
      bank: { name: "", iban: "", swift: "" }
    },
    currency: "EUR",
    vatRate: 0,                         // 0 = ne-PVN maksātājs (cenas veikalā bez PVN atzīmēm)

    /* ---------- TAVS UZCENOJUMS ----------
       Uzcenojums % tiek piemērots piegādātāja cenai (AliExpress EU noliktava, ar PVN).
       Lētākām precēm lielāks %, dārgām — mazāks, lai paliktu konkurētspējīgs.        */
    markupTiers: [
      { upTo: 50,       pct: 80 },   // aksesuāri, rotaļu droni
      { upTo: 150,      pct: 60 },
      { upTo: 400,      pct: 40 },
      { upTo: 1000,     pct: 25 },
      { upTo: 3000,     pct: 15 },
      { upTo: Infinity, pct: 10 }    // industriālie / agro
    ],
    minMarginPct: 8,        // nekad nepārdod zem šīs peļņas (pat ja tirgus cena zemāka)
    msrpCapFactor: 0.98,    // nekad nav dārgāk par 98% no ES tirgus cenas (konkurētspēja)
    fixedFee: 0,            // fiksēta apstrādes maksa €/prece (piem. 2)
    paymentFee: { pct: 1.5, fixed: 0.25 },   // Stripe EU kartes — lietots tikai peļņas aprēķinā

    shipping: {
      freeOver: 100,
      methods: [
        { id: "omniva", lv: "Omniva pakomāts", en: "Omniva parcel locker", price: 2.99, days: "2–9" },
        { id: "dpd",    lv: "DPD Pickup / pakomāts", en: "DPD Pickup", price: 2.99, days: "2–9" },
        { id: "courier",lv: "Kurjers līdz durvīm", en: "Courier to door", price: 5.99, days: "2–9" }
      ]
    },

    payments: {
      stripeEnabled: true,                       // kartes / Apple Pay / Google Pay caur Stripe Checkout
      stripeEndpoint: "/.netlify/functions/checkout",
      bankTransferEnabled: true,                 // rēķins + priekšapmaksa
      // Pasūtījumu, B2B un čata e-pasti caur FormSubmit (bez atslēgas!) vai Web3Forms
      formEmail: "info@clipagentstudio.eu",
      web3formsKey: ""
    },

    // Google Analytics 4 (statistika)
    ga4Id: "G-YKYPJ5ZYFH",

    // Admin paneļa piekļuves PIN (tikai ērtībai — tajā nav slepenu datu, īstās atslēgas glabājas Netlify)
    adminPin: "2026"
  };

  /* ---------- CENU DZINĒJS ---------- */
  function tierPct(cost, cfg) {
    const t = cfg.markupTiers.find(t => cost <= t.upTo);
    return t ? t.pct : cfg.markupTiers[cfg.markupTiers.length - 1].pct;
  }

  // Psiholoģiskā noapaļošana: 32.99 / 249.99 / 1 299
  function charm(v, down) {
    if (v < 1000) {
      const base = down ? Math.floor(v) : Math.ceil(v);
      let r = base - 0.01;
      if (r < v && !down) r += 1;
      return Math.round(r * 100) / 100;
    }
    const step = 10;
    const r = (down ? Math.floor(v / step) : Math.ceil(v / step)) * step - 1;
    return r;
  }

  function priceFor(p, cfg) {
    cfg = cfg || CONFIG;
    if (p.fixedPrice) return { price: p.fixedPrice, pct: null, capped: false, belowFloor: false };
    const pct = (p.markupOverride != null) ? p.markupOverride : tierPct(p.cost, cfg);
    let target = p.cost * (1 + pct / 100) + cfg.fixedFee;
    const floor = p.cost * (1 + cfg.minMarginPct / 100) + cfg.fixedFee;
    let capped = false, belowFloor = false;
    if (p.msrp) {
      const cap = p.msrp * cfg.msrpCapFactor;
      if (target > cap) { target = cap; capped = true; }
    }
    if (target < floor) { target = floor; belowFloor = true; }
    const price = charm(target, capped && !belowFloor);
    return { price, pct, capped, belowFloor };
  }

  function profitFor(p, cfg) {
    cfg = cfg || CONFIG;
    const { price } = priceFor(p, cfg);
    const fee = price * cfg.paymentFee.pct / 100 + cfg.paymentFee.fixed;
    // PVN: abas cenas ir ar PVN, tāpēc PVN starpība = peļņa × 21/121 (PVN maksātājam)
    const gross = price - p.cost - fee;
    const vatOnMargin = gross > 0 ? gross * cfg.vatRate / (1 + cfg.vatRate) : 0;
    return {
      price, fee: +fee.toFixed(2),
      gross: +gross.toFixed(2),
      netAfterVat: +(gross - vatOnMargin).toFixed(2),
      marginPct: price ? +(gross / price * 100).toFixed(1) : 0
    };
  }

  /* ---------- ATLAIŽU KODI ---------- */
  CONFIG.discountCodes = {
    SKY5: { pct: 5, lv: "−5% pirmajam pasūtījumam", en: "−5% first order" }
    // PIEMERS: ZIEMA10: { pct: 10, lv: "Ziemas akcija", en: "Winter sale" }
  };

  /* ---------- PASŪTĪJUMA APRĒĶINS (lieto gan pārlūks, gan serveris) ---------- */
  function calcOrder(items, shipId, code, products, cfg) {
    cfg = cfg || CONFIG;
    const lines = [];
    for (const it of items || []) {
      const p = products.find(x => x.id === it.id);
      const q = Math.max(1, Math.min(20, parseInt(it.q, 10) || 1));
      if (!p || p.quoteOnly || p.hidden) continue;     // tikai "pēc pieprasījuma" konsultācijas nav grozā
      lines.push({ id: p.id, name: p.name, cat: p.cat, q, unit: priceFor(p, cfg).price, cost: p.cost });
    }
    const subtotal = +lines.reduce((a, l) => a + l.unit * l.q, 0).toFixed(2);
    const dc = code && cfg.discountCodes[String(code).trim().toUpperCase()];
    const discount = dc ? +(subtotal * dc.pct / 100).toFixed(2) : 0;
    const courierOnly = lines.some(l => l.cat === "quads" || l.cat === "scooters" || l.cat === "ebikes");
    const effectiveShipId = courierOnly ? "courier" : shipId;
    const m = cfg.shipping.methods.find(x => x.id === effectiveShipId) || cfg.shipping.methods[0];
    const shipping = (subtotal - discount) >= cfg.shipping.freeOver || !lines.length ? 0 : m.price;
    const total = +(subtotal - discount + shipping).toFixed(2);
    return { lines, subtotal, discount, discountCode: dc ? String(code).trim().toUpperCase() : null, shipping, shipMethod: m, courierOnly, total };
  }

  const api = { CONFIG, priceFor, profitFor, tierPct, calcOrder };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else Object.assign(root, api);
})(typeof window !== "undefined" ? window : globalThis);
