<p align="center">
  <a href="https://asciiloom.aliyilmaz.co"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/hero-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/hero-light.svg" width="840" alt="Sebuah planet bercincin: separuh kiri berupa gambar, separuh kanan gambar yang sama yang tersusun dari karakter ASCII"></picture></a>
</p>

<h1 align="center">AsciiLoom</h1>

<p align="center">
  Mengubah gambar menjadi ASCII art yang tetap rapi di README GitHub.<br>
  Lewat browser atau baris perintah. Gambar Anda tidak pernah keluar dari komputer Anda.
</p>

<p align="center">
  <a href="https://github.com/aliyilmazco/asciiloom/actions/workflows/ci.yml"><img src="https://github.com/aliyilmazco/asciiloom/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://www.npmjs.com/package/asciiloom"><img src="https://img.shields.io/npm/v/asciiloom" alt="Versi npm"></a>
  <a href="https://nodejs.org/"><img src="https://img.shields.io/node/v/asciiloom" alt="Versi Node.js yang didukung"></a>
  <a href="../../LICENSE"><img src="https://img.shields.io/npm/l/asciiloom" alt="Lisensi MIT"></a>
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
  <a href="README.tr.md">Türkçe</a> ·
  <a href="README.ar.md">العربية</a> ·
  <a href="README.hi.md">हिन्दी</a> ·
  <b>Bahasa Indonesia</b> ·
  <a href="README.vi.md">Tiếng Việt</a>
</p>

<p align="center">
  <a href="#quick-start">Mulai cepat</a> ·
  <a href="#styles">Gaya</a> ·
  <a href="#why-asciiloom">Mengapa AsciiLoom</a> ·
  <a href="#output-formats">Format keluaran</a> ·
  <a href="#presets">Preset</a> ·
  <a href="#limits">Batasan</a> ·
  <a href="#documentation">Dokumentasi</a>
</p>

<br>

Ini bukan gambar. Ini teks biasa, ditempel langsung dari hasil perintah di bawahnya:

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

## Mulai cepat

**Di browser.** Buka **[asciiloom.aliyilmaz.co](https://asciiloom.aliyilmaz.co)**, seret sebuah gambar ke sana, lalu salin Markdown-nya. Tanpa unggahan, tanpa akun, dan tanpa analitik; konversi berjalan di tab browser.

<p align="center">
  <a href="https://asciiloom.aliyilmaz.co"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/studio.png" width="840" alt="Studio AsciiLoom: pengaturan konversi di kiri, pratinjau ASCII langsung dan keluaran Markdown di kanan"></a>
</p>

**Di baris perintah.** Perlu Node.js 22.12 atau rilis bernomor genap yang lebih baru:

```bash
npx asciiloom photo.jpg --output photo.md
```

`photo.md` kini berisi blok kode yang bisa Anda tempel ke README mana pun. Untuk memasang perintah ini secara permanen, jalankan `npm install --global asciiloom`.

<a name="styles"></a>

## Gaya

Gambar yang sama dalam tujuh dari tujuh belas gaya. Pilih gaya dengan `--style <name>` atau lewat menu di studio.

<table>
  <tr>
    <td align="center" width="50%"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/planet.svg" width="420" alt="Gambar sumber: planet bercincin dengan bulan kecil"><br><sub>Gambar sumber</sub></td>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/readme-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/readme-light.svg" width="420" alt="Planet dalam gaya readme"></picture><br><sub><code>readme</code> · bawaan, ASCII biasa</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/shape-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/shape-light.svg" width="420" alt="Planet dalam gaya shape"></picture><br><sub><code>shape</code> · paling mirip aslinya, ASCII biasa</sub></td>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/detailed-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/detailed-light.svg" width="420" alt="Planet dalam gaya detailed"></picture><br><sub><code>detailed</code> · gradasi halus, ASCII biasa</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/blocks-fine-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/blocks-fine-light.svg" width="420" alt="Planet dalam gaya blocks-fine"></picture><br><sub><code>blocks-fine</code> · Unicode</sub></td>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/braille-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/braille-light.svg" width="420" alt="Planet dalam gaya braille"></picture><br><sub><code>braille</code> · Unicode, 2×4 titik per karakter</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/structure-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/structure-light.svg" width="420" alt="Planet dalam gaya structure"></picture><br><sub><code>structure</code> · Unicode, mengikuti kontur</sub></td>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/matrix-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/matrix-light.svg" width="420" alt="Planet dalam gaya matrix"></picture><br><sub><code>matrix</code> · nol dan satu</sub></td>
  </tr>
</table>

<details>
<summary><b>Ketujuh belas gaya</b></summary>

<br>

| Gaya           | Karakter | Cocok untuk                                            |
| -------------- | -------- | ------------------------------------------------------ |
| `readme`       | ASCII    | Ilustrasi README pada umumnya; gaya bawaan             |
| `shape`        | ASCII    | Paling mirip aslinya: garis luar, diagonal, lengkungan |
| `detailed`     | ASCII    | Wajah, tekstur, peralihan halus                        |
| `soft`         | ASCII    | Gradasi halus                                          |
| `minimal`      | ASCII    | Siluet tegas, ikon, gambar garis                       |
| `calibrated`   | ASCII    | Gradasi merata di berbagai font monospace umum         |
| `alphanumeric` | ASCII    | Tekstur dari huruf saja, tanpa tanda baca              |
| `classic`      | ASCII    | Tampilan ASCII art sepuluh tingkat yang sudah akrab    |
| `jp2a`         | ASCII    | Foto dengan gaya konverter jp2a                        |
| `bubbles`      | ASCII    | Tampilan titik-titik yang lembut dan bulat             |
| `matrix`       | ASCII    | Nol dan satu                                           |
| `silhouette`   | ASCII    | Stensil `#` dua tingkat untuk logo                     |
| `blocks`       | Unicode  | Arsiran rapat berkontras tinggi                        |
| `blocks-fine`  | Unicode  | Gradasi blok yang lebih halus                          |
| `bars`         | Unicode  | Batang vertikal dengan tingkatan seragam               |
| `braille`      | Unicode  | Detail terbanyak per karakter                          |
| `structure`    | Unicode  | Diagram, sudut, dan persimpangan                       |

</details>

Gaya ASCII adalah pilihan aman di perangkat apa pun. Gaya Unicode harus dipilih sendiri, karena bentuknya bergantung pada font monospace pembaca.

<a name="why-asciiloom"></a>

## Mengapa AsciiLoom

Kebanyakan konverter dibuat untuk terminal. README punya aturan yang berbeda:

| Di README                                                      | Yang dilakukan AsciiLoom                                                                                      |
| -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Kode warna terminal muncul sebagai karakter acak               | Menulis karakter biasa, atau SVG dengan warna tetap                                                           |
| Backtick di dalam gambar bisa menutup blok kode                | Memilih karakter pagar kode dan membuat pagarnya lebih panjang daripada deretan karakter sama di dalam gambar |
| Karakter lebih tinggi daripada lebarnya, sehingga gambar melar | Menghitung jumlah baris dari gambar dan bentuk sel karakter                                                   |
| Foto menjadi buram tak dikenali pada 88 kolom                  | Memakai kecerahan perseptual, level otomatis, detail lokal, dan dithering                                     |
| Pembaca memakai tema terang dan gelap                          | Teks mengikuti tema; SVG mempertahankan warnanya sendiri                                                      |

Studio dan CLI memakai satu inti konversi yang sama, dan masing-masing selalu menghasilkan keluaran yang sama untuk gambar dan pengaturan yang sama.

<a name="output-formats"></a>

## Format keluaran

| `--format`          | Hasilnya                                                   | Gunakan untuk                         |
| ------------------- | ---------------------------------------------------------- | ------------------------------------- |
| `markdown` (bawaan) | Blok kode; `--collapsible` membungkusnya dalam `<details>` | Ditempel ke README                    |
| `text`              | Hanya karakternya, tanpa tambahan                          | Berkas teks, terminal, komentar issue |
| `svg`               | Gambar dengan warna tetap dan judul yang aksesibel         | Tampilan yang sama di semua tema      |
| `all`               | Ketiga berkas di atas sekaligus                            | Membandingkan sebelum memilih         |

```bash
asciiloom logo.png --preset logo --format all --output docs/logo-ascii
```

<a name="presets"></a>

## Preset

Preset mengatur lebar, karakter, dan gradasi sekaligus. Flag apa pun yang Anda tambahkan akan menimpanya.

| `--preset`        | Lebar | Paling cocok untuk            |
| ----------------- | ----: | ----------------------------- |
| `readme` (bawaan) |    88 | Ilustrasi README pada umumnya |
| `portrait`        |    96 | Wajah dan foto bertekstur     |
| `logo`            |    76 | Ikon, logo, dan gambar garis  |
| `ultra`           |   120 | Tata letak lebar dan SVG      |
| `unicode`         |    92 | Arsiran blok yang rapat       |

```bash
asciiloom portrait.webp --preset portrait --width 104 --detail 0.9 --output portrait.md
```

Studio juga bisa menyimpan preset buatan Anda di browser dan mengekspornya sebagai JSON.

<a name="limits"></a>

## Batasan

- Blok kode yang lebar harus digulir ke samping di ponsel. Untuk README, tetaplah di antara 70 dan 96 kolom.
- Warna tidak dipertahankan, dan detail halus pada foto hilang. Pemotongan yang rapat dan kontras yang baik lebih penting daripada pengaturan apa pun.
- Keluaran maksimal 400 kolom × 400 baris. Studio menerima gambar hingga 32 MiB dan 40 megapiksel.

<a name="documentation"></a>

## Dokumentasi

Panduan di bawah ini berbahasa Inggris.

| Halaman                                 | Isinya                                                         |
| --------------------------------------- | -------------------------------------------------------------- |
| [Baris perintah](../cli.md)             | Semua opsi, urutan penerapannya, dan contoh penggunaan lainnya |
| [Studio di browser](../studio.md)       | Preset tersimpan, batas masukan, menjalankan dari kode sumber  |
| [Cara kerja](../how-it-works.md)        | Alur konversi, gaya, urutan karakter gradasi, detail keluaran  |
| [Pengembangan](../development.md)       | Arsitektur, pengujian, CI, dan deployment                      |
| [Catatan perubahan](../../CHANGELOG.md) | Perubahan di setiap rilis                                      |

<a name="contributing"></a>

## Berkontribusi

Laporan bug dan pull request diterima dengan senang hati; mulailah dari [CONTRIBUTING.md](../../CONTRIBUTING.md). Laporkan masalah keamanan secara tertutup, seperti dijelaskan di [SECURITY.md](../../SECURITY.md). Semua yang berpartisipasi diharapkan mematuhi [kode etik](../../CODE_OF_CONDUCT.md).

<a name="license"></a>

## Lisensi

[MIT](../../LICENSE)
