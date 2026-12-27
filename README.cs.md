# Remi fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 2.1.3 · **Naposledy aktualizováno:** 22. listopadu 2026

**Stav:** stabilní; revize z 27. 10. 2026 byla zapracována (viz CHANGELOG.md); jednotný místní multiplayer je **plánován**, zatím není implementován · **Offline:** plně (žádné síťové požadavky)

Jazyky rozhraní: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Atlas žolíků/remi s 19 variantami, které lze hrát proti umělé inteligenci, v jediném souboru HTML.

**Živě:** https://chiuta.github.io/Remi-fara-frontiere/

![Snímek obrazovky](screenshot.en.png)

## Co to je

Remi fără frontiere (podtitul v aplikaci: "Atlas · 19 hratelných variant · Atlantykron · Centrul StrING") je atlas her z rodiny remi, ve kterém lze každou variantu hrát proti protihráči řízenému umělou inteligencí. Rozhraní má 8 jazyků (RO, EN, FR, IT, ES, PT, DE, HU) s velkými dlaždicemi a kartami.

## Funkce

- Záložka **Atlas (19)**: karta pro každou variantu s původem, popisem, štítky a tlačítkem "▶ Hrát".
- Záložka **Hra**: výběr varianty seskupený podle typu: *Společný stůl*, *Knock / Gin*, *Kontrakt*, *Fáze*, *Canasta*, *Dlaždice*.
- 19 variant: rumunské remi, Scala 40, Kalooki, Rummy 500, Dummy Rummy, Carousel Rummy, Gin Rummy, Oklahoma Gin, Hollywood Gin, Conquian, Contract Rummy, Shanghai Rummy, Phase 10, klasická Canasta, americká Canasta, bolivijská Canasta, Okey (zjednodušená), Rummikub (zjednodušený), Mahjong (zjednodušený).
- Herní plocha s talonem, odhazovací hromádkou, kombinacemi na stole, rukou hráče, skóre (Ty / UI), stavovými zprávami a nápovědou s pravidly aktuální varianty.
- Prvky specifické pro variantu: aktuální kontrakt (Contract/Shanghai), fáze (Phase 10), indikátor Okey, prahy pro knock / gin.
- Místní statistiky pro každou variantu (výhry/prohry), zobrazené ve výběru varianty, s tlačítkem "Vymazat statistiky".
- Hra proti UI; závěrečná obrazovka s "▶ Hrát znovu" a "✕ Zavřít".
- Kontextová nápověda při vašem tahu: po každém výběru karty vám panel nápovědy řekne, co můžete udělat (odhodit, rozšířit, zda výběr tvoří kombinaci); stav výběru je zpřístupněn i čtečkám obrazovky (`aria-pressed`).
- Hlavní interaktivní prvky (talon, odhozené karty) jsou přístupné také z klávesnice (Enter / Mezerník).

## Uživatelská příručka

1. Otevřete stránku; v záložce "📚 Atlas (19)" si přečtěte karty variant.
2. Stiskněte "▶ Hrát" na kartě, nebo přejděte na záložku "🎮 Hra" a vyberte variantu v "Vyberte variantu pro hru proti UI".
3. Při vašem tahu (zobrazený stav: "Táhni"): táhněte kartu z talonu nebo z odhazovací hromádky.
4. Poté (stav "Akce"): použijte tlačítka akcí zobrazená pod hrací plochou (např. vyložení kombinací, knock nebo odhození karty, podle varianty) a řiďte se pokyny v oblasti nápovědy.
5. Sledujte skóre v panelech "Ty" a "UI"; na konci zvolte "▶ Hrát znovu" nebo "✕ Zavřít".
6. "← Výběr" vás vrátí k výběru varianty.

## Soukromí a síť

- Jediné místní úložiště: počítadlo výher/proher pro každou variantu v `localStorage` (klíč `remi-ff:stat:v1`), na vašem zařízení; žádné IndexedDB ani cookies. Aplikace neprovádí žádná síťová volání (CSP s `connect-src 'self'`, skript povolen pouze podle hashe); písma jsou vložena do souboru.
- Odkaz "Coffee" se otevře jen po kliknutí.
- Žádná analytika.

## Spuštění lokálně / offline

Stáhněte `index.html` a otevřete jej v prohlížeči; funguje plně bez internetu.

## Licence

Licence MIT — viz soubor LICENSE

## Audit

10. 10. 2026: ověřeno, že neexistují žádné síťové požadavky ani úložiště (k tomuto datu; od 6. kola existuje pouze místní počítadlo statistik); protihráč "UI" je heuristický algoritmus v souboru (žádný model strojového učení). Názvy "Rummikub" a "Phase 10" jsou ochranné známky třetích stran (zde použité jako názvy herních variant); pravidla Mahjongu jsou zjednodušená. Opraven kontrast a navigační sémantika.

## Ochranné známky a obchodní názvy

Názvy "Rummikub", "Phase 10", "Canasta", "Okey" atd. jsou obchodní názvy nebo ochranné známky jejich držitelů; zde jsou používány popisně, jako názvy herních variant, bez jejich spojení nebo schválení. Aplikace neobsahuje žádné grafické materiály ani oficiální pravidla komerčních produktů (pravidla jsou zjednodušená přiblížení; viz "Audit").

## Historie / Changelog

### 1.2.9 — 23. 10. 2026

- Dotykové cíle alespoň 44 px na dotykových zařízeních (`pointer:coarse`); desktop beze změny.

### 1.2.8 — 23. 10. 2026

- Zpřísněno CSP: odstraněno `blob:` z `script-src` a `worker-src` (aplikace nepoužívá Worker a nenačítá skript z `blob:`).

### 1.2.7 — 23. 10. 2026

- Nativní dialogy `confirm()` nahrazeny přístupným, přeloženým `FFF.dialog` (kit 1.2.0); chování beze změny.

### 1.2.5 — 22. 10. 2026

fff-kit 1.1.4: dotykové cíle a minimální velikost textu.

### 1.2.4 — 22. 10. 2026
- fff-kit 1.1.2: PBKDF2 s 600 000 iteracemi, ochrana proti clickjackingu

### 1.2.3 — 22. 10. 2026

vylepšení pro mobily a přístupnost: text alespoň 12 px a dotykové cíle alespoň 24 px. vynulování statistik žádá o potvrzení ve vloženém dialogu kitu (přeloženém do 8 jazyků) místo blokujícího `confirm()`; viditelné zaměření klávesnice; test `tests/r9-confirm.test.mjs`.

### 1.1.0 — 14. 10. 2026
- Zálohování dat a označování (fff-kit).

### 1.0.0 — 12. 10. 2026
- Verze a datum poslední aktualizace se zobrazují v aplikaci (konec Atlasu).

### 11. října 2026 (kolo 7)
- Vylepšeno: stavová zpráva zůstávala "Vyberte karty a vyložte…"; nyní oblast nápovědy reaguje na výběr (odhodit / rozšířit / platná kombinace nebo co chybí). Výběr karty má `aria-pressed` a oblast nápovědy je `aria-live`.
- Opraveno: hodnost v dolním rohu červených/černých karet měla světlý text na krémovém pozadí (nedostatečný kontrast, nalezeno nástrojem axe-core při hře).

### 11. října 2026 (kolo 6)
- Přidáno: místní statistiky (výhry/prohry pro každou variantu) s vynulováním.
- Zabezpečení: CSP s `script-src` založeným na hashi místo `'unsafe-inline'`.

### 11. října 2026
- Opraveno: Okey a Rummikub jsou nyní v aplikaci označeny "(zjednodušený)" a texty pravidel již neslibují neimplementované funkce (přeskupování stolu, ukončení 14+1, ruka 4+1 v Mahjongu): uvádí se původní pravidlo a to, co je skutečně implementováno (stejný seznam jako v poznámce "Zjednodušená implementace"). Totéž pro Carousel Rummy.
- Opraveno: přístupnost: `<main>`, nadpis h1, správné pořadí nadpisů, ruka hráče dostupná z klávesnice, závěrečné okno s rolí dialogu; 0 porušení axe-core při 1280 a 360 px, včetně herní obrazovky.
- Ověřeno: všech 19 variant se spustí bez chyb JS.
- Neimplementováno (zůstává): dlaždicový engine s přeskupitelným stolem pro Rummikub/Okey a skutečná vítězná podmínka Mahjongu.

## Autor

Alexio — Alexandru-Ionuț Chiuță. Kontakt: alexio@trom.tf. Aplikace v podtitulu zmiňuje Atlantykron a Centrul StrING.

## Shrnutí

Atlas 19 her z rodiny remi v jediném souboru, v rumunštině (rumunské remi, Gin Rummy, Canasta, Okey, Rummikub, Phase 10, zjednodušený Mahjong a další), každou lze hrát proti protihráči UI. Bez úložiště a bez síťových požadavků. Licence MIT.
