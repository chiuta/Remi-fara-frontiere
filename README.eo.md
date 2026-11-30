# Remi fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 2.1.3 · **Laste ĝisdatigita:** 22 novembro 2026

**Stato:** stabila; la revizio de 2026-10-27 aplikita (vidu CHANGELOG.md); unuigita loka plurludanta reĝimo estas **planata**, ankoraŭ ne realigita · **Senrete:** tute (neniuj retaj petoj)

Interfacaj lingvoj: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Atlaso de remio kun 19 variantoj ludeblaj kontraŭ artifika inteligento, en unu HTML-dosiero.

**Rekte:** https://chiuta.github.io/Remi-fara-frontiere/

![Ekrankopio](screenshot.en.png)

## Kio ĝi estas

Remi fără frontiere (subtitolo en la aplikaĵo: "Atlaso · 19 ludeblaj variantoj · Atlantykron · Centrul StrING") estas atlaso de ludoj el la remia familio, en kiu ĉiu varianto estas ludebla kontraŭ kontraŭulo gvidata de artifika inteligento. La interfaco havas 8 lingvojn (RO, EN, FR, IT, ES, PT, DE, HU), kun grandaj kaheloj kaj kartoj.

## Funkcioj

- La langeto **Atlaso (19)**: karto por ĉiu varianto, kun deveno, priskribo, etikedoj kaj butono "▶ Ludi".
- La langeto **Ludo**: varianta elektilo, grupigita laŭ tipo: *Komuna tablo*, *Knock / Gin*, *Kontrakto*, *Fazoj*, *Canasta*, *Kaheloj*.
- La 19 variantoj: Rumana remio, Scala 40, Kalooki, Rummy 500, Dummy Rummy, Carousel Rummy, Gin Rummy, Oklahoma Gin, Hollywood Gin, Conquian, Contract Rummy, Shanghai Rummy, Phase 10, Klasika Canasta, Usona Canasta, Bolivia Canasta, Okey (simpligita), Rummikub (simpligita), Mahjong (simpligita).
- Ludtabulo kun la talono, la forĵetaro, la kombinaĵoj sur la tablo, la mano de la ludanto, la poentoj (Vi / AI), statusaj mesaĝoj kaj helpa teksto kun la reguloj de la nuna varianto.
- Variant-specifaj elementoj: la nuna kontrakto (Contract/Shanghai), fazoj (Phase 10), la indikilo de Okey, sojloj de knock / gin.
- Lokaj statistikoj por ĉiu varianto (venkoj/malvenkoj), montrataj en la varianta elektilo, kun butono "Forigi statistikojn".
- Ludo kontraŭ la AI; fina ekrano kun "▶ Ludi denove" kaj "✕ Fermi".
- Kunteksta gvidado en via vico: post ĉiu karta elekto, la helpa panelo diras al vi, kion vi povas fari (forĵeti, etendi, ĉu la elekto formas kombinaĵon); la elekta stato estas ankaŭ disponebla por ekranlegiloj (`aria-pressed`).
- La ĉefaj interagaj elementoj (talono, forĵetaĵoj) estas ankaŭ atingeblaj per klavaro (Enter / Space).

## Uzogvido

1. Malfermu la paĝon; en la langeto "📚 Atlaso (19)" legu la kartojn de la variantoj.
2. Premu "▶ Ludi" sur karto, aŭ iru al la langeto "🎮 Ludo" kaj elektu la varianton el "Elektu varianton por ludi kontraŭ la AI".
3. En via vico (montrata stato: "Tiri"): tiru karton el la talono aŭ el la forĵetaro.
4. Poste (stato "Ago"): uzu la agajn butonojn montratajn sub la tabulo (ekz. demeti kombinaĵojn, knock aŭ forĵeti karton, laŭ la varianto) kaj legu la gvidadon en la helpa zono.
5. Sekvu la poentaron en la paneloj "Vi" kaj "AI"; fine elektu "▶ Ludi denove" aŭ "✕ Fermi".
6. "← Elekti" revenigas vin al la varianta elekto.

## Privateco kaj reto

- La sola loka konservado: la kalkulilo de venkoj/malvenkoj por ĉiu varianto en `localStorage` (ŝlosilo `remi-ff:stat:v1`), en via aparato; neniu IndexedDB aŭ kuketoj. La aplikaĵo faras neniujn retajn alvokojn (CSP kun `connect-src 'self'`, skripto permesita nur per haŝo); la tiparoj estas enkorpigitaj en la dosiero.
- La ligilo "Coffee" malfermiĝas nur per klako.
- Neniu analitiko.

## Lanĉo loke / senrete

Elŝutu `index.html` kaj malfermu ĝin en retumilo; ĝi funkcias plene sen interreto.

## Permesilo

MIT-permesilo — vidu la dosieron LICENSE

## Revizio

2026-10-10: kontrolite, ke ne ekzistas retaj petoj nek konservado (je tiu dato; ekde la 6-a rondo ekzistas nur la loka statistika kalkulilo); la kontraŭulo "AI" estas heŭristika algoritmo en la dosiero (neniu ML-modelo). La nomoj "Rummikub" kaj "Phase 10" estas varmarkoj de triaj partioj (ĉi tie uzataj kiel nomoj de ludvariantoj); la reguloj de Mahjong estas simpligitaj. Kontrasto kaj navigaciaj semantikoj korektitaj.

## Varmarkoj kaj komercaj nomoj

La nomoj "Rummikub", "Phase 10", "Canasta", "Okey" ktp. estas komercaj nomoj aŭ varmarkoj de siaj posedantoj; ĉi tie ili estas uzataj priskribe, kiel nomoj de ludvariantoj, sen ilia filiiĝo aŭ aprobo. La aplikaĵo ne inkluzivas grafikajn materialojn nek oficialajn regulojn de komercaj produktoj (la reguloj estas simpligitaj proksimumoj; vidu "Revizio").

## Historio / Changelog

### 1.2.9 — 2026-10-23

- Tuŝceloj de almenaŭ 44 px sur tuŝaj aparatoj (`pointer:coarse`); labortablo senŝanĝa.

### 1.2.8 — 2026-10-23

- CSP plifortigita: forigita `blob:` el `script-src` kaj `worker-src` (la aplikaĵo ne uzas Worker kaj ne ŝargas skripton el `blob:`).

### 1.2.7 — 2026-10-23

- Denaskaj dialogoj `confirm()` anstataŭitaj per la alirebla, tradukita `FFF.dialog` (kit 1.2.0); konduto senŝanĝa.

### 1.2.5 — 2026-10-22

fff-kit 1.1.4: tuŝceloj kaj minimuma teksta grandeco.

### 1.2.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 kun 600 000 iteracioj, protekto kontraŭ clickjacking

### 1.2.3 — 2026-10-22

poluro por poŝtelefonoj kaj alirebleco: teksto de almenaŭ 12 px kaj tuŝceloj de almenaŭ 24 px. la restarigo de statistikoj petas konfirmon en la enlinia dialogo de la kit (tradukita en 8 lingvojn) anstataŭ la blokanta `confirm()`; videbla klavara fokuso; testo `tests/r9-confirm.test.mjs`.

### 1.1.0 — 2026-10-14
- Rezerva kopio de datumoj kaj etikedado (fff-kit).

### 1.0.0 — 2026-10-12
- La versio kaj la dato de la lasta ĝisdatigo estas montrataj en la aplikaĵo (fino de la Atlaso).

### 11 oktobro 2026 (rondo 7)
- Plibonigite: la statusa mesaĝo restadis "Elektu kartojn kaj kombinu…"; nun la helpa zono reagas al la elekto (forĵeti / etendi / valida kombinaĵo aŭ kio mankas). La karta elekto havas `aria-pressed`, kaj la helpa zono estas `aria-live`.
- Riparite: la rango en la malsupra angulo de ruĝaj/nigraj kartoj havis helan tekston sur kremkolora fono (nesufiĉa kontrasto, trovita de axe-core dum ludo).

### 11 oktobro 2026 (rondo 6)
- Aldonite: lokaj statistikoj (venkoj/malvenkoj por ĉiu varianto) kun restarigo.
- Sekureco: CSP kun haŝ-bazita `script-src` anstataŭ `'unsafe-inline'`.

### 11 oktobro 2026
- Riparite: Okey kaj Rummikub nun estas markitaj "(simpligita)" en la aplikaĵo, kaj la regultekstoj ne plu promesas nerealigitajn funkciojn (reordigo de la tablo, eliro 14+1, la mano 4+1 de Mahjong): la originala regulo kaj tio, kio efektive estas realigita, estas deklaritaj (la sama listo kiel en la noto "Simpligita realigo"). Same por Carousel Rummy.
- Riparite: alirebleco: `<main>`, h1-titolo, ĝusta ordo de titoloj, mano de la ludanto fokusebla per klavaro, fina fenestro kun dialoga rolo; 0 malobservoj de axe-core ĉe 1280 kaj 360 px, inkluzive de la luda ekrano.
- Kontrolite: ĉiuj 19 variantoj startas sen JS-eraroj.
- Ne realigite (restas): kahela motoro kun reordigebla tablo por Rummikub/Okey kaj la reala venkokondiĉo de Mahjong.

## Aŭtoro

Alexio — Alexandru-Ionuț Chiuță. Kontakto: alexio@trom.tf. La aplikaĵo mencias Atlantykron kaj Centrul StrING en sia subtitolo.

## Resumo

Unudosiera atlaso en la rumana lingvo de 19 ludoj el la remia familio (Rumana remio, Gin Rummy, Canasta, Okey, Rummikub, Phase 10, simpligita Mahjong kaj pli), ĉiu ludebla kontraŭ AI-kontraŭulo. Neniu konservado kaj neniuj retaj petoj. MIT-permesilo.
