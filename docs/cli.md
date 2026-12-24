# Command line

The npm package and the installed command are both named `asciiloom`. The package contains only the CLI; the browser studio lives in this repository. Node.js 22.12 or a later even-numbered release is required.

```bash
npm install --global asciiloom
asciiloom ./photo.jpg --output ./photo.md
```

Without a permanent installation:

```bash
npx asciiloom ./photo.jpg --output ./photo.md
```

With no `--output`, the result is printed to standard output. `asciiloom --help` lists every option and `asciiloom --version` prints the installed version.

## Options

| Option                      | Meaning                                                                    |
| --------------------------- | -------------------------------------------------------------------------- |
| `-p`, `--preset <name>`     | `readme` (default), `portrait`, `logo`, `ultra`, `unicode`                 |
| `--style <name>`            | One of the [seventeen character styles](how-it-works.md#character-styles)  |
| `-w`, `--width <columns>`   | Output width, 2–400                                                        |
| `--height <rows>`           | Override the calculated row count, 1–400                                   |
| `--aspect <ratio>`          | Character width ÷ height, default `0.5`                                    |
| `--ramp <name\|string>`     | A [named ramp](how-it-works.md#advanced-tone-ramps) or your own characters |
| `--dither <mode>`           | `none`, `atkinson`, `floyd-steinberg`, `bayer`                             |
| `--contrast <number>`       | Contrast multiplier                                                        |
| `--brightness <number>`     | Brightness offset, −1 to 1                                                 |
| `--gamma <number>`          | Gamma correction, 0.1–10                                                   |
| `--detail <number>`         | Local detail enhancement, 0–2 recommended                                  |
| `--background <hex>`        | Color that transparent pixels are blended against, for example `#ffffff`   |
| `--invert`                  | Invert luminance before characters are chosen                              |
| `--edge-glyphs`             | Draw `-`, `\|`, `/`, and `\` on strong edges                               |
| `--edge-threshold <number>` | How strong an edge must be, 0–1                                            |
| `--no-auto-levels`          | Turn off percentile-based auto levels                                      |
| `--keep-trailing-spaces`    | Keep trailing spaces on every line                                         |
| `--oversample <n>`          | Internal resize multiplier, 1–5, default 3                                 |
| `-f`, `--format <format>`   | `markdown` (default), `text`, `svg`, `all`                                 |
| `-o`, `--output <path>`     | Output file; with `all`, the shared base name                              |
| `--collapsible`             | Wrap the Markdown in an open `<details>` block                             |
| `--title <text>`            | SVG title and `<details>` summary                                          |

Options are applied in this order: preset defaults, then `--style`, then explicit flags. `shape` and `braille` reject an explicit `--ramp` or `--edge-glyphs`, because those options describe a different cell model. `structure` accepts `--ramp`; the custom ramp is used wherever no structural stroke is drawn.

## Recipes

Text, Markdown, and SVG in one run:

```bash
asciiloom logo.png --preset logo --format all --output docs/logo-ascii
```

This writes `docs/logo-ascii.txt`, `docs/logo-ascii.md`, and `docs/logo-ascii.svg`.

A detailed portrait:

```bash
asciiloom portrait.webp \
  --preset portrait \
  --width 104 \
  --dither atkinson \
  --detail 0.9 \
  --output portrait.md
```

A high-contrast logo with edge glyphs:

```bash
asciiloom mark.png \
  --preset logo \
  --edge-glyphs \
  --background '#ffffff' \
  --output mark.md
```

A wide SVG for the top of a README:

```bash
asciiloom hero.jpg --preset ultra --format svg --output docs/hero-ascii.svg
```

```markdown
![ASCII rendering of the hero image](./docs/hero-ascii.svg)
```

A preset with a different character style:

```bash
asciiloom photo.jpg --preset portrait --style blocks-fine --output photo.md
asciiloom photo.jpg --preset portrait --style braille --output photo.md
asciiloom logo.png --preset logo --style structure --format all --output docs/logo
```

Your own characters, darkest first:

```bash
asciiloom image.png --ramp '@#*:. ' --output custom.md
```

## Limits

- The supported input formats come from the installed Sharp build.
- Output is at most 400 columns by 400 rows. For an extreme portrait image, crop the source or pass a smaller `--height`.
- Every destination is checked before any pixel is decoded, and each file is written to a sibling file and renamed, so a failed run does not leave a half-written output. When an existing file is replaced on a POSIX system, its permission bits are kept.

## Run it from a source checkout

```bash
npm install
npm run cli -- ./photo.jpg --preset portrait --output ./photo.md
```

Or compile it first:

```bash
npm run build:cli
node ./dist-cli/cli.js ./photo.jpg --preset portrait --output ./photo.md
```
