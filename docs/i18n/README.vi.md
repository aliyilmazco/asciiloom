<p align="center">
  <a href="https://asciiloom.aliyilmaz.co"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/hero-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/hero-light.svg" width="840" alt="Một hành tinh có vành đai: nửa trái là hình ảnh, nửa phải là chính hình đó được tạo từ các ký tự ASCII"></picture></a>
</p>

<h1 align="center">AsciiLoom</h1>

<p align="center">
  Chuyển ảnh thành ASCII art hiển thị nguyên vẹn trong README trên GitHub.<br>
  Dùng trên trình duyệt hoặc dòng lệnh. Ảnh của bạn không bao giờ rời khỏi máy.
</p>

<p align="center">
  <a href="https://github.com/aliyilmazco/asciiloom/actions/workflows/ci.yml"><img src="https://github.com/aliyilmazco/asciiloom/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://www.npmjs.com/package/asciiloom"><img src="https://img.shields.io/npm/v/asciiloom" alt="Phiên bản npm"></a>
  <a href="https://nodejs.org/"><img src="https://img.shields.io/node/v/asciiloom" alt="Các phiên bản Node.js được hỗ trợ"></a>
  <a href="../../LICENSE"><img src="https://img.shields.io/npm/l/asciiloom" alt="Giấy phép MIT"></a>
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
  <a href="README.id.md">Bahasa Indonesia</a> ·
  <b>Tiếng Việt</b>
</p>

<p align="center">
  <a href="#quick-start">Bắt đầu nhanh</a> ·
  <a href="#styles">Kiểu</a> ·
  <a href="#why-asciiloom">Vì sao chọn AsciiLoom</a> ·
  <a href="#output-formats">Định dạng đầu ra</a> ·
  <a href="#presets">Preset</a> ·
  <a href="#limits">Giới hạn</a> ·
  <a href="#documentation">Tài liệu</a>
</p>

<br>

Đây không phải là ảnh. Đây là văn bản thuần, được dán thẳng từ kết quả của lệnh bên dưới:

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

## Bắt đầu nhanh

**Trên trình duyệt.** Mở **[asciiloom.aliyilmaz.co](https://asciiloom.aliyilmaz.co)**, kéo thả một ảnh vào rồi sao chép Markdown. Không tải lên, không cần tài khoản, không theo dõi người dùng; việc chuyển đổi chạy ngay trong tab trình duyệt.

<p align="center">
  <a href="https://asciiloom.aliyilmaz.co"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/studio.png" width="840" alt="AsciiLoom studio: các tùy chỉnh chuyển đổi ở bên trái, bản xem trước ASCII trực tiếp và đầu ra Markdown ở bên phải"></a>
</p>

**Trên dòng lệnh.** Cần Node.js 22.12 hoặc bản phát hành số chẵn mới hơn:

```bash
npx asciiloom photo.jpg --output photo.md
```

`photo.md` giờ chứa một khối mã mà bạn có thể dán vào bất kỳ README nào. Để cài lệnh dùng lâu dài, hãy chạy `npm install --global asciiloom`.

<a name="styles"></a>

## Kiểu

Cùng một ảnh ở bảy trong số mười bảy kiểu. Chọn kiểu bằng `--style <name>` hoặc từ menu trong studio.

<table>
  <tr>
    <td align="center" width="50%"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/planet.svg" width="420" alt="Ảnh gốc: một hành tinh có vành đai cùng một mặt trăng nhỏ"><br><sub>Ảnh gốc</sub></td>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/readme-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/readme-light.svg" width="420" alt="Hành tinh ở kiểu readme"></picture><br><sub><code>readme</code> · mặc định, ASCII thuần</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/shape-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/shape-light.svg" width="420" alt="Hành tinh ở kiểu shape"></picture><br><sub><code>shape</code> · giống ảnh gốc nhất, ASCII thuần</sub></td>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/detailed-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/detailed-light.svg" width="420" alt="Hành tinh ở kiểu detailed"></picture><br><sub><code>detailed</code> · sắc độ mượt, ASCII thuần</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/blocks-fine-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/blocks-fine-light.svg" width="420" alt="Hành tinh ở kiểu blocks-fine"></picture><br><sub><code>blocks-fine</code> · Unicode</sub></td>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/braille-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/braille-light.svg" width="420" alt="Hành tinh ở kiểu braille"></picture><br><sub><code>braille</code> · Unicode, 2×4 chấm mỗi ký tự</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/structure-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/structure-light.svg" width="420" alt="Hành tinh ở kiểu structure"></picture><br><sub><code>structure</code> · Unicode, bám theo đường viền</sub></td>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/matrix-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/matrix-light.svg" width="420" alt="Hành tinh ở kiểu matrix"></picture><br><sub><code>matrix</code> · số 0 và số 1</sub></td>
  </tr>
</table>

<details>
<summary><b>Tất cả mười bảy kiểu</b></summary>

<br>

| Kiểu           | Bộ ký tự | Phù hợp cho                                            |
| -------------- | -------- | ------------------------------------------------------ |
| `readme`       | ASCII    | Hình minh họa README nói chung; kiểu mặc định          |
| `shape`        | ASCII    | Giống ảnh gốc nhất: đường viền, đường chéo, đường cong |
| `detailed`     | ASCII    | Khuôn mặt, chất liệu, chuyển sắc mượt                  |
| `soft`         | ASCII    | Dải chuyển sắc nhẹ                                     |
| `minimal`      | ASCII    | Hình bóng đậm nét, biểu tượng, tranh nét               |
| `calibrated`   | ASCII    | Sắc độ đều trên các phông đơn cách phổ biến            |
| `alphanumeric` | ASCII    | Kết cấu toàn chữ cái, không có dấu câu                 |
| `classic`      | ASCII    | Phong cách ASCII art mười mức quen thuộc               |
| `jp2a`         | ASCII    | Ảnh chụp theo phong cách của trình chuyển đổi jp2a     |
| `bubbles`      | ASCII    | Hiệu ứng chấm tròn, mềm mại                            |
| `matrix`       | ASCII    | Số 0 và số 1                                           |
| `silhouette`   | ASCII    | Khuôn in hai mức bằng `#` cho logo                     |
| `blocks`       | Unicode  | Đổ bóng gọn, độ tương phản cao                         |
| `blocks-fine`  | Unicode  | Chuyển sắc dạng khối mượt hơn                          |
| `bars`         | Unicode  | Các thanh dọc tăng theo bậc đều                        |
| `braille`      | Unicode  | Nhiều chi tiết nhất trên mỗi ký tự                     |
| `structure`    | Unicode  | Sơ đồ, góc và điểm giao                                |

</details>

Các kiểu ASCII là lựa chọn an toàn trên mọi thiết bị. Các kiểu Unicode chỉ được dùng khi bạn chủ động chọn, vì hình dạng của chúng phụ thuộc vào phông đơn cách của người đọc.

<a name="why-asciiloom"></a>

## Vì sao chọn AsciiLoom

Hầu hết công cụ chuyển đổi được làm cho terminal. README có những quy tắc khác:

| Trong README                                    | Cách AsciiLoom xử lý                                                            |
| ----------------------------------------------- | ------------------------------------------------------------------------------- |
| Mã màu terminal hiện thành ký tự rác            | Xuất ký tự thuần, hoặc SVG với màu cố định                                      |
| Dấu backtick trong hình có thể đóng khối mã     | Chọn ký tự rào và kéo dài rào hơn mọi chuỗi ký tự trùng liên tiếp trong hình    |
| Ký tự cao hơn rộng nên ảnh bị kéo giãn          | Tính số hàng từ ảnh và hình dạng của ô ký tự                                    |
| Ảnh chụp nhòe thành một mớ khó nhận ra ở 88 cột | Dùng độ sáng theo cảm nhận, tự cân chỉnh mức, tăng chi tiết cục bộ và dithering |
| Người đọc dùng cả giao diện sáng lẫn tối        | Văn bản đổi theo giao diện; SVG giữ màu riêng                                   |

Studio và CLI dùng chung một lõi chuyển đổi, và mỗi bên đều cho cùng một kết quả ở mọi lần chạy với cùng ảnh và thiết lập.

<a name="output-formats"></a>

## Định dạng đầu ra

| `--format`            | Bạn nhận được                                           | Dùng để                                |
| --------------------- | ------------------------------------------------------- | -------------------------------------- |
| `markdown` (mặc định) | Một khối mã; `--collapsible` bọc khối trong `<details>` | Dán vào README                         |
| `text`                | Chỉ có các ký tự, không gì khác                         | Tệp văn bản, terminal, bình luận issue |
| `svg`                 | Một ảnh có màu cố định và tiêu đề hỗ trợ trợ năng       | Hiển thị giống nhau ở mọi giao diện    |
| `all`                 | Cả ba tệp trên cùng lúc                                 | So sánh trước khi chọn                 |

```bash
asciiloom logo.png --preset logo --format all --output docs/logo-ascii
```

<a name="presets"></a>

## Preset

Một preset thiết lập chiều rộng, ký tự và sắc độ trong một lần. Tùy chọn nào bạn thêm vào sẽ ghi đè preset.

| `--preset`          | Chiều rộng | Phù hợp nhất cho                 |
| ------------------- | ---------: | -------------------------------- |
| `readme` (mặc định) |         88 | Hình minh họa README nói chung   |
| `portrait`          |         96 | Khuôn mặt và ảnh nhiều chất liệu |
| `logo`              |         76 | Biểu tượng, logo và tranh nét    |
| `ultra`             |        120 | Bố cục rộng và SVG               |
| `unicode`           |         92 | Đổ bóng dạng khối gọn            |

```bash
asciiloom portrait.webp --preset portrait --width 104 --detail 0.9 --output portrait.md
```

Studio còn có thể lưu preset của riêng bạn trong trình duyệt và xuất chúng ra JSON.

<a name="limits"></a>

## Giới hạn

- Khối mã rộng phải cuộn ngang trên điện thoại. Với README, hãy giữ trong khoảng 70 đến 96 cột.
- Màu sắc không được giữ lại và các chi tiết nhỏ của ảnh chụp sẽ mất. Cắt sát chủ thể và độ tương phản tốt quan trọng hơn mọi thiết lập.
- Đầu ra tối đa 400 cột × 400 hàng. Studio nhận ảnh tối đa 32 MiB và 40 megapixel.

<a name="documentation"></a>

## Tài liệu

Các hướng dẫn dưới đây được viết bằng tiếng Anh.

| Trang                                   | Nội dung                                                      |
| --------------------------------------- | ------------------------------------------------------------- |
| [Dòng lệnh](../cli.md)                  | Mọi tùy chọn, thứ tự áp dụng và thêm nhiều ví dụ              |
| [Studio trên trình duyệt](../studio.md) | Preset đã lưu, giới hạn đầu vào, chạy từ mã nguồn             |
| [Cách hoạt động](../how-it-works.md)    | Quy trình chuyển đổi, kiểu, dải ký tự sắc độ, chi tiết đầu ra |
| [Phát triển](../development.md)         | Kiến trúc, kiểm thử, CI và triển khai                         |
| [Nhật ký thay đổi](../../CHANGELOG.md)  | Những thay đổi trong từng bản phát hành                       |

<a name="contributing"></a>

## Đóng góp

Hoan nghênh báo cáo lỗi và pull request; hãy bắt đầu với [CONTRIBUTING.md](../../CONTRIBUTING.md). Vui lòng báo cáo riêng tư các vấn đề bảo mật theo hướng dẫn trong [SECURITY.md](../../SECURITY.md). Mọi người tham gia đều cần tuân thủ [quy tắc ứng xử](../../CODE_OF_CONDUCT.md).

<a name="license"></a>

## Giấy phép

[MIT](../../LICENSE)
