/* =========================================================
   Your Toy — kopīgā loģika: valoda, izkārtojums, grozs, kartiņas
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

  /* ---------- i18n (auto pēc domēna: yourtoy.lat -> LV, yourtoy.eu -> EN) ---------- */
  const urlLang = new URLSearchParams(location.search).get("lang");
  if (urlLang && ["lv","en","de","lt","ee","ru"].includes(urlLang)) localStorage.setItem("an_lang", urlLang);
  const host = (location.hostname || "").toLowerCase();
  const defaultLang = host.endsWith(".eu") ? "en" : "lv";
  let LANG = localStorage.getItem("an_lang") || defaultLang;
  const T = {
    lv: {
      shop: "Veikals", drones: "Droni", quads: "Kvadrocikli", scooters: "Skūteri", ebikes: "Elektrovelo", fitness: "Trenažieri", fpv: "FPV", enterprise: "Industriālie", agro: "Agro", accessories: "Aksesuāri", info: "Palīdzība",
      search: "Meklēt preci…", cart: "Grozs", empty: "Grozs ir tukšs", checkout: "Noformēt pasūtījumu", subtotal: "Starpsumma",
      freeShipLeft: "Līdz bezmaksas piegādei vēl", freeShipOk: "Tev ir bezmaksas piegāde! 🎉", added: "Pievienots grozam", remove: "Noņemt",
      addToCart: "Pievienot grozam", requestQuote: "Pieprasīt piedāvājumu", from: "no", vatIncl: "ar PVN", vatExcl: "bez PVN",
      shipFrom: "Nosūta no", days: "d.", min: "min", km: "km", inStock: "Noliktavā ES",
      top1: "🚚 Bezmaksas piegāde no 100 €", top2: "📦 Piegāde 2–9 dienās", top3: "", top4: "🔒 Droša apmaksa",
      viewAll: "Skatīt visus", continue: "Turpināt iepirkties", total: "Kopā", shipping: "Piegāde", free: "Bezmaksas",
      footAbout: "Moderns dronu un elektrisko kvadrociklu veikals Baltijai. Piegāde no ES noliktavām 2–9 dienās.",
      fShop: "Veikals", fHelp: "Palīdzība", fCompany: "Uzņēmums", terms: "Lietošanas noteikumi", privacy: "Privātuma politika",
      shippingReturns: "Piegāde un atgriešana", rules: "Dronu likumi Latvijā", faq: "BUJ", b2b: "Biznesa klientiem", contact: "Kontakti", track: "Izsekot sūtījumu",
      cookieMsg: "Mēs izmantojam tehniskās sīkdatnes veikala grozam un valodas izvēlei.", cookieOk: "Piekrītu", cookieMore: "Privātuma politika"
    },
    en: {
      shop: "Shop", drones: "Drones", quads: "Quads", scooters: "Scooters", ebikes: "E-Bikes", fitness: "Fitness", fpv: "FPV", enterprise: "Enterprise", agro: "Agri", accessories: "Accessories", info: "Help",
      search: "Search products…", cart: "Cart", empty: "Your cart is empty", checkout: "Checkout", subtotal: "Subtotal",
      freeShipLeft: "Free shipping in", freeShipOk: "You've unlocked free shipping! 🎉", added: "Added to cart", remove: "Remove",
      addToCart: "Add to cart", requestQuote: "Request a quote", from: "from", vatIncl: "incl. VAT", vatExcl: "excl. VAT",
      shipFrom: "Ships from", days: "d", min: "min", km: "km", inStock: "In stock in EU",
      top1: "🚚 Free shipping over €100", top2: "📦 Delivery in 2–9 days", top3: "", top4: "🔒 Secure payment",
      viewAll: "View all", continue: "Continue shopping", total: "Total", shipping: "Shipping", free: "Free",
      footAbout: "A modern drone & electric quad store for Europe. Shipped from EU warehouses in 2–9 days.",
      fShop: "Shop", fHelp: "Help", fCompany: "Company", terms: "Terms of service", privacy: "Privacy policy",
      shippingReturns: "Shipping & returns", rules: "Drone rules in Latvia", faq: "FAQ", b2b: "For business", contact: "Contact", track: "Track shipment",
      cookieMsg: "We use essential cookies for your shopping cart and language preference.", cookieOk: "Accept", cookieMore: "Privacy policy"
    },
    de: {
      shop: "Shop", drones: "Drohnen", quads: "Quads", scooters: "E-Scooter", ebikes: "E-Bikes", fitness: "Fitness", fpv: "FPV", enterprise: "Industrie", agro: "Agrar", accessories: "Zubehör", info: "Hilfe",
      search: "Suchen…", cart: "Warenkorb", empty: "Warenkorb ist leer", checkout: "Zur Kasse", subtotal: "Zwischensumme",
      freeShipLeft: "Kostenloser Versand ab", freeShipOk: "Kostenloser Versand! 🎉", added: "In den Warenkorb gelegt", remove: "Entfernen",
      addToCart: "In den Warenkorb", requestQuote: "Angebot anfordern", from: "ab", vatIncl: "inkl. MwSt.", vatExcl: "zzgl. MwSt.",
      shipFrom: "Versand", days: "T.", min: "Min", km: "km", inStock: "Auf Lager",
      top1: "🚚 Kostenloser Versand ab 100 €", top2: "📦 Lieferung in 2–9 Tagen", top3: "", top4: "🔒 Sichere Zahlung",
      viewAll: "Alle ansehen", continue: "Weiter einkaufen", total: "Gesamt", shipping: "Versand", free: "Kostenlos",
      footAbout: "Moderner Drohnen- & Elektro-Quad-Shop für Europa. Lieferung in 2–9 Tagen.",
      fShop: "Shop", fHelp: "Hilfe", fCompany: "Unternehmen", terms: "AGB", privacy: "Datenschutz",
      shippingReturns: "Versand & Rückgabe", rules: "Drohnenregeln", faq: "FAQ", b2b: "Für Unternehmen", contact: "Kontakt", track: "Sendung verfolgen",
      cookieMsg: "Wir verwenden technisch notwendige Cookies für Warenkorb und Sprache.", cookieOk: "Akzeptieren", cookieMore: "Datenschutz"
    },
    lt: {
      shop: "Parduotuvė", drones: "Dronai", quads: "Keturračiai", scooters: "Paspirtukai", ebikes: "El. dviračiai", fitness: "Treniruokliai", fpv: "FPV", enterprise: "Pramoniniai", agro: "Agro", accessories: "Priedai", info: "Pagalba",
      search: "Ieškoti…", cart: "Krepšelis", empty: "Krepšelis tuščias", checkout: "Apmokėti", subtotal: "Tarpinė suma",
      freeShipLeft: "Iki nemokamo pristatymo", freeShipOk: "Nemokamas pristatymas! 🎉", added: "Pridėta į krepšelį", remove: "Pašalinti",
      addToCart: "Į krepšelį", requestQuote: "Prašyti pasiūlymo", from: "nuo", vatIncl: "su PVM", vatExcl: "be PVM",
      shipFrom: "Pristatymas", days: "d.", min: "min", km: "km", inStock: "Sandėlyje",
      top1: "🚚 Nemokamas pristatymas nuo 100 €", top2: "📦 Pristatymas per 2–9 d.", top3: "", top4: "🔒 Saugus mokėjimas",
      viewAll: "Žiūrėti visus", continue: "Tęsti apsipirkimą", total: "Iš viso", shipping: "Pristatymas", free: "Nemokamas",
      footAbout: "Moderni dronų ir elektrinių keturračių parduotuvė Baltijai — pristatymas per 2–9 dienas.",
      fShop: "Parduotuvė", fHelp: "Pagalba", fCompany: "Įmonė", terms: "Sąlygos", privacy: "Privatumo politika",
      shippingReturns: "Pristatymas ir grąžinimas", rules: "Dronų taisyklės", faq: "DUK", b2b: "Verslui", contact: "Kontaktai", track: "Sekti siuntą",
      cookieMsg: "Naudojame būtinus slapukus krepšeliui ir kalbos pasirinkimui.", cookieOk: "Sutinku", cookieMore: "Privatumas"
    },
    ee: {
      shop: "Pood", drones: "Droonid", quads: "ATV-d", scooters: "Tõukerattad", ebikes: "E-rattad", fitness: "Trenažöörid", fpv: "FPV", enterprise: "Tööstus", agro: "Agro", accessories: "Tarvikud", info: "Abi",
      search: "Otsi…", cart: "Ostukorv", empty: "Ostukorv on tühi", checkout: "Vormista tellimus", subtotal: "Vahesumma",
      freeShipLeft: "Tasuta tarne puudu", freeShipOk: "Tasuta tarne! 🎉", added: "Lisatud ostukorvi", remove: "Eemalda",
      addToCart: "Lisa ostukorvi", requestQuote: "Küsi pakkumist", from: "alates", vatIncl: "km-ga", vatExcl: "km-ta",
      shipFrom: "Tarne", days: "p", min: "min", km: "km", inStock: "Laos",
      top1: "🚚 Tasuta tarne alates 100 €", top2: "📦 Tarne 2–9 päevaga", top3: "", top4: "🔒 Turvaline makse",
      viewAll: "Vaata kõiki", continue: "Jätka ostlemist", total: "Kokku", shipping: "Tarne", free: "Tasuta",
      footAbout: "Moodne droonide ja elektriliste ATV-de pood Baltikumis — tarne 2–9 päevaga.",
      fShop: "Pood", fHelp: "Abi", fCompany: "Ettevõte", terms: "Kasutustingimused", privacy: "Privaatsuspoliitika",
      shippingReturns: "Tarne ja tagastus", rules: "Droonireeglid", faq: "KKK", b2b: "Ärikliendile", contact: "Kontakt", track: "Jälgi saadetist",
      cookieMsg: "Kasutame vajalikke küpsiseid ostukorvi ja keelevaliku salvestamiseks.", cookieOk: "Nõustun", cookieMore: "Privaatsus"
    },
    ru: {
      shop: "Магазин", drones: "Дроны", quads: "Квадроциклы", scooters: "Самокаты", ebikes: "Электровело", fitness: "Тренажёры", fpv: "FPV", enterprise: "Промышленные", agro: "Агро", accessories: "Аксессуары", info: "Помощь",
      search: "Поиск…", cart: "Корзина", empty: "Корзина пуста", checkout: "Оформить заказ", subtotal: "Сумма",
      freeShipLeft: "До бесплатной доставки", freeShipOk: "Бесплатная доставка! 🎉", added: "Добавлено в корзину", remove: "Удалить",
      addToCart: "В корзину", requestQuote: "Запросить цену", from: "от", vatIncl: "с НДС", vatExcl: "без НДС",
      shipFrom: "Доставка", days: "д.", min: "мин", km: "км", inStock: "В наличии",
      top1: "🚚 Бесплатная доставка от 100 €", top2: "📦 Доставка за 2–9 дней", top3: "", top4: "🔒 Безопасная оплата",
      viewAll: "Смотреть все", continue: "Продолжить покупки", total: "Итого", shipping: "Доставка", free: "Бесплатно",
      footAbout: "Современный магазин дронов и электроквадроциклов для Балтии и Европы — доставка за 2–9 дней.",
      fShop: "Магазин", fHelp: "Помощь", fCompany: "Компания", terms: "Условия", privacy: "Конфиденциальность",
      shippingReturns: "Доставка и возврат", rules: "Правила полётов", faq: "FAQ", b2b: "Для бизнеса", contact: "Контакты", track: "Отследить посылку",
      cookieMsg: "Мы используем технические файлы cookie для корзины и выбора языка.", cookieOk: "Принять", cookieMore: "Конфиденциальность"
    }
  };
  const LANG_OPTS = [["lv","LV"],["en","EN"],["de","DE"],["lt","LT"],["ee","EE"],["ru","RU"]];
  const PHRASES = {
    de: {
      "New generation drone store": "Drohnen-Shop der neuen Generation",
      "Take your view": "Heb deinen Blick",
      "to the sky.": "in den Himmel.",
      "From €30 beginner drones to 200 kg cargo and agricultural machines. Delivered in 2–9 days.": "Von 30 € Einsteigerdrohnen und Elektro-Quads bis zu 200 kg Lastdrohnen. Lieferung in 2–9 Tagen.",
      "Explore drones →": "Drohnen entdecken →",
      "Help me choose": "Auswahlhilfe",
      "models in stock": "Modelle verfügbar",
      "days delivery": "Tage Lieferzeit",
      "local support": "Kundenservice",
      "Whole market": "Alle Segmente",
      "From toy to industry": "Vom Spielzeug bis zur Industrie",
      "All products →": "Alle Produkte →",
      "Bestsellers": "Bestseller",
      "Pilots' favourites": "Favoriten der Piloten",
      "All drones": "Alle Drohnen",
      "Industrial & agro drones": "Industrie- & Agrardrohnen",
      "Cargo drones": "Lastdrohnen (50–200 kg)",
      "Request a quote": "Angebot anfordern",
      "Ask a question / quote": "Frage / Angebot",
      "Subscribe": "Abonnieren",
      "Checkout": "Kasse",
      "Delivery": "Lieferung",
      "2–9 days": "2–9 Tage",
      "Most popular": "Beliebteste",
      "Happy pilots": "Zufriedene Piloten",
      "Drone finder · 10 seconds": "Drohnen-Finder · 10 Sekunden",
      "What will you use it for?": "Wofür brauchst du die Drohne?",
      "Choose a goal — we'll show the best options for your budget.": "Wähle ein Ziel — wir zeigen die besten Optionen.",
      "🎁 Gift / kids": "🎁 Geschenk / Kinder",
      "up to €100, safe and simple": "bis 100 €, sicher & einfach",
      "✈️ Travel & vlogs": "✈️ Reisen & Vlogs",
      "under 250 g, light, smart": "unter 250 g, leicht, smart",
      "🎬 Pro video": "🎬 Pro-Video",
      "1-inch sensor, best image": "1-Zoll-Sensor, bestes Bild",
      "🏁 FPV adrenaline": "🏁 FPV-Adrenalin",
      "goggles, speed, freestyle": "Brille, Tempo, Freestyle",
      "🔥 Hits": "🔥 Bestseller",
      "✨ New": "✨ Neu",
      "💶 Under €300": "💶 Unter 300 €",
      "Fast EU delivery": "Schnelle Lieferung",
      "Delivered to Omniva/DPD parcel lockers or straight to your door.": "Lieferung an Packstationen oder direkt an deine Tür.",
      "Supplier terms": "Lieferantenbedingungen",
      "Orders are shipped directly from our partner suppliers; warranty and dispute claims follow the supplier's platform rules.": "Versand direkt vom Lieferanten; Garantie und Streitfälle nach dessen Regeln.",
      "Secure payment": "Sichere Zahlung",
      "Card, Apple Pay, Google Pay via Stripe, or bank transfer invoice.": "Karte, Apple Pay, Google Pay über Stripe oder Überweisung.",
      "Local support": "Support",
      "Latvian support, CAA registration help and flight training.": "Kundenservice, Hilfe bei der Registrierung und Flugtraining.",
      "For business": "Für Unternehmen",
      "Frequently asked": "Häufige Fragen",
      "How are orders delivered?": "Wie erfolgt die Lieferung?",
      "How long does delivery take?": "Wie lange dauert die Lieferung?",
      "How do warranty and disputes work?": "Wie funktionieren Garantie und Streitfälle?",
      "Can I return a drone?": "Kann ich eine Drohne zurückgeben?",
      "Do companies get an invoice?": "Erhalten Unternehmen eine Rechnung?",
      "−5% on your first order": "−5% auf die erste Bestellung",
      "Get new arrivals, deals and flying tips. No spam.": "Neuheiten, Angebote und Tipps. Kein Spam.",
      "Max price": "Max. Preis",
      "EU class": "EU-Klasse",
      "Brand": "Marke",
      "Reset filters": "Filter zurücksetzen",
      "Most popular": "Beliebteste",
      "Price: low to high": "Preis: aufsteigend",
      "Price: high to low": "Preis: absteigend",
      "Rating": "Bewertung",
      "Flight time": "Flugzeit",
      "All prices are shown in EUR.": "Alle Preise in EUR."
    },
    lt: {
      "New generation drone store": "Naujos kartos dronų parduotuvė",
      "Take your view": "Pakelk savo žvilgsnį",
      "to the sky.": "į dangų.",
      "From €30 beginner drones to 200 kg cargo and agricultural machines. Delivered in 2–9 days.": "Nuo 30 € pradedančiųjų dronų ir elektrinių keturračių iki 200 kg krovininių dronų. Pristatymas per 2–9 dienas.",
      "Explore drones →": "Žiūrėti dronus →",
      "Help me choose": "Padėk išsirinkti",
      "models in stock": "modelių sandėlyje",
      "days delivery": "dienų pristatymas",
      "local support": "pagalba",
      "Whole market": "Visas segmentas",
      "From toy to industry": "Nuo žaislo iki industrijos",
      "All products →": "Visos prekės →",
      "Bestsellers": "Populiariausi",
      "Pilots' favourites": "Pilotų favoritai",
      "All drones": "Visi dronai",
      "Industrial & agro drones": "Pramoniniai ir agro dronai",
      "Cargo drones": "Krovininiai dronai (50–200 kg)",
      "Request a quote": "Prašyti pasiūlymo",
      "Ask a question / quote": "Klausti / užsakyti",
      "Subscribe": "Prenumeruoti",
      "Checkout": "Apmokėjimas",
      "Delivery": "Pristatymas",
      "2–9 days": "2–9 dienos",
      "Most popular": "Populiariausias",
      "Happy pilots": "Patenkinti pilotai",
      "Drone finder · 10 seconds": "Drono paieška · 10 sekundžių",
      "What will you use it for?": "Kam tau reikalingas dronas?",
      "Choose a goal — we'll show the best options for your budget.": "Pasirink tikslą — parodysime geriausius variantus.",
      "🎁 Gift / kids": "🎁 Dovana / vaikui",
      "up to €100, safe and simple": "iki 100 €, saugu ir paprasta",
      "✈️ Travel & vlogs": "✈️ Kelionės ir vlogai",
      "under 250 g, light, smart": "iki 250 g, lengvas, išmanus",
      "🎬 Pro video": "🎬 Pro video",
      "1-inch sensor, best image": "1 colio jutiklis, geriausias vaizdas",
      "🏁 FPV adrenaline": "🏁 FPV adrenalinas",
      "goggles, speed, freestyle": "akiniai, greitis, freestyle",
      "🔥 Hits": "🔥 Hitai",
      "✨ New": "✨ Naujienos",
      "💶 Under €300": "💶 Iki 300 €",
      "Fast EU delivery": "Pristatymas Europoje",
      "Delivered to Omniva/DPD parcel lockers or straight to your door.": "Pristatymas į Omniva/DPD paštomatus arba iki durų.",
      "Supplier terms": "Tiekėjo sąlygos",
      "Orders are shipped directly from our partner suppliers; warranty and dispute claims follow the supplier's platform rules.": "Užsakymai siunčiami tiesiai iš tiekėjo; garantija ir ginčai pagal jo taisykles.",
      "Secure payment": "Saugus mokėjimas",
      "Card, Apple Pay, Google Pay via Stripe, or bank transfer invoice.": "Kortele, Apple Pay, Google Pay per Stripe arba pavedimu.",
      "Local support": "Pagalba",
      "Latvian support, CAA registration help and flight training.": "Pagalba registruojantis ir skrydžio mokymai.",
      "For business": "Verslui",
      "Frequently asked": "Dažniausi klausimai",
      "How are orders delivered?": "Kaip vyksta pristatymas?",
      "How long does delivery take?": "Kiek trunka pristatymas?",
      "How do warranty and disputes work?": "Kaip veikia garantija ir ginčai?",
      "Can I return a drone?": "Ar galiu grąžinti droną?",
      "Do companies get an invoice?": "Ar įmonės gauna sąskaitą?",
      "−5% on your first order": "−5% pirmam užsakymui",
      "Get new arrivals, deals and flying tips. No spam.": "Naujienos, akcijos ir patarimai. Be šlamšto.",
      "Max price": "Maks. kaina",
      "EU class": "ES klasė",
      "Brand": "Prekės ženklas",
      "Reset filters": "Išvalyti filtrus",
      "Most popular": "Populiariausi",
      "Price: low to high": "Kaina: didėjimo tvarka",
      "Price: high to low": "Kaina: mažėjimo tvarka",
      "Rating": "Įvertinimas",
      "Flight time": "Skrydžio laikas",
      "All prices are shown in EUR.": "Visos kainos nurodytos EUR."
    },
    ee: {
      "New generation drone store": "Uue põlvkonna droonipood",
      "Take your view": "Tõsta oma vaade",
      "to the sky.": "taevasse.",
      "From €30 beginner drones to 200 kg cargo and agricultural machines. Delivered in 2–9 days.": "Alates 30 € algajate droonidest ja elektrilistest ATV-dest kuni 200 kg kaubadroonideni. Tarne 2–9 päevaga.",
      "Explore drones →": "Vaata droone →",
      "Help me choose": "Aita valida",
      "models in stock": "mudelit valikus",
      "days delivery": "päeva tarne",
      "local support": "klienditugi",
      "Whole market": "Kogu turg",
      "From toy to industry": "Mänguasjast tööstuseni",
      "All products →": "Kõik tooted →",
      "Bestsellers": "Enimmüüdud",
      "Pilots' favourites": "Pilootide lemmikud",
      "All drones": "Kõik droonid",
      "Industrial & agro drones": "Tööstus- ja agrodroonid",
      "Cargo drones": "Kaubadroonid (50–200 kg)",
      "Request a quote": "Küsi pakkumist",
      "Ask a question / quote": "Küsi / telli",
      "Subscribe": "Liitu",
      "Checkout": "Maksmine",
      "Delivery": "Tarne",
      "2–9 days": "2–9 päeva",
      "Most popular": "Populaarseim",
      "Happy pilots": "Rahulolevad piloodid",
      "Drone finder · 10 seconds": "Drooniotsija · 10 sekundit",
      "What will you use it for?": "Milleks sa drooni vajad?",
      "Choose a goal — we'll show the best options for your budget.": "Vali eesmärk — näitame parimaid valikuid.",
      "🎁 Gift / kids": "🎁 Kingitus / lastele",
      "up to €100, safe and simple": "kuni 100 €, turvaline ja lihtne",
      "✈️ Travel & vlogs": "✈️ Reisimine ja vlogid",
      "under 250 g, light, smart": "alla 250 g, kerge, nutikas",
      "🎬 Pro video": "🎬 Pro video",
      "1-inch sensor, best image": "1-tolline sensor, parim pilt",
      "🏁 FPV adrenaline": "🏁 FPV adrenaliin",
      "goggles, speed, freestyle": "prillid, kiirus, freestyle",
      "🔥 Hits": "🔥 Hitid",
      "✨ New": "✨ Uus",
      "💶 Under €300": "💶 Alla 300 €",
      "Fast EU delivery": "Tarne Euroopas",
      "Delivered to Omniva/DPD parcel lockers or straight to your door.": "Tarne Omniva/DPD pakiautomaati või ukseni.",
      "Supplier terms": "Tarnija tingimused",
      "Orders are shipped directly from our partner suppliers; warranty and dispute claims follow the supplier's platform rules.": "Tellimused saadetakse otse tarnijalt; garantii ja vaidlused tema reeglite järgi.",
      "Secure payment": "Turvaline makse",
      "Card, Apple Pay, Google Pay via Stripe, or bank transfer invoice.": "Kaart, Apple Pay, Google Pay (Stripe) või ülekanne.",
      "Local support": "Tugi",
      "Latvian support, CAA registration help and flight training.": "Abi registreerimisel ja lennukoolitus.",
      "For business": "Ärikliendile",
      "Frequently asked": "Korduma kippuvad küsimused",
      "How are orders delivered?": "Kuidas tarne toimub?",
      "How long does delivery take?": "Kui kaua tarne aega võtab?",
      "How do warranty and disputes work?": "Kuidas garantii ja vaidlused töötavad?",
      "Can I return a drone?": "Kas saan drooni tagastada?",
      "Do companies get an invoice?": "Kas ettevõtted saavad arve?",
      "−5% on your first order": "−5% esimeselt tellimuselt",
      "Get new arrivals, deals and flying tips. No spam.": "Uued tooted, pakkumised ja nõuanded. Ilma rämpspostita.",
      "Max price": "Maks. hind",
      "EU class": "EL klass",
      "Brand": "Bränd",
      "Reset filters": "Tühjenda filtrid",
      "Most popular": "Populaarseimad",
      "Price: low to high": "Hind: kasvavalt",
      "Price: high to low": "Hind: kahanevalt",
      "Rating": "Hinnang",
      "Flight time": "Lennuaeg",
      "All prices are shown in EUR.": "Kõik hinnad on eurodes (EUR)."
    },
    ru: {
      "New generation drone store": "Магазин дронов нового поколения",
      "Take your view": "Подними свой взгляд",
      "to the sky.": "в небо.",
      "From €30 beginner drones to 200 kg cargo and agricultural machines. Delivered in 2–9 days.": "От дронов за 30 € и электроквадроциклов до грузовых дронов на 200 кг. Доставка за 2–9 дней.",
      "Explore drones →": "Смотреть дроны →",
      "Help me choose": "Помоги выбрать",
      "models in stock": "моделей в каталоге",
      "days delivery": "дней доставка",
      "local support": "поддержка",
      "Whole market": "Весь сегмент",
      "From toy to industry": "От игрушки до индустрии",
      "All products →": "Все товары →",
      "Bestsellers": "Хиты продаж",
      "Pilots' favourites": "Выбор пилотов",
      "All drones": "Все дроны",
      "Industrial & agro drones": "Промышленные и агродроны",
      "Cargo drones": "Грузовые дроны (50–200 кг)",
      "Request a quote": "Запросить цену",
      "Ask a question / quote": "Вопрос / заказ",
      "Subscribe": "Подписаться",
      "Checkout": "Оформление",
      "Delivery": "Доставка",
      "2–9 days": "2–9 дней",
      "Most popular": "Популярный",
      "Happy pilots": "Довольных пилотов",
      "Drone finder · 10 seconds": "Подбор дрона · 10 секунд",
      "What will you use it for?": "Для чего вам нужен дрон?",
      "Choose a goal — we'll show the best options for your budget.": "Выберите цель — мы покажем лучшие варианты.",
      "🎁 Gift / kids": "🎁 Подарок / детям",
      "up to €100, safe and simple": "до 100 €, безопасно и просто",
      "✈️ Travel & vlogs": "✈️ Путешествия и влоги",
      "under 250 g, light, smart": "до 250 г, лёгкий, умный",
      "🎬 Pro video": "🎬 Про видео",
      "1-inch sensor, best image": "1-дюймовый сенсор, лучшее качество",
      "🏁 FPV adrenaline": "🏁 FPV адреналин",
      "goggles, speed, freestyle": "очки, скорость, фристайл",
      "🔥 Hits": "🔥 Хиты",
      "✨ New": "✨ Новинки",
      "💶 Under €300": "💶 До 300 €",
      "Fast EU delivery": "Доставка по Европе",
      "Delivered to Omniva/DPD parcel lockers or straight to your door.": "Доставка в пакоматы Omniva/DPD или прямо до двери.",
      "Supplier terms": "Условия поставщика",
      "Orders are shipped directly from our partner suppliers; warranty and dispute claims follow the supplier's platform rules.": "Заказы отправляются напрямую от поставщика; гарантия и споры по его правилам.",
      "Secure payment": "Безопасная оплата",
      "Card, Apple Pay, Google Pay via Stripe, or bank transfer invoice.": "Карта, Apple Pay, Google Pay через Stripe или счёт.",
      "Local support": "Поддержка",
      "Latvian support, CAA registration help and flight training.": "Помощь с регистрацией и обучение полётам.",
      "For business": "Для бизнеса",
      "Frequently asked": "Частые вопросы",
      "How are orders delivered?": "Как происходит доставка?",
      "How long does delivery take?": "Сколько длится доставка?",
      "How do warranty and disputes work?": "Как работает гарантия и споры?",
      "Can I return a drone?": "Можно ли вернуть дрон?",
      "Do companies get an invoice?": "Выдаёте ли вы счёт компаниям?",
      "−5% on your first order": "−5% на первый заказ",
      "Get new arrivals, deals and flying tips. No spam.": "Новинки, акции и советы пилотам. Без спама.",
      "Max price": "Макс. цена",
      "EU class": "Класс ЕС",
      "Brand": "Бренд",
      "Reset filters": "Сбросить фильтры",
      "Most popular": "Популярные",
      "Price: low to high": "Цена: по возрастанию",
      "Price: high to low": "Цена: по убыванию",
      "Rating": "Рейтинг",
      "Flight time": "Время полёта",
      "All prices are shown in EUR.": "Все цены указаны в EUR."
    }
  };
  const t = k => (T[LANG] && T[LANG][k]) || T.en[k] || T.lv[k] || k;
  const L = obj => (obj && (obj[LANG] || obj.en || obj.lv)) || "";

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
    logo: '<svg viewBox="0 0 40 40" fill="none"><defs><linearGradient id="lg" x1="0" y1="0" x2="40" y2="40"><stop stop-color="#22d3ee"/><stop offset="1" stop-color="#8b5cf6"/></linearGradient></defs><rect x="1.5" y="1.5" width="37" height="37" rx="11" fill="#070b14" stroke="url(#lg)" stroke-width="2.2"/><path d="M9.5 12.5L15.5 21V28.5M21.5 12.5L15.5 21" stroke="#22d3ee" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M21 12.5H31M26 12.5V28.5" stroke="url(#lg)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="31" cy="27.5" r="2.2" fill="#22d3ee"/></svg>'
  };

  /* ---------- izkārtojums ---------- */
  function layout() {
    const page = document.body.dataset.page || "";
    const droneSub = [
      ["shop.html?cat=mini", L(catOf("mini"))],
      ["shop.html?cat=starter", L(catOf("starter"))],
      ["shop.html?cat=pro", L(catOf("pro"))],
      ["shop.html?cat=fpv", t("fpv")],
      ["b2b.html", t("enterprise")],
      ["shop.html?cat=accessories", t("accessories")]
    ];
    const linksHtml = `
      <a href="shop.html" class="${page === "shop" ? "active" : ""}">${t("shop")}</a>
      <div class="nav-dd">
        <a href="shop.html?cat=mini" class="${["mini","fpv","b2b","acc"].includes(page) ? "active" : ""}">${t("drones")} <span class="dd-car">▾</span></a>
        <div class="nav-dd-menu">${droneSub.map(s => `<a href="${s[0]}">${s[1]}</a>`).join("")}</div>
      </div>
      <a href="shop.html?cat=quads" class="${page === "quads" ? "active" : ""}">${t("quads")}</a>
      <a href="shop.html?cat=scooters" class="${page === "scooters" ? "active" : ""}">${t("scooters")}</a>
      <a href="shop.html?cat=ebikes" class="${page === "ebikes" ? "active" : ""}">${t("ebikes")}</a>
      <a href="shop.html?cat=fitness" class="${page === "fitness" ? "active" : ""}">${t("fitness")}</a>
      <a href="b2b.html#quote" class="${page === "contact" ? "active" : ""}">${t("contact")}</a>`;
    const head = `
      <div class="topbar"><div class="container"><span>${t("top1")}</span><span>${t("top2")}</span><span>${t("top4")}</span></div></div>
      <header class="nav"><div class="container">
        <a href="index.html" class="logo">${I.logo}<span>${CONFIG.brand}</span></a>
        <nav class="nav-links" id="navLinks">${linksHtml}</nav>
        <div class="nav-right">
          <form class="search-mini" action="shop.html">${I.search}<input name="q" placeholder="${t("search")}" autocomplete="off"></form>
          <select class="icon-btn lang" id="langBtn" aria-label="Language" style="padding:0 10px;background:var(--card);color:var(--txt);cursor:pointer">${LANG_OPTS.map(o => `<option value="${o[0]}" ${LANG === o[0] ? "selected" : ""}>${o[1]}</option>`).join("")}</select>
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
            <li><a href="track.html">${t("track")}</a></li>
            <li><a href="info.html#piegade">${t("shippingReturns")}</a></li><li><a href="info.html#likumi">${t("rules")}</a></li>
            <li><a href="info.html#buj">${t("faq")}</a></li><li><a href="b2b.html">${t("b2b")}</a></li></ul></div>
          <div><h5>${t("fCompany")}</h5><ul>
            <li><a href="info.html#noteikumi">${t("terms")}</a></li><li><a href="info.html#privatums">${t("privacy")}</a></li>
            <li><a href="mailto:${CONFIG.company.email}">${CONFIG.company.email}</a></li>${CONFIG.company.phone ? `<li><a href="tel:${CONFIG.company.phone.replace(/\s/g, "")}">${CONFIG.company.phone}</a></li>` : ""}</ul></div>
        </div>
        <div class="copy"><span>© ${new Date().getFullYear()} ${CONFIG.company.name}${CONFIG.company.regNo ? " · Reģ. nr. " + CONFIG.company.regNo : ""}</span><span>${CONFIG.company.address}</span></div>
      </div></footer>
      <div class="overlay" id="overlay"></div>
      <aside class="drawer" id="drawer" aria-label="${t("cart")}">
        <div class="drawer-head"><h3>${t("cart")}</h3><button class="icon-btn" id="closeCart">${I.close}</button></div>
        <div class="drawer-body" id="cartBody"></div>
        <div class="drawer-foot" id="cartFoot"></div>
      </aside>
      <div class="toast" id="toast"></div>
      ${!localStorage.getItem("an_cookie") ? `
      <div class="cookie-bar" id="cookieBar">
        <span>🍪 ${t("cookieMsg")} <a href="info.html#privatums" style="text-decoration:underline;color:var(--c1)">${t("cookieMore")}</a></span>
        <button class="btn btn-pri btn-sm" id="cookieOk">${t("cookieOk")}</button>
      </div>` : ""}
      ${page !== "admin" ? `
      <button class="chat-fab" id="chatFab" aria-label="Chat">💬</button>
      <div class="chat-box" id="chatBox">
        <div class="chat-head"><b>💬 ${LANG === "lv" ? "Raksti mums" : LANG === "de" ? "Schreib uns" : LANG === "lt" ? "Parašyk mums" : LANG === "ee" ? "Kirjuta meile" : LANG === "ru" ? "Напишите нам" : "Message us"}</b><button class="icon-btn" style="width:32px;height:32px" id="chatClose">${I.close}</button></div>
        <form id="chatForm" class="chat-body">
          <p class="mut" style="font-size:13px">${LANG === "lv" ? "Atbildēsim e-pastā pēc iespējas ātrāk." : "We'll reply by email as soon as possible."}</p>
          <input name="email" type="email" required placeholder="${LANG === "lv" ? "Tavs e-pasts *" : "Your email *"}">
          <textarea name="msg" rows="3" required placeholder="${LANG === "lv" ? "Tavs jautājums…" : "Your question…"}"></textarea>
          <button class="btn btn-pri btn-sm btn-block" id="chatSend">${LANG === "lv" ? "Nosūtīt ziņu →" : "Send message →"}</button>
          <div id="chatOk" style="display:none;color:var(--c3);font-size:13px;text-align:center"></div>
        </form>
      </div>` : ""}`;
    document.body.insertAdjacentHTML("afterbegin", head);
    document.body.insertAdjacentHTML("beforeend", foot);

    $("#cartBtn").onclick = openCart;
    $("#closeCart").onclick = closeCart;
    $("#overlay").onclick = closeCart;
    $("#burger").onclick = () => $("#navLinks").classList.toggle("open");
    $("#langBtn").onchange = e => { localStorage.setItem("an_lang", e.target.value); location.reload(); };
    if ($("#cookieOk")) $("#cookieOk").onclick = () => { localStorage.setItem("an_cookie", "1"); $("#cookieBar").remove(); };
    if ($("#chatFab")) {
      $("#chatFab").onclick = () => $("#chatBox").classList.toggle("on");
      $("#chatClose").onclick = () => $("#chatBox").classList.remove("on");
      $("#chatForm").onsubmit = async e => {
        e.preventDefault();
        const fd = Object.fromEntries(new FormData(e.target));
        const btn = $("#chatSend"); btn.disabled = true; btn.textContent = "…";
        const ctx = document.title + " (" + location.href + ")";
        await sendMail("💬 Jauns jautājums no veikala", fd.email, `Lapa: ${ctx}\nNo: ${fd.email}\n\nZiņa:\n${fd.msg}`);
        btn.disabled = false; btn.textContent = LANG === "lv" ? "Nosūtīt ziņu →" : "Send message →";
        const ok = $("#chatOk"); ok.style.display = "block";
        ok.textContent = LANG === "lv" ? "✓ Ziņa nosūtīta! Atbildēsim uz tavu e-pastu." : "✓ Message sent! We'll reply by email.";
        e.target.reset();
      };
    }
    document.documentElement.lang = LANG;
    applyI18n();
    renderCart();
  }

  // Statiskais teksts ar data-en="..." atribūtiem (+ tulkojumi DE / LT / EE / RU)
  function applyI18n() {
    if (LANG === "lv") return;
    const dict = PHRASES[LANG] || {};
    $$("[data-en]").forEach(el => {
      const en = el.dataset.en;
      el.innerHTML = dict[en] || en;
    });
    $$("[data-en-ph]").forEach(el => {
      const en = el.dataset.enPh;
      el.placeholder = dict[en] || en;
    });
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
      <div class="row"><span class="mut">${t("subtotal")}</span><span class="total">${fmt(sub)}</span></div>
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
        ? `<div class="price"><small>${t("from")}</small>${fmt(Math.round(pr.price))}</div>`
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

  async function sendMail(subject, replyEmail, message) {
    try {
      if (CONFIG.payments.web3formsKey) {
        await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ access_key: CONFIG.payments.web3formsKey, subject, from_name: CONFIG.brand, email: replyEmail, message })
        });
        return true;
      }
      if (CONFIG.payments.formEmail) {
        await fetch("https://formsubmit.co/ajax/" + encodeURIComponent(CONFIG.payments.formEmail), {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ _subject: subject, email: replyEmail, message, _captcha: "false", _template: "table" })
        });
        return true;
      }
    } catch (e) {}
    return false;
  }

  window.AN = { $, $$, t, L, fmt, flag, catOf, imgOf, price, byId, visible, Cart, card, bindAdd, reveal, toast, stars, badgeHtml, sendMail, I, get lang() { return LANG; } };

  /* ---------- Google Analytics 4 (izņemot admin.html) ---------- */
  function initGA() {
    const id = CONFIG.ga4Id;
    if (!id || document.body.dataset.page === "admin") return;
    const s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(id);
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", id);
  }

  document.addEventListener("DOMContentLoaded", () => { layout(); reveal(); initGA(); });
})();
