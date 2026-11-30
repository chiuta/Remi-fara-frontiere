# Remi fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 2.1.3 · **Zadnje ažuriranje:** 22. studenoga 2026.

**Status:** stabilno; pregled od 27. 10. 2026. primijenjen (vidi CHANGELOG.md); jedinstvena lokalna igra za više igrača je **planirana**, još nije implementirana · **Izvan mreže:** potpuno (bez mrežnih zahtjeva)

Jezici sučelja: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Atlas remija s 19 varijanti koje se mogu igrati protiv umjetne inteligencije, u jednoj HTML datoteci.

**Uživo:** https://chiuta.github.io/Remi-fara-frontiere/

![Snimka zaslona](screenshot.en.png)

## Što je to

Remi fără frontiere (podnaslov u aplikaciji: "Atlas · 19 igrivih varijanti · Atlantykron · Centrul StrING") atlas je igara iz obitelji remija u kojem se svaka varijanta može igrati protiv protivnika kojeg vodi umjetna inteligencija. Sučelje ima 8 jezika (RO, EN, FR, IT, ES, PT, DE, HU), s velikim pločicama i kartama.

## Značajke

- Kartica **Atlas (19)**: kartica za svaku varijantu, s podrijetlom, opisom, oznakama i gumbom "▶ Igraj".
- Kartica **Igraj**: odabir varijante, grupirane po vrsti: *Zajednički stol*, *Knock / Gin*, *Ugovor*, *Faze*, *Canasta*, *Pločice*.
- 19 varijanti: rumunjski remi, Scala 40, Kalooki, Rummy 500, Dummy Rummy, Carousel Rummy, Gin Rummy, Oklahoma Gin, Hollywood Gin, Conquian, Contract Rummy, Shanghai Rummy, Phase 10, klasična Canasta, američka Canasta, bolivijska Canasta, Okey (pojednostavljen), Rummikub (pojednostavljen), Mahjong (pojednostavljen).
- Ploča za igru sa špilom, odbačenim kartama, kombinacijama na stolu, igračevom rukom, rezultatima (Ti / UI), statusnim porukama i tekstom pomoći s pravilima trenutne varijante.
- Elementi specifični za varijantu: trenutni ugovor (Contract/Shanghai), faze (Phase 10), pokazivač Okeya, pragovi za knock / gin.
- Lokalna statistika po varijanti (pobjede/porazi), prikazana u odabiru varijante, s gumbom "Obriši statistiku".
- Igra protiv UI-ja; završni zaslon s "▶ Igraj ponovno" i "✕ Zatvori".
- Kontekstualno vođenje u vašem potezu: nakon svakog odabira karte ploča pomoći kaže što možete učiniti (odbaciti, proširiti, tvori li odabir kombinaciju); stanje odabira dostupno je i čitačima zaslona (`aria-pressed`).
- Glavni interaktivni elementi (špil, odbačene karte) dostupni su i tipkovnicom (Enter / razmaknica).

## Korisnički vodič

1. Otvorite stranicu; na kartici "📚 Atlas (19)" pročitajte kartice varijanti.
2. Pritisnite "▶ Igraj" na kartici ili prijeđite na karticu "🎮 Igraj" i odaberite varijantu iz "Odaberite varijantu za igru protiv UI-ja".
3. U svom potezu (prikazan status: "Vuci"): povucite kartu iz špila ili iz hrpe odbačenih.
4. Zatim (status "Akcija"): upotrijebite gumbe akcija prikazane ispod ploče (npr. spuštanje kombinacija, knock ili odbacivanje karte, ovisno o varijanti) i pročitajte upute u području pomoći.
5. Pratite rezultat na pločama "Ti" i "UI"; na kraju odaberite "▶ Igraj ponovno" ili "✕ Zatvori".
6. "← Odabir" vraća vas na odabir varijante.

## Privatnost i mreža

- Jedina lokalna pohrana: brojač pobjeda/poraza po varijanti u `localStorage` (ključ `remi-ff:stat:v1`), na vašem uređaju; bez IndexedDB-a ili kolačića. Aplikacija ne obavlja mrežne pozive (CSP s `connect-src 'self'`, skripta dopuštena samo prema hashu); fontovi su ugrađeni u datoteku.
- Poveznica "Coffee" otvara se samo na klik.
- Bez analitike.

## Pokretanje lokalno / izvan mreže

Preuzmite `index.html` i otvorite ga u pregledniku; radi potpuno bez interneta.

## Licenca

MIT licenca — vidi datoteku LICENSE

## Revizija

10. 10. 2026.: provjereno je da nema mrežnih zahtjeva ni pohrane (na taj datum; od 6. kruga postoji samo lokalni brojač statistike); protivnik "UI" heuristički je algoritam u datoteci (nema ML modela). Nazivi "Rummikub" i "Phase 10" zaštitni su znakovi trećih strana (ovdje se upotrebljavaju kao nazivi varijanti igre); pravila Mahjonga su pojednostavljena. Ispravljeni su kontrast i semantika navigacije.

## Zaštitni znakovi i trgovački nazivi

Nazivi "Rummikub", "Phase 10", "Canasta", "Okey" itd. trgovački su nazivi ili zaštitni znakovi svojih nositelja; ovdje se upotrebljavaju opisno, kao nazivi varijanti igre, bez povezanosti s njima ili njihove podrške. Aplikacija ne uključuje grafičke materijale ni službena pravila komercijalnih proizvoda (pravila su pojednostavljene aproksimacije; vidi "Revizija").

## Povijest / Changelog

### 1.2.9 — 23. 10. 2026.

- Dodirne mete od najmanje 44 px na uređajima s dodirnim zaslonom (`pointer:coarse`); stolno računalo nepromijenjeno.

### 1.2.8 — 23. 10. 2026.

- CSP pooštren: uklonjen `blob:` iz `script-src` i `worker-src` (aplikacija ne koristi Worker i ne učitava skriptu iz `blob:`).

### 1.2.7 — 23. 10. 2026.

- Izvorni dijalozi `confirm()` zamijenjeni pristupačnim, prevedenim `FFF.dialog` (kit 1.2.0); ponašanje nepromijenjeno.

### 1.2.5 — 22. 10. 2026.

fff-kit 1.1.4: dodirne mete i najmanja veličina teksta.

### 1.2.4 — 22. 10. 2026.
- fff-kit 1.1.2: PBKDF2 s 600 000 iteracija, zaštita od clickjackinga

### 1.2.3 — 22. 10. 2026.

poboljšanja za mobilne uređaje i pristupačnost: tekst od najmanje 12 px i dodirne mete od najmanje 24 px. poništavanje statistike traži potvrdu u ugrađenom dijalogu kita (preveden na 8 jezika) umjesto blokirajućeg `confirm()`; vidljiv fokus tipkovnice; test `tests/r9-confirm.test.mjs`.

### 1.1.0 — 14. 10. 2026.
- Sigurnosna kopija podataka i označavanje (fff-kit).

### 1.0.0 — 12. 10. 2026.
- Verzija i datum zadnjeg ažuriranja prikazuju se u aplikaciji (kraj Atlasa).

### 11. listopada 2026. (7. krug)
- Poboljšano: statusna poruka je znala ostati "Odaberite karte i spojite…"; sada područje pomoći reagira na odabir (odbaciti / proširiti / valjana kombinacija ili što nedostaje). Odabir karte ima `aria-pressed`, a područje pomoći je `aria-live`.
- Ispravljeno: oznaka vrijednosti u donjem kutu crvenih/crnih karata imala je svijetli tekst na krem pozadini (nedovoljan kontrast, pronašao axe-core tijekom igre).

### 11. listopada 2026. (6. krug)
- Dodano: lokalna statistika (pobjede/porazi po varijanti) s poništavanjem.
- Sigurnost: CSP sa `script-src` temeljenim na hashu umjesto `'unsafe-inline'`.

### 11. listopada 2026.
- Ispravljeno: Okey i Rummikub sada su u aplikaciji označeni kao "(pojednostavljen)", a tekstovi pravila više ne obećavaju neimplementirane značajke (preslagivanje stola, izlazak 14+1, ruka 4+1 u Mahjongu): navedeno je izvorno pravilo i ono što je stvarno implementirano (isti popis kao u napomeni "Pojednostavljena implementacija"). Isto za Carousel Rummy.
- Ispravljeno: pristupačnost: `<main>`, naslov h1, ispravan redoslijed naslova, igračeva ruka dostupna tipkovnicom, završni prozor s ulogom dijaloga; 0 povreda axe-corea pri 1280 i 360 px, uključujući zaslon igre.
- Provjereno: svih 19 varijanti pokreće se bez JS pogrešaka.
- Nije implementirano (ostaje): mehanizam pločica s preslagivim stolom za Rummikub/Okey i stvarni pobjednički uvjet Mahjonga.

## Autor

Alexio — Alexandru-Ionuț Chiuță. Kontakt: alexio@trom.tf. Aplikacija u podnaslovu spominje Atlantykron i Centrul StrING.

## Sažetak

Atlas od 19 igara iz obitelji remija na rumunjskom jeziku u jednoj datoteci (rumunjski remi, Gin Rummy, Canasta, Okey, Rummikub, Phase 10, pojednostavljeni Mahjong i drugi), svaka se može igrati protiv protivnika kojeg vodi UI. Bez pohrane i bez mrežnih zahtjeva. MIT licenca.
