# Remi fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 2.1.3 · **Ostatnia aktualizacja:** 22 listopada 2026

**Status:** stabilny; przegląd z 27.10.2026 zastosowany (zob. CHANGELOG.md); ujednolicony lokalny tryb wieloosobowy jest **planowany**, jeszcze nie zaimplementowany · **Offline:** pełny (brak żądań sieciowych)

Języki interfejsu: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Atlas remika z 19 wariantami, w które można grać przeciwko sztucznej inteligencji, w jednym pliku HTML.

**Na żywo:** https://chiuta.github.io/Remi-fara-frontiere/

![Zrzut ekranu](screenshot.en.png)

## Czym jest

Remi fără frontiere (podtytuł w aplikacji: "Atlas · 19 grywalnych wariantów · Atlantykron · Centrul StrING") to atlas gier z rodziny remika, w którym każdy wariant można rozegrać przeciwko przeciwnikowi sterowanemu przez sztuczną inteligencję. Interfejs ma 8 języków (RO, EN, FR, IT, ES, PT, DE, HU), z dużymi kafelkami i kartami.

## Funkcje

- Karta **Atlas (19)**: karta dla każdego wariantu, z pochodzeniem, opisem, tagami i przyciskiem "▶ Graj".
- Karta **Gra**: wybór wariantu, pogrupowany według typu: *Wspólny stół*, *Knock / Gin*, *Kontrakt*, *Fazy*, *Canasta*, *Kafelki*.
- 19 wariantów: rumuński remik, Scala 40, Kalooki, Rummy 500, Dummy Rummy, Carousel Rummy, Gin Rummy, Oklahoma Gin, Hollywood Gin, Conquian, Contract Rummy, Shanghai Rummy, Phase 10, klasyczna Canasta, amerykańska Canasta, boliwijska Canasta, Okey (uproszczone), Rummikub (uproszczony), Mahjong (uproszczony).
- Plansza z talią, stosem odrzuconych kart, układami na stole, ręką gracza, wynikami (Ty / SI), komunikatami o stanie i tekstem pomocy z zasadami bieżącego wariantu.
- Elementy specyficzne dla wariantu: bieżący kontrakt (Contract/Shanghai), fazy (Phase 10), wskaźnik Okey, progi knock / gin.
- Lokalne statystyki dla każdego wariantu (wygrane/przegrane), wyświetlane w wyborze wariantu, z przyciskiem "Wyczyść statystyki".
- Gra przeciwko SI; ekran końcowy z "▶ Graj ponownie" i "✕ Zamknij".
- Kontekstowe wskazówki w twojej turze: po każdym wyborze karty panel pomocy mówi, co możesz zrobić (odrzucić, dołożyć, czy wybór tworzy układ); stan wyboru jest też udostępniany czytnikom ekranu (`aria-pressed`).
- Główne elementy interaktywne (talia, odrzucone karty) są również dostępne z klawiatury (Enter / Spacja).

## Instrukcja użytkownika

1. Otwórz stronę; na karcie "📚 Atlas (19)" przeczytaj karty wariantów.
2. Naciśnij "▶ Graj" na karcie albo przejdź do karty "🎮 Gra" i wybierz wariant z "Wybierz wariant do gry przeciwko SI".
3. W swojej turze (wyświetlany status: "Dobierz"): dobierz kartę z talii lub ze stosu odrzuconych.
4. Następnie (status "Akcja"): użyj przycisków akcji widocznych pod planszą (np. wyłożenie układów, knock lub odrzucenie karty, zależnie od wariantu) i przeczytaj wskazówki w obszarze pomocy.
5. Śledź wynik w panelach "Ty" i "SI"; na końcu wybierz "▶ Graj ponownie" lub "✕ Zamknij".
6. "← Wybór" przenosi cię z powrotem do wyboru wariantu.

## Prywatność i sieć

- Jedyna lokalna pamięć: licznik wygranych/przegranych dla każdego wariantu w `localStorage` (klucz `remi-ff:stat:v1`), na twoim urządzeniu; bez IndexedDB ani ciasteczek. Aplikacja nie wykonuje żadnych wywołań sieciowych (CSP z `connect-src 'self'`, skrypt dozwolony tylko na podstawie skrótu); czcionki są osadzone w pliku.
- Link "Coffee" otwiera się tylko po kliknięciu.
- Brak analityki.

## Uruchamianie lokalne / offline

Pobierz `index.html` i otwórz go w przeglądarce; działa w pełni bez internetu.

## Licencja

Licencja MIT — zob. plik LICENSE

## Audyt

10.10.2026: zweryfikowano, że nie ma żądań sieciowych ani pamięci (stan na tę datę; od rundy 6 istnieje tylko lokalny licznik statystyk); przeciwnik "SI" to algorytm heurystyczny w pliku (bez modelu ML). Nazwy "Rummikub" i "Phase 10" są znakami towarowymi stron trzecich (użyte tutaj jako nazwy wariantów gry); zasady Mahjonga są uproszczone. Poprawiono kontrast i semantykę nawigacji.

## Znaki towarowe i nazwy handlowe

Nazwy "Rummikub", "Phase 10", "Canasta", "Okey" itd. są nazwami handlowymi lub znakami towarowymi ich właścicieli; tutaj używane są opisowo, jako nazwy wariantów gry, bez związku z nimi ani ich poparcia. Aplikacja nie zawiera materiałów graficznych ani oficjalnych zasad produktów komercyjnych (zasady są uproszczonymi przybliżeniami; zob. "Audyt").

## Historia / Changelog

### 1.2.9 — 23.10.2026

- Cele dotykowe o wielkości co najmniej 44 px na urządzeniach dotykowych (`pointer:coarse`); komputery stacjonarne bez zmian.

### 1.2.8 — 23.10.2026

- Zaostrzono CSP: usunięto `blob:` z `script-src` i `worker-src` (aplikacja nie używa Workera i nie ładuje skryptu z `blob:`).

### 1.2.7 — 23.10.2026

- Natywne okna `confirm()` zastąpiono dostępnym, przetłumaczonym `FFF.dialog` (kit 1.2.0); zachowanie bez zmian.

### 1.2.5 — 22.10.2026

fff-kit 1.1.4: cele dotykowe i minimalny rozmiar tekstu.

### 1.2.4 — 22.10.2026
- fff-kit 1.1.2: PBKDF2 z 600 000 iteracji, ochrona przed clickjackingiem

### 1.2.3 — 22.10.2026

dopracowanie dla urządzeń mobilnych i dostępności: tekst co najmniej 12 px i cele dotykowe co najmniej 24 px. zerowanie statystyk prosi o potwierdzenie we wbudowanym oknie dialogowym kitu (przetłumaczonym na 8 języków) zamiast blokującego `confirm()`; widoczny fokus klawiatury; test `tests/r9-confirm.test.mjs`.

### 1.1.0 — 14.10.2026
- Kopia zapasowa danych i etykietowanie (fff-kit).

### 1.0.0 — 12.10.2026
- Wersja i data ostatniej aktualizacji są wyświetlane w aplikacji (koniec Atlasu).

### 11 października 2026 (runda 7)
- Ulepszono: komunikat o stanie pozostawał "Wybierz karty i ułóż…"; teraz obszar pomocy reaguje na wybór (odrzucić / dołożyć / prawidłowy układ lub czego brakuje). Wybór karty ma `aria-pressed`, a obszar pomocy jest `aria-live`.
- Naprawiono: figura w dolnym rogu czerwonych/czarnych kart miała jasny tekst na kremowym tle (niewystarczający kontrast, wykryty przez axe-core w grze).

### 11 października 2026 (runda 6)
- Dodano: lokalne statystyki (wygrane/przegrane dla każdego wariantu) z zerowaniem.
- Bezpieczeństwo: CSP z `script-src` opartym na skrócie zamiast `'unsafe-inline'`.

### 11 października 2026
- Naprawiono: Okey i Rummikub są teraz oznaczone w aplikacji jako "(uproszczony)", a teksty zasad nie obiecują już niezaimplementowanych funkcji (przekładanie stołu, wyjście 14+1, ręka 4+1 w Mahjongu): podano oryginalną zasadę i to, co faktycznie zaimplementowano (ta sama lista co w uwadze "Uproszczona implementacja"). To samo dla Carousel Rummy.
- Naprawiono: dostępność: `<main>`, nagłówek h1, poprawna kolejność nagłówków, ręka gracza dostępna z klawiatury, okno końcowe z rolą dialogu; 0 naruszeń axe-core przy 1280 i 360 px, w tym na ekranie gry.
- Zweryfikowano: wszystkie 19 wariantów uruchamia się bez błędów JS.
- Niezaimplementowane (pozostaje): silnik kafelków z przekładalnym stołem dla Rummikub/Okey oraz rzeczywisty warunek wygranej w Mahjongu.

## Autor

Alexio — Alexandru-Ionuț Chiuță. Kontakt: alexio@trom.tf. Aplikacja wspomina w podtytule Atlantykron i Centrul StrING.

## Podsumowanie

Atlas 19 gier z rodziny remika w jednym pliku, w języku rumuńskim (rumuński remik, Gin Rummy, Canasta, Okey, Rummikub, Phase 10, uproszczony Mahjong i inne), w każdą można grać przeciwko przeciwnikowi SI. Bez pamięci i bez żądań sieciowych. Licencja MIT.
