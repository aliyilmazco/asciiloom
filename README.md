<p align="center">
  <a href="https://asciiloom.aliyilmaz.co"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/hero-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/hero-light.svg" width="840" alt="A ringed planet: the left half is a picture, the right half is the same picture made of ASCII characters"></picture></a>
</p>

<h1 align="center">AsciiLoom</h1>

<p align="center">
  Turns images into ASCII art that holds up in a GitHub README.<br>
  In the browser or on the command line. Your image never leaves your machine.
</p>

<p align="center">
  <a href="https://github.com/aliyilmazco/asciiloom/actions/workflows/ci.yml"><img src="https://github.com/aliyilmazco/asciiloom/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://www.npmjs.com/package/asciiloom"><img src="https://img.shields.io/npm/v/asciiloom" alt="npm version"></a>
  <a href="https://nodejs.org/"><img src="https://img.shields.io/node/v/asciiloom" alt="Supported Node.js versions"></a>
  <a href="https://github.com/aliyilmazco/asciiloom/blob/main/LICENSE"><img src="https://img.shields.io/npm/l/asciiloom" alt="MIT license"></a>
</p>

<p align="center">
  <b>English</b> ·
  <a href="https://github.com/aliyilmazco/asciiloom/blob/main/docs/i18n/README.zh-CN.md">简体中文</a> ·
  <a href="https://github.com/aliyilmazco/asciiloom/blob/main/docs/i18n/README.zh-TW.md">繁體中文</a> ·
  <a href="https://github.com/aliyilmazco/asciiloom/blob/main/docs/i18n/README.ja.md">日本語</a> ·
  <a href="https://github.com/aliyilmazco/asciiloom/blob/main/docs/i18n/README.ko.md">한국어</a> ·
  <a href="https://github.com/aliyilmazco/asciiloom/blob/main/docs/i18n/README.es.md">Español</a> ·
  <a href="https://github.com/aliyilmazco/asciiloom/blob/main/docs/i18n/README.pt-BR.md">Português</a> ·
  <a href="https://github.com/aliyilmazco/asciiloom/blob/main/docs/i18n/README.fr.md">Français</a> ·
  <a href="https://github.com/aliyilmazco/asciiloom/blob/main/docs/i18n/README.de.md">Deutsch</a> ·
  <a href="https://github.com/aliyilmazco/asciiloom/blob/main/docs/i18n/README.it.md">Italiano</a> ·
  <a href="https://github.com/aliyilmazco/asciiloom/blob/main/docs/i18n/README.ru.md">Русский</a> ·
  <a href="https://github.com/aliyilmazco/asciiloom/blob/main/docs/i18n/README.uk.md">Українська</a> ·
  <a href="https://github.com/aliyilmazco/asciiloom/blob/main/docs/i18n/README.pl.md">Polski</a> ·
  <a href="https://github.com/aliyilmazco/asciiloom/blob/main/docs/i18n/README.tr.md">Türkçe</a> ·
  <a href="https://github.com/aliyilmazco/asciiloom/blob/main/docs/i18n/README.ar.md">العربية</a> ·
  <a href="https://github.com/aliyilmazco/asciiloom/blob/main/docs/i18n/README.hi.md">हिन्दी</a> ·
  <a href="https://github.com/aliyilmazco/asciiloom/blob/main/docs/i18n/README.id.md">Bahasa Indonesia</a> ·
  <a href="https://github.com/aliyilmazco/asciiloom/blob/main/docs/i18n/README.vi.md">Tiếng Việt</a>
</p>

<p align="center">
  <a href="#quick-start">Quick start</a> ·
  <a href="#styles">Styles</a> ·
  <a href="#why-asciiloom">Why AsciiLoom</a> ·
  <a href="#output-formats">Output formats</a> ·
  <a href="#presets">Presets</a> ·
  <a href="#limits">Limits</a> ·
  <a href="#documentation">Documentation</a>
</p>

<br>

This is not an image. It is plain text, pasted straight from the command below it:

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

## Quick start

**In the browser.** Open **[asciiloom.aliyilmaz.co](https://asciiloom.aliyilmaz.co)**, drop an image, and copy the Markdown. There is no upload, no account, and no analytics; the conversion runs in the tab.

<p align="center">
  <a href="https://asciiloom.aliyilmaz.co"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/studio.png" width="840" alt="AsciiLoom studio: conversion controls on the left, the live ASCII preview and the Markdown output on the right"></a>
</p>

**On the command line.** Node.js 22.12 or a later even-numbered release:

```bash
npx asciiloom photo.jpg --output photo.md
```

`photo.md` now holds a code block you can paste into any README. To keep the command around, run `npm install --global asciiloom`.

## Styles

The same image in seven of the seventeen styles. Pick one with `--style <name>` or from the studio's menu.

<table>
  <tr>
    <td align="center" width="50%"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/planet.svg" width="420" alt="Source image: a ringed planet with a small moon"><br><sub>The source image</sub></td>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/readme-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/readme-light.svg" width="420" alt="The planet in the readme style"></picture><br><sub><code>readme</code> · the default, plain ASCII</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/shape-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/shape-light.svg" width="420" alt="The planet in the shape style"></picture><br><sub><code>shape</code> · closest likeness, plain ASCII</sub></td>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/detailed-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/detailed-light.svg" width="420" alt="The planet in the detailed style"></picture><br><sub><code>detailed</code> · smooth tones, plain ASCII</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/blocks-fine-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/blocks-fine-light.svg" width="420" alt="The planet in the blocks-fine style"></picture><br><sub><code>blocks-fine</code> · Unicode</sub></td>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/braille-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/braille-light.svg" width="420" alt="The planet in the braille style"></picture><br><sub><code>braille</code> · Unicode, 2×4 dots per character</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/structure-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/structure-light.svg" width="420" alt="The planet in the structure style"></picture><br><sub><code>structure</code> · Unicode, follows contours</sub></td>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/matrix-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/matrix-light.svg" width="420" alt="The planet in the matrix style"></picture><br><sub><code>matrix</code> · zeros and ones</sub></td>
  </tr>
</table>

<details>
<summary><b>All seventeen styles</b></summary>

<br>

| Style          | Characters | Good for                                      |
| -------------- | ---------- | --------------------------------------------- |
| `readme`       | ASCII      | README artwork in general; the default        |
| `shape`        | ASCII      | Closest likeness: outlines, diagonals, curves |
| `detailed`     | ASCII      | Faces, textures, smooth transitions           |
| `soft`         | ASCII      | Gentle gradients                              |
| `minimal`      | ASCII      | Bold silhouettes, icons, line drawings        |
| `calibrated`   | ASCII      | Even tones across common monospace fonts      |
| `alphanumeric` | ASCII      | A texture of letters, no punctuation          |
| `classic`      | ASCII      | The familiar ten-level ASCII-art look         |
| `jp2a`         | ASCII      | Photos in the style of the jp2a converter     |
| `bubbles`      | ASCII      | Soft, round, dotted rendering                 |
| `matrix`       | ASCII      | Zeros and ones                                |
| `silhouette`   | ASCII      | A two-level `#` stencil for logos             |
| `blocks`       | Unicode    | Compact, high-contrast shading                |
| `blocks-fine`  | Unicode    | Smoother block gradients                      |
| `bars`         | Unicode    | Vertical bars with even steps                 |
| `braille`      | Unicode    | The most detail per character                 |
| `structure`    | Unicode    | Diagrams, corners, and junctions              |

</details>

ASCII styles are the safe choice on any device. Unicode styles are opt-in, because their shapes depend on the reader's monospace font.

## Why AsciiLoom

Most converters are made for terminals. A README has different rules:

| In a README                                        | What AsciiLoom does                                                  |
| -------------------------------------------------- | -------------------------------------------------------------------- |
| Terminal color codes show up as garbage            | Writes plain characters, or an SVG with fixed colors                 |
| Backticks in the art can close the code block      | Picks the fence and makes it longer than any matching run in the art |
| Characters are taller than wide, so images stretch | Works out the rows from the image and the shape of a character cell  |
| Photos turn to mud at 88 columns                   | Uses perceptual lightness, auto levels, local detail, and dithering  |
| Readers use light and dark themes                  | Text follows the theme; SVG keeps its own colors                     |

The studio and the CLI share one conversion core, and each gives the same output every time for the same image and settings.

## Output formats

| `--format`           | What you get                                                 | Use it for                            |
| -------------------- | ------------------------------------------------------------ | ------------------------------------- |
| `markdown` (default) | A fenced code block; `--collapsible` wraps it in `<details>` | Pasting into a README                 |
| `text`               | The characters and nothing else                              | Text files, terminals, issue comments |
| `svg`                | An image with fixed colors and an accessible title           | The same look in every theme          |
| `all`                | The three files above, side by side                          | Comparing before you choose           |

```bash
asciiloom logo.png --preset logo --format all --output docs/logo-ascii
```

## Presets

A preset sets the width, the characters, and the tone in one go. Any flag you add overrides it.

| `--preset`         | Width | Best for                        |
| ------------------ | ----: | ------------------------------- |
| `readme` (default) |    88 | README artwork in general       |
| `portrait`         |    96 | Faces and textured photos       |
| `logo`             |    76 | Icons, logos, and line drawings |
| `ultra`            |   120 | Wide layouts and SVG            |
| `unicode`          |    92 | Compact block shading           |

```bash
asciiloom portrait.webp --preset portrait --width 104 --detail 0.9 --output portrait.md
```

The studio can also save your own presets in the browser and export them as JSON.

## Limits

- Wide code blocks scroll sideways on phones. Stay between 70 and 96 columns for a README.
- Colors are not kept, and fine photographic detail is lost. A tight crop and good contrast matter more than any setting.
- Output is at most 400 columns by 400 rows. The studio accepts images up to 32 MiB and 40 megapixels.

## Documentation

| Page                                                                                    | What is in it                                               |
| --------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| [Command line](https://github.com/aliyilmazco/asciiloom/blob/main/docs/cli.md)          | Every option, the order they apply in, and more recipes     |
| [Browser studio](https://github.com/aliyilmazco/asciiloom/blob/main/docs/studio.md)     | Saved presets, input limits, running it from source         |
| [How it works](https://github.com/aliyilmazco/asciiloom/blob/main/docs/how-it-works.md) | The conversion pipeline, styles, tone ramps, output details |
| [Development](https://github.com/aliyilmazco/asciiloom/blob/main/docs/development.md)   | Architecture, tests, CI, and deployment                     |
| [Changelog](https://github.com/aliyilmazco/asciiloom/blob/main/CHANGELOG.md)            | What changed in each release                                |

## Contributing

Bug reports and pull requests are welcome; start with [CONTRIBUTING.md](https://github.com/aliyilmazco/asciiloom/blob/main/CONTRIBUTING.md). Please report security problems privately, as described in [SECURITY.md](https://github.com/aliyilmazco/asciiloom/blob/main/SECURITY.md). Everyone taking part is expected to follow the [code of conduct](https://github.com/aliyilmazco/asciiloom/blob/main/CODE_OF_CONDUCT.md).

## License

[MIT](https://github.com/aliyilmazco/asciiloom/blob/main/LICENSE)
