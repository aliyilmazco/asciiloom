<p align="center">
  <a href="https://asciiloom.aliyilmaz.co"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/hero-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/hero-light.svg" width="840" alt="有行星環的行星：左半邊是圖片，右半邊是用 ASCII 字元組成的同一張圖"></picture></a>
</p>

<h1 align="center">AsciiLoom</h1>

<p align="center">
  把圖片轉成 ASCII 字元畫，放進 GitHub README 也不會跑版。<br>
  瀏覽器和命令列都能用。圖片完全不會離開你的電腦。
</p>

<p align="center">
  <a href="https://github.com/aliyilmazco/asciiloom/actions/workflows/ci.yml"><img src="https://github.com/aliyilmazco/asciiloom/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://www.npmjs.com/package/asciiloom"><img src="https://img.shields.io/npm/v/asciiloom" alt="npm 版本"></a>
  <a href="https://nodejs.org/"><img src="https://img.shields.io/node/v/asciiloom" alt="支援的 Node.js 版本"></a>
  <a href="../../LICENSE"><img src="https://img.shields.io/npm/l/asciiloom" alt="MIT 授權"></a>
</p>

<p align="center">
  <a href="../../README.md">English</a> ·
  <a href="README.zh-CN.md">简体中文</a> ·
  <b>繁體中文</b> ·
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
  <a href="README.vi.md">Tiếng Việt</a>
</p>

<p align="center">
  <a href="#quick-start">快速上手</a> ·
  <a href="#styles">樣式</a> ·
  <a href="#why-asciiloom">為什麼用 AsciiLoom</a> ·
  <a href="#output-formats">輸出格式</a> ·
  <a href="#presets">預設組合</a> ·
  <a href="#limits">限制</a> ·
  <a href="#documentation">文件</a>
</p>

<br>

這不是圖片，而是純文字，直接貼上下面這道指令的輸出結果：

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

## 快速上手

**在瀏覽器中。** 開啟 **[asciiloom.aliyilmaz.co](https://asciiloom.aliyilmaz.co)**，拖放一張圖片，再複製 Markdown 即可。不需上傳、不需帳號，也沒有任何流量分析；轉換就在瀏覽器分頁中完成。

<p align="center">
  <a href="https://asciiloom.aliyilmaz.co"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/studio.png" width="840" alt="AsciiLoom 網頁工作室：左側是轉換控制項，右側是即時 ASCII 預覽和 Markdown 輸出"></a>
</p>

**在命令列中。** 需要 Node.js 22.12 或更新的偶數版本：

```bash
npx asciiloom photo.jpg --output photo.md
```

`photo.md` 裡現在有一個程式碼區塊，可以貼到任何 README。如果想把指令安裝起來長期使用，請執行 `npm install --global asciiloom`。

<a name="styles"></a>

## 樣式

同一張圖片套用十七種樣式中的七種。可用 `--style <name>` 指定，或從工作室的選單挑選。

<table>
  <tr>
    <td align="center" width="50%"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/planet.svg" width="420" alt="原始圖片：一顆有行星環的行星和一顆小衛星"><br><sub>原始圖片</sub></td>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/readme-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/readme-light.svg" width="420" alt="readme 樣式的行星"></picture><br><sub><code>readme</code> · 預設樣式，純 ASCII</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/shape-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/shape-light.svg" width="420" alt="shape 樣式的行星"></picture><br><sub><code>shape</code> · 最接近原圖，純 ASCII</sub></td>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/detailed-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/detailed-light.svg" width="420" alt="detailed 樣式的行星"></picture><br><sub><code>detailed</code> · 明暗層次平順，純 ASCII</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/blocks-fine-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/blocks-fine-light.svg" width="420" alt="blocks-fine 樣式的行星"></picture><br><sub><code>blocks-fine</code> · Unicode</sub></td>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/braille-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/braille-light.svg" width="420" alt="braille 樣式的行星"></picture><br><sub><code>braille</code> · Unicode，每個字元 2×4 個點</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/structure-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/structure-light.svg" width="420" alt="structure 樣式的行星"></picture><br><sub><code>structure</code> · Unicode，順著輪廓描繪</sub></td>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/matrix-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/matrix-light.svg" width="420" alt="matrix 樣式的行星"></picture><br><sub><code>matrix</code> · 0 和 1</sub></td>
  </tr>
</table>

<details>
<summary><b>全部十七種樣式</b></summary>

<br>

| 樣式           | 字元集  | 適用情境                        |
| -------------- | ------- | ------------------------------- |
| `readme`       | ASCII   | 一般的 README 插圖；預設樣式    |
| `shape`        | ASCII   | 最接近原圖：輪廓、斜線、曲線    |
| `detailed`     | ASCII   | 人臉、材質紋理、平順的漸層過渡  |
| `soft`         | ASCII   | 柔和的漸層                      |
| `minimal`      | ASCII   | 鮮明的剪影、圖示、線條畫        |
| `calibrated`   | ASCII   | 在常見等寬字型中明暗均勻        |
| `alphanumeric` | ASCII   | 純字母構成的紋理，不含標點      |
| `classic`      | ASCII   | 大家熟悉的十階 ASCII 字元畫風格 |
| `jp2a`         | ASCII   | 以 jp2a 轉換器的風格呈現照片    |
| `bubbles`      | ASCII   | 柔和、圓潤的點狀效果            |
| `matrix`       | ASCII   | 0 和 1                          |
| `silhouette`   | ASCII   | 適合標誌的 `#` 雙階鏤空版效果   |
| `blocks`       | Unicode | 緊密、高對比的明暗表現          |
| `blocks-fine`  | Unicode | 更平順的方塊漸層                |
| `bars`         | Unicode | 高度等距遞增的直條              |
| `braille`      | Unicode | 每個字元能呈現的細節最多        |
| `structure`    | Unicode | 示意圖、轉角和交會點            |

</details>

ASCII 樣式在任何裝置上都是穩妥的選擇。Unicode 樣式需自行指定啟用，因為它們的形狀取決於讀者使用的等寬字型。

<a name="why-asciiloom"></a>

## 為什麼用 AsciiLoom

大多數轉換工具是為終端機設計的，README 的規則則不同：

| 在 README 中                             | AsciiLoom 的做法                                                 |
| ---------------------------------------- | ---------------------------------------------------------------- |
| 終端機色彩代碼會變成亂碼                 | 輸出純字元，或顏色固定的 SVG                                     |
| 字元畫裡的反引號可能讓程式碼區塊提前結束 | 自動選擇程式碼圍欄符號，並讓圍欄比字元畫中任何相同的連續符號都長 |
| 字元的高度大於寬度，圖片會被拉長         | 依據圖片和字元格的形狀計算列數                                   |
| 照片在 88 欄寬時糊成一團                 | 採用感知亮度、自動色階、局部細節強化和抖色處理                   |
| 讀者有人用淺色主題，有人用深色主題       | 文字會跟隨主題；SVG 維持自己的顏色                               |

工作室和 CLI 共用同一套轉換核心，而且兩者在圖片和設定相同時，每次的輸出都一樣。

<a name="output-formats"></a>

## 輸出格式

| `--format`         | 輸出內容                                                      | 用途                       |
| ------------------ | ------------------------------------------------------------- | -------------------------- |
| `markdown`（預設） | 圍欄式程式碼區塊；`--collapsible` 會用 `<details>` 把它包起來 | 貼到 README 中             |
| `text`             | 只有字元，沒有其他內容                                        | 文字檔、終端機、Issue 留言 |
| `svg`              | 顏色固定、附無障礙標題的圖片                                  | 在任何主題下都呈現相同外觀 |
| `all`              | 上述三種檔案一次產生                                          | 先比較再決定               |

```bash
asciiloom logo.png --preset logo --format all --output docs/logo-ascii
```

<a name="presets"></a>

## 預設組合

一個預設組合可一次設定寬度、字元和明暗。你另外加上的任何參數都會覆蓋它。

| `--preset`       | 寬度 | 最適合               |
| ---------------- | ---: | -------------------- |
| `readme`（預設） |   88 | 一般的 README 插圖   |
| `portrait`       |   96 | 人臉和紋理豐富的照片 |
| `logo`           |   76 | 圖示、標誌和線條畫   |
| `ultra`          |  120 | 寬版版面和 SVG       |
| `unicode`        |   92 | 緊密的方塊明暗表現   |

```bash
asciiloom portrait.webp --preset portrait --width 104 --detail 0.9 --output portrait.md
```

工作室也能把你自訂的預設組合儲存在瀏覽器中，並匯出成 JSON。

<a name="limits"></a>

## 限制

- 太寬的程式碼區塊在手機上得左右捲動。用於 README 時，寬度請控制在 70 到 96 欄之間。
- 顏色不會保留，照片的細微細節也會遺失。裁切緊湊、對比良好，比任何設定都重要。
- 輸出上限為 400 欄 × 400 列。工作室接受 32 MiB、4000 萬像素以內的圖片。

<a name="documentation"></a>

## 文件

以下指南皆為英文。

| 頁面                           | 內容                                   |
| ------------------------------ | -------------------------------------- |
| [命令列](../cli.md)            | 所有選項、套用順序，以及更多使用範例   |
| [瀏覽器工作室](../studio.md)   | 儲存的預設組合、輸入限制、從原始碼執行 |
| [運作原理](../how-it-works.md) | 轉換流程、樣式、明暗字元序列、輸出細節 |
| [開發](../development.md)      | 架構、測試、CI 與部署                  |
| [更新紀錄](../../CHANGELOG.md) | 各版本的變更內容                       |

<a name="contributing"></a>

## 參與貢獻

歡迎回報 Bug 和送出 Pull Request；請先閱讀 [CONTRIBUTING.md](../../CONTRIBUTING.md)。安全性問題請依 [SECURITY.md](../../SECURITY.md) 的說明私下回報。所有參與者都應遵守[行為準則](../../CODE_OF_CONDUCT.md)。

<a name="license"></a>

## 授權

[MIT](../../LICENSE)
