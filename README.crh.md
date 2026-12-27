# Remi fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versiya:** 2.1.3 · **Soñki yañartuv:** 2026-11-22

**Vaziyet:** sabit; 2026-10-27 teşkerüvi tatbiq etilgen (CHANGELOG.md'ge baqıñız); birleşken yerli çoq oyunçılı rejim **planlaştırılğan**, amma allaqaçan kerçekleştirilmegen · **Oflayn:** tam (ağ soravları yoq)

Interfeys tilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Suniy zekâğa qarşı oynalğan 19 çeşitli rummy atlası, bir HTML dosyasında.

**Canlı:** https://chiuta.github.io/Remi-fara-frontiere/

![Ekran körüntisi](screenshot.en.png)

## Bu nedir

Remi fără frontiere (ilovedeki alt serlevha: "Atlas · 19 playable variants · Atlantykron · Centrul StrING") — rummy ailesinden oyunlarnıñ atlasıdır, onda er bir çeşit suniy zekâ rakibine qarşı oynalır. Interfeys 8 tilde (RO, EN, FR, IT, ES, PT, DE, HU) olıp, büyük plitkalar ve kartlar qullanır.

## İmkânlar

- **Atlas (19)** sekmesi: er çeşit içün kelip çıqışı, tasviri, etiketleri ve "▶ Oyna" tüymesi olğan bir kart.
- **Oyna** sekmesi: türge köre toplanğan çeşit saylayıcısı: *Umumiy masa*, *Knock / Gin*, *Mukavele*, *Fazalar*, *Canasta*, *Taşlar*.
- 19 çeşit: Romanian Rummy, Scala 40, Kalooki, Rummy 500, Dummy Rummy, Carousel Rummy, Gin Rummy, Oklahoma Gin, Hollywood Gin, Conquian, Contract Rummy, Shanghai Rummy, Phase 10, Classic Canasta, American Canasta, Bolivian Canasta, Okey (sadeleştirilgen), Rummikub (sadeleştirilgen), Mahjong (sadeleştirilgen).
- Deste, atılğan kartlar destesi, masadaki dizilimler, oyunçınıñ eli, esaplar (Siz / Suniy zekâ), vaziyet haberleri ve cari çeşidniñ qaideleri olğan yardım metni bar oyun tahtası.
- Çeşitke has unsurlar: cari mukavele (Contract/Shanghai), fazalar (Phase 10), Okey köstergici, knock / gin eşikleri.
- Çeşit saylayıcısında köstergen, er çeşit içün yerli statistika (ğalebe/yeñilgi) ve "Statistikanı arıt" tüymesi.
- Suniy zekâğa qarşı oyun; "▶ Yañıdan oyna" ve "✕ Qapat" bar soñki ekran.
- Sıranıznda vaziyetke köre yol köstermek: er kart saylavından soñ yardım paneli neni yapabilirsiñizni aytır (atmaq, ekşemek, saylavnıñ dizilim teşkil etip-etmegeni); saylav vaziyeti ekran oqıycılarına da berilir (`aria-pressed`).
- Baş interaktiv unsurlar (deste, atılğanlar) klaviatura ile de ulaşılır (Enter / Space).

## Qullanıcı rehberi

1. Saifeni açıñız; "📚 Atlas (19)" sekmesinde çeşit kartlarını oquñız.
2. Bir kartta "▶ Oyna"ğa basıñız yahut "🎮 Oyna" sekmesine keçip "Suniy zekâğa qarşı oynamaq içün çeşit saylañız" bölüminden çeşitni saylañız.
3. Sıranıznda (kösterilgen vaziyet: "Al"): destesinden yahut atılğanlar destesinden bir kart alıñız.
4. Soñra (vaziyet "Areket"): tahta altında kösterilgen areket tüymelerini qullanıñız (meselâ, çeşitke köre dizilim açmaq, knock yapmaq yahut kart atmaq) ve yardım yerindeki yol kösterüvni oquñız.
5. Esapnı "Siz" ve "Suniy zekâ" panellerinde közetiñiz; soñunda "▶ Yañıdan oyna" yahut "✕ Qapat" saylañız.
6. "← Sayla" sizni çeşit saylavına qaytarır.

## Mahremiyet ve ağ

- Yalıñız yerli saqlav: cihazıñızdaki `localStorage` içinde (açar `remi-ff:stat:v1`) er çeşit içün ğalebe/yeñilgi sayğıcı; IndexedDB yahut cookie yoq. İlove ağ çağırışı yapmaz (`connect-src 'self'` ile CSP, skript yalıñız hash boyunca izinli); şriftler dosyağa kömülgen.
- "Qave" bağlantısı yalıñız basqanda açıla.
- Analitika yoq.

## Yerlide / oflayn çalıştırmaq

`index.html` dosyasını indiriñiz ve brauzerde açıñız; internetsiz tam çalışa.

## Lisenziya

MIT Lisenziyası — LICENSE dosyasına baqıñız

## Denetleme

2026-10-10: ağ soravları yahut saqlav yoqluğı tasdıqlandı (o tarihtaki alınca; 6-ncı turdan berli yalıñız yerli statistika sayğıcı bar); "suniy zekâ" rakibi dosyadaki evristik algoritmadır (ML modeli yoq). "Rummikub" ve "Phase 10" adları üçünci şahısnıñ ticaret markalarıdır (bu yerde oyun çeşitleriniñ adları olaraq qullanılğan); Mahjong qaideleri sadeleştirilgen. Kontrast ve navigatsiya semantikası tüzetilgen.

## Ticaret markaları ve ticaret adları

"Rummikub", "Phase 10", "Canasta", "Okey" ve ilâh. adlar saipleriniñ ticaret adları yahut markalarıdır; bu yerde olar bağlılıq yahut tasdıq iddiası olmadan, oyun çeşitleriniñ adları olaraq tasvir maqsadında qullanılğan. İlove ticaret mahsulatlarına ait ne grafik materiallerni, ne de resmiy qaideni ihtiva etmey (qaideler sadeleştirilgen yaqınlaştırmalardır; "Denetleme"ge baqıñız).

## Tarih / Deñişiklikler jurnalı

### 1.2.9 — 2026-10-23

- Sensorlı cihazlarda eñ az 44 px sezim nişanları (`pointer:coarse`); masaüstü deñişmegen.

### 1.2.8 — 2026-10-23

- CSP qatılaştırılğan: `script-src` ve `worker-src` içinden `blob:` çıqarılğan (ilove Worker qullanmay ve `blob:` üzerinden skript yüklemey).

### 1.2.7 — 2026-10-23

- Yerli `confirm()` diyalogları ulaşılışlı, tercime etilgen `FFF.dialog` ile deñiştirilgen (kit 1.2.0); areket deñişmegen.

### 1.2.5 — 2026-10-22

fff-kit 1.1.4: sezim nişanları ve eñ küçük metin ölçüsi.

### 1.2.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 tekrarlav, clickjacking'ge qarşı qorçalav

### 1.2.3 — 2026-10-22

mobil ve ulaşılışlılıq cilâsı: metin eñ az 12 px ve sezim nişanları eñ az 24 px. statistikanı sıfırlav bloklayıcı `confirm()` yerine kitniñ satır içi diyalogında (8 tilge tercime etilgen) tasdıq soraycaq; körüngen klaviatura odağı; `tests/r9-confirm.test.mjs` sınavı.

### 1.1.0 — 2026-10-14
- Malümat zapası ve etiketlev (fff-kit).

### 1.0.0 — 2026-10-12
- Versiya ve soñki yañartuv tarihi ilovede köstergile (Atlasnıñ soñunda).

### 2026 senesi 11 oktâbir (7-nci tur)
- Yahşılaştırıldı: vaziyet haberi evelki "Kartlarnı saylañız ve dizilim açıñız…" olıp qalırdı; şimdi yardım yeri saylavğa cevap bere (at / ekşe / yaramlı dizilim yahut neniñ eksik olğanı). Kart saylavında `aria-pressed` bar, yardım yeri ise `aria-live`dir.
- Tüzetildi: qırmızı/qara kartlarnıñ aşağı köşesindeki derece qaymaq rengi zemin üzerinde açıq metinli edi (kâfi olmağan kontrast, oyun esnasında axe-core tarafından tapılğan).

### 2026 senesi 11 oktâbir (6-ncı tur)
- Ekşenildi: sıfırlav ile yerli statistika (er çeşit içün ğalebe/yeñilgi).
- Emniyet: `'unsafe-inline'` yerine hash esaslı `script-src` ile CSP.

### 2026 senesi 11 oktâbir
- Tüzetildi: Okey ve Rummikub endi ilovede "(sadeleştirilgen)" dep etiketlengen ve qaide metinleri artıq kerçekleştirilmegen imkânlarnı (masanı yañıdan tertiplev, 14+1 ile bitirüv, 4+1 Mahjong eli) vaad etmey: asıl qaide ve fiilen kerçekleştirilgeni kösterilgen ("Sadeleştirilgen kerçekleştirüv" notasındaki ruyxatnıñ ozü). Carousel Rummy içün de şundayı.
- Tüzetildi: ulaşılışlılıq: `<main>`, h1 serlevhası, doğru serlevha tertibi, klaviaturadan odaqlanıla bilgen oyunçı eli, dialog rolü olğan soñki pencere; oyun ekranı da dahil 1280 ve 360 px'te 0 axe-core bozuluvı.
- Tasdıqlandı: 19 çeşitniñ episi de JS hatasız başlana.
- Kerçekleştirilmegen (qala): Rummikub/Okey içün yañıdan tertiplene bilgen masalı taş motorı ve aqiqiy Mahjong ğalebe şartı.

## Müellif

Alexio — Alexandru-Ionuț Chiuță. Aloqa: alexio@trom.tf. İlove alt serlevhasında Atlantykron ve Centrul StrING'ni añar.

## Hulâsa

Rummy ailesinden 19 oyunnıñ (Romanian Rummy, Gin Rummy, Canasta, Okey, Rummikub, Phase 10, sadeleştirilgen Mahjong ve daa köp) bir dosyalıq, romence atlası; er biri suniy zekâ rakibine qarşı oynala bile. Saqlav yoq, ağ soravları yoq. MIT Lisenziyası.
