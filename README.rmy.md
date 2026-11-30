# Remi fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versia:** 2.1.3 · **Ultimo nevipen:** 2026-11-22

**Stare:** stabilo; o dikhipen andar 2026-10-27 si keralo (dikh CHANGELOG.md); o jekh local multiplayer si **planuime**, ma nai kerdo achiar · **Offline:** sa (bi mrežake kerimata)

Čhiba e interfaceske: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Jekh atlas e rummyeski le 19 varianturenca save šaj khelen kontra jekh AI, andi jekh HTML file.

**Live:** https://chiuta.github.io/Remi-fara-frontiere/

![Screenshot](screenshot.en.png)

## So si

Remi fără frontiere (podnaslovo andi aplikacia: "Atlas · 19 playable variants · Atlantykron · Centrul StrING") si jekh atlas e khelimatengo andar e rummyeski familia, kaj sako variant šaj khelel kontra jekh AI protivniko. O interface si pe 8 čhiba (RO, EN, FR, IT, ES, PT, DE, HU), le baredye plitkenca thaj kartenca.

## Funkcie

- O tab **Atlas (19)**: jekh karta vaš sako variant, le origina, le objasnimasa, le tagurenca thaj jekh buton "▶ Khel".
- O tab **Khel**: jekh selektori e variantengo, grupuime pala tipo: *Maša kotar sa*, *Knock / Gin*, *Kontrakto*, *Fazi*, *Canasta*, *Plitki*.
- E 19 variantura: Romanian Rummy, Scala 40, Kalooki, Rummy 500, Dummy Rummy, Carousel Rummy, Gin Rummy, Oklahoma Gin, Hollywood Gin, Conquian, Contract Rummy, Shanghai Rummy, Phase 10, Classic Canasta, American Canasta, Bolivian Canasta, Okey (simplifikuime), Rummikub (simplifikuime), Mahjong (simplifikuime).
- Tabla e khelimaski le stockosa, le discard pile, le melds pe maša, e vastesko e khelutne, le punctenca (Tu / AI), le mesajenca e stareske thaj jekh help text le regulenca e variantoske kurrentone.
- Elementi specifika e variantoske: o kontrakto kurrento (Contract/Shanghai), e fazi (Phase 10), o indikatori Okey, o pragi knock / gin.
- Statistiki locale pala variant (zumavimata/hari), sikade andi selekcia e variantoski, le buton "Šterg e statistiki".
- Khelimos kontra AI; o ekran e agorutno le "▶ Khel palpale" thaj "✕ Phanden".
- Ghidaripen kontekstuali pe randa: pala sako selektipen e kartako, o panel e ghelutno phenel so šaj keres (te cirdes, te baravos, te so selektuis kerel jekh meld); i stare e selektipnaski si sikadi vaš e screen readers (`aria-pressed`).
- O elementi interaktivi vaš sa e importantura (stock, discards) si dostupna thaj katar tastatura (Enter / Space).

## Ghid e userisko

1. Putar i pagina; andi tab "📚 Atlas (19)" genes e kartes e variantengo.
2. Thav "▶ Khel" pe jekh karta, vaj ža andi tab "🎮 Khel" thaj alo o variant andar "Alo jekh variant te khelel kontra AI".
3. Pe ti randa (stare sikadi: "Lel"): lel jekh karta andar o stock vaj andar o discard pile.
4. Pala adava (stare "Akcia"): rodel e butonen e akciengo sikade tele e tablatar (p.e. te thoves melds, te knock vaj te cirdes jekh karta, pala variant) thaj gen o ghidaripen andi zona e ghelutno.
5. Dikh o rezultato andar e paneli "Tu" thaj "AI"; ando agor alo "▶ Khel palpale" vaj "✕ Phanden".
6. "← Selekt" ladel tut palpale ko selektipen e variantoski.

## Privatnost thaj mreža

- Jekh-vaši local storage: o numrator zumavimata/hari pala variant andi `localStorage` (kheia `remi-ff:stat:v1`), pe ti aparata; bi IndexedDB thaj bi cookies. I aplikacia na kerel mrežake kerimata (CSP le `connect-src 'self'`, o script alo numa pala hash); e fonturi si andre andi file.
- O link "Coffee" putrel numa pala click.
- Bi analitika.

## Rulaipen locali / offline

Telecharisar `index.html` thaj putar les andi jekh browseri; kerel buti sa bi internetostar.

## Licenca

MIT License — dikh i file LICENSE

## Audit

2026-10-10: verifikuime kaj nai mrežake kerimata vaj storage (dii data; pala runda 6 si numa o local numrator e statistikako); o protivniko "AI" si jekh heuristiko algoritmo andi file (bi ML model). E nava "Rummikub" thaj "Phase 10" si marke e trito personengere (peravde kathe sar nava e khelimaske variantengere); e regule e Mahjongoske si simplifikuime. O kontrasto thaj i semantika e navigaciaki si thode ando drom.

## Marke thaj komerciale nava

E nava "Rummikub", "Phase 10", "Canasta", "Okey" thaj aver si komerciale nava vaj marke e lengere phurnenge; kathe si peravde descriptivo, sar nava e khelimaske variantengere, bi lengi afiliacia vaj aprobacia. I aplikacia na keril le grafikane materialurenca vaj le oficiale regulenca e komerciale produktenge (e regule si simplifikuime aproksimacie; dikh "Audit").

## Istoria / Changelog

### 1.2.9 — 2026-10-23

- Touch targets e 44 px minimum pe e touch aparati (`pointer:coarse`); o desktop na si ruslo.

### 1.2.8 — 2026-10-23

- O CSP si zorailo: sas ušlo `blob:` andar `script-src` thaj `worker-src` (i aplikacia na lel Worker thaj na ladel script andar `blob:`).

### 1.2.7 — 2026-10-23

- E nativa dialogi `confirm()` si ladine le dostupno, lino pe čhiba `FFF.dialog` (kit 1.2.0); o ašaripen na si ruslo.

### 1.2.5 — 2026-10-22

fff-kit 1.1.4: touch targets thaj minimumo e mariskoro texteski.

### 1.2.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 iteracie, arakhipen kontra clickjacking

### 1.2.3 — 2026-10-22

mobile thaj dostupnost polish: text minimum 12 px thaj touch targets minimum 24 px. o resetipen e statistikengo puchel konfirmacia andi inline dialogi e kitosi (lino pe 8 čhiba) ando than le blokimasko `confirm()`; dikhlo tastatura focus; test `tests/r9-confirm.test.mjs`.

### 1.1.0 — 2026-10-14
- Backup e datengo thaj etichetare (fff-kit).

### 1.0.0 — 2026-10-12
- I versia thaj i data e ultimo neviphen si sikade andi aplikacia (agor e Atlasoski).

### 11 oktombro 2026 (runda 7)
- Šukardo: o mesaj e stareske ačhelas "Alo kartes thaj thov meld…"; akana i zona e ghelutno reakcionil la selekciake (cirdel / baravel / valido meld vaj so kamel). O selektipen e kartako si le `aria-pressed`, thaj i zona e ghelutno si `aria-live`.
- Thodo ando drom: o rango andi tala kona e lale/kale karten sas le light text pe jekh cream fundalo (kontrasto na dosta, arakhlo katar axe-core andi khelimos).

### 11 oktombro 2026 (runda 6)
- Thodo: statistiki locale (zumavimata/hari pala variant) le resetosa.
- Siguranca: CSP le `script-src` pe bazo e hashosko ando than le `'unsafe-inline'`.

### 11 oktombro 2026
- Thodo ando drom: Okey thaj Rummikub si akana etichetime "(simplifikuime)" andi aplikacia, thaj e texturi e regulengere na primal buteder funkcie save nai kerde (rearanjipen e mašako, 14+1 te ikliles, o vast Mahjong 4+1): si phendo o originalo regula thaj so si realo kerdo (i ista lista sar i nota "Simplifikuimi implementacia"). Adava vaš Carousel Rummy.
- Thodo ando drom: dostupnost: `<main>`, o titlo h1, korekto ordino e titlengo, o vast e khelutne focusabilo katar i tastatura, o prozori e agoresko le rolosa dialog; 0 violacie axe-core pe 1280 thaj 360 px, ande o ekran e khelimaski.
- Verifikuime: sa e 19 variantura startuin bi JS greške.
- Na si kerdo (ačhol): jekh motoro e plitkengo le rearanjabilo mašasa vaš Rummikub/Okey thaj i realo kondicia e Mahjongoski te jitel.

## Autori

Alexio — Alexandru-Ionuț Chiuță. Kontakto: alexio@trom.tf. I aplikacia pomenil Atlantykron thaj Centrul StrING andi podnaslovo.

## Rezumato

Jekh atlas andi jekh file, pe rumunikani čhib, e 19 khelimatengo andar e rummyeski familia (Romanian Rummy, Gin Rummy, Canasta, Okey, Rummikub, Phase 10, Mahjong simplifikuime thaj aver), sako save šaj khelel kontra jekh AI protivniko. Bi storage thaj bi mrežake kerimata. MIT License.
