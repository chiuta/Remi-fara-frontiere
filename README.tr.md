# Remi fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.1.3 · **Son güncelleme:** 2026-11-22

**Durum:** kararlı; 2026-10-27 incelemesi uygulandı (bkz. CHANGELOG.md); birleşik yerel çok oyunculu mod **planlanmıştır**, henüz uygulanmamıştır · **Çevrimdışı:** tam (ağ isteği yok)

Arayüz dilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Yapay zekâya karşı oynanabilen 19 çeşitli bir rummy atlası, tek bir HTML dosyasında.

**Canlı:** https://chiuta.github.io/Remi-fara-frontiere/

![Ekran görüntüsü](screenshot.en.png)

## Nedir

Remi fără frontiere (uygulamadaki alt başlık: "Atlas · 19 playable variants · Atlantykron · Centrul StrING"), her çeşidin yapay zekâ rakibe karşı oynanabildiği, rummy ailesinden oyunların bir atlasıdır. Arayüz 8 dilde (RO, EN, FR, IT, ES, PT, DE, HU) sunulur ve büyük karolar ile kartlar kullanır.

## Özellikler

- **Atlas (19)** sekmesi: her çeşit için köken, açıklama, etiketler ve "▶ Oyna" düğmesi içeren bir kart.
- **Oyna** sekmesi: türe göre gruplanmış bir çeşit seçici: *Ortak masa*, *Knock / Gin*, *Sözleşme*, *Aşamalar*, *Canasta*, *Taşlar*.
- 19 çeşit: Romanian Rummy, Scala 40, Kalooki, Rummy 500, Dummy Rummy, Carousel Rummy, Gin Rummy, Oklahoma Gin, Hollywood Gin, Conquian, Contract Rummy, Shanghai Rummy, Phase 10, Classic Canasta, American Canasta, Bolivian Canasta, Okey (basitleştirilmiş), Rummikub (basitleştirilmiş), Mahjong (basitleştirilmiş).
- Deste, atılan kartlar destesi, masadaki dizilimler, oyuncunun eli, puanlar (Siz / Yapay zekâ), durum mesajları ve geçerli çeşidin kurallarını içeren bir yardım metni bulunan oyun tahtası.
- Çeşide özgü öğeler: geçerli sözleşme (Contract/Shanghai), aşamalar (Phase 10), Okey göstergesi, knock / gin eşikleri.
- Çeşit seçicide gösterilen, çeşit başına yerel istatistikler (galibiyet/mağlubiyet) ve "İstatistikleri temizle" düğmesi.
- Yapay zekâya karşı oyun; "▶ Tekrar oyna" ve "✕ Kapat" içeren bitiş ekranı.
- Sıranızda bağlamsal yönlendirme: her kart seçiminden sonra yardım paneli ne yapabileceğinizi söyler (at, ekle, seçimin bir dizilim oluşturup oluşturmadığı); seçim durumu ekran okuyuculara da sunulur (`aria-pressed`).
- Ana etkileşimli öğeler (deste, atılanlar) klavyeyle de erişilebilir (Enter / Space).

## Kullanım kılavuzu

1. Sayfayı açın; "📚 Atlas (19)" sekmesinde çeşit kartlarını okuyun.
2. Bir kartta "▶ Oyna"ya basın ya da "🎮 Oyna" sekmesine geçip "Yapay zekâya karşı oynamak için bir çeşit seçin" bölümünden çeşidi seçin.
3. Sıranızda (görünen durum: "Çek"): desteden veya atılanlar destesinden bir kart çekin.
4. Ardından (durum "Eylem"): tahtanın altında gösterilen eylem düğmelerini kullanın (örneğin çeşide bağlı olarak dizilim açma, knock yapma veya kart atma) ve yardım alanındaki yönlendirmeyi okuyun.
5. Puanı "Siz" ve "Yapay zekâ" panellerinden izleyin; sonunda "▶ Tekrar oyna" veya "✕ Kapat"ı seçin.
6. "← Seç" sizi çeşit seçimine geri götürür.

## Gizlilik ve ağ

- Tek yerel depolama: cihazınızdaki `localStorage` içinde (anahtar `remi-ff:stat:v1`) çeşit başına galibiyet/mağlubiyet sayacı; IndexedDB veya çerez yok. Uygulama ağ çağrısı yapmaz (`connect-src 'self'` içeren CSP, betik yalnızca karma (hash) ile izinli); yazı tipleri dosyaya gömülüdür.
- "Kahve" bağlantısı yalnızca tıklandığında açılır.
- Analitik yok.

## Yerel olarak / çevrimdışı çalıştırma

`index.html` dosyasını indirin ve bir tarayıcıda açın; internet olmadan tamamen çalışır.

## Lisans

MIT Lisansı — LICENSE dosyasına bakın

## Denetim

2026-10-10: ağ isteği veya depolama olmadığı doğrulandı (o tarih itibarıyla; 6. turdan beri yalnızca yerel istatistik sayacı vardır); "yapay zekâ" rakibi dosyadaki sezgisel bir algoritmadır (ML modeli yok). "Rummikub" ve "Phase 10" adları üçüncü tarafların ticari markalarıdır (burada oyun çeşitlerinin adı olarak kullanılmıştır); Mahjong kuralları basitleştirilmiştir. Kontrast ve gezinme anlambilimi düzeltildi.

## Ticari markalar ve ticari adlar

"Rummikub", "Phase 10", "Canasta", "Okey" vb. adlar sahiplerinin ticari adları veya ticari markalarıdır; burada, bağlantı veya onay iddiası olmaksızın, oyun çeşitlerinin adları olarak betimleyici biçimde kullanılmıştır. Uygulama ticari ürünlere ait hiçbir grafik malzeme veya resmî kural içermez (kurallar basitleştirilmiş yaklaşımlardır; bkz. "Denetim").

## Geçmiş / Değişiklik günlüğü

### 1.2.9 — 2026-10-23

- Dokunmatik cihazlarda en az 44 px dokunma hedefleri (`pointer:coarse`); masaüstü değişmedi.

### 1.2.8 — 2026-10-23

- CSP sıkılaştırıldı: `script-src` ve `worker-src` içinden `blob:` kaldırıldı (uygulama Worker kullanmaz ve `blob:` üzerinden betik yüklemez).

### 1.2.7 — 2026-10-23

- Yerel `confirm()` iletişim kutuları, erişilebilir ve çevrilmiş `FFF.dialog` ile değiştirildi (kit 1.2.0); davranış değişmedi.

### 1.2.5 — 2026-10-22

fff-kit 1.1.4: dokunma hedefleri ve en küçük metin boyutu.

### 1.2.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 yineleme, clickjacking karşıtı koruma

### 1.2.3 — 2026-10-22

mobil ve erişilebilirlik cilası: metin en az 12 px ve dokunma hedefleri en az 24 px. istatistikleri sıfırlama, engelleyici `confirm()` yerine kit'in satır içi iletişim kutusunda (8 dile çevrilmiş) onay ister; görünür klavye odağı; test `tests/r9-confirm.test.mjs`.

### 1.1.0 — 2026-10-14
- Veri yedekleme ve etiketleme (fff-kit).

### 1.0.0 — 2026-10-12
- Sürüm ve son güncelleme tarihi uygulamada gösterilir (Atlas'ın sonunda).

### 11 Ekim 2026 (7. tur)
- İyileştirme: durum mesajı eskiden "Kartları seçin ve dizilimi açın…" olarak kalırdı; artık yardım alanı seçime tepki veriyor (at / ekle / geçerli dizilim ya da eksik olan). Kart seçiminde `aria-pressed` vardır ve yardım alanı `aria-live`dır.
- Düzeltme: kırmızı/siyah kartların alt köşesindeki rütbe, krem rengi zemin üzerinde açık renkli metne sahipti (yetersiz kontrast, oyun sırasında axe-core tarafından bulundu).

### 11 Ekim 2026 (6. tur)
- Eklendi: sıfırlama özellikli yerel istatistikler (çeşit başına galibiyet/mağlubiyet).
- Güvenlik: `'unsafe-inline'` yerine karma tabanlı `script-src` içeren CSP.

### 11 Ekim 2026
- Düzeltme: Okey ve Rummikub artık uygulamada "(basitleştirilmiş)" olarak etiketlendi ve kural metinleri artık uygulanmamış özellikleri (masayı yeniden düzenleme, 14+1 ile bitirme, 4+1 Mahjong eli) vaat etmiyor: özgün kural ve fiilen uygulanan durum belirtiliyor ("Basitleştirilmiş uygulama" notundaki listenin aynısı). Carousel Rummy için de aynısı.
- Düzeltme: erişilebilirlik: `<main>`, h1 başlığı, doğru başlık sırası, klavyeden odaklanabilen oyuncu eli, dialog rolüne sahip bitiş penceresi; oyun ekranı dahil 1280 ve 360 px'te 0 axe-core ihlali.
- Doğrulandı: 19 çeşidin tümü JS hatası olmadan başlıyor.
- Uygulanmadı (kalıyor): Rummikub/Okey için yeniden düzenlenebilir masalı bir taş motoru ve gerçek Mahjong kazanma koşulu.

## Yazar

Alexio — Alexandru-Ionuț Chiuță. İletişim: alexio@trom.tf. Uygulama alt başlığında Atlantykron ve Centrul StrING'den söz eder.

## Özet

Rummy ailesinden 19 oyunun (Romanian Rummy, Gin Rummy, Canasta, Okey, Rummikub, Phase 10, basitleştirilmiş Mahjong ve daha fazlası) tek dosyalık, Rumence bir atlası; her biri yapay zekâ rakibe karşı oynanabilir. Depolama yok, ağ isteği yok. MIT Lisansı.
