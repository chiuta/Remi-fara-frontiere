# Remi fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 2.1.3 · **Posledná aktualizácia:** 2026-11-22

**Stav:** stabilná; revízia z 2026-10-27 zapracovaná (pozri CHANGELOG.md); jednotný lokálny multiplayer je **plánovaný**, zatiaľ nie je implementovaný · **Offline:** úplne (žiadne sieťové požiadavky)

Jazyky rozhrania: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Atlas rummy s 19 variantmi, ktoré sa dajú hrať proti umelej inteligencii, v jedinom súbore HTML.

**Naživo:** https://chiuta.github.io/Remi-fara-frontiere/

![Snímka obrazovky](screenshot.en.png)

## Čo to je

Remi fără frontiere (podnadpis v aplikácii: „Atlas · 19 playable variants · Atlantykron · Centrul StrING“) je atlas hier z rodiny rummy, v ktorom sa každý variant dá hrať proti protivníkovi s umelou inteligenciou. Rozhranie má 8 jazykov (RO, EN, FR, IT, ES, PT, DE, HU) s veľkými dlaždicami a kartami.

## Funkcie

- Karta **Atlas (19)**: kartička pre každý variant s pôvodom, popisom, štítkami a tlačidlom „▶ Hrať“.
- Karta **Hrať**: výber variantu zoskupený podľa typu: *Spoločný stôl*, *Knock / Gin*, *Zmluva*, *Fázy*, *Canasta*, *Kamene*.
- 19 variantov: Romanian Rummy, Scala 40, Kalooki, Rummy 500, Dummy Rummy, Carousel Rummy, Gin Rummy, Oklahoma Gin, Hollywood Gin, Conquian, Contract Rummy, Shanghai Rummy, Phase 10, Classic Canasta, American Canasta, Bolivian Canasta, Okey (zjednodušený), Rummikub (zjednodušený), Mahjong (zjednodušený).
- Herná plocha s balíčkom, odhadzovacím balíčkom, kombináciami na stole, rukou hráča, skóre (Vy / AI), stavovými správami a textom pomocníka s pravidlami aktuálneho variantu.
- Prvky špecifické pre variant: aktuálna zmluva (Contract/Shanghai), fázy (Phase 10), ukazovateľ Okey, prahy knock / gin.
- Lokálne štatistiky podľa variantu (výhry/prehry), zobrazené vo výbere variantu, s tlačidlom „Vymazať štatistiky“.
- Hra proti umelej inteligencii; záverečná obrazovka s „▶ Hrať znova“ a „✕ Zavrieť“.
- Kontextové vedenie na vašom ťahu: po každom výbere karty vám panel pomocníka povie, čo môžete urobiť (odhodiť, rozšíriť, či výber tvorí kombináciu); stav výberu je sprístupnený aj čítačkám obrazovky (`aria-pressed`).
- Hlavné interaktívne prvky (balíček, odhodené karty) sú dostupné aj z klávesnice (Enter / Space).

## Používateľská príručka

1. Otvorte stránku; na karte „📚 Atlas (19)“ si prečítajte kartičky variantov.
2. Stlačte „▶ Hrať“ na kartičke alebo prepnite na kartu „🎮 Hrať“ a vyberte variant v časti „Vyberte variant, ktorý chcete hrať proti AI“.
3. Na vašom ťahu (zobrazený stav: „Ťahať“): potiahnite kartu z balíčka alebo z odhodzovacieho balíčka.
4. Potom (stav „Akcia“): použite tlačidlá akcií zobrazené pod hracou plochou (napr. vykladanie kombinácií, knock alebo odhodenie karty, podľa variantu) a prečítajte si vedenie v oblasti pomocníka.
5. Sledujte skóre v paneloch „Vy“ a „AI“; na konci vyberte „▶ Hrať znova“ alebo „✕ Zavrieť“.
6. „← Výber“ vás vráti na výber variantu.

## Súkromie a sieť

- Jediné lokálne úložisko: počítadlo výhier/prehier podľa variantu v `localStorage` (kľúč `remi-ff:stat:v1`), na vašom zariadení; žiadne IndexedDB ani cookies. Aplikácia nevykonáva žiadne sieťové volania (CSP s `connect-src 'self'`, skript povolený iba podľa hašu); písma sú vložené v súbore.
- Odkaz „Káva“ sa otvorí iba po kliknutí.
- Žiadna analytika.

## Lokálne spustenie / offline

Stiahnite `index.html` a otvorte ho v prehliadači; funguje úplne bez internetu.

## Licencia

Licencia MIT — pozri súbor LICENSE

## Audit

2026-10-10: overené, že neexistujú žiadne sieťové požiadavky ani úložisko (k tomuto dátumu; od 6. kola existuje iba lokálne počítadlo štatistík); protivník „AI“ je heuristický algoritmus v súbore (žiadny model ML). Názvy „Rummikub“ a „Phase 10“ sú ochranné známky tretích strán (použité tu ako názvy herných variantov); pravidlá Mahjongu sú zjednodušené. Kontrast a sémantika navigácie boli opravené.

## Ochranné známky a obchodné názvy

Názvy „Rummikub“, „Phase 10“, „Canasta“, „Okey“ atď. sú obchodné názvy alebo ochranné známky ich držiteľov; tu sa používajú opisne, ako názvy herných variantov, bez ich prepojenia alebo schválenia. Aplikácia neobsahuje žiadne grafické materiály ani oficiálne pravidlá komerčných produktov (pravidlá sú zjednodušené aproximácie; pozri „Audit“).

## História / Zoznam zmien

### 1.2.9 — 2026-10-23

- Dotykové ciele najmenej 44 px na dotykových zariadeniach (`pointer:coarse`); desktop je nezmenený.

### 1.2.8 — 2026-10-23

- CSP sprísnené: odstránené `blob:` zo `script-src` a `worker-src` (aplikácia nepoužíva Worker a nenačítava skript z `blob:`).

### 1.2.7 — 2026-10-23

- Natívne dialógy `confirm()` nahradené prístupným, preloženým `FFF.dialog` (kit 1.2.0); správanie nezmenené.

### 1.2.5 — 2026-10-22

fff-kit 1.1.4: dotykové ciele a minimálna veľkosť textu.

### 1.2.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iterácií, ochrana proti clickjackingu

### 1.2.3 — 2026-10-22

doladenie mobilu a prístupnosti: text najmenej 12 px a dotykové ciele najmenej 24 px. vynulovanie štatistík žiada o potvrdenie vo vloženom dialógu kitu (preloženom do 8 jazykov) namiesto blokujúceho `confirm()`; viditeľné zameranie klávesnice; test `tests/r9-confirm.test.mjs`.

### 1.1.0 — 2026-10-14
- Zálohovanie dát a označovanie (fff-kit).

### 1.0.0 — 2026-10-12
- Verzia a dátum poslednej aktualizácie sa zobrazujú v aplikácii (koniec Atlasu).

### 11. október 2026 (kolo 7)
- Vylepšené: stavová správa predtým zostávala „Vyberte karty a vyložte kombináciu…“; teraz oblasť pomocníka reaguje na výber (odhodiť / rozšíriť / platná kombinácia alebo čo chýba). Výber karty má `aria-pressed` a oblasť pomocníka je `aria-live`.
- Opravené: hodnosť v dolnom rohu červených/čiernych kariet mala svetlý text na krémovom pozadí (nedostatočný kontrast, zistený nástrojom axe-core počas hry).

### 11. október 2026 (kolo 6)
- Pridané: lokálne štatistiky (výhry/prehry podľa variantu) s vynulovaním.
- Bezpečnosť: CSP so `script-src` založeným na hašovaní namiesto `'unsafe-inline'`.

### 11. október 2026
- Opravené: Okey a Rummikub sú teraz v aplikácii označené „(zjednodušený)“ a texty pravidiel už neprisľubujú neimplementované funkcie (preusporiadanie stola, ukončenie 14+1, ruka Mahjongu 4+1): uvedené je pôvodné pravidlo a to, čo je skutočne implementované (rovnaký zoznam ako v poznámke „Zjednodušená implementácia“). To isté pre Carousel Rummy.
- Opravené: prístupnosť: `<main>`, nadpis h1, správne poradie nadpisov, ruka hráča zameriteľná z klávesnice, záverečné okno s rolou dialog; 0 porušení axe-core pri 1280 a 360 px, vrátane hernej obrazovky.
- Overené: všetkých 19 variantov sa spúšťa bez chýb JS.
- Neimplementované (zostáva): engine kameňov s preusporiadateľným stolom pre Rummikub/Okey a skutočná víťazná podmienka Mahjongu.

## Autor

Alexio — Alexandru-Ionuț Chiuță. Kontakt: alexio@trom.tf. Aplikácia vo svojom podnadpise spomína Atlantykron a Centrul StrING.

## Zhrnutie

Jednosúborový atlas 19 hier z rodiny rummy v rumunčine (Romanian Rummy, Gin Rummy, Canasta, Okey, Rummikub, Phase 10, zjednodušený Mahjong a ďalšie), každá hrateľná proti protivníkovi s umelou inteligenciou. Žiadne úložisko a žiadne sieťové požiadavky. Licencia MIT.
