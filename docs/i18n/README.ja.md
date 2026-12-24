<p align="center">
  <a href="https://asciiloom.aliyilmaz.co"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/hero-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/hero-light.svg" width="840" alt="環のある惑星。左半分は画像、右半分は同じ絵を ASCII 文字で描いたもの"></picture></a>
</p>

<h1 align="center">AsciiLoom</h1>

<p align="center">
  画像を、GitHub の README でも崩れない ASCII アートに変換します。<br>
  ブラウザでもコマンドラインでも使えます。画像がお使いのマシンから外に出ることはありません。
</p>

<p align="center">
  <a href="https://github.com/aliyilmazco/asciiloom/actions/workflows/ci.yml"><img src="https://github.com/aliyilmazco/asciiloom/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://www.npmjs.com/package/asciiloom"><img src="https://img.shields.io/npm/v/asciiloom" alt="npm のバージョン"></a>
  <a href="https://nodejs.org/"><img src="https://img.shields.io/node/v/asciiloom" alt="対応する Node.js のバージョン"></a>
  <a href="../../LICENSE"><img src="https://img.shields.io/npm/l/asciiloom" alt="MIT ライセンス"></a>
</p>

<p align="center">
  <a href="../../README.md">English</a> ·
  <a href="README.zh-CN.md">简体中文</a> ·
  <a href="README.zh-TW.md">繁體中文</a> ·
  <b>日本語</b> ·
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
  <a href="#quick-start">クイックスタート</a> ·
  <a href="#styles">スタイル</a> ·
  <a href="#why-asciiloom">AsciiLoom の特長</a> ·
  <a href="#output-formats">出力形式</a> ·
  <a href="#presets">プリセット</a> ·
  <a href="#limits">制限</a> ·
  <a href="#documentation">ドキュメント</a>
</p>

<br>

これは画像ではありません。下のコマンドの出力をそのまま貼り付けた、ただのテキストです。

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

## クイックスタート

**ブラウザで使う。** **[asciiloom.aliyilmaz.co](https://asciiloom.aliyilmaz.co)** を開いて画像をドロップし、Markdown をコピーします。アップロードもアカウントもアクセス解析もありません。変換はブラウザのタブ内で行われます。

<p align="center">
  <a href="https://asciiloom.aliyilmaz.co"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/studio.png" width="840" alt="AsciiLoom のスタジオ画面。左に変換の設定、右に ASCII のライブプレビューと Markdown の出力"></a>
</p>

**コマンドラインで使う。** Node.js 22.12、またはそれ以降の偶数番号のリリースが必要です。

```bash
npx asciiloom photo.jpg --output photo.md
```

これで `photo.md` には、どの README にも貼り付けられるコードブロックが入っています。コマンドを常に使えるようにするには、`npm install --global asciiloom` を実行してください。

<a name="styles"></a>

## スタイル

同じ画像を、17 種類のスタイルのうち 7 種類で表示しています。スタイルは `--style <name>` か、スタジオのメニューで選びます。

<table>
  <tr>
    <td align="center" width="50%"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/planet.svg" width="420" alt="元の画像：環のある惑星と小さな衛星"><br><sub>元の画像</sub></td>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/readme-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/readme-light.svg" width="420" alt="readme スタイルの惑星"></picture><br><sub><code>readme</code> · 既定、ASCII のみ</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/shape-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/shape-light.svg" width="420" alt="shape スタイルの惑星"></picture><br><sub><code>shape</code> · 元の形に最も近い、ASCII のみ</sub></td>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/detailed-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/detailed-light.svg" width="420" alt="detailed スタイルの惑星"></picture><br><sub><code>detailed</code> · なめらかな濃淡、ASCII のみ</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/blocks-fine-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/blocks-fine-light.svg" width="420" alt="blocks-fine スタイルの惑星"></picture><br><sub><code>blocks-fine</code> · Unicode</sub></td>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/braille-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/braille-light.svg" width="420" alt="braille スタイルの惑星"></picture><br><sub><code>braille</code> · Unicode、1 文字あたり 2×4 ドット</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/structure-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/structure-light.svg" width="420" alt="structure スタイルの惑星"></picture><br><sub><code>structure</code> · Unicode、輪郭に沿った描画</sub></td>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/matrix-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/matrix-light.svg" width="420" alt="matrix スタイルの惑星"></picture><br><sub><code>matrix</code> · 0 と 1</sub></td>
  </tr>
</table>

<details>
<summary><b>全 17 スタイル</b></summary>

<br>

| スタイル       | 文字    | 向いている用途                         |
| -------------- | ------- | -------------------------------------- |
| `readme`       | ASCII   | README の挿絵全般。既定のスタイル      |
| `shape`        | ASCII   | 元の形に最も近い再現。輪郭、斜線、曲線 |
| `detailed`     | ASCII   | 顔、質感、なめらかな階調               |
| `soft`         | ASCII   | なだらかなグラデーション               |
| `minimal`      | ASCII   | くっきりしたシルエット、アイコン、線画 |
| `calibrated`   | ASCII   | 一般的な等幅フォントで均一な濃淡       |
| `alphanumeric` | ASCII   | 記号を使わない、文字だけの質感         |
| `classic`      | ASCII   | おなじみの 10 階調の ASCII アート風    |
| `jp2a`         | ASCII   | jp2a コンバーター風の写真表現          |
| `bubbles`      | ASCII   | 柔らかく丸みのある点描風の表現         |
| `matrix`       | ASCII   | 0 と 1                                 |
| `silhouette`   | ASCII   | ロゴ向けの `#` による 2 値のステンシル |
| `blocks`       | Unicode | 密でコントラストの高い陰影             |
| `blocks-fine`  | Unicode | よりなめらかなブロックの階調           |
| `bars`         | Unicode | 均等な段階の縦棒                       |
| `braille`      | Unicode | 1 文字あたりの情報量が最大             |
| `structure`    | Unicode | 図、角、分岐                           |

</details>

ASCII のスタイルは、どの端末でも安心して使えます。Unicode のスタイルは形が閲覧者の等幅フォントに左右されるため、指定した場合にのみ使われます。

<a name="why-asciiloom"></a>

## AsciiLoom の特長

多くのコンバーターはターミナル向けに作られています。README では事情が異なります。

| README での問題                                        | AsciiLoom の対応                                                     |
| ------------------------------------------------------ | -------------------------------------------------------------------- |
| ターミナルのカラーコードが文字化けする                 | プレーンな文字、または色を固定した SVG を出力                        |
| アート内のバッククォートでコードブロックが閉じてしまう | フェンス記号を選び、アート内で同じ記号が連続する長さより長くする     |
| 文字は縦長なので、画像が引き伸ばされる                 | 画像と文字セルの形から行数を算出                                     |
| 88 桁では写真がつぶれて判別できない                    | 知覚的な明度、自動レベル補正、局所的なディテール、ディザリングを使用 |
| 閲覧者はライトテーマもダークテーマも使う               | テキストはテーマに追従し、SVG は固有の色を維持                       |

スタジオと CLI は同じ変換コアを共有しており、それぞれ、同じ画像と設定からは毎回同じ出力が得られます。

<a name="output-formats"></a>

## 出力形式

| `--format`         | 出力内容                                                          | 用途                                           |
| ------------------ | ----------------------------------------------------------------- | ---------------------------------------------- |
| `markdown`（既定） | フェンス付きコードブロック。`--collapsible` で `<details>` に格納 | README への貼り付け                            |
| `text`             | 文字だけ                                                          | テキストファイル、ターミナル、Issue のコメント |
| `svg`              | 色を固定し、アクセシブルなタイトルを付けた画像                    | どのテーマでも同じ見た目                       |
| `all`              | 上の 3 ファイルをまとめて出力                                     | 選ぶ前の比較                                   |

```bash
asciiloom logo.png --preset logo --format all --output docs/logo-ascii
```

<a name="presets"></a>

## プリセット

プリセットは、幅、文字、濃淡をまとめて設定します。フラグを追加すると、その指定が優先されます。

| `--preset`       |  幅 | 向いている用途         |
| ---------------- | --: | ---------------------- |
| `readme`（既定） |  88 | README の挿絵全般      |
| `portrait`       |  96 | 顔や質感のある写真     |
| `logo`           |  76 | アイコン、ロゴ、線画   |
| `ultra`          | 120 | 横長のレイアウトと SVG |
| `unicode`        |  92 | 密なブロックの陰影     |

```bash
asciiloom portrait.webp --preset portrait --width 104 --detail 0.9 --output portrait.md
```

スタジオでは、独自のプリセットをブラウザに保存し、JSON として書き出すこともできます。

<a name="limits"></a>

## 制限

- 幅の広いコードブロックは、スマートフォンでは横スクロールになります。README では 70 から 96 桁に収めてください。
- 色は保持されず、写真の細かなディテールは失われます。どの設定よりも、被写体に寄せたトリミングと十分なコントラストが重要です。
- 出力は最大 400 桁 × 400 行です。スタジオが受け付ける画像は 32 MiB、4000 万画素までです。

<a name="documentation"></a>

## ドキュメント

以下のガイドは英語で書かれています。

| ページ                             | 内容                                             |
| ---------------------------------- | ------------------------------------------------ |
| [コマンドライン](../cli.md)        | 全オプション、適用される順序、その他の使用例     |
| [ブラウザ版スタジオ](../studio.md) | 保存したプリセット、入力の制限、ソースからの実行 |
| [仕組み](../how-it-works.md)       | 変換の流れ、スタイル、濃淡の文字列、出力の詳細   |
| [開発](../development.md)          | アーキテクチャ、テスト、CI、デプロイ             |
| [変更履歴](../../CHANGELOG.md)     | 各リリースの変更点                               |

<a name="contributing"></a>

## コントリビューション

バグ報告とプルリクエストを歓迎します。まずは [CONTRIBUTING.md](../../CONTRIBUTING.md) をご覧ください。セキュリティ上の問題は、[SECURITY.md](../../SECURITY.md) の手順に従って非公開でご報告ください。参加するすべての方に[行動規範](../../CODE_OF_CONDUCT.md)の遵守をお願いします。

<a name="license"></a>

## ライセンス

[MIT](../../LICENSE)
