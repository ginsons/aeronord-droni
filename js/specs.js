/* =========================================================
   PILNĀ TEHNISKĀ SPECIFIKĀCIJA + KOMPLEKTĀCIJA (product.html)
   Katram modelim: rows = [ [nosaukums_LV, vērtība], ... ], box = "Kas ir komplektā"
   ========================================================= */
window.PRODUCT_SPECS = {
  /* ---------------- STARTER ---------------- */
  "e88-pro": {
    rows: [
      ["Video / foto", "Dual 4K* (reāli 720p Wi-Fi FPV)"],
      ["Stabilizācija", "Augstuma noturēšana (barometrs)"],
      ["Motori", "Suku motori (saliekami spārni)"],
      ["Akumulators", "3.7V 1800 mAh LiPo (~12 min)"],
      ["Vadība", "2.4 GHz pults + telefona lietotne"]
    ],
    box: "Drons E88 Pro, pults, 1× akumulators, USB uzlādes kabelis, rezerves propelleri, aizsargi, soma, instrukcija"
  },
  "hs210": {
    rows: [
      ["Lidošanas režīmi", "3 ātrumi, 360° apgrieziens, Headless Mode"],
      ["Drošība", "Pilni propelleru aizsargi (drošs iekštelpās)"],
      ["Akumulatori", "3× 3.7V 250 mAh (kopā ~21 min)"],
      ["Vadība", "2.4 GHz bērniem draudzīga pults"]
    ],
    box: "Drons Holy Stone HS210, pults, 3× akumulatori, 2× USB lādētāji, rezerves propelleri, instrukcija"
  },
  "k9-max": {
    rows: [
      ["Video / foto", "Dual 4K* ESC regulējama kamera"],
      ["Sensori", "Optiskā plūsma + 360° IR šķēršļu sensori"],
      ["Motori", "Bezsuku motori (klusi un izturīgi)"],
      ["Akumulators", "3.7V 1800 mAh (~15 min)"],
      ["Vadība", "2.4 GHz pults + Wi-Fi FPV lietotne"]
    ],
    box: "Drons K9 Max, pults, šķēršļu sensora modulis, akumulators, USB kabelis, rezerves propelleri, soma"
  },
  "kf102-max": {
    rows: [
      ["Stabilizācija", "2-asu mehānisks gimbal + EIS"],
      ["Navigācija", "GPS + GLONASS + automātiska atgriešanās (RTH)"],
      ["Motori", "Bezsuku 1503 motori"],
      ["Vējnoturība", "Līdz 8 m/s (4. līmenis)"],
      ["Akumulators", "7.4V 2200 mAh (~25 min)"],
      ["Atmiņa", "microSD līdz 128 GB"]
    ],
    box: "Drons KF102 Max, GPS pults, akumulators, USB-C kabelis, rezerves propelleri, soma"
  },
  "sjrc-f11s": {
    rows: [
      ["Stabilizācija", "2-asu mehānisks gimbal + EIS"],
      ["Navigācija", "GPS + sekošana (Follow Me) + punktu maršruti"],
      ["Video pārraide", "5 GHz Wi-Fi līdz 3 km (atklātā laukā)"],
      ["Vējnoturība", "Līdz 9 m/s (5. līmenis)"],
      ["Akumulators", "11.1V 2500 mAh (~26 min)"],
      ["Atmiņa", "microSD līdz 128 GB"]
    ],
    box: "Drons SJRC F11S 4K Pro, pults, akumulators, USB kabelis, rezerves propelleri, cieta pārnēsāšanas soma"
  },
  "sjrc-f22s": {
    rows: [
      ["Stabilizācija", "2-asu mehānisks gimbal + EIS"],
      ["Šķēršļu sensori", "Lāzera šķēršļu izvairīšanās modulis"],
      ["Navigācija", "GPS + RTH + Waypoints + Orbit"],
      ["Vējnoturība", "Līdz 10 m/s (5. līmenis)"],
      ["Akumulators", "11.1V 3500 mAh (~35 min)"],
      ["Atmiņa", "microSD līdz 128 GB"]
    ],
    box: "Drons SJRC F22S 4K Pro, lāzera sensors, pults, akumulators, uzlādes kabelis, soma"
  },
  "hs360s": {
    rows: [
      ["Kamera", "4K UHD (3840×2160) 1/3\" CMOS, 90° regulējama"],
      ["Navigācija", "GPS + GLONASS + automātiska atgriešanās"],
      ["Motori", "Bezsuku motori"],
      ["Vējnoturība", "Līdz 8 m/s"],
      ["Akumulators", "7.4V 2000 mAh (~30 min)"],
      ["Atmiņa", "microSD līdz 128 GB"]
    ],
    box: "Drons Holy Stone HS360S, pults, akumulators, USB-C kabelis, rezerves propelleri, soma"
  },
  "ruko-f11pro2": {
    rows: [
      ["Stabilizācija", "3-asu mehānisks gimbal"],
      ["Kamera", "4K/30fps video, 6K foto, Sony sensors"],
      ["Navigācija", "GPS + Follow Me + Waypoints + RTH"],
      ["Vējnoturība", "Līdz 10.5 m/s (5–6. līmenis)"],
      ["Akumulatori", "2× 11.1V 3200 mAh (kopā līdz 70 min)"],
      ["Signāls", "Digitālais links līdz 6 km"]
    ],
    box: "Drons Ruko F11 Pro 2, pults, 2× akumulatori, USB-C kabelis, rezerves propelleri, pārnēsāšanas soma"
  },

  /* ---------------- MINI <250g ---------------- */
  "dji-neo": {
    rows: [
      ["Kamera", "1/2\" CMOS, 4K/30fps, 12 MP, RockSteady + HorizonBalancing"],
      ["Lidošanas režīmi", "Palmu pacelšanās, AI sekošana, QuickShots, balss vadība"],
      ["Vējnoturība", "Līdz 8 m/s (4. līmenis)"],
      ["Iebūvētā atmiņa", "22 GB (nav microSD slota)"],
      ["Akumulators", "1435 mAh (~18 min)"],
      ["Vadība", "Bez pults (poga uz drona), telefons Wi-Fi, vai DJI RC / Goggles"]
    ],
    box: "Drons DJI Neo, 1× akumulators, propelleru aizsargi, rezerves propelleri, USB-C kabelis"
  },
  "dji-neo2": {
    rows: [
      ["Kamera", "4K/60fps HDR, uzlabots nakts režīms, RockSteady"],
      ["Šķēršļu sensori", "Visvirzienu (omnidirectional) šķēršļu noteikšana"],
      ["Vējnoturība", "10.7 m/s (5. līmenis)"],
      ["Akumulators", "1606 mAh (~19 min, ~17 min ar aizsargiem)"],
      ["Vadība", "Palmu pacelšanās, žesti, balss, telefons vai DJI O4 pults (līdz 10 km)"]
    ],
    box: "Drons DJI Neo 2, 1× akumulators, propelleru aizsargi, rezerves propelleri, USB-C kabelis"
  },
  "dji-neo2-fmc": {
    rows: [
      ["Kamera", "4K/60fps HDR, RockSteady stabilizācija"],
      ["Šķēršļu sensori", "Visvirzienu šķēršļu noteikšana"],
      ["Vējnoturība", "10.7 m/s (5. līmenis)"],
      ["Akumulatori", "3× 1606 mAh (kopā līdz 57 min)"],
      ["Video pārraide", "DJI O4 līdz 10 km (ar komplekta pulti)"]
    ],
    box: "Drons DJI Neo 2, DJI RC-N3 pults, 3× akumulatori, divvirzienu uzlādes centrs, aizsargi, kabeļi"
  },
  "dji-flip": {
    rows: [
      ["Kamera", "1/1.3\" CMOS, 48 MP, 4K/60fps HDR, 4K/100fps slow-mo, 3-ass gimbal"],
      ["Dizains", "Pilnībā salokāmi oglekļa šķiedras propelleru aizsargi"],
      ["Šķēršļu sensori", "Priekšējais 3D infrasarkanais sensors"],
      ["Vējnoturība", "10.7 m/s (5. līmenis)"],
      ["Video pārraide", "DJI O4 līdz 13 km"],
      ["Akumulators", "3110 mAh (~31 min)"]
    ],
    box: "Drons DJI Flip, DJI RC-N3 pults, 1× akumulators, rezerves propelleri, gimbal aizsargs, USB-C kabelis"
  },
  "dji-mini4k": {
    rows: [
      ["Kamera", "1/2.3\" CMOS, 4K/30fps, 12 MP, 3-asu mehānisks gimbal"],
      ["Video pārraide", "DJI O2 līdz 10 km (HD 720p tiešraide)"],
      ["Vējnoturība", "10.7 m/s (5. līmenis)"],
      ["Navigācija", "GPS + GLONASS + Galileo, Smart RTH"],
      ["Akumulators", "2250 mAh (~31 min)"],
      ["Atmiņa", "microSD līdz 256 GB (U3/V30)"]
    ],
    box: "Drons DJI Mini 4K, DJI RC-N1C pults, 1× akumulators, rezerves propelleri, kabeļi, skrūvgriezis"
  },
  "dji-mini4pro": {
    rows: [
      ["Kamera", "1/1.3\" CMOS, 48 MP, 4K/60fps HDR, 4K/100fps, 10-bit D-Log M"],
      ["Gimbal", "3-asu, patiesa vertikālā filmēšana (90° rotācija)"],
      ["Šķēršļu sensori", "Visvirzienu (omnidirectional) + APAS 5.0 + ActiveTrack 360°"],
      ["Video pārraide", "DJI O4 līdz 20 km (1080p/60fps)"],
      ["Vējnoturība", "10.7 m/s (5. līmenis)"],
      ["Akumulators", "2590 mAh (~34 min)"]
    ],
    box: "Drons DJI Mini 4 Pro, DJI RC-N2 pults, 1× akumulators, rezerves propelleri, gimbal aizsargs, USB-C kabeļi"
  },
  "dji-mini5pro": {
    rows: [
      ["Kamera", "1 collas 50 MP CMOS, f/1.8, 4K/60fps HDR, 10-bit D-Log M"],
      ["Gimbal", "3-asu, 225° rotācija + patiesa vertikālā filmēšana"],
      ["Šķēršļu sensori", "Visvirzienu + priekšējais LiDAR nakts redzamībai"],
      ["Video pārraide", "DJI O4+ līdz 20 km"],
      ["Vējnoturība", "12 m/s (6. līmenis)"],
      ["Akumulators", "Standarta ~36 min (līdz 52 min ar Plus akumulatoru)"]
    ],
    box: "Drons DJI Mini 5 Pro, DJI RC-N3 pults, 1× akumulators, rezerves propelleri, gimbal aizsargs, USB-C kabeļi"
  },
  "dji-mini5pro-fmc": {
    rows: [
      ["Kamera", "1 collas 50 MP CMOS, 4K/60fps HDR, 10-bit D-Log M"],
      ["Pults", "DJI RC 2 ar iebūvētu 5.5\" 700 nit spilgtu ekrānu"],
      ["Šķēršļu sensori", "Visvirzienu + priekšējais LiDAR nakts šķēršļu noteikšanai"],
      ["Vējnoturība", "12 m/s (6. līmenis)"],
      ["Akumulatori", "3× akumulatori (kopā līdz 108 min) + uzlādes centrs"]
    ],
    box: "Drons DJI Mini 5 Pro, DJI RC 2 ekrāna pults, 3× akumulatori, uzlādes centrs, plecu soma, rezerves propelleri, kabeļi"
  },
  "potensic-atom-se": {
    rows: [
      ["Kamera", "1/3\" Sony CMOS, 12 MP, 4K/30fps, ShakeVanish EIS"],
      ["Navigācija", "GPS + GLONASS + Galileo, Follow Me, Waypoints"],
      ["Video pārraide", "PixSync 2.0 līdz 4 km"],
      ["Vējnoturība", "10.7 m/s (5. līmenis)"],
      ["Akumulators", "2500 mAh (~31 min)"]
    ],
    box: "Drons Potensic Atom SE, pults, 1× akumulators, 8× rezerves propelleri, USB-C / Lightning kabeļi"
  },
  "potensic-atom2": {
    rows: [
      ["Kamera", "1/2\" Sony CMOS, 48 MP, 4K/30fps HDR, AI nakts režīms"],
      ["Stabilizācija", "3-asu mehānisks gimbal + vertikālais režīms"],
      ["Gudrās funkcijas", "AI Subject Tracking (Spotlight, Follow, Parallel)"],
      ["Video pārraide", "PixSync 4.0 līdz 10 km (1080p)"],
      ["Vējnoturība", "10.7 m/s (5. līmenis)"],
      ["Akumulators", "2230 mAh (~32 min)"]
    ],
    box: "Drons Potensic Atom 2, pults, 1× akumulators, rezerves propelleri, USB-C kabeļi, instrukcija"
  },
  "potensic-atom2-fmc": {
    rows: [
      ["Kamera", "1/2\" Sony CMOS, 48 MP, 4K HDR, 3-asu mehānisks gimbal"],
      ["Video pārraide", "PixSync 4.0 līdz 10 km"],
      ["Vējnoturība", "10.7 m/s (5. līmenis)"],
      ["Akumulatori", "3× akumulatori (kopā līdz 96 min) + ātrās uzlādes centrs"]
    ],
    box: "Drons Potensic Atom 2, pults, 3× akumulatori, paralēlais uzlādes centrs, plecu soma, rezerves propelleri"
  },
  "fimi-x8mini-v2": {
    rows: [
      ["Kamera", "1/2.6\" Sony 12 MP CMOS, 4K/30fps, 3-asu mehānisks gimbal"],
      ["Video pārraide", "TDMA RokLink līdz 9 km"],
      ["Vējnoturība", "10.7 m/s (5. līmenis)"],
      ["Akumulators", "USB-C tiešā uzlāde (~31 min ar standarta / ~37 min ar Plus)"]
    ],
    box: "Drons FIMI X8 Mini V2, pults, 1× akumulators, rezerves propelleri, USB-C kabeļi, instrukcija"
  },
  "hubsan-zino-mini-se": {
    rows: [
      ["Kamera", "1/2.6\" CMOS, 4K/30fps, 3-asu mehānisks gimbal"],
      ["Video pārraide", "SyncLeas 2.0 līdz 6 km"],
      ["Vējnoturība", "10.7 m/s (5. līmenis)"],
      ["Akumulators", "3000 mAh (~45 min ideālos apstākļos)"]
    ],
    box: "Drons Hubsan Zino Mini SE, pults, 1× akumulators, rezerves propelleri, uzlādes kabeļi"
  },

  /* ---------------- PRO ---------------- */
  "fimi-x8se": {
    rows: [
      ["Kamera", "1/2\" Sony 48 MP CMOS, 4K/30fps HDR, f/1.6, 3-asu gimbal"],
      ["Video pārraide", "RokLink 3. paaudze līdz 10 km"],
      ["Vējnoturība", "Līdz 17 m/s (8. līmenis — izcila stabilitāte vējā)"],
      ["Noturība", "Lietus un sniega šļakatu izturība"],
      ["Akumulators", "4500 mAh (~35 min)"]
    ],
    box: "Drons FIMI X8SE 2022 V2, pults, 1× akumulators, lādētājs, rezerves propelleri, kabeļi"
  },
  "dji-air3s": {
    rows: [
      ["Kameras", "Platleņķa 1\" 50 MP (24 mm) + vidējā tele 1/1.3\" 48 MP (70 mm)"],
      ["Video", "4K/60fps HDR, 4K/120fps slow-mo, 10-bit D-Log M / HLG"],
      ["Šķēršļu sensori", "Visvirzienu + priekšējais LiDAR nakts šķēršļu noteikšanai"],
      ["Video pārraide", "DJI O4 līdz 20 km"],
      ["Iebūvētā atmiņa", "42 GB + microSD slots"],
      ["Vējnoturība", "12 m/s"],
      ["Akumulators", "4276 mAh (~45 min)"]
    ],
    box: "Drons DJI Air 3S, DJI RC-N3 pults, 1× akumulators, rezerves propelleri, gimbal aizsargs, USB-C kabeļi"
  },
  "dji-air3s-fmc": {
    rows: [
      ["Kameras", "1\" 50 MP platleņķa + 70 mm 48 MP tele, 4K/120fps"],
      ["Pults", "DJI RC 2 ar iebūvētu 5.5\" ekrānu"],
      ["Šķēršļu sensori", "Visvirzienu + priekšējais LiDAR"],
      ["Iebūvētā atmiņa", "42 GB + microSD"],
      ["Akumulatori", "3× akumulatori (kopā līdz 135 min) + uzlādes centrs"]
    ],
    box: "Drons DJI Air 3S, DJI RC 2 ekrāna pults, 3× akumulatori, uzlādes centrs, ND filtru komplekts, plecu soma"
  },
  "dji-mavic4pro": {
    rows: [
      ["Kameras", "4/3 100 MP Hasselblad + 70 mm tele + 168 mm tele"],
      ["Video", "6K/60fps HDR, 4K/120fps, 10-bit D-Log"],
      ["Gimbal", "360° Infinity Gimbal (brīva rotācija un 70° uz augšu)"],
      ["Šķēršļu sensori", "Visvirzienu + nakts LiDAR"],
      ["Video pārraide", "DJI O4+ līdz 30 km"],
      ["Vējnoturība", "12 m/s"],
      ["Akumulators", "95 Wh (~51 min lidojums)"]
    ],
    box: "Drons DJI Mavic 4 Pro, DJI RC 2 ekrāna pults, 1× akumulators, 100W lādētājs, rezerves propelleri, aizsargs"
  },
  "dji-mavic4pro-fmc": {
    rows: [
      ["Kameras", "4/3 100 MP Hasselblad + 2 tele kameras, 6K/60fps HDR"],
      ["Gimbal", "360° Infinity Gimbal"],
      ["Vējnoturība", "12 m/s"],
      ["Akumulatori", "3× 95 Wh (kopā līdz 150 min) + 240W paralēlā uzlāde"]
    ],
    box: "Drons DJI Mavic 4 Pro, DJI RC 2 pults, 3× akumulatori, 240W ātrais lādētājs, uzlādes centrs, plecu soma, ND filtri"
  },

  /* ---------------- FPV ---------------- */
  "betafpv-cetus-x": {
    rows: [
      ["Lidošanas režīmi", "Normal (stabilizēts), Sport, Manual (Acro) + Turtle Mode"],
      ["Video", "Analog FPV C04 kamera (25–400 mW VTX)"],
      ["Vadības protokols", "ExpressLRS 2.4 GHz (pults LiteRadio 3)"],
      ["Brilles", "VR03 FPV brilles ar DVR video ierakstu"],
      ["Akumulatori", "2× 1S 450 mAh (strādā 2S pārī, ~5 min)"]
    ],
    box: "Drons Cetus X, VR03 FPV brilles, LiteRadio 3 pults, 4× 1S akumulatori, lādētājs, soma"
  },
  "betafpv-meteor75pro": {
    rows: [
      ["Video sistēma", "DJI O4 Air Unit (4K/60fps digitālais HD video)"],
      ["Rāmis", "75 mm izturīgs whoop rāmis ar 45 mm propelleriem"],
      ["Uztvērējs", "ExpressLRS 2.4 GHz (BNF — vajadzīga ELRS pults un DJI brilles)"],
      ["Akumulators", "1S 550 mAh LiHV (~4–5 min)"]
    ],
    box: "Drons Meteor75 Pro O4 (BNF), 2× 1S akumulatori, rezerves propelleri, USB-C adapteris"
  },
  "geprc-cinelog35": {
    rows: [
      ["Video sistēma", "DJI O4 Air Unit Pro (4K/120fps, 10-bit D-Log M)"],
      ["Rāmis", "3.5\" cinewhoop ar slāpētiem propelleru aizsargiem"],
      ["Uztvērējs", "ELRS 2.4 GHz vai TBS Crossfire (BNF)"],
      ["Ieteicamais akum.", "6S 1050–1300 mAh LiPo (~6–8 min)"]
    ],
    box: "Drons GEPRC Cinelog35 V2 O4 Pro (BNF), rezerves propelleri, baterijas siksnas, GoPro stiprinājums"
  },
  "iflight-nazgul-f5": {
    rows: [
      ["Video sistēma", "DJI O4 Air Unit Pro (4K/120fps)"],
      ["Rāmis", "5\" oglekļa šķiedras freestyle rāmis ar LED sānu paneļiem"],
      ["Motori", "XING2 2207 1855KV (6S)"],
      ["Uztvērējs", "ELRS 2.4 GHz (BNF)"],
      ["Ieteicamais akum.", "6S 1300–1480 mAh LiPo (~6–7 min)"]
    ],
    box: "Drons iFlight Nazgul Evoque F5 V2 6S O4 (BNF), 2× propelleru komplekti, baterijas siksnas"
  },
  "dji-avata2-fmc": {
    rows: [
      ["Kamera", "1/1.3\" CMOS, 4K/60fps HDR, 155° ultra-platleņķis, 10-bit D-Log M"],
      ["Brilles & pults", "DJI Goggles 3 (micro-OLED 1080p) + RC Motion 3"],
      ["Video pārraide", "DJI O4 līdz 13 km"],
      ["Iebūvētā atmiņa", "46 GB + microSD"],
      ["Akumulatori", "3× akumulatori (~23 min katrs, kopā 69 min)"]
    ],
    box: "Drons DJI Avata 2, Goggles 3, RC Motion 3, 3× akumulatori, uzlādes centrs, plecu soma"
  },
  "dji-avata360": {
    rows: [
      ["Kamera", "Duālais 1\" 360° sensors, 8K/60fps HDR 360° video"],
      ["Priekšrocība", "Izvēlies jebkuru kadra leņķi pēc lidojuma (reframing)"],
      ["Video pārraide", "DJI O4+ līdz 13 km"],
      ["Akumulatori", "3× akumulatori + Motion Fly More komplekts"]
    ],
    box: "Drons DJI Avata 360, FPV brilles, Motion kontrolieris, 3× akumulatori, uzlādes centrs, soma"
  },
  "dji-goggles-n3": {
    rows: [
      ["Ekrāns", "1080p 60 Hz LCD, 54° redzes lauks (der virs brillēm)"],
      ["Savietojamība", "DJI Avata 2, DJI Neo / Neo 2, DJI O4 Air Unit"],
      ["Video pārraide", "DJI O4 ar zemu aizturi (~31 ms)"],
      ["Darbības laiks", "Līdz 2.7 stundām (iebūvēts akumulators galvas lentē)"]
    ],
    box: "DJI Goggles N3 brilles, galvas lente ar akumulatoru, instrukcija"
  },
  "radiomaster-pocket": {
    rows: [
      ["Protokols", "Iebūvēts ExpressLRS 2.4 GHz (250 mW)"],
      ["Stiki", "Hall Effect sensori (precīzi, salokāmi gali)"],
      ["Programmatūra", "EdgeTX + USB-C pieslēgums FPV simulatoriem datorā"],
      ["Barošana", "2× 18650 akumulatori (nav iekļauti, USB-C uzlāde)"]
    ],
    box: "RadioMaster Pocket ELRS pults, mīksts futrālis, USB-C kabelis, mīkstākas atsperes"
  },

  /* ---------------- ENTERPRISE ---------------- */
  "dji-matrice4e": {
    rows: [
      ["Kameras", "4/3 20 MP platleņķa (mehānisks slēdzis) + 70 mm + 168 mm tele"],
      ["Precizitāte", "Iebūvēts RTK modulis + lāzera tālmērs (LRF līdz 1800 m)"],
      ["Kartēšana", "0.5 sek. uzņemšanas intervāls, Smart 3D Capture"],
      ["Vējnoturība", "12 m/s"],
      ["Lidojuma laiks", "Līdz 49 min"],
      ["Pults", "DJI RC Plus 2 Enterprise (7\" 1400 nit ekrāns)"]
    ],
    box: "DJI Matrice 4E, DJI RC Plus 2 pults, akumulators, 100W uzlādes centrs, microSD, ciets koferis"
  },
  "dji-matrice4t": {
    rows: [
      ["Termokamera", "640×512 @ 30 Hz (1280×1024 augstas izšķirtspējas režīms)"],
      ["Optika", "48 MP platleņķa + 70 mm + 168 mm tele (līdz 112× hibrīda zoom) + NIR"],
      ["Precizitāte", "RTK modulis + lāzera tālmērs (līdz 1800 m)"],
      ["Vējnoturība", "12 m/s"],
      ["Lidojuma laiks", "Līdz 49 min"]
    ],
    box: "DJI Matrice 4T, DJI RC Plus 2 Enterprise pults, akumulators, uzlādes centrs, ciets koferis"
  },
  "dji-matrice400": {
    rows: [
      ["Maks. kravnesība", "Līdz 6 kg (atbalsta līdz 4 moduļiem vienlaikus)"],
      ["Aizsardzība", "IP55 (lietus, putekļi), darba temp. −20°C līdz +50°C"],
      ["Šķēršļu sensori", "Rotējošais LiDAR + mmWave radars (redz pat elektrības vadus)"],
      ["Vējnoturība", "12 m/s"],
      ["Lidojuma laiks", "Līdz 59 min (O4 Enterprise Enhanced līdz 40 km)"]
    ],
    box: "DJI Matrice 400 platforma, DJI RC Plus 2 Enterprise, transporta koferis (kameras un akumulatori pēc komplektācijas)"
  },
  "dji-zenmuse-h30t": {
    rows: [
      ["Termokamera", "1280×1024 infrasarkanā kamera (līdz 1600°C mērīšana)"],
      ["Zoom kamera", "40 MP, 34× optiskais / 400× digitālais zoom + nakts redze"],
      ["Tālmērs", "Lāzera tālmērs līdz 3000 m"],
      ["Aizsardzība", "IP54, savietojama ar Matrice 350 / 400"]
    ],
    box: "DJI Zenmuse H30T kamera, aizsargkoferis, tīrīšanas piederumi"
  },
  "dji-zenmuse-l2": {
    rows: [
      ["LiDAR", "5 atstarojumi, 240 000 punkti/sek., darbības attālums līdz 450 m"],
      ["RGB kamera", "4/3 20 MP CMOS ar mehānisko slēdzi"],
      ["Precizitāte", "Vertikālā 4 cm / horizontālā 5 cm (no 150 m augstuma)"],
      ["Savietojamība", "DJI Matrice 350 RTK / Matrice 400"]
    ],
    box: "DJI Zenmuse L2 LiDAR modulis, microSD karte, ciets transporta koferis"
  },
  "dji-dock3": {
    rows: [
      ["Drons komplektā", "DJI Matrice 4TD (IP55, termokamera + zoom + lāzera tālmērs)"],
      ["Stacijas aizsardzība", "IP56, darba temp. −30°C līdz +50°C (iebūvēts kondicionieris)"],
      ["Barošana", "AC 100–240V + iebūvēts 12V/12Ah rezerves akumulators (>4 h)"],
      ["Vējnoturība", "12 m/s pacelšanās/nolaišanās"],
      ["Vadība", "Pilnībā autonoma caur DJI FlightHub 2 (24/7)"]
    ],
    box: "DJI Dock 3 stacija, Matrice 4TD drons, montāžas piederumi, rezerves kabeļi"
  },

  /* ---------------- AGRO ---------------- */
  "dji-agras-t25p": {
    rows: [
      ["Svars / MTOW", "~33 kg (ar akum.) · Maks. pacelšanās masa 53–60 kg"],
      ["Smidzināšanas tvertne", "20 L (20 kg), 2–4 centrbēdzes sprauslas"],
      ["Plūsmas ātrums", "16 L/min (2 sprauslas) / 24 L/min (4 sprauslas)"],
      ["Smidzināšanas platums", "4–7 m (3 m augstumā)"],
      ["Izkliedes kravnesība", "25 kg (sēklas, minerālmēsli)"],
      ["Akumulators", "DB800 (15 500 mAh), ātrā uzlāde ~9 min"],
      ["Drošība", "Aktīvais fāzētais radars + binokulārā redze"]
    ],
    box: "DJI Agras T25P, RC Plus pults, akumulatori un ātrais lādētājs (pēc izvēlētā komplekta)"
  },
  "dji-agras-t70p": {
    rows: [
      ["Svars / MTOW", "~52 kg (ar akum.) · Maks. pacelšanās masa līdz 126 kg"],
      ["Smidzināšanas tvertne", "70 L (70 kg)"],
      ["Plūsmas ātrums", "30 L/min (2 sprauslas) / 40 L/min (4 sprauslas)"],
      ["Smidzināšanas platums", "4–11 m"],
      ["Izkliedes kravnesība", "100 L / 70 kg"],
      ["Akumulators", "DB1580 (30 000 mAh) vai DB2160 (41 000 mAh), uzlāde ~9 min"],
      ["Drošība", "LiDAR + mmWave radars + FPV kamera"]
    ],
    box: "DJI Agras T70P, RC Plus pults, smidzināšanas/izkliedes modulis, akumulatori un lādētājs (pēc komplekta)"
  },
  "dji-agras-t100": {
    rows: [
      ["Svars / MTOW", "~75 kg (standarta) · Maks. pacelšanās masa līdz 177 kg"],
      ["Smidzināšanas tvertne", "100 L (100 kg)"],
      ["Plūsmas ātrums", "30 L/min (2 sprauslas) / 40 L/min (4 sprauslas)"],
      ["Smidzināšanas platums", "5–13 m"],
      ["Izkliedes / kravas sistēma", "150 L izkliede vai 100 kg kravas pacelšana"],
      ["Akumulators", "DB2160 (41 000 mAh, 52V), ātrā uzlāde 8–9 min"],
      ["Drošība", "LiDAR + fāzētais radars + nakts FPV"]
    ],
    box: "DJI Agras T100, RC Plus pults, smidzināšanas/izkliedes sistēma, DB2160 akumulatori un C12000 uzlāde"
  },
  "xag-p150": {
    rows: [
      ["Svars / MTOW", "~60 kg · Maks. pacelšanās masa līdz 130 kg"],
      ["Smidzināšanas tvertne", "70 L, rotējošās sprauslas līdz 30 L/min"],
      ["Izkliedes tvertne", "115 L (līdz 280 kg/min izkliedes ātrums)"],
      ["Smidzināšanas platums", "5–10 m"],
      ["Navigācija", "Pilnībā autonoma RTK lauka kartēšana + 4D radars"],
      ["Aizsardzība", "IPX6K (mazgājams ar ūdens strūklu)"]
    ],
    box: "XAG P150 Max platforma, vadības pults, smidzināšanas/izkliedes moduļi, akumulatori un ātrais lādētājs"
  },

  /* ---------------- CARGO 50–200 KG ---------------- */
  "cargo-50kg": {
    rows: [
      ["Maks. celtspēja", "50 kg (kravas kaste vai elektriskā vinča)"],
      ["Lidojuma laiks", "15–25 min ar pilnu slodzi (līdz 60 min ar hibrīda ģeneratoru)"],
      ["Signāla attālums", "Līdz 10 km (ar FPV un telemetriju)"],
      ["Vējnoturība", "12 m/s (6. līmenis)"],
      ["Drošība", "Duāls RTK + šķēršļu radars + automātiska atgriešanās"]
    ],
    box: "50 kg kravu drons, zemes vadības pults, kravas stiprinājuma / vinčas sistēma, transporta kaste"
  },
  "cargo-100kg": {
    rows: [
      ["Maks. celtspēja", "100 kg (1 akum.) / 85 kg (2 akum. režīmā)"],
      ["Konstrukcija", "8-asu koaksiālais oglekļa šķiedras rāmis"],
      ["Kravas sistēma", "Elektriskā vinča ar automātisko atkabināšanu vai kravas kaste"],
      ["Drošība", "Iebūvēts avārijas izpletnis + LiDAR + mmWave radars"],
      ["Vējnoturība", "12 m/s, aizsardzība IP55"]
    ],
    box: "100 kg kravu drons, pults ar ekrānu, kravas/vinčas sistēma, transporta kaste (akumulatori pēc komplekta)"
  },
  "cargo-150kg": {
    rows: [
      ["Maks. celtspēja", "150 kg"],
      ["Konstrukcija", "8-asu industriālais smagās kravas rāmis"],
      ["Barošana", "Augstas jaudas LiPo bloks vai benzīna-elektriskais hibrīda ģenerators"],
      ["Navigācija", "Duālais RTK + rezervēts lidojuma kontrolieris + FPV"],
      ["Vējnoturība", "12–14 m/s, aizsardzība IP55"]
    ],
    box: "150 kg industriālais kravu drons, zemes stacija, kravas āķis/vinča, pastiprināta transporta kaste"
  },
  "cargo-200kg": {
    rows: [
      ["Maks. celtspēja", "200 kg (MTOW virs 340 kg)"],
      ["Barošana", "Hibrīda ģeneratora vai lieljaudas akumulatoru sistēma"],
      ["Kravas sistēma", "Modulāra kravas platforma / elektriskā vinča"],
      ["Navigācija", "RTK + BVLOS gatavība + FPV + termokamera"],
      ["Vējnoturība", "Līdz 14 m/s, aizsardzība IP55"]
    ],
    box: "200 kg super-smagais kravu drons, profesionālā zemes stacija, kravas modulis, rūpnieciskā kaste"
  },

  /* ---------------- AKSESUĀRI ---------------- */
  "acc-nd-mini": {
    rows: [
      ["Savietojamība", "DJI Mini 4 Pro / Mini 5 Pro"],
      ["Filtri komplektā", "ND8, ND16, ND32, ND64, ND128, ND256 / CPL"],
      ["Materiāls", "Optiskais stikls ar daudzslāņu pārklājumu, alumīnija rāmis (~1 g/gab.)"]
    ],
    box: "6× ND/PL filtri, magnētiskā glabāšanas kastīte, tīrīšanas lupatiņa"
  },
  "acc-case-mini": {
    rows: [
      ["Savietojamība", "DJI Mini 4K / Mini 4 Pro / Mini 5 Pro"],
      ["Ietilpība", "Drons + RC-N2/N3 vai RC 2 pults + 3 akumulatori + uzlādes centrs + kabeļi"],
      ["Aizsardzība", "IP67 ūdensizturīgs, triecienizturīgs ABS korpuss ar EVA ieliktni"]
    ],
    box: "Ciets ūdensizturīgs futrālis ar precīzu putu ieliktni"
  },
  "acc-guard-mini": {
    rows: [
      ["Savietojamība", "DJI Mini 4 Pro / Mini 5 Pro"],
      ["Svars", "~42 g komplekts, ātra uzlikšana bez instrumentiem"]
    ],
    box: "360° propelleru aizsargu komplekts (4 daļas)"
  },
  "acc-pad": {
    rows: [
      ["Izmērs", "75 cm diametrs (salocītā veidā ~28 cm)"],
      ["Materiāls", "Ūdensizturīgs neilons, divpusējs (oranžs / zils)"]
    ],
    box: "Salokāms paliktnis, 3× zemes stiprinājuma mietiņi, soma"
  },
  "acc-batt-mini4": {
    rows: [
      ["Savietojamība", "DJI Mini 4 Pro / Mini 5 Pro"],
      ["Kapacitāte", "3850 mAh (28.4 Wh), lidojuma laiks līdz 45 min"],
      ["Svarīgi", "Ar šo akumulatoru drona masa pārsniedz 250 g"]
    ],
    box: "1× Intelligent Flight Battery Plus"
  },
  "acc-hub": {
    rows: [
      ["Jauda", "Līdz 100W USB-C Power Delivery (PD)"],
      ["Ietilpība", "Uzlādē līdz 4 akumulatoriem pēc kārtas + glabāšanas režīms (60%)"]
    ],
    box: "100W uzlādes centrs, USB-C kabelis"
  },
  "acc-sd128": {
    rows: [
      ["Kapacitāte", "128 GB"],
      ["Ātruma klase", "UHS-I U3, V30, A2 (lasīšana līdz 190 MB/s, rakstīšana līdz 90 MB/s)"],
      ["Piemērota", "4K/60fps un 4K/120fps dronu video ierakstam"]
    ],
    box: "1× SanDisk Extreme 128GB microSDXC + SD adapteris"
  },
  "acc-backpack": {
    rows: [
      ["Savietojamība", "DJI Air 3S / Mavic 4 Pro / Mini sērija / FPV"],
      ["Ietilpība", "Drons + pults + 4 akumulatori + 15.6\" klēpjdators + statīvs"],
      ["Materiāls", "Ūdeni atgrūdošs audums ar regulējamām starpsienām"]
    ],
    box: "Pro dronu mugursoma + lietus pārvalks"
  },
  "acc-lipo4s": {
    rows: [
      ["Parametri", "4S (14.8V), 1300 mAh, 120C izlādes strāva"],
      ["Spraudnis", "XT60 + JST-XHR balansa spraudnis"],
      ["Savietojamība", "5\" freestyle un sacīkšu FPV droni"]
    ],
    box: "4× 4S 1300mAh 120C LiPo akumulatori"
  },
  "acc-labels": {
    rows: [
      ["Materiāls", "Ugunsdroša metāla/alumīnija folijas uzlīme (iztur līdz 300°C)"],
      ["Personalizācija", "Iegravēts/uzdrukāts tavs CAA operatora numurs (LVA-...)"]
    ],
    box: "6× personalizētas operatora numura uzlīmes (dažādos izmēros)"
  },

  /* ---------------- PAKALPOJUMI ---------------- */
  "svc-setup": {
    rows: [
      ["Formāts", "Attālināti (videozvans / telefons) vai klātienē Rīgā"],
      ["Kas iekļauts", "Palīdzība e.caa.gov.lv reģistrācijā, A1/A3 testa sagatavošana, drona atjaunināšana un Remote ID iestatīšana"]
    ],
    box: "Pilna 1-pret-1 palīdzība līdz pirmajam legālajam lidojumam"
  },
  "svc-training": {
    rows: [
      ["Ilgums", "2 stundas praktiskā nodarbība brīvā dabā (Rīga / Pierīga)"],
      ["Programma", "Droša pacelšanās/nolaišanās, kameras iestatījumi, gudrie režīmi, rīcība ārkārtas situācijā"]
    ],
    box: "Individuāla 2 h praktiskā apmācība ar instruktoru"
  },
  "svc-b2b-demo": {
    rows: [
      ["Formāts", "Konsultācija un demonstrācija uzņēmumiem un saimniecībām"],
      ["Kas iekļauts", "Modeļa izvēle, ROI aprēķins, līzinga/subsīdiju iespējas, pilotu apmācība"]
    ],
    box: "Individuāls B2B piedāvājums un konsultācija"
  },

  /* ---------------- ELEKTRISKIE KVADROCIKLI ---------------- */
  "quad-6v-mini": {
    rows: [
      ["Vecums", "1,5 – 4 gadi"],
      ["Akumulators", "6V 4.5Ah (braukšanas laiks ~45–60 min)"],
      ["Motora jauda", "25W (1× motors)"],
      ["Maks. ātrums", "3 km/h (drošs gājēja temps)"],
      ["Maks. slodze", "25 kg"],
      ["Riepas", "Plati nodilumizturīgi PP riteņi (iekštelpām un pagalmam)"],
      ["Funkcijas", "Priekšējais LED lukturis, iebūvēta mūzika, pedāļa vadība"],
      ["Uzlādes laiks", "8–12 stundas"]
    ],
    box: "Elektriskais kvadrocikls HOMCOM Mini 6V, 6V akumulators, EU lādētājs, montāžas instrukcija"
  },
  "quad-6v-sport": {
    rows: [
      ["Vecums", "2 – 5 gadi"],
      ["Akumulators", "6V 4.5Ah (braukšanas laiks ~45–60 min)"],
      ["Motora jauda", "35W"],
      ["Maks. ātrums", "3–4 km/h (uz priekšu / atpakaļ)"],
      ["Maks. slodze", "25 kg"],
      ["Riepas", "Plati bezceļa profila riteņi ar labu saķeri"],
      ["Funkcijas", "LED lukturi, USB/MP3 mūzikas panelis, skaņas signāls"],
      ["Uzlādes laiks", "8–10 stundas"]
    ],
    box: "Kvadrocikls Mini Sport 6V, akumulators, EU lādētājs, instrukcija"
  },
  "quad-12v-dual": {
    rows: [
      ["Vecums", "3 – 7 gadi"],
      ["Akumulators", "12V 7Ah (braukšanas laiks ~50–70 min)"],
      ["Motora jauda", "2× 35W (divi piedziņas motori)"],
      ["Maks. ātrums", "3 – 5 km/h (2 ātrumu režīmi + atpakaļgaita)"],
      ["Maks. slodze", "30 kg"],
      ["Riepas", "Lieli protektora riteņi + priekšējie/aizmugurējie amortizatori"],
      ["Drošība", "Lēnais starts (Soft Start), automātiska bremzēšana atlaižot pedāli"],
      ["Uzlādes laiks", "8–12 stundas"]
    ],
    box: "Kvadrocikls Off-Road 12V Dual-Motor, 12V akumulators, EU lādētājs, instrukcija"
  },
  "quad-12v-4x4": {
    rows: [
      ["Vecums", "3 – 8 gadi"],
      ["Akumulators", "12V 10Ah (braukšanas laiks ~60–80 min)"],
      ["Motora jauda", "4× 35W (pilnpiedziņa 4×4)"],
      ["Maks. ātrums", "3 – 6 km/h (3 ātrumi ar vecāku pulti)"],
      ["Maks. slodze", "35 kg"],
      ["Vadība", "Bērna pedālis VAI 2.4 GHz vecāku tālvadības pults ar STOP pogu"],
      ["Funkcijas", "Bluetooth/USB mūzika, LED priekšējie un aizmugurējie lukturi, atsperu amortizācija"],
      ["Uzlādes laiks", "8–12 stundas"]
    ],
    box: "Kvadrocikls 4×4 Monster 12V, 2.4G vecāku tālvadības pults, 12V akumulators, EU lādētājs, instrukcija"
  },
  "quad-24v-pro": {
    rows: [
      ["Vecums", "4 – 9 gadi"],
      ["Akumulators", "24V 7Ah (braukšanas laiks ~60–90 min)"],
      ["Motora jauda", "2× 200W (kopā 400W)"],
      ["Maks. ātrums", "3 – 8 km/h (lēnais un ātrais režīms + atpakaļgaita)"],
      ["Maks. slodze", "50 kg"],
      ["Riepas", "Mīkstās EVA putu riepas (klusas, nedilst, nav jāpumpē) + 4 riteņu amortizācija"],
      ["Funkcijas", "Komfortabls mīksts sēdeklis, Bluetooth/MP3, LED lukturi, baterijas indikators"],
      ["Uzlādes laiks", "8–10 stundas"]
    ],
    box: "Kvadrocikls 24V Pro 2×200W, 24V akumulators, EU lādētājs, montāžas komplekts, instrukcija"
  },
  "quad-36v-500w": {
    rows: [
      ["Vecums", "6 – 10 gadi"],
      ["Akumulators", "36V (3× 12V 12Ah) — nobraukums ~15–20 km"],
      ["Motora jauda", "500W (ķēdes piedziņa, metāla rāmis)"],
      ["Maks. ātrums", "Līdz 25 km/h (3 ātrumu atslēgas ierobežotājs: 7 / 15 / 25 km/h)"],
      ["Maks. slodze", "65 kg"],
      ["Riepas", "6 collu pneimatiskās bezceļu riepas + amortizatori"],
      ["Bremzes", "Priekšējās un aizmugurējās disku bremzes + kājas drošības slēdzis"],
      ["Uzlādes laiks", "6–8 stundas"]
    ],
    box: "Mini ATV 36V 500W (metāla rāmis), 36V akumulatoru bloks, 36V lādētājs, 2× aizdedzes atslēgas, ātruma ierobežotāja atslēga, instrumentu komplekts"
  },
  "quad-36v-800w": {
    rows: [
      ["Vecums", "6 – 12 gadi"],
      ["Akumulators", "36V (3× 12V 12Ah) — nobraukums ~15–25 km"],
      ["Motora jauda", "800W augsta griezes momenta elektromotors"],
      ["Maks. ātrums", "Līdz 25 km/h (3 pakāpju atslēgas ierobežotājs: 8 / 15 / 25 km/h)"],
      ["Maks. slodze", "65 kg"],
      ["Riepas", "6 collu pneimatiskās Off-Road riepas + regulējami amortizatori"],
      ["Bremzes", "Mehāniskās disku bremzes priekšā un aizmugurē, kājas drošības pedālis, LED lukturi"],
      ["Uzlādes laiks", "6–8 stundas"]
    ],
    box: "Cobra 36V 800W ATV, 36V akumulatori, EU lādētājs, atslēgas (aizdedzes + ātruma ierobežotāja), montāžas instrumenti"
  },
  "quad-36v-1000w": {
    rows: [
      ["Vecums", "7 – 13 gadi"],
      ["Akumulators", "36V 12Ah (3× 12V) — nobraukums ~20–25 km"],
      ["Motora jauda", "1000W Brushless (bezsuku, kluss un bez apkopes)"],
      ["Maks. ātrums", "Līdz 30 km/h (3 ātrumu ierobežotājs + atpakaļgaita)"],
      ["Maks. slodze", "70 kg"],
      ["Riepas", "6 collu protektora bezceļu riepas + neatkarīgā priekšējā piekare"],
      ["Bremzes", "Priekšējās un aizmugurējās disku bremzes + LED priekšējie lukturi"],
      ["Uzlādes laiks", "6–8 stundas"]
    ],
    box: "Python 36V 1000W Brushless ATV, 36V akumulatoru komplekts, lādētājs, 2× atslēgas, instrukcija un instrumenti"
  },
  "quad-48v-1200w": {
    rows: [
      ["Vecums", "8 – 15 gadi"],
      ["Akumulators", "48V (4× 12V 12Ah) — nobraukums ~20–30 km"],
      ["Motora jauda", "1200W Brushless (bezsuku motors)"],
      ["Maks. ātrums", "Līdz 35 km/h (3 ātrumu ierobežotājs + atpakaļgaita)"],
      ["Maks. slodze", "75 kg"],
      ["Riepas", "7 collu lielās bezceļu riepas + pastiprināti amortizatori"],
      ["Bremzes", "Hidrauliskās aizmugurējās + priekšējās disku bremzes, LED lukturi, skaņas signāls"],
      ["Uzlādes laiks", "6–8 stundas"]
    ],
    box: "Avenger 48V 1200W Midi ATV, 48V akumulatoru bloks, EU lādētājs, atslēgu komplekts, montāžas komplekts"
  },
  "quad-60v-1500w": {
    rows: [
      ["Vecums", "Pusaudžiem un pieaugušajiem (12+ gadi)"],
      ["Akumulators", "60V 20Ah — nobraukums līdz 35–45 km"],
      ["Motora jauda", "1500W Brushless ar aizmugurējo diferenciāli (bez ķēdes)"],
      ["Maks. ātrums", "Līdz 45 km/h (3 braukšanas režīmi + atpakaļgaita)"],
      ["Maks. slodze", "120 kg"],
      ["Riepas", "8 collu platas Off-Road riepas + pastiprināta piekare"],
      ["Bremzes", "Hidrauliskās disku bremzes, digitālais spidometrs, LED tuvās/tālās gaismas, bagāžas plaukti"],
      ["Uzlādes laiks", "6–8 stundas"]
    ],
    box: "Replay 60V 1500W Pro ATV, 60V akumulatoru bloks, ātrais EU lādētājs, 2× atslēgas, instrukcija"
  },

  /* ---------------- ELEKTRISKIE SKŪTERI ---------------- */
  "scooter-aovopro-es80": {
    rows: [
      ["Motora jauda", "350W bezsuku priekšējais motors"],
      ["Akumulators", "36V 10.5Ah litija akumulators"],
      ["Maks. nobraukums", "25 – 35 km (atkarībā no svara un ceļa)"],
      ["Maks. ātrums", "25 km/h (3 ātruma režīmi + kruīza kontrole)"],
      ["Maks. slodze", "120 kg"],
      ["Riepas", "8.5\" cietās pretslīdes riepas (nepārduramas)"],
      ["Bremzes", "Aizmugurējā disku bremze + priekšējā E-ABS"],
      ["Aizsardzība", "IP65 (ūdens šļakatu drošs), Bluetooth lietotne"],
      ["Uzlādes laiks", "4–5 stundas"]
    ],
    box: "Elektro skūteris AOVOPro ES80, EU lādētājs, montāžas atslēgas, instrukcija"
  },
  "scooter-iscooter-i9": {
    rows: [
      ["Motora jauda", "350W bezsuku motors"],
      ["Akumulators", "36V 7.5Ah litija akumulators"],
      ["Maks. nobraukums", "25 – 30 km"],
      ["Maks. ātrums", "25–30 km/h (regulējams lietotnē)"],
      ["Maks. slodze", "120 kg"],
      ["Riepas", "8.5\" šūnveida (honeycomb) riepas — nav jāpumpē"],
      ["Bremzes", "E-ABS + aizmugurējā disku bremze"],
      ["Aizsardzība", "IP54, saliekams 3 sekundēs, viedā lietotne"],
      ["Uzlādes laiks", "4–5 stundas"]
    ],
    box: "Elektro skūteris iScooter i9, EU lādētājs, instrumentu komplekts, instrukcija"
  },
  "scooter-iscooter-i9max": {
    rows: [
      ["Motora jauda", "500W bezsuku motors"],
      ["Akumulators", "36V 10.4Ah litija akumulators"],
      ["Maks. nobraukums", "35 – 40 km"],
      ["Maks. ātrums", "25–35 km/h (3 režīmi + lietotne)"],
      ["Maks. slodze", "120 kg"],
      ["Riepas", "10\" šūnveida bezapkopes riepas"],
      ["Amortizācija", "Dubultā priekšējā un aizmugurējā atsperu piekare"],
      ["Bremzes", "Priekšējā E-ABS + aizmugurējā disku bremze + pagrieziena rādītāji"],
      ["Uzlādes laiks", "4–6 stundas"]
    ],
    box: "Elektro skūteris iScooter i9 Max, EU lādētājs, salikšanas atslēgas, instrukcija"
  },
  "scooter-bogist-m5pro": {
    rows: [
      ["Motora jauda", "500W aizmugurējais motors"],
      ["Akumulators", "48V 11Ah litija akumulators"],
      ["Maks. nobraukums", "35 – 40 km"],
      ["Maks. ātrums", "Līdz 40 km/h (3 ātruma režīmi)"],
      ["Maks. slodze", "120 kg"],
      ["Riepas", "12\" pneimatiskās riepas mīkstai gaitai"],
      ["Bremzes", "Priekšējās un aizmugurējās disku bremzes"],
      ["Funkcijas", "Regulējams mīksts sēdeklis, aizmugurējais grozs, LED priekšējais un bremžu lukturis"],
      ["Uzlādes laiks", "6–8 stundas"]
    ],
    box: "Elektro skūteris Bogist M5 Pro, sēdeklis, aizmugurējais grozs, EU lādētājs, instrumenti, instrukcija"
  },
  "scooter-kukirin-g2": {
    rows: [
      ["Motora jauda", "800W aizmugurējais bezsuku motors"],
      ["Akumulators", "48V 15Ah litija akumulators"],
      ["Maks. nobraukums", "Līdz 55 km"],
      ["Maks. ātrums", "Līdz 45 km/h (3 režīmi: 25 / 35 / 45 km/h)"],
      ["Maks. slodze", "120 kg"],
      ["Riepas", "10\" bezkameru (vacuum) bezceļu riepas"],
      ["Amortizācija", "Priekšējie un aizmugurējie atsperu amortizatori"],
      ["Bremzes", "Priekšējās un aizmugurējās disku bremzes + skārienjutīgs LED displejs"],
      ["Uzlādes laiks", "8–9 stundas"]
    ],
    box: "Elektro skūteris KuKirin G2, EU lādētājs, instrumentu komplekts, aizmugurējais dubļusargs, instrukcija"
  },
  "scooter-kukirin-g2pro": {
    rows: [
      ["Motora jauda", "600W bezsuku motors"],
      ["Akumulators", "48V 15.6Ah litija akumulators"],
      ["Maks. nobraukums", "Līdz 58 km"],
      ["Maks. ātrums", "Līdz 45 km/h (3 ātruma režīmi)"],
      ["Maks. slodze", "120 kg"],
      ["Riepas", "9\" bezkameru riepas"],
      ["Amortizācija", "Dubultā atsperu amortizācija priekšā un aizmugurē"],
      ["Bremzes", "Priekšējās un aizmugurējās disku bremzes + 6 LED gaismu sistēma"],
      ["Uzlādes laiks", "7–8 stundas"]
    ],
    box: "Elektro skūteris KuKirin G2 Pro, noņemams sēdeklis, EU lādētājs, pumpis, instrumentu komplekts, instrukcija"
  },
  "scooter-kukirin-g2max": {
    rows: [
      ["Motora jauda", "1000W bezsuku motors (kāpums līdz 30°)"],
      ["Akumulators", "48V 20Ah augstas ietilpības akumulators"],
      ["Maks. nobraukums", "Līdz 70–80 km"],
      ["Maks. ātrums", "Līdz 55 km/h (3 režīmi)"],
      ["Maks. slodze", "120 kg"],
      ["Riepas", "10\" (255×80 mm) bezceļu pneimatiskās riepas"],
      ["Amortizācija", "Četru sviru profesionālā amortizācijas sistēma"],
      ["Bremzes", "Priekšējās un aizmugurējās disku bremzes + 6 LED gaismas + pagriezieni"],
      ["Uzlādes laiks", "10–11 stundas"]
    ],
    box: "Elektro skūteris KuKirin G2 Max, noņemams sēdeklis, EU lādētājs, instrumentu komplekts, pumpis, instrukcija"
  },
  "scooter-iscooter-ix7pro": {
    rows: [
      ["Motora jauda", "2× 1000W (kopā 2000W, pārslēdzams 1WD / 2WD)"],
      ["Akumulators", "48V 17.5Ah litija akumulators"],
      ["Maks. nobraukums", "Līdz 70–80 km"],
      ["Maks. ātrums", "Līdz 60 km/h (4 režīmi + lietotnes iestatījumi)"],
      ["Maks. slodze", "150 kg"],
      ["Riepas", "10\" bezceļu bezkameru riepas"],
      ["Amortizācija", "Pastiprināta priekšējā un aizmugurējā dubultā piekare"],
      ["Bremzes", "Priekšējās un aizmugurējās disku bremzes + E-ABS + 360° LED apgaismojums"],
      ["Uzlādes laiks", "8–9 stundas"]
    ],
    box: "Elektro skūteris iScooter iX7 Pro, EU lādētājs, priekšējā soma, instrumentu komplekts, instrukcija"
  },
  "scooter-kukirin-g2master": {
    rows: [
      ["Motora jauda", "2× 1000W (kopā 2000W, 1WD / 2WD slēdzis)"],
      ["Akumulators", "52V 20.8Ah augstas jaudas akumulators"],
      ["Maks. nobraukums", "Līdz 70 km"],
      ["Maks. ātrums", "Līdz 60 km/h (3 režīmi katrā piedziņā)"],
      ["Maks. slodze", "120 kg"],
      ["Riepas", "10\" (255×80 mm) bezceļu riepas"],
      ["Amortizācija", "Hidrauliskie priekšējie un aizmugurējie amortizatori"],
      ["Bremzes", "Priekšējās un aizmugurējās disku bremzes, alumīnija sakausējuma rāmis, 8 LED lukturi"],
      ["Uzlādes laiks", "10–11 stundas"]
    ],
    box: "Elektro skūteris KuKirin G2 Master, EU lādētājs, instrumentu komplekts, pumpis, instrukcija"
  },
  "scooter-kukirin-g4": {
    rows: [
      ["Motora jauda", "2000W lieljaudas rumbas motors"],
      ["Akumulators", "60V 20Ah (1200 Wh) litija akumulators"],
      ["Maks. nobraukums", "Līdz 75 km"],
      ["Maks. ātrums", "Līdz 70 km/h (3 braukšanas režīmi)"],
      ["Maks. slodze", "120 kg"],
      ["Riepas", "11\" (90/65-6.5) platas bezkameru bezceļu riepas"],
      ["Amortizācija", "Pastiprināta priekšējā un aizmugurējā piekare"],
      ["Bremzes", "Priekšējās un aizmugurējās disku bremzes + skārienjutīgs LED panelis + atslēgas aizdedze"],
      ["Uzlādes laiks", "10–12 stundas"]
    ],
    box: "Elektro skūteris KuKirin G4, EU lādētājs, 2× aizdedzes atslēgas, instrumentu komplekts, instrukcija"
  },

  /* ---------------- ELEKTROVELOSIPĒDI ---------------- */
  "ebike-engwe-t14": {
    rows: [
      ["Motora jauda", "250W (pīķis 350W) bezsuku aizmugurējais motors"],
      ["Akumulators", "48V 10Ah noņemams litija akumulators"],
      ["Maks. nobraukums", "35 – 55 km (PAS režīmā)"],
      ["Maks. ātrums", "25 km/h (ES standarts)"],
      ["Maks. slodze", "100 kg"],
      ["Riepas", "14×2.125\" pneimatiskās pilsētas riepas"],
      ["Amortizācija", "3 punktu amortizācija (priekšējā dakša, rāmis, sēdeklis)"],
      ["Bremzes", "Priekšējās un aizmugurējās mehāniskās disku bremzes"],
      ["Uzlādes laiks", "6–8 stundas"]
    ],
    box: "Elektrovelosipēds ENGWE T14, 48V 10Ah akumulators, EU lādētājs, montāžas instrumenti, instrukcija"
  },
  "ebike-hitway-bk5": {
    rows: [
      ["Motora jauda", "250W bezsuku motors (ES ceļu standarts)"],
      ["Akumulators", "36V 8.4Ah – 10Ah noņemams litija akumulators"],
      ["Maks. nobraukums", "35 – 70 km (atkarībā no PAS līmeņa)"],
      ["Maks. ātrums", "25 km/h"],
      ["Maks. slodze", "120 kg"],
      ["Riepas", "16×2.125\" pneimatiskās riepas"],
      ["Bremzes", "Priekšējās un aizmugurējās disku bremzes + LED lukturis"],
      ["Funkcijas", "Saliekams rāmis, aizmugurējais bagāžnieks, dubļusargi, LCD displejs"],
      ["Uzlādes laiks", "4–5 stundas"]
    ],
    box: "Elektrovelosipēds Hitway BK5, akumulators, EU lādētājs, bagāžnieks, dubļusargi, instrumenti, instrukcija"
  },
  "ebike-eleglide-m1plus": {
    rows: [
      ["Motora jauda", "250W bezsuku motors (45 Nm, EN15194 ES sertifikāts)"],
      ["Akumulators", "36V 12.5Ah (450 Wh) noņemams litija akumulators"],
      ["Maks. nobraukums", "Līdz 100 km (PAS režīmā)"],
      ["Maks. ātrums", "25 km/h (5 palīdzības līmeņi + 6 km/h iešanas režīms)"],
      ["Maks. slodze", "120 kg"],
      ["Riepas", "27.5×2.1\" CST pneimatiskās kalnu riepas"],
      ["Pārnesumi", "Shimano 21 ātrums (3×7)"],
      ["Amortizācija", "Priekšējā amortizācijas dakša ar bloķētāju (Lockout)"],
      ["Bremzes", "Priekšējās un aizmugurējās disku bremzes + LCD + lietotne"]
    ],
    box: "Elektrovelosipēds Eleglide M1 Plus, 36V 12.5Ah akumulators, EU lādētājs, pedāļi, instrumenti, instrukcija"
  },
  "ebike-eleglide-m2": {
    rows: [
      ["Motora jauda", "250W bezsuku motors (pīķis 570W, 55 Nm)"],
      ["Akumulators", "36V 15Ah (540 Wh) noņemams litija akumulators"],
      ["Maks. nobraukums", "Līdz 125 km (PAS režīmā)"],
      ["Maks. ātrums", "25 km/h (5 PAS līmeņi + lietotne)"],
      ["Maks. slodze", "120 kg"],
      ["Riepas", "27.5×2.35\" Kenda kalnu riepas"],
      ["Pārnesumi", "Shimano 24 ātrumi (3×8)"],
      ["Amortizācija", "Hidrauliskā priekšējā dakša ar bloķētāju"],
      ["Bremzes", "Hidrauliskās disku bremzes priekšā un aizmugurē"]
    ],
    box: "Elektrovelosipēds Eleglide M2, 36V 15Ah akumulators, EU lādētājs, atstarotāji, instrumenti, instrukcija"
  },
  "ebike-duotts-c29": {
    rows: [
      ["Motora jauda", "750W (48V) augsta griezes momenta aizmugurējais motors"],
      ["Akumulators", "48V 15Ah noņemams litija akumulators"],
      ["Maks. nobraukums", "50 – 100 km (atkarībā no režīma)"],
      ["Maks. ātrums", "25 km/h (ES režīms) / līdz 50 km/h (slēgtā trasē)"],
      ["Maks. slodze", "150 kg"],
      ["Riepas", "29×2.1\" lielie kalnu riteņi"],
      ["Pārnesumi", "Shimano 21 ātrums"],
      ["Amortizācija", "Priekšējā amortizācijas dakša + alumīnija sakausējuma rāmis"],
      ["Bremzes", "Priekšējās un aizmugurējās disku bremzes + aizmugurējais bagāžnieks"]
    ],
    box: "Elektrovelosipēds DUOTTS C29, 48V 15Ah akumulators, EU lādētājs, aizmugurējais bagāžnieks, telefona turētājs, pumpis, instrumenti"
  },
  "ebike-engwe-ep2pro": {
    rows: [
      ["Motora jauda", "250W ES versija (augsts griezes moments ~60–70 Nm)"],
      ["Akumulators", "48V 13Ah iebūvēts noņemams litija akumulators"],
      ["Maks. nobraukums", "100 – 120 km (PAS režīmā)"],
      ["Maks. ātrums", "25 km/h (ES standarts)"],
      ["Maks. slodze", "150 kg"],
      ["Riepas", "20×4.0\" platas vissezonas Fat-Bike riepas"],
      ["Pārnesumi", "Shimano 7 ātrumi"],
      ["Amortizācija", "Priekšējā amortizācijas dakša + saliekams alumīnija rāmis"],
      ["Bremzes", "160 mm priekšējās un aizmugurējās disku bremzes + bagāžnieks"]
    ],
    box: "Elektrovelosipēds ENGWE EP-2 Pro, 48V 13Ah akumulators, EU lādētājs, dubļusargi, aizmugurējais bagāžnieks, instrumenti"
  },
  "ebike-engwe-l20": {
    rows: [
      ["Motora jauda", "250W bezsuku motors (50 Nm)"],
      ["Akumulators", "48V 13Ah noņemams litija akumulators"],
      ["Maks. nobraukums", "Līdz 140 km (PAS režīmā)"],
      ["Maks. ātrums", "25 km/h"],
      ["Maks. slodze", "120 kg"],
      ["Riepas", "20×4.0\" Fat-Bike riepas stabilai braukšanai"],
      ["Pārnesumi", "Shimano 7 ātrumi"],
      ["Funkcijas", "Zemais Step-Thru rāmis, priekšējais grozs, aizmugurējais bagāžnieks, LED gaismas"],
      ["Bremzes", "Mehāniskās disku bremzes priekšā un aizmugurē"]
    ],
    box: "Elektrovelosipēds ENGWE L20, 48V 13Ah akumulators, priekšējais grozs, aizmugurējais bagāžnieks, EU lādētājs, instrumenti"
  },
  "ebike-ridstar-q20": {
    rows: [
      ["Motora jauda", "1000W bezsuku motors (80 Nm, kāpums līdz 30°)"],
      ["Akumulators", "48V 20Ah noņemams augstas ietilpības akumulators"],
      ["Maks. nobraukums", "60 – 120 km (atkarībā no režīma)"],
      ["Maks. ātrums", "Līdz 48 km/h (ierobežojams līdz 25 km/h)"],
      ["Maks. slodze", "150 kg"],
      ["Riepas", "20×4.0\" vissezonas bezceļu Fat-Bike riepas"],
      ["Pārnesumi", "Shimano 7 ātrumi"],
      ["Amortizācija", "Pilnā priekšējā un aizmugurējā amortizācija"],
      ["Bremzes", "Hidrauliskās disku bremzes + jaudīgs LED moto lukturis"]
    ],
    box: "Elektrovelosipēds Ridstar Q20, 48V 20Ah akumulators, EU lādētājs, rāmja soma, telefona turētājs, pumpis, instrumenti"
  },
  "ebike-duotts-s26": {
    rows: [
      ["Motora jauda", "2× 750W (kopā 1500W, pārslēdzama 1WD / 2WD pilnpiedziņa)"],
      ["Akumulators", "48V 20Ah litija akumulators"],
      ["Maks. nobraukums", "100 – 120 km (PAS) / 40–60 km (elektriskā režīmā)"],
      ["Maks. ātrums", "Līdz 50 km/h (ierobežojams līdz 25 km/h)"],
      ["Maks. slodze", "150 kg"],
      ["Riepas", "26×4.0\" lielās bezceļu Fat-Bike riepas"],
      ["Pārnesumi", "Shimano 7 ātrumi"],
      ["Amortizācija", "Pilnā priekšējā + aizmugurējā amortizācija"],
      ["Bremzes", "Hidrauliskās disku bremzes + aizmugurējais bagāžnieks"]
    ],
    box: "Elektrovelosipēds DUOTTS S26, 48V 20Ah akumulators, EU lādētājs, aizmugurējais bagāžnieks, telefona turētājs, pumpis, instrumenti"
  },
  "ebike-engwe-enginepro2": {
    rows: [
      ["Motora jauda", "250W ES motors ar viedo griezes momenta sensoru (75 Nm)"],
      ["Akumulators", "52V 16Ah (832 Wh) noņemams litija akumulators"],
      ["Maks. nobraukums", "Līdz 110 km (PAS režīmā)"],
      ["Maks. ātrums", "25 km/h (ES standarts)"],
      ["Maks. slodze", "150 kg"],
      ["Riepas", "20×4.0\" pastiprinātas bezceļu Fat-Bike riepas"],
      ["Pārnesumi", "Shimano Altus 8 ātrumi"],
      ["Amortizācija", "Pilnā amortizācija (priekšējā dakša + aizmugurējais amortizators) + saliekams rāmis"],
      ["Bremzes", "Hidrauliskās disku bremzes (160 mm) + krāsains LCD displejs"]
    ],
    box: "Elektrovelosipēds ENGWE Engine Pro 2.0, 52V 16Ah akumulators, EU lādētājs, aizmugurējais bagāžnieks, dubļusargi, instrumenti"
  },

  /* ---------------- TRENAŽIERI & FITNESS ---------------- */
  "fit-walkpad-ft21": {
    rows: [
      ["Motora jauda", "2.5 HP klusais elektromotors (<45 dB)"],
      ["Maks. ātrums", "1 – 6 km/h (iešanai un raitam solim)"],
      ["Maks. slodze", "100 – 110 kg"],
      ["Parametri", "Skriešanas virsma ~100 × 38 cm, 7-slāņu pretslīdes lenta"],
      ["Vadība", "LED displejs (laiks, ātrums, attālums, kalorijas) + tālvadības pults"],
      ["Konstrukcija", "Ultra-plāns (~11 cm augsts), transportēšanas ritentiņi, gatavs lietošanai uzreiz"]
    ],
    box: "Skrejceliņš Formill FT-21, tālvadības pults, barošanas kabelis, silikona eļļa lentai, instrukcija"
  },
  "fit-treadmill-2in1": {
    rows: [
      ["Motora jauda", "2.5 HP (klusais motors mājas lietošanai)"],
      ["Maks. ātrums", "1 – 6 km/h (iešanas režīms) / 1 – 12 km/h (skriešanas režīms)"],
      ["Maks. slodze", "120 kg"],
      ["Amortizācija", "7-slāņu triecienus slāpējoša skriešanas lenta (saudzē locītavas)"],
      ["Funkcijas", "Salokāms rokturis, LED displejs, pults, telefona/planšetes turētājs, drošības atslēga"]
    ],
    box: "2-in-1 skrejceliņš, tālvadības pults, drošības atslēga, lentas eļļa, montāžas atslēga, instrukcija"
  },
  "fit-treadmill-pro": {
    rows: [
      ["Motora jauda", "3.0 HP (kluss, piemērots regulārai skriešanai)"],
      ["Maks. ātrums", "1 – 14 km/h + regulējams slīpums"],
      ["Maks. slodze", "130 kg"],
      ["Funkcijas", "12 treniņu programmas, Bluetooth skaļrunis & lietotne, pulsa sensori, hidrauliskā salikšana"],
      ["Drošība", "Magnētiskā avārijas apstāšanās atslēga, transportēšanas ritentiņi"]
    ],
    box: "Pro 3.0HP skrejceliņš, drošības atslēga, montāžas komplekts, lentas eļļa, instrukcija"
  },
  "fit-bike-fold": {
    rows: [
      ["Pretestība", "8 līmeņu klusā magnētiskā pretestības sistēma"],
      ["Maks. slodze", "110 – 120 kg"],
      ["Parametri", "LCD monitors (laiks, ātrums, attālums, kalorijas, pulss)"],
      ["Konstrukcija", "X-veida saliekams tērauda rāmis, 7 pakāpju sēdekļa augstuma regulēšana, transporta ritentiņi"]
    ],
    box: "Saliekamais velotrenažieris X-Bike, LCD displejs, montāžas instrumenti, instrukcija"
  },
  "fit-bike-spin": {
    rows: [
      ["Piedziņa", "Klusā siksnas piedziņa + smags spararats vienmērīgai gaitai"],
      ["Pretestība", "Bezpakāpju regulēšana + avārijas bremzes poga"],
      ["Maks. slodze", "135 kg"],
      ["Funkcijas", "4 virzienos regulējams sēdeklis, 2 virzienos regulējama stūre, LCD monitors, pudeles & planšetes turētājs"]
    ],
    box: "Pro Indoor Spin Bike velotrenažieris, LCD monitors, pudeles turētājs, montāžas atslēgas, instrukcija"
  },
  "fit-bike-yesoul": {
    rows: [
      ["Pretestība", "100 līmeņu bezkontakta magnētiskā pretestība (īpaši klusa)"],
      ["Savietojamība", "Bluetooth (Yesoul, Zwift, Kinomap lietotnes)"],
      ["Maks. slodze", "120 kg (augumam 150–195 cm)"],
      ["Konstrukcija", "Kompakts tērauda rāmis (0.5 m²), siksnas piedziņa, planšetes turētājs, ritentiņi"]
    ],
    box: "Yesoul S3 Smart velotrenažieris, planšetes turētājs, instrumentu komplekts, instrukcija"
  },
  "fit-barbell-30kg": {
    rows: [
      ["Kopējais svars", "30 kg (regulējams: 2× hanteles VAI 1× svaru stienis)"],
      ["Materiāls", "Grīdu saudzējoši PE pārklājuma diski + neslīdoši rokturi"],
      ["Parametri", "Diski: 4× 2.5 kg, 4× 2 kg, 4× 1.5 kg, 4× 1.25 kg + savienojuma stienis ar mīkstu polsterējumu"]
    ],
    box: "16× svaru diski (kopā 30 kg), 2× hanteļu stieņi, 1× savienojuma stienis svaru stienim, 4× drošības uzgriežņi"
  },
  "fit-barbell-50kg": {
    rows: [
      ["Kopējais svars", "50 kg (cietie čuguna diski, izturīgi un kompakti)"],
      ["Materiāls", "Pulverkrāsots čuguns + hromēti tērauda stieņi ar rievotu satvērienu"],
      ["Parametri", "1× 152 cm saliekamais svaru stienis, 2× 35 cm hanteļu stieņi, 20× čuguna diski (0.5–5 kg)"]
    ],
    box: "50 kg čuguna disku komplekts, 1× garais stienis, 2× hanteļu stieņi, 6× zvaigžņu uzgriežņi, izturīgs koferis ar ritentiņiem"
  },
  "fit-bench-rack": {
    rows: [
      ["Maks. slodze", "Līdz 250 kg (kopējā slodze: lietotājs + svars)"],
      ["Konstrukcija", "Pastiprināts tērauda profils, 5 līmeņu stieņa turētāja augstums + dipu rokturi"],
      ["Funkcijas", "Regulējama atzveltne (horizontāli / slīpi), saliekams vertikāli vietas taupīšanai"]
    ],
    box: "Spiešanas sols ar integrētu stieņa statīvu, montāžas skrūves un instrukcija (svaru stienis un diski komplektā neietilpst)"
  },
  "fit-dumb-20kg": {
    rows: [
      ["Kopējais svars", "20 kg pāris (2× 10 kg, regulējams katrai hantelei)"],
      ["Materiāls", "Grīdu neskrāpējošs pārklājums, neslīdoši rokturi ar drošiem uzgriežņiem"],
      ["Parametri", "Ideāli mājas fitnesam, roku, plecu un muguras treniņiem"]
    ],
    box: "2× hanteļu stieņi, 12× svaru diski (kopā 20 kg), 4× drošības uzgriežņi"
  },
  "fit-dumb-24kg": {
    rows: [
      ["Svara diapazons", "2.5 – 24 kg (15 pakāpes: 2.5, 3.5, 4.5, 5.5, 6.5, 8, 9, 10, 11.5, 13.5, 16, 18, 20.5, 22.5, 24 kg)"],
      ["Mehānisms", "Ātrā svara maiņa 1 sekundē ar pagriežamu skalu + drošības bloķētājs"],
      ["Materiāls", "Tērauda diski ar klusu aizsargpārklājumu + neslīdošs rokturis"]
    ],
    box: "1× 24 kg ātri regulējamā hantele, 1× glabāšanas paliktnis, instrukcija"
  },
  "fit-dumb-48kg": {
    rows: [
      ["Svara diapazons", "2× (2.5 – 24 kg) = kopā 48 kg (15 svara pozīcijas katrai hantelei)"],
      ["Mehānisms", "1 sekundes ātrās regulēšanas skala ar dubultu drošības fiksatoru"],
      ["Materiāls", "Tērauda plāksnes ar grīdu saudzējošu pārklājumu, ergonomiski rokturi"]
    ],
    box: "2× 24 kg ātri regulējamās hanteles, 2× glabāšanas paliktņi, instrukcija"
  }
};
