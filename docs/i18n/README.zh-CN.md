<p align="center">
  <a href="https://asciiloom.aliyilmaz.co"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/hero-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/hero-light.svg" width="840" alt="带光环的行星：左半边是图片，右半边是用 ASCII 字符拼成的同一幅图"></picture></a>
</p>

<h1 align="center">AsciiLoom</h1>

<p align="center">
  把图片转换成 ASCII 字符画，放进 GitHub README 也不走样。<br>
  浏览器和命令行都能用。图片始终留在你自己的电脑上。
</p>

<p align="center">
  <a href="https://github.com/aliyilmazco/asciiloom/actions/workflows/ci.yml"><img src="https://github.com/aliyilmazco/asciiloom/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://www.npmjs.com/package/asciiloom"><img src="https://img.shields.io/npm/v/asciiloom" alt="npm 版本"></a>
  <a href="https://nodejs.org/"><img src="https://img.shields.io/node/v/asciiloom" alt="支持的 Node.js 版本"></a>
  <a href="../../LICENSE"><img src="https://img.shields.io/npm/l/asciiloom" alt="MIT 许可证"></a>
</p>

<p align="center">
  <a href="../../README.md">English</a> ·
  <b>简体中文</b> ·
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
  <a href="README.vi.md">Tiếng Việt</a>
</p>

<p align="center">
  <a href="#quick-start">快速上手</a> ·
  <a href="#styles">样式</a> ·
  <a href="#why-asciiloom">为什么选 AsciiLoom</a> ·
  <a href="#output-formats">输出格式</a> ·
  <a href="#presets">预设</a> ·
  <a href="#limits">限制</a> ·
  <a href="#documentation">文档</a>
</p>

<br>

这不是图片，而是纯文本，直接由下面这条命令的输出粘贴而来：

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

**在浏览器中。** 打开 **[asciiloom.aliyilmaz.co](https://asciiloom.aliyilmaz.co)**，拖入一张图片，然后复制 Markdown。无需上传，无需账号，也没有任何访问统计；转换就在当前标签页中完成。

<p align="center">
  <a href="https://asciiloom.aliyilmaz.co"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/studio.png" width="840" alt="AsciiLoom 网页工作台：左侧是转换控制项，右侧是实时 ASCII 预览和 Markdown 输出"></a>
</p>

**在命令行中。** 需要 Node.js 22.12 或更新的偶数版本：

```bash
npx asciiloom photo.jpg --output photo.md
```

现在 `photo.md` 里是一个代码块，可以粘贴到任何 README 中。如果想长期使用这个命令，请运行 `npm install --global asciiloom`。

<a name="styles"></a>

## 样式

同一张图片在十七种样式中的七种下的效果。用 `--style <name>` 或在工作台的菜单中选择样式。

<table>
  <tr>
    <td align="center" width="50%"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/planet.svg" width="420" alt="原图：一颗带光环的行星和一颗小卫星"><br><sub>原图</sub></td>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/readme-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/readme-light.svg" width="420" alt="readme 样式的行星"></picture><br><sub><code>readme</code> · 默认样式，纯 ASCII</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/shape-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/shape-light.svg" width="420" alt="shape 样式的行星"></picture><br><sub><code>shape</code> · 最接近原图，纯 ASCII</sub></td>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/detailed-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/detailed-light.svg" width="420" alt="detailed 样式的行星"></picture><br><sub><code>detailed</code> · 明暗过渡平滑，纯 ASCII</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/blocks-fine-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/blocks-fine-light.svg" width="420" alt="blocks-fine 样式的行星"></picture><br><sub><code>blocks-fine</code> · Unicode</sub></td>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/braille-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/braille-light.svg" width="420" alt="braille 样式的行星"></picture><br><sub><code>braille</code> · Unicode，每个字符 2×4 个点</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/structure-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/structure-light.svg" width="420" alt="structure 样式的行星"></picture><br><sub><code>structure</code> · Unicode，沿轮廓走线</sub></td>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/matrix-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/matrix-light.svg" width="420" alt="matrix 样式的行星"></picture><br><sub><code>matrix</code> · 0 和 1</sub></td>
  </tr>
</table>

<details>
<summary><b>全部十七种样式</b></summary>

<br>

| 样式           | 字符集  | 适用场景                     |
| -------------- | ------- | ---------------------------- |
| `readme`       | ASCII   | 一般的 README 配图；默认样式 |
| `shape`        | ASCII   | 最接近原图：轮廓、斜线、曲线 |
| `detailed`     | ASCII   | 人脸、纹理、平滑过渡         |
| `soft`         | ASCII   | 柔和的渐变                   |
| `minimal`      | ASCII   | 鲜明的剪影、图标、线稿       |
| `calibrated`   | ASCII   | 在常见等宽字体中明暗均匀     |
| `alphanumeric` | ASCII   | 纯字母纹理，不含标点         |
| `classic`      | ASCII   | 经典的十级 ASCII 字符画风格  |
| `jp2a`         | ASCII   | 按 jp2a 转换器的风格呈现照片 |
| `bubbles`      | ASCII   | 柔和圆润的点状效果           |
| `matrix`       | ASCII   | 0 和 1                       |
| `silhouette`   | ASCII   | 适合徽标的 `#` 两级镂空效果  |
| `blocks`       | Unicode | 紧凑、高对比度的明暗表现     |
| `blocks-fine`  | Unicode | 更平滑的方块渐变             |
| `bars`         | Unicode | 高度均匀递增的竖条           |
| `braille`      | Unicode | 单个字符承载的细节最多       |
| `structure`    | Unicode | 示意图、拐角和交叉点         |

</details>

ASCII 样式在任何设备上都稳妥可靠。Unicode 样式需要主动选用，因为它们的形状取决于读者使用的等宽字体。

<a name="why-asciiloom"></a>

## 为什么选 AsciiLoom

大多数转换器是为终端设计的，而 README 的规则不一样：

| 在 README 中                       | AsciiLoom 的做法                                               |
| ---------------------------------- | -------------------------------------------------------------- |
| 终端颜色代码会显示成乱码           | 输出纯字符，或颜色固定的 SVG                                   |
| 字符画里的反引号可能提前结束代码块 | 自动选择代码围栏符号，并让围栏比字符画中任何相同的连续符号都长 |
| 字符的高大于宽，图片会被拉伸       | 根据图片和字符单元格的形状计算行数                             |
| 照片在 88 列下糊成一团             | 采用感知亮度、自动色阶、局部细节增强和抖动处理                 |
| 读者有的用浅色主题，有的用深色主题 | 文本跟随主题；SVG 保持自身颜色                                 |

工作台和 CLI 共用同一套转换核心，并且各自对相同的图片和设置每次都给出相同的输出。

<a name="output-formats"></a>

## 输出格式

| `--format`         | 输出内容                                                | 用途                       |
| ------------------ | ------------------------------------------------------- | -------------------------- |
| `markdown`（默认） | 围栏代码块；`--collapsible` 会用 `<details>` 把它包起来 | 粘贴到 README 中           |
| `text`             | 只有字符，没有别的内容                                  | 文本文件、终端、Issue 评论 |
| `svg`              | 颜色固定且带无障碍标题的图片                            | 在任何主题下外观一致       |
| `all`              | 以上三种文件一并生成                                    | 先比较再选择               |

```bash
asciiloom logo.png --preset logo --format all --output docs/logo-ascii
```

<a name="presets"></a>

## 预设

一个预设可一次设定好宽度、字符和明暗。你额外添加的任何参数都会覆盖预设。

| `--preset`       | 宽度 | 最适合               |
| ---------------- | ---: | -------------------- |
| `readme`（默认） |   88 | 一般的 README 配图   |
| `portrait`       |   96 | 人脸和纹理丰富的照片 |
| `logo`           |   76 | 图标、徽标和线稿     |
| `ultra`          |  120 | 宽版布局和 SVG       |
| `unicode`        |   92 | 紧凑的方块明暗表现   |

```bash
asciiloom portrait.webp --preset portrait --width 104 --detail 0.9 --output portrait.md
```

工作台还可以把你自定义的预设保存在浏览器中，并导出为 JSON。

<a name="limits"></a>

## 限制

- 过宽的代码块在手机上需要左右滑动。用于 README 时，宽度请控制在 70 到 96 列之间。
- 颜色不会保留，照片中的精细细节也会丢失。裁剪紧凑、对比度好，比任何设置都重要。
- 输出最大为 400 列 × 400 行。工作台接受不超过 32 MiB、4000 万像素的图片。

<a name="documentation"></a>

## 文档

以下指南均为英文。

| 页面                           | 内容                                       |
| ------------------------------ | ------------------------------------------ |
| [命令行](../cli.md)            | 全部选项、它们的生效顺序，以及更多用法示例 |
| [浏览器工作台](../studio.md)   | 保存的预设、输入限制、从源码运行           |
| [工作原理](../how-it-works.md) | 转换流程、样式、明暗字符序列、输出细节     |
| [开发](../development.md)      | 架构、测试、CI 和部署                      |
| [更新日志](../../CHANGELOG.md) | 各版本的变更内容                           |

<a name="contributing"></a>

## 参与贡献

欢迎提交 Bug 报告和 Pull Request；请先阅读 [CONTRIBUTING.md](../../CONTRIBUTING.md)。安全问题请按 [SECURITY.md](../../SECURITY.md) 中的说明私下报告。所有参与者都应遵守[行为准则](../../CODE_OF_CONDUCT.md)。

<a name="license"></a>

## 许可证

[MIT](../../LICENSE)
