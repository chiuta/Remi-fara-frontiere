# Remi fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina**

**Versio:** 2.1.3 · **Ultima renovatio:** a. d. X Kal. Dec. 2026

**Status:** stabilis; recognitio diei 27 Octobris 2026 adhibita est (vide CHANGELOG.md); lusus localis multorum lusorum unitus **destinatus** est, nondum effectus · **Sine rete:** omnino (nullae petitiones retis)

Linguae interfaciei: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Atlas ludi "remi" cum XIX varietatibus contra intellegentiam artificialem ludendis, in uno fasciculo HTML.

**In vivo:** https://chiuta.github.io/Remi-fara-frontiere/

![Imago tegminis](screenshot.en.png)

## Quid sit

Remi fără frontiere (subtitulus in applicatione: "Atlas · XIX varietates ludibiles · Atlantykron · Centrul StrING") est atlas ludorum ex familia "remi", in quo quaelibet varietas contra adversarium ab intellegentia artificiali ductum ludi potest. Interfacies VIII linguas habet (RO, EN, FR, IT, ES, PT, DE, HU), cum tegulis chartisque magnis.

## Facultates

- Tabula **Atlas (19)**: charta pro qualibet varietate, cum origine, descriptione, notis et bullula "▶ Lude".
- Tabula **Ludus**: selector varietatis, secundum genus ordinatus: *Mensa communis*, *Knock / Gin*, *Pactum*, *Phases*, *Canasta*, *Tegulae*.
- XIX varietates: Remi Romanicum, Scala 40, Kalooki, Rummy 500, Dummy Rummy, Carousel Rummy, Gin Rummy, Oklahoma Gin, Hollywood Gin, Conquian, Contract Rummy, Shanghai Rummy, Phase 10, Canasta classica, Canasta Americana, Canasta Boliviana, Okey (simplificatum), Rummikub (simplificatum), Mahjong (simplificatum).
- Tabula ludi cum acervo, acervo reiectorum, coniunctionibus in mensa, manu lusoris, punctis (Tu / IA), nuntiis status et textu auxilii cum regulis varietatis praesentis.
- Elementa propria varietatis: pactum praesens (Contract/Shanghai), phases (Phase 10), index Okey, limites knock / gin.
- Statistica localia pro qualibet varietate (victoriae/clades), in selectore varietatis monstrata, cum bullula "Purga statistica".
- Ludus contra IA; tegmen finale cum "▶ Lude iterum" et "✕ Claude".
- Ductus pro contextu in vice tua: post quamque chartae electionem tabula auxilii dicit quid facere possis (reicere, producere, num electio coniunctionem formet); status electionis etiam lectoribus tegminis praebetur (`aria-pressed`).
- Elementa interactiva principalia (acervus, reiecta) etiam per claviaturam adiri possunt (Enter / Space).

## Manuale usoris

1. Aperi paginam; in tabula "📚 Atlas (19)" lege chartas varietatum.
2. Preme "▶ Lude" in charta, vel transi ad tabulam "🎮 Ludus" et elige varietatem ex "Elige varietatem ad ludendum contra IA".
3. In vice tua (status monstratus: "Trahe"): trahe chartam ex acervo vel ex acervo reiectorum.
4. Deinde (status "Actio"): utere bullulis actionum sub tabula monstratis (e. g. coniunctiones deponere, knock vel chartam reicere, pro varietate) et lege ductum in area auxilii.
5. Sequere puncta in tabulis "Tu" et "IA"; in fine elige "▶ Lude iterum" vel "✕ Claude".
6. "← Elige" te ad electionem varietatis reducit.

## Secretum et rete

- Sola memoria localis: numerator victoriarum/cladium pro qualibet varietate in `localStorage` (clavis `remi-ff:stat:v1`), in instrumento tuo; nec IndexedDB nec crustula. Applicatio nullas vocationes retis facit (CSP cum `connect-src 'self'`, scriptum solum per hash permissum); typi in fasciculo inserti sunt.
- Nexus "Coffee" solum click aperitur.
- Nullae analyses.

## Cursus localis / sine rete

Depone `index.html` et aperi in navigatro interretiali (browser); omnino sine interrete operatur.

## Licentia

Licentia MIT — vide fasciculum LICENSE

## Recensio

X Octobris 2026: comprobatum est nullas petitiones retis nec memoriam esse (illo die; a circuitu VI solus numerator statisticorum localis exstat); adversarius "IA" est algorithmus heuristicus in fasciculo (nullum exemplar ML). Nomina "Rummikub" et "Phase 10" sunt notae mercatoriae tertiarum partium (hic ut nomina varietatum ludi adhibita); regulae Mahjong simplificatae sunt. Contrastus et semantica navigationis correcta sunt.

## Notae mercatoriae et nomina commercialia

Nomina "Rummikub", "Phase 10", "Canasta", "Okey" etc. sunt nomina commercialia vel notae mercatoriae dominorum suorum; hic descriptive adhibentur, ut nomina varietatum ludi, sine eorum affiliatione vel approbatione. Applicatio nulla materiam graphicam nec regulas officiales productorum commercialium includit (regulae sunt approximationes simplificatae; vide "Recensio").

## Historia / Changelog

### 1.2.9 — a. d. X Kal. Nov. 2026

- Fines tactus saltem 44 px in instrumentis tactilibus (`pointer:coarse`); desktop immutatum.

### 1.2.8 — a. d. X Kal. Nov. 2026

- CSP confirmatum: `blob:` ex `script-src` et `worker-src` remotum (applicatio Worker non utitur nec scriptum ex `blob:` onerat).

### 1.2.7 — a. d. X Kal. Nov. 2026

- Dialogi nativi `confirm()` per `FFF.dialog` accessibilem et translatum (kit 1.2.0) substituti; mores immutati.

### 1.2.5 — a. d. XI Kal. Nov. 2026

fff-kit 1.1.4: fines tactus et magnitudo minima textus.

### 1.2.4 — a. d. XI Kal. Nov. 2026
- fff-kit 1.1.2: PBKDF2 cum 600 000 iterationibus, defensio contra clickjacking

### 1.2.3 — a. d. XI Kal. Nov. 2026

expolitio pro telephonis mobilibus et accessibilitate: textus saltem 12 px et fines tactus saltem 24 px. restitutio statisticorum confirmationem petit in dialogo inserto kit (in VIII linguas translato) loco `confirm()` impedientis; focus claviaturae visibilis; probatio `tests/r9-confirm.test.mjs`.

### 1.1.0 — a. d. II Id. Oct. 2026
- Copia data reservata et notatio (fff-kit).

### 1.0.0 — a. d. IV Id. Oct. 2026
- Versio et dies ultimae renovationis in applicatione monstrantur (finis Atlantis).

### Die V Id. Oct. 2026 (circuitus 7)
- Emendatum: nuntius status manebat "Elige chartas et coniunge…"; nunc area auxilii electioni respondet (reicere / producere / coniunctio valida vel quid desit). Electio chartae `aria-pressed` habet, et area auxilii est `aria-live`.
- Correctum: gradus in angulo infimo chartarum rubrarum/nigrarum textum clarum in fundo cremeo habebat (contrastus insufficiens, ab axe-core in ludo repertus).

### Die V Id. Oct. 2026 (circuitus 6)
- Additum: statistica localia (victoriae/clades pro qualibet varietate) cum restitutione.
- Securitas: CSP cum `script-src` in hash fundato loco `'unsafe-inline'`.

### Die V Id. Oct. 2026
- Correctum: Okey et Rummikub nunc in applicatione "(simplificatum)" notantur, et textus regularum non iam promittunt facultates non effectas (mensam reordinare, exitum 14+1, manum 4+1 Mahjong): regula originalis et id quod re vera effectum est declarantur (idem index ac in nota "Effectio simplificata"). Idem pro Carousel Rummy.
- Correctum: accessibilitas: `<main>`, titulus h1, ordo titulorum rectus, manus lusoris per claviaturam focalis, fenestra finalis cum munere dialogi; 0 violationes axe-core ad 1280 et 360 px, etiam in tegmine ludi.
- Comprobatum: omnes XIX varietates sine erroribus JS incipiunt.
- Non effectum (manet): machina tegularum cum mensa reordinabili pro Rummikub/Okey et vera condicio victoriae Mahjong.

## Auctor

Alexio — Alexandru-Ionuț Chiuță. Contactus: alexio@trom.tf. Applicatio Atlantykron et Centrul StrING in subtitulo suo commemorat.

## Summarium

Atlas in uno fasciculo, Romanice scriptus, XIX ludorum ex familia "remi" (Remi Romanicum, Gin Rummy, Canasta, Okey, Rummikub, Phase 10, Mahjong simplificatum et alia), quisque contra adversarium IA ludibilis. Sine memoria et sine petitionibus retis. Licentia MIT.
