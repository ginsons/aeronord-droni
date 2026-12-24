# AERONORD — Pilns Dronu E-komercijas un Dropshipping Biznesa Plāns

Šajā mapē ir pilnībā tavs dronu interneta veikals **bez mēneša abonēšanas maksas** (nav jāmaksā Shopify 39 €/mēn). Viss kods pieder tev.

---

## 1. Kas ir izveidots

| Fails | Kam paredzēts |
|---|---|
| `index.html` | Sākumlapa: hero, zīmoli, 7 kategoriju bento, 10 sek. dronu meklētājs, pārdotākie, B2B bloks, LV likumi, BUJ |
| `shop.html` | Veikals ar filtriem (cena, ES klase C0/C1/C2, zīmols, ES noliktava, meklēšana, kārtošana) |
| `product.html` | Produkta lapa ar specifikāciju, ES/LV likumu brīdinājumu, cross-sell aksesuāriem un SEO JSON-LD |
| `b2b.html` | Industriālo (Matrice, Zenmuse, Dock 3) un Agro (Agras T25P–T100, XAG) dronu sadaļa + piedāvājuma forma |
| `checkout.html` | Pasūtījuma noformēšana: Stripe (karte / Apple Pay / Google Pay) + Bankas pārskaitījums + atlaižu kodi (`SKY5`) |
| `success.html` | Pasūtījuma apstiprinājuma lapa ar bankas rekvizītiem |
| `info.html` | Piegāde, 14 d. atgriešana, LV dronu likumi (CAA), BUJ, distances līgums, privātuma politika |
| `admin.html` | **Tavs vadības panelis** (PIN: `2026`): uzcenojuma kalkulators, peļņa pēc Stripe un PVN, AliExpress EU saites, CSV eksports, pasūtījumu un B2B žurnāls |
| `js/config.js` | Uzņēmuma rekvizīti, uzcenojuma pakāpes, piegādes cenas, atlaižu kodi, cenu dzinējs |
| `js/products.js` | 48 atlasīti produkti visos segmentos (no 18 € iesācēju līdz 23 900 € agro droniem) |
| `netlify/functions/checkout.js` | Servera Stripe Checkout funkcija (cenas pārrēķina serverī — droši pret viltošanu) |

---

## 2. Kā palaist veikalu internetā (15 minūtes, 0 €/mēn)

### 1. solis — Ieraksti savus rekvizītus
Atver `js/config.js` un nomaini:
- `company`: uzņēmuma nosaukums, reģ. nr., PVN nr., e-pasts, telefons, IBAN konts.
- `adminPin`: nomaini no `"2026"` uz savu kodu.
- `web3formsKey`: reģistrējies bez maksas **[web3forms.com](https://web3forms.com)** → ievadi savu e-pastu → saņem `Access Key` un ielīmē `js/config.js`. Tad katrs pasūtījums un B2B pieprasījums uzreiz nāks uz tavu e-pastu.

### 2. solis — Publicē internetā (Netlify, bez maksas)
1. Izveido bezmaksas kontu **[netlify.com](https://www.netlify.com)** un **[github.com](https://github.com)**.
2. Augšupielādē visu `dronu-veikals` mapi GitHub repozitorijā un pieslēdz to Netlify (*Add new site → Import from Git*).
3. Netlify automātiski nolasīs `netlify.toml` un `package.json`, uzinstalēs `stripe` un palaidīs gan mājaslapu, gan karšu apmaksu.
4. Pievieno savu domēnu (piem., `aeronord.lv` ~12 €/gadā no NIC.lv).

### 3. solis — Pieslēdz Stripe (kartes, Apple Pay, Google Pay)
1. Reģistrējies **[stripe.com](https://stripe.com)** (atbalsta Latvijas SIA un pašnodarbinātos).
2. Stripe panelī nokopē `Secret key` (`sk_live_...` vai testēšanai `sk_test_...`).
3. Netlify → *Site configuration → Environment variables* → pievieno:
   - Key: `STRIPE_SECRET_KEY`
   - Value: tava Stripe atslēga
4. Nospied *Trigger deploy* — karšu apmaksa strādā!

---

## 3. Uzcenojuma un peļņas stratēģija (jau iebūvēta)

Veikals automātiski rēķina cenu pēc diferencētas tabulas (`js/config.js`), ievērojot tirgus cenas griestus (−2% zem konkurentu MSRP) un minimālo 8% maržu:

| Piegādātāja cena | Uzcenojums | Segmenti | Reālā peļņas loma |
|---|---|---|---|
| ≤ 50 € | **+80%** | Aksesuāri, ND filtri, futrāļi, mini droni | **Galvenais peļņas dzinējs** (augsta marža, maz konkurences) |
| 51–150 € | **+60%** | Iesācēju GPS droni (K9 Max, KF102, u.c.) | Liels pārdošanas apjoms, labi strādā TikTok/Meta reklāmās |
| 151–400 € | **+40%** | Potensic Atom 2, FIMI, SJRC, BetaFPV, DJI Neo/Mini 4K | Zelta vidusceļš |
| 401–1 000 € | **+25%** | DJI Mini 5 Pro, Air 3S, Avata 2/360 | Zīmola vilcēji (piesaista trafiku + pārdod aksesuārus klāt) |
| 1 001–3 000 € | **+15%** | DJI Mavic 4 Pro, Fly More komplekti | Augsta čeka vērtība |
| > 3 000 € | **+10%** | Industriālie & Agro (B2B) | Liela peļņa naudā (600–2 000 € par vienu darījumu) |
| Pakalpojumi | **100%** | CAA reģistrācijas palīdzība (39 €), apmācība (89 €) | Tīra peļņa, palielina klientu uzticību |

---

## 4. Kā izpildīt pasūtījumus no AliExpress ES noliktavām

1. Atver `admin.html` (PIN `2026`). Katram produktam labajā malā ir poga **AliExpress ↗**, kas uzreiz atver meklēšanu ar atlasītu ES noliktavu (`ES` Spānija, `PL` Polija, `DE` Vācija, `CZ` Čehija).
2. **Svarīgi pirms pasūtīšanas:**
   - Pārbaudi, vai piegādātāja lapā ir izvēlēts **Ships from: Spain / Poland / Germany / Czechia** un piegāde ir **3–7 dienas** (DPD, InPost, Correos, DHL).
   - Ja rāda 2–3 nedēļas, tā ir Ķīnas noliktava — izvēlies citu tirgotāju!
   - **Baterijas:** atsevišķus lielos LiPo akumulatorus ne visi ES pārdevēji sūta uz Latviju (ADR noteikumi) — vienmēr pārbaudi piegādi uz LV pirms publicēšanas.
3. **Automatizācijai (kad būs >5 pasūtījumi dienā):**
   - `admin.html` nospied **Eksportēt CSV (DSers / Excel)** — vari importēt katalogu **DSers** (oficiālais AliExpress dropshipping rīks) vai savā izklājlapā.
4. **Industriālie un Agro droni (B2B):**
   - Tos **NEPASŪTI** no AliExpress! Kad caur `b2b.html` atnāk pieprasījums, pieprasi dīlera cenu no oficiāliem ES/Baltijas izplatītājiem (piem., Polijas/Vācijas DJI Enterprise & Agriculture vairumtirgotājiem), pievieno savus 8–12% un izraksti PVN rēķinu.

---

## 5. Juridiskie un nodokļu jautājumi Latvijā

- **Uzņēmuma forma:** Ieteicams **SIA** (vai mazkapitāla SIA) — vieglāk pieslēgt Stripe, izrakstīt PVN rēķinus B2B klientiem un ierobežot atbildību.
- **PVN:** Ja apgrozījums pārsniedz 50 000 € 12 mēnešos (vai pērc pakalpojumus/preces ES ar PVN reģistrāciju), jāreģistrējas VID PVN maksātāju reģistrā. `admin.html` jau parāda peļņu gan bruto, gan pēc PVN.
- **Patērētāju tiesības (PTAC):** 14 dienu atteikuma tiesības un 2 gadu garantija. Iekļauj cenā ~3–5% rezervi iespējamām atgriešanām (īpaši lētajai elektronikai).
- **Preču zīmes:** Nepozicionē sevi kā "Oficiālais DJI dīleris", ja neesi parakstījis līgumu ar DJI — raksti "Neatkarīgs dronu veikals".

---

## 6. Pirmie mārketinga soļi

1. **TikTok / Instagram Reels:** īsi 10–15 sek. video ar budžeta droniem (K9 Max, DJI Neo 2, BetaFPV Cetus X) — vislētākais trafiks.
2. **Google Shopping & Meklēšana:** atslēgvārdi *"droni latvijā"*, *"dji mini 5 pro cena"*, *"droni bērniem"*, *"lauksaimniecības droni"*.
3. **Salidzini.lv / KurPirkt.lv:** kad veikals ir tiešsaistē, var pievienot XML produktu plūsmu (no `js/products.js`), lai piesaistītu pircējus, kas jau gatavi pirkt.
4. **B2B tiešā uzrunāšana:** zemnieku saimniecības (Agras T70P/T100), saules parku un jumtu inspektori (Matrice 4T), ģeodēzisti (Matrice 4E / L2).
