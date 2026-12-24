# How AsciiLoom works

What happens between the image and the characters, what each character style does, and what the three output formats guarantee. For the short version, see the [README](../README.md).

## Why this project exists

Most terminal-oriented ASCII packages optimize for ANSI colors, terminal geometry, or console composition. A GitHub README has different constraints:

- ANSI escape codes do not create portable README visuals.
- The output must remain valid GitHub Flavored Markdown even when the character ramp contains backticks or tildes.
- Monospace character cells are taller than they are wide, so naive image resizing distorts the subject.
- Photos need perceptual luminance, local detail recovery, contrast normalization, and controlled dithering to survive heavy downsampling.
- Plain Markdown follows the viewer's GitHub theme; an SVG option is useful when exact foreground/background rendering matters.

AsciiLoom handles those concerns directly rather than adapting a terminal renderer after the fact.

## Conversion pipeline

The renderer intentionally separates image preparation from glyph mapping so the pure conversion core is easy to test.

1. **Decode and orient:** the browser preflights PNG, JPEG, WebP, and GIF dimensions, decodes an `Image`, captures one stable `ImageBitmap` frame, and prepares it with Canvas; the CLI uses Sharp and applies EXIF orientation.
2. **Correct geometry:** row count is calculated from the source aspect ratio and a configurable character-cell ratio, `0.5` by default.
3. **Oversample:** the source is resized above the final character grid to reduce aliasing before cell averaging.
4. **Composite alpha:** RGBA pixels are blended against the selected background.
5. **Convert to luminance:** sRGB channels are linearized, then combined using perceptual luminance weights.
6. **Average into cells:** tone styles average linear luminance into character cells (Braille preserves a real 2×4 subcell grid), then convert each cell to perceptual lightness (CIE L\*) so ramp levels are spent evenly on visible tones instead of crowding midtones into dark glyphs.
7. **Normalize:** optional low/high percentile auto-levels reduce the impact of isolated extreme pixels.
8. **Recover local detail:** a 3×3 Gaussian blur creates a local reference; high-frequency information is blended back as an unsharp-detail term.
9. **Apply tone controls:** contrast, brightness, gamma, and optional inversion.
10. **Analyze edges:** optional Sobel gradients estimate contour magnitude and orientation; Structural Unicode also derives compatible neighboring stroke connections.
11. **Render glyphs:** tone values map through a ramp, Braille packs eight binary subcells, Shape match compares each cell's 3×4 darkness layout with measured ASCII glyph ink layouts and picks the closest glyph, and Structural Unicode chooses connected straight, diagonal, corner, T, or cross strokes with a tonal fallback. Dithering remains deterministic (Shape match does not dither).
12. **Format safely:** text is emitted directly, wrapped in a collision-safe Markdown fence, or encoded as SVG.

## Character styles

The browser and `--style` CLI option expose seventeen stable styles. Strict ASCII remains the default; Unicode styles are opt-in and their exact appearance depends on the viewer's font. For output that looks most like the source image, use `shape`.

| ID             | Portability  | Renderer model                        | Intended use                                     |
| -------------- | ------------ | ------------------------------------- | ------------------------------------------------ |
| `readme`       | Strict ASCII | 10-level tone ramp                    | Portable general-purpose README artwork          |
| `shape`        | Strict ASCII | 3×4 glyph-shape matching per cell     | Closest likeness: outlines, diagonals, curves    |
| `detailed`     | Strict ASCII | Long tone ramp                        | Faces, textures, and smooth tonal transitions    |
| `soft`         | Strict ASCII | Gentle tone ramp                      | Light gradients and restrained texture           |
| `minimal`      | Strict ASCII | Short tone ramp                       | Bold silhouettes, icons, and line drawings       |
| `calibrated`   | Strict ASCII | 14 measured, font-stable levels       | Most faithful tones across GitHub fonts          |
| `alphanumeric` | Strict ASCII | 10 letter-only levels                 | Clean text-like texture without punctuation      |
| `classic`      | Strict ASCII | Paul Bourke's famous 10-level ramp    | The recognizable "standard" ASCII-art look       |
| `jp2a`         | Strict ASCII | jp2a terminal converter character set | Terminal-style photos with letter texture        |
| `bubbles`      | Strict ASCII | Round `@Oo:.` levels                  | Soft, dotted, playful rendering                  |
| `matrix`       | Strict ASCII | Binary `0` / `1` digits               | "Hacker" / Matrix-style banners                  |
| `silhouette`   | Strict ASCII | Two-level `#` stencil                 | Logos and bold shapes, like classic banners      |
| `blocks`       | Unicode      | Five block-shade levels               | Compact, high-contrast tonal output              |
| `blocks-fine`  | Unicode      | Nine ordered fractional block levels  | Smoother block gradients                         |
| `bars`         | Unicode      | Nine lower-block height levels        | Bar-chart texture with smooth vertical steps     |
| `braille`      | Unicode      | Real 2×4 binary subcells              | Dense detail in a compact character grid         |
| `structure`    | Unicode      | Connectivity-aware contour strokes    | Diagrams, logos, corners, junctions, and crosses |

### Advanced tone ramps

Tone ramps are ordered from darkest/densest to lightest/sparsest. The `calibrated` and `alphanumeric` ramps were derived from measured glyph ink coverage and get strictly lighter at every step in Menlo, SF Mono, and Courier New. `classic`, `jp2a`, `bubbles`, `matrix`, and `silhouette` are popular community sets kept verbatim for their familiar look. The CLI accepts these fourteen named ramps independently of `--style`, except with `shape` and `braille`:

```text
readme        @#%*=+:-.
detailed      @$B%8&WM#*oahkbdpqwmZO0QLCJUYXzcvunxrjft/\|()1{}[]?-_+<>i!lI;:,"^'.
soft          MWN$@#%*=+:-,.
minimal       #*=+:-.
calibrated    BRDPeync>+!:.
alphanumeric  BRDPeynvl
blocks        █▓▒░
blocks-fine   █▉▊▋▌▍▎▏
bars          █▇▆▅▄▃▂▁
classic       @%#*+=-:.
jp2a          MWNXK0Okxdolc:;,'.
bubbles       @Oo:.
matrix        01
silhouette    #
```

The CLI accepts either a built-in name or a custom string:

```bash
asciiloom image.png --ramp '@#*:. ' --output custom.md
```

Use at least two characters. A final space gives bright pixels a true blank value. Custom ramps belong to tone rendering and Structural Unicode fallback rendering; Shape match and Braille packing do not use a ramp.

## Output formats

### Plain ASCII

Use this for text files, terminals, issue comments, or your own Markdown wrapper.

### Paste-ready Markdown

The generator emits a fenced `text` code block. It scans the artwork for consecutive backticks and tildes, chooses the shorter safe delimiter, and makes that fence longer than every matching run in the image.

For very large artwork, enable the collapsible option to generate:

```html
<details open>
  <summary>my-image</summary>

  <!-- safe fenced ASCII block -->
</details>
```

Leading spaces and logical blank rows are preserved. Trailing spaces on each row are removed by default because they add invisible noise to diffs and are unnecessary for right-side padding.

### SVG

SVG keeps a fixed background, foreground color, line spacing, and monospace font stack. The output contains an accessible `<title>`, preserves spaces and logical blank rows, and uses conservative terminal-cell widths for combining marks, CJK, and emoji so wide glyphs are not clipped.

Use SVG when theme-independent rendering matters. Use direct Markdown when copyable text and native GitHub code-block styling matter more.
