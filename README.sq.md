# Remi fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 2.1.3 · **Përditësuar së fundi:** 22 nëntor 2026

**Statusi:** i qëndrueshëm; rishikimi i 27.10.2026 u zbatua (shih CHANGELOG.md); loja e unifikuar lokale me shumë lojtarë është **e planifikuar**, ende e pazbatuar · **Jashtë linje:** plotësisht (pa kërkesa rrjeti)

Gjuhët e ndërfaqes: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Një atlas i remit me 19 variante që luhen kundër një inteligjence artificiale, në një skedar të vetëm HTML.

**Drejtpërdrejt:** https://chiuta.github.io/Remi-fara-frontiere/

![Pamje ekrani](screenshot.en.png)

## Çfarë është

Remi fără frontiere (nëntitulli në aplikacion: "Atlas · 19 variante të luajtshme · Atlantykron · Centrul StrING") është një atlas lojërash të familjes së remit, ku çdo variant mund të luhet kundër një kundërshtari të drejtuar nga inteligjenca artificiale. Ndërfaqja ka 8 gjuhë (RO, EN, FR, IT, ES, PT, DE, HU), me pllaka dhe letra të mëdha.

## Veçoritë

- Skeda **Atlas (19)**: një kartë për çdo variant, me origjinën, përshkrimin, etiketat dhe butonin "▶ Luaj".
- Skeda **Loja**: një zgjedhës varianti, i grupuar sipas llojit: *Tavolinë e përbashkët*, *Knock / Gin*, *Kontratë*, *Faza*, *Canasta*, *Pllaka*.
- 19 variantet: Remi rumun, Scala 40, Kalooki, Rummy 500, Dummy Rummy, Carousel Rummy, Gin Rummy, Oklahoma Gin, Hollywood Gin, Conquian, Contract Rummy, Shanghai Rummy, Phase 10, Canasta klasike, Canasta amerikane, Canasta boliviane, Okey (e thjeshtuar), Rummikub (e thjeshtuar), Mahjong (e thjeshtuar).
- Tabela e lojës me kupën e letrave, grumbullin e hedhjeve, kombinimet në tavolinë, dorën e lojtarit, pikët (Ti / IA), mesazhet e gjendjes dhe një tekst ndihme me rregullat e variantit aktual.
- Elementë specifikë për variantin: kontrata aktuale (Contract/Shanghai), fazat (Phase 10), treguesi i Okey, pragjet e knock / gin.
- Statistika lokale për çdo variant (fitore/humbje), të shfaqura në zgjedhësin e variantit, me butonin "Pastro statistikat".
- Luaj kundër IA-së; ekran përfundimtar me "▶ Luaj përsëri" dhe "✕ Mbyll".
- Udhëzim kontekstual në radhën tënde: pas çdo zgjedhjeje letre, paneli i ndihmës të thotë çfarë mund të bësh (të hedhësh, të zgjatësh, nëse përzgjedhja formon një kombinim); gjendja e përzgjedhjes u ofrohet edhe lexuesve të ekranit (`aria-pressed`).
- Elementët kryesorë ndërveprues (kupa, hedhjet) janë të arritshëm edhe me tastierë (Enter / Space).

## Udhëzues përdorimi

1. Hape faqen; në skedën "📚 Atlas (19)" lexo kartat e varianteve.
2. Shtyp "▶ Luaj" në një kartë, ose kalo te skeda "🎮 Loja" dhe zgjidh variantin nga "Zgjidh një variant për të luajtur kundër IA-së".
3. Në radhën tënde (statusi i shfaqur: "Tërhiq"): tërhiq një letër nga kupa ose nga grumbulli i hedhjeve.
4. Pastaj (statusi "Veprim"): përdor butonat e veprimit të shfaqur poshtë tabelës (p.sh. vendosja e kombinimeve, knock ose hedhja e një letre, sipas variantit) dhe lexo udhëzimin në zonën e ndihmës.
5. Ndiq rezultatin në panelet "Ti" dhe "IA"; në fund zgjidh "▶ Luaj përsëri" ose "✕ Mbyll".
6. "← Zgjidh" të kthen te zgjedhja e variantit.

## Privatësia dhe rrjeti

- E vetmja ruajtje lokale: numëruesi i fitoreve/humbjeve për çdo variant në `localStorage` (çelësi `remi-ff:stat:v1`), në pajisjen tënde; pa IndexedDB ose cookies. Aplikacioni nuk bën asnjë thirrje rrjeti (CSP me `connect-src 'self'`, skripti lejohet vetëm me hash); shkronjat janë të ngulitura në skedar.
- Lidhja "Coffee" hapet vetëm me klikim.
- Pa analitikë.

## Ekzekutimi lokalisht / jashtë linje

Shkarko `index.html` dhe hape në një shfletues; punon plotësisht pa internet.

## Licenca

Licenca MIT — shih skedarin LICENSE

## Auditimi

10.10.2026: u verifikua që nuk ka kërkesa rrjeti as ruajtje (në atë datë; që nga raundi 6 ekziston vetëm numëruesi lokal i statistikave); kundërshtari "IA" është një algoritëm heuristik në skedar (pa model ML). Emrat "Rummikub" dhe "Phase 10" janë marka tregtare të palëve të treta (përdorur këtu si emra varianteve të lojës); rregullat e Mahjong janë të thjeshtuara. Kontrasti dhe semantika e navigimit u korrigjuan.

## Markat tregtare dhe emrat tregtarë

Emrat "Rummikub", "Phase 10", "Canasta", "Okey" etj. janë emra tregtarë ose marka tregtare të mbajtësve të tyre; këtu përdoren përshkruese, si emra varianteve të lojës, pa lidhje apo miratim nga ta. Aplikacioni nuk përfshin materiale grafike ose rregulla zyrtare të produkteve komerciale (rregullat janë përafrime të thjeshtuara; shih "Auditimi").

## Historiku / Changelog

### 1.2.9 — 23.10.2026

- Objektiva prekëse prej të paktën 44 px në pajisjet me prekje (`pointer:coarse`); desktopi pa ndryshim.

### 1.2.8 — 23.10.2026

- CSP u forcua: u hoq `blob:` nga `script-src` dhe `worker-src` (aplikacioni nuk përdor Worker dhe nuk ngarkon skript nga `blob:`).

### 1.2.7 — 23.10.2026

- Dialogët native `confirm()` u zëvendësuan me `FFF.dialog` të aksesueshëm e të përkthyer (kit 1.2.0); sjellja pa ndryshim.

### 1.2.5 — 22.10.2026

fff-kit 1.1.4: objektiva prekëse dhe madhësia minimale e tekstit.

### 1.2.4 — 22.10.2026
- fff-kit 1.1.2: PBKDF2 me 600 000 përsëritje, mbrojtje kundër clickjacking

### 1.2.3 — 22.10.2026

përmirësime për celular dhe aksesueshmëri: tekst të paktën 12 px dhe objektiva prekëse të paktën 24 px. rivendosja e statistikave kërkon konfirmim në dialogun e brendshëm të kit (të përkthyer në 8 gjuhë) në vend të `confirm()` bllokues; fokus i dukshëm i tastierës; testi `tests/r9-confirm.test.mjs`.

### 1.1.0 — 14.10.2026
- Kopje rezervë e të dhënave dhe etiketim (fff-kit).

### 1.0.0 — 12.10.2026
- Versioni dhe data e përditësimit të fundit shfaqen në aplikacion (fundi i Atlasit).

### 11 tetor 2026 (raundi 7)
- Përmirësuar: mesazhi i gjendjes mbetej "Zgjidh letrat dhe formo…"; tani zona e ndihmës reagon ndaj përzgjedhjes (hidh / zgjat / kombinim i vlefshëm ose çfarë mungon). Zgjedhja e letrës ka `aria-pressed`, dhe zona e ndihmës është `aria-live`.
- Korrigjuar: vlera në qoshen e poshtme të letrave të kuqe/të zeza kishte tekst të çelët mbi sfond krem (kontrast i pamjaftueshëm, i gjetur nga axe-core gjatë lojës).

### 11 tetor 2026 (raundi 6)
- Shtuar: statistika lokale (fitore/humbje për çdo variant) me rivendosje.
- Siguria: CSP me `script-src` të bazuar në hash në vend të `'unsafe-inline'`.

### 11 tetor 2026
- Korrigjuar: Okey dhe Rummikub tani shënohen "(e thjeshtuar)" në aplikacion, dhe tekstet e rregullave nuk premtojnë më veçori të pazbatuara (riorganizimi i tavolinës, dalja 14+1, dora 4+1 e Mahjong): shënohen rregulli origjinal dhe ajo që është zbatuar realisht (e njëjta listë si në shënimin "Zbatim i thjeshtuar"). Po kështu për Carousel Rummy.
- Korrigjuar: aksesueshmëria: `<main>`, titulli h1, rendi i saktë i titujve, dora e lojtarit e fokusueshme nga tastiera, dritarja përfundimtare me rolin e dialogut; 0 shkelje axe-core në 1280 dhe 360 px, përfshirë ekranin e lojës.
- Verifikuar: të 19 variantet nisen pa gabime JS.
- E pazbatuar (mbetet): një motor pllakash me tavolinë të riorganizueshme për Rummikub/Okey dhe kushti i vërtetë i fitores së Mahjong.

## Autori

Alexio — Alexandru-Ionuț Chiuță. Kontakt: alexio@trom.tf. Aplikacioni përmend Atlantykron dhe Centrul StrING në nëntitullin e tij.

## Përmbledhje

Një atlas me një skedar të vetëm, në gjuhën rumune, me 19 lojëra të familjes së remit (Remi rumun, Gin Rummy, Canasta, Okey, Rummikub, Phase 10, Mahjong i thjeshtuar dhe të tjera), secila e luajtshme kundër një kundërshtari IA. Pa ruajtje dhe pa kërkesa rrjeti. Licenca MIT.
