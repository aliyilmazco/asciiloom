<p align="center">
  <a href="https://asciiloom.aliyilmaz.co"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/hero-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/hero-light.svg" width="840" alt="Halkalı bir gezegen: sol yarısı görsel, sağ yarısı aynı görselin ASCII karakterlerinden oluşan hali"></picture></a>
</p>

<h1 align="center">AsciiLoom</h1>

<p align="center">
  Görselleri GitHub README'sinde bozulmadan duran ASCII sanatına çevirir.<br>
  Tarayıcıda ya da komut satırında. Görseliniz bilgisayarınızdan hiç çıkmaz.
</p>

<p align="center">
  <a href="https://github.com/aliyilmazco/asciiloom/actions/workflows/ci.yml"><img src="https://github.com/aliyilmazco/asciiloom/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://www.npmjs.com/package/asciiloom"><img src="https://img.shields.io/npm/v/asciiloom" alt="npm sürümü"></a>
  <a href="https://nodejs.org/"><img src="https://img.shields.io/node/v/asciiloom" alt="Desteklenen Node.js sürümleri"></a>
  <a href="../../LICENSE"><img src="https://img.shields.io/npm/l/asciiloom" alt="MIT lisansı"></a>
</p>

<p align="center">
  <a href="../../README.md">English</a> ·
  <a href="README.zh-CN.md">简体中文</a> ·
  <a href="README.zh-TW.md">繁體中文</a> ·
  <a href="README.ja.md">日本語</a> ·
  <a href="README.ko.md">한국어</a> ·
  <a href="README.es.md">Español</a> ·
  <a href="README.pt-BR.md">Português</a> ·
  <a href="README.fr.md">Français</a> ·
  <a href="README.de.md">Deutsch</a> ·
  <a href="README.it.md">Italiano</a> ·
  <a href="README.ru.md">Русский</a> ·
  <a href="README.uk.md">Українська</a> ·
  <a href="README.pl.md">Polski</a> ·
  <b>Türkçe</b> ·
  <a href="README.ar.md">العربية</a> ·
  <a href="README.hi.md">हिन्दी</a> ·
  <a href="README.id.md">Bahasa Indonesia</a> ·
  <a href="README.vi.md">Tiếng Việt</a>
</p>

<p align="center">
  <a href="#quick-start">Hızlı başlangıç</a> ·
  <a href="#styles">Stiller</a> ·
  <a href="#why-asciiloom">Neden AsciiLoom</a> ·
  <a href="#output-formats">Çıktı biçimleri</a> ·
  <a href="#presets">Ön ayarlar</a> ·
  <a href="#limits">Sınırlar</a> ·
  <a href="#documentation">Belgeler</a>
</p>

<br>

Bu bir görsel değil. Altındaki komutun çıktısından olduğu gibi yapıştırılmış düz metin:

``````````````text
                              ________
                           -~"""""Z@@@@gg_   _______~~~gg____
                        _-------""-"ZZ@@@@@QQgggggggggggggg_7S@g_
                       --````__~~=="""_@@@@@@p==m=cggZZR@@@@@ 3@L
                     _=~~~-""``___gg@@Z5Z@@@@@_    `?ZZL@@@BF_E"
                __<ggZ__~~~~~~ZZ""``-_JJ@@@@@@E    _@F_g@BFyP"
            _sc_ggBFZ"`"````__ -~@=ZZ5Z@@@@@@@@__gF_g@EFZF`
        __e_ggBPZcF` ~=====""""____J=@@@@@@BBE@ggpEFZ^"`
      _pFg@@BCg@"    qg~g~gg==@@@@@@5ZZPF@gg@BEZ2"`
    _@Fg@@@@ Z=@_     S@@ggggZZJg_gggg@@B@@@@@"
   q@{ @@@@Bgg__"@@=m=_gggggg@@BB@@@@@@@@@@@E                    ___
    "S@g_7PPRBBBBBBPPPPFZEZ@@@@@@@@@@@@@@@BF                    g"Z@g_
        `````````````     `7S@@@@@@@@@BBF`                      @gg@@L
                               ``````                            "PF`
``````````````

```bash
npx asciiloom docs/images/planet.svg --style shape --width 72
```

<a name="quick-start"></a>

## Hızlı başlangıç

**Tarayıcıda.** **[asciiloom.aliyilmaz.co](https://asciiloom.aliyilmaz.co)** adresini açın, bir görsel bırakın ve Markdown çıktısını kopyalayın. Yükleme, hesap ve analiz yok; dönüştürme sekmenin içinde yapılır.

<p align="center">
  <a href="https://asciiloom.aliyilmaz.co"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/studio.png" width="840" alt="AsciiLoom stüdyosu: solda dönüştürme ayarları, sağda canlı ASCII önizlemesi ve Markdown çıktısı"></a>
</p>

**Komut satırında.** Node.js 22.12 ya da daha yeni bir çift numaralı sürüm yeterli:

```bash
npx asciiloom photo.jpg --output photo.md
```

`photo.md` artık herhangi bir README'ye yapıştırabileceğiniz bir kod bloğu içerir. Komutu kalıcı olarak kurmak için `npm install --global asciiloom` çalıştırın.

<a name="styles"></a>

## Stiller

Aynı görsel, on yedi stilin yedisiyle. Stili `--style <name>` ile ya da stüdyonun menüsünden seçin.

<table>
  <tr>
    <td align="center" width="50%"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/planet.svg" width="420" alt="Kaynak görsel: küçük bir uydusu olan halkalı gezegen"><br><sub>Kaynak görsel</sub></td>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/readme-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/readme-light.svg" width="420" alt="Gezegenin readme stilindeki hali"></picture><br><sub><code>readme</code> · varsayılan, düz ASCII</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/shape-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/shape-light.svg" width="420" alt="Gezegenin shape stilindeki hali"></picture><br><sub><code>shape</code> · aslına en yakın, düz ASCII</sub></td>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/detailed-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/detailed-light.svg" width="420" alt="Gezegenin detailed stilindeki hali"></picture><br><sub><code>detailed</code> · yumuşak tonlar, düz ASCII</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/blocks-fine-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/blocks-fine-light.svg" width="420" alt="Gezegenin blocks-fine stilindeki hali"></picture><br><sub><code>blocks-fine</code> · Unicode</sub></td>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/braille-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/braille-light.svg" width="420" alt="Gezegenin braille stilindeki hali"></picture><br><sub><code>braille</code> · Unicode, karakter başına 2×4 nokta</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/structure-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/structure-light.svg" width="420" alt="Gezegenin structure stilindeki hali"></picture><br><sub><code>structure</code> · Unicode, hatları izler</sub></td>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/matrix-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/matrix-light.svg" width="420" alt="Gezegenin matrix stilindeki hali"></picture><br><sub><code>matrix</code> · sıfırlar ve birler</sub></td>
  </tr>
</table>

<details>
<summary><b>On yedi stilin tamamı</b></summary>

<br>

| Stil           | Karakterler | Ne için uygun                                                    |
| -------------- | ----------- | ---------------------------------------------------------------- |
| `readme`       | ASCII       | Genel README görselleri; varsayılan stil                         |
| `shape`        | ASCII       | Aslına en yakın sonuç: dış hatlar, çaprazlar, eğriler            |
| `detailed`     | ASCII       | Yüzler, dokular, yumuşak geçişler                                |
| `soft`         | ASCII       | Hafif renk geçişleri                                             |
| `minimal`      | ASCII       | Belirgin siluetler, simgeler, çizimler                           |
| `calibrated`   | ASCII       | Yaygın eş aralıklı yazı tiplerinde dengeli tonlar                |
| `alphanumeric` | ASCII       | Noktalama içermeyen, harflerden oluşan bir doku                  |
| `classic`      | ASCII       | Herkesin bildiği on kademeli ASCII sanatı görünümü               |
| `jp2a`         | ASCII       | jp2a dönüştürücüsünün tarzında fotoğraflar                       |
| `bubbles`      | ASCII       | Yumuşak, yuvarlak, noktalı görünüm                               |
| `matrix`       | ASCII       | Sıfırlar ve birler                                               |
| `silhouette`   | ASCII       | Logolar için `#` ile çizilen, dolu ya da boş iki kademeli şablon |
| `blocks`       | Unicode     | Az yer kaplayan, yüksek kontrastlı gölgeleme                     |
| `blocks-fine`  | Unicode     | Bloklarla daha yumuşak geçişler                                  |
| `bars`         | Unicode     | Eşit adımlı dikey çubuklar                                       |
| `braille`      | Unicode     | Karakter başına en çok ayrıntı                                   |
| `structure`    | Unicode     | Diyagramlar, köşeler ve birleşim noktaları                       |

</details>

ASCII stilleri her cihazda güvenli seçimdir. Unicode stilleri isteğe bağlıdır, çünkü şekilleri okuyanın eş aralıklı yazı tipine göre değişir.

<a name="why-asciiloom"></a>

## Neden AsciiLoom

Dönüştürücülerin çoğu terminal için yapılmıştır. README'nin kuralları ise farklıdır:

| README'de                                                    | AsciiLoom ne yapar                                                                               |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| Terminal renk kodları anlamsız karakterler olarak görünür    | Düz karakter ya da renkleri sabit bir SVG yazar                                                  |
| Çizimdeki ters tırnaklar kod bloğunu erken kapatabilir       | Blok sınırlayıcısını kendisi seçer ve çizimde art arda gelen aynı karakterlerden daha uzun tutar |
| Karakterlerin boyu eninden uzundur, bu yüzden görseller uzar | Satır sayısını görselin ve karakter hücresinin oranından hesaplar                                |
| Fotoğraflar 88 sütunda tanınmaz hale gelir                   | Algısal parlaklık, otomatik seviye, yerel ayrıntı ve titreklik (dithering) kullanır              |
| Okuyanların bir kısmı açık, bir kısmı koyu tema kullanır     | Metin temaya uyar; SVG kendi renklerini korur                                                    |

Stüdyo ile CLI aynı dönüştürme çekirdeğini kullanır; ikisi de aynı görsel ve ayarlarla her seferinde aynı çıktıyı verir.

<a name="output-formats"></a>

## Çıktı biçimleri

| `--format`              | Ne elde edersiniz                                          | Nerede kullanılır                             |
| ----------------------- | ---------------------------------------------------------- | --------------------------------------------- |
| `markdown` (varsayılan) | Bir kod bloğu; `--collapsible` bunu `<details>` içine alır | README'ye yapıştırmak için                    |
| `text`                  | Yalnızca karakterler                                       | Metin dosyaları, terminaller, issue yorumları |
| `svg`                   | Renkleri sabit, erişilebilir başlığı olan bir görsel       | Her temada aynı görünüm için                  |
| `all`                   | Yukarıdaki üç dosya, yan yana                              | Seçmeden önce karşılaştırmak için             |

```bash
asciiloom logo.png --preset logo --format all --output docs/logo-ascii
```

<a name="presets"></a>

## Ön ayarlar

Ön ayar; genişliği, karakterleri ve tonu tek seferde belirler. Eklediğiniz her seçenek ön ayarın yerine geçer.

| `--preset`            | Genişlik | En uygun olduğu yer            |
| --------------------- | -------: | ------------------------------ |
| `readme` (varsayılan) |       88 | Genel README görselleri        |
| `portrait`            |       96 | Yüzler ve dokulu fotoğraflar   |
| `logo`                |       76 | Simgeler, logolar ve çizimler  |
| `ultra`               |      120 | Geniş yerleşimler ve SVG       |
| `unicode`             |       92 | Az yer kaplayan blok gölgeleme |

```bash
asciiloom portrait.webp --preset portrait --width 104 --detail 0.9 --output portrait.md
```

Stüdyo, kendi ön ayarlarınızı tarayıcıda saklayabilir ve JSON olarak dışa aktarabilir.

<a name="limits"></a>

## Sınırlar

- Geniş kod blokları telefonda yana kayar. README için 70 ile 96 sütun arasında kalın.
- Renkler korunmaz, ince fotoğraf ayrıntıları kaybolur. Sıkı bir kadraj ve iyi kontrast her ayardan daha önemlidir.
- Çıktı en fazla 400 sütun ve 400 satırdır. Stüdyo en çok 32 MiB ve 40 megapiksellik görselleri kabul eder.

<a name="documentation"></a>

## Belgeler

Aşağıdaki belgeler İngilizcedir.

| Sayfa                                    | İçinde ne var                                                 |
| ---------------------------------------- | ------------------------------------------------------------- |
| [Komut satırı](../cli.md)                | Bütün seçenekler, uygulanma sıraları ve başka tarifler        |
| [Tarayıcı stüdyosu](../studio.md)        | Kayıtlı ön ayarlar, girdi sınırları, kaynaktan çalıştırma     |
| [Nasıl çalışır](../how-it-works.md)      | Dönüştürme adımları, stiller, ton dizileri, çıktı ayrıntıları |
| [Geliştirme](../development.md)          | Mimari, testler, CI ve dağıtım                                |
| [Değişiklik günlüğü](../../CHANGELOG.md) | Her sürümde ne değişti                                        |

<a name="contributing"></a>

## Katkıda bulunma

Hata bildirimleri ve pull request'ler memnuniyetle karşılanır; [CONTRIBUTING.md](../../CONTRIBUTING.md) ile başlayın. Güvenlik sorunlarını lütfen [SECURITY.md](../../SECURITY.md) dosyasında anlatıldığı gibi özel olarak bildirin. Katılan herkesin [davranış kurallarına](../../CODE_OF_CONDUCT.md) uyması beklenir.

<a name="license"></a>

## Lisans

[MIT](../../LICENSE)
