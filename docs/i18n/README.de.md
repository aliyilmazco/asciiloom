<p align="center">
  <a href="https://asciiloom.aliyilmaz.co"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/hero-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/hero-light.svg" width="840" alt="Ein Ringplanet: Die linke Hälfte ist ein Bild, die rechte Hälfte ist dasselbe Bild aus ASCII-Zeichen"></picture></a>
</p>

<h1 align="center">AsciiLoom</h1>

<p align="center">
  Verwandelt Bilder in ASCII-Kunst, die auch in einem GitHub-README sauber bleibt.<br>
  Im Browser oder auf der Kommandozeile. Dein Bild verlässt nie deinen Rechner.
</p>

<p align="center">
  <a href="https://github.com/aliyilmazco/asciiloom/actions/workflows/ci.yml"><img src="https://github.com/aliyilmazco/asciiloom/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://www.npmjs.com/package/asciiloom"><img src="https://img.shields.io/npm/v/asciiloom" alt="npm-Version"></a>
  <a href="https://nodejs.org/"><img src="https://img.shields.io/node/v/asciiloom" alt="Unterstützte Node.js-Versionen"></a>
  <a href="../../LICENSE"><img src="https://img.shields.io/npm/l/asciiloom" alt="MIT-Lizenz"></a>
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
  <b>Deutsch</b> ·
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
  <a href="#quick-start">Schnellstart</a> ·
  <a href="#styles">Stile</a> ·
  <a href="#why-asciiloom">Warum AsciiLoom</a> ·
  <a href="#output-formats">Ausgabeformate</a> ·
  <a href="#presets">Presets</a> ·
  <a href="#limits">Grenzen</a> ·
  <a href="#documentation">Dokumentation</a>
</p>

<br>

Das ist kein Bild. Es ist reiner Text, direkt so eingefügt, wie ihn der Befehl darunter ausgibt:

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

## Schnellstart

**Im Browser.** Öffne **[asciiloom.aliyilmaz.co](https://asciiloom.aliyilmaz.co)**, zieh ein Bild hinein und kopiere das Markdown. Kein Upload, kein Konto, kein Tracking; die Umwandlung läuft direkt im Tab.

<p align="center">
  <a href="https://asciiloom.aliyilmaz.co"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/studio.png" width="840" alt="AsciiLoom-Studio: links die Einstellungen für die Umwandlung, rechts die Live-Vorschau in ASCII und die Markdown-Ausgabe"></a>
</p>

**Auf der Kommandozeile.** Node.js 22.12 oder eine neuere Version mit gerader Versionsnummer:

```bash
npx asciiloom photo.jpg --output photo.md
```

`photo.md` enthält jetzt einen Codeblock, den du in jedes README einfügen kannst. Um den Befehl dauerhaft zu installieren, führe `npm install --global asciiloom` aus.

<a name="styles"></a>

## Stile

Dasselbe Bild in sieben der siebzehn Stile. Wähle einen mit `--style <name>` oder im Menü des Studios.

<table>
  <tr>
    <td align="center" width="50%"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/planet.svg" width="420" alt="Ausgangsbild: ein Ringplanet mit einem kleinen Mond"><br><sub>Das Ausgangsbild</sub></td>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/readme-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/readme-light.svg" width="420" alt="Der Planet im Stil readme"></picture><br><sub><code>readme</code> · der Standard, reines ASCII</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/shape-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/shape-light.svg" width="420" alt="Der Planet im Stil shape"></picture><br><sub><code>shape</code> · größte Ähnlichkeit, reines ASCII</sub></td>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/detailed-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/detailed-light.svg" width="420" alt="Der Planet im Stil detailed"></picture><br><sub><code>detailed</code> · weiche Tonwerte, reines ASCII</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/blocks-fine-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/blocks-fine-light.svg" width="420" alt="Der Planet im Stil blocks-fine"></picture><br><sub><code>blocks-fine</code> · Unicode</sub></td>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/braille-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/braille-light.svg" width="420" alt="Der Planet im Stil braille"></picture><br><sub><code>braille</code> · Unicode, 2×4 Punkte pro Zeichen</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/structure-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/structure-light.svg" width="420" alt="Der Planet im Stil structure"></picture><br><sub><code>structure</code> · Unicode, folgt den Konturen</sub></td>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/matrix-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/matrix-light.svg" width="420" alt="Der Planet im Stil matrix"></picture><br><sub><code>matrix</code> · Nullen und Einsen</sub></td>
  </tr>
</table>

<details>
<summary><b>Alle siebzehn Stile</b></summary>

<br>

| Stil           | Zeichen | Geeignet für                                           |
| -------------- | ------- | ------------------------------------------------------ |
| `readme`       | ASCII   | README-Grafiken allgemein; der Standard                |
| `shape`        | ASCII   | Größte Ähnlichkeit: Umrisse, Diagonalen, Kurven        |
| `detailed`     | ASCII   | Gesichter, Texturen, weiche Übergänge                  |
| `soft`         | ASCII   | Sanfte Verläufe                                        |
| `minimal`      | ASCII   | Kräftige Silhouetten, Icons, Strichzeichnungen         |
| `calibrated`   | ASCII   | Gleichmäßige Tonwerte in gängigen Festbreitenschriften |
| `alphanumeric` | ASCII   | Eine Textur aus Buchstaben, ohne Satzzeichen           |
| `classic`      | ASCII   | Der vertraute ASCII-Art-Look mit zehn Stufen           |
| `jp2a`         | ASCII   | Fotos im Stil des Konverters jp2a                      |
| `bubbles`      | ASCII   | Weiche, runde, gepunktete Darstellung                  |
| `matrix`       | ASCII   | Nullen und Einsen                                      |
| `silhouette`   | ASCII   | Eine zweistufige `#`-Schablone für Logos               |
| `blocks`       | Unicode | Kompakte, kontrastreiche Schattierung                  |
| `blocks-fine`  | Unicode | Weichere Blockverläufe                                 |
| `bars`         | Unicode | Senkrechte Balken in gleichmäßigen Stufen              |
| `braille`      | Unicode | Die meisten Details pro Zeichen                        |
| `structure`    | Unicode | Diagramme, Ecken und Verzweigungen                     |

</details>

ASCII-Stile sind auf jedem Gerät die sichere Wahl. Unicode-Stile musst du ausdrücklich wählen, weil ihre Formen von der Festbreitenschrift der Lesenden abhängen.

<a name="why-asciiloom"></a>

## Warum AsciiLoom

Die meisten Konverter sind für Terminals gemacht. Für ein README gelten andere Regeln:

| In einem README                                              | Was AsciiLoom macht                                                                                |
| ------------------------------------------------------------ | -------------------------------------------------------------------------------------------------- |
| Farbcodes fürs Terminal erscheinen als Zeichensalat          | Schreibt reine Zeichen oder ein SVG mit festen Farben                                              |
| Backticks im Bild können den Codeblock vorzeitig schließen   | Wählt den Codeblock-Begrenzer und macht ihn länger als jede gleichartige Zeichenfolge im Bild      |
| Zeichen sind höher als breit, deshalb werden Bilder verzerrt | Berechnet die Zeilenzahl aus dem Bild und der Form einer Zeichenzelle                              |
| Bei 88 Spalten verschwimmen Fotos zur Unkenntlichkeit        | Nutzt wahrnehmungsbasierte Helligkeit, automatische Tonwertkorrektur, lokale Details und Dithering |
| Gelesen wird mit hellen und dunklen Themes                   | Text folgt dem Theme; SVG behält seine eigenen Farben                                              |

Studio und CLI teilen sich denselben Konvertierungskern, und beide liefern für dasselbe Bild und dieselben Einstellungen jedes Mal dieselbe Ausgabe.

<a name="output-formats"></a>

## Ausgabeformate

| `--format`            | Was du bekommst                                            | Wofür                                        |
| --------------------- | ---------------------------------------------------------- | -------------------------------------------- |
| `markdown` (Standard) | Ein Codeblock; `--collapsible` verpackt ihn in `<details>` | Zum Einfügen in ein README                   |
| `text`                | Nur die Zeichen, sonst nichts                              | Textdateien, Terminals, Kommentare in Issues |
| `svg`                 | Ein Bild mit festen Farben und einem barrierefreien Titel  | Gleiches Aussehen in jedem Theme             |
| `all`                 | Die drei Dateien von oben, nebeneinander                   | Zum Vergleichen vor der Wahl                 |

```bash
asciiloom logo.png --preset logo --format all --output docs/logo-ascii
```

<a name="presets"></a>

## Presets

Ein Preset legt Breite, Zeichen und Tonwerte in einem Schritt fest. Jede Option, die du zusätzlich angibst, überschreibt es.

| `--preset`          | Breite | Ideal für                           |
| ------------------- | -----: | ----------------------------------- |
| `readme` (Standard) |     88 | README-Grafiken allgemein           |
| `portrait`          |     96 | Gesichter und Fotos mit viel Textur |
| `logo`              |     76 | Icons, Logos und Strichzeichnungen  |
| `ultra`             |    120 | Breite Layouts und SVG              |
| `unicode`           |     92 | Kompakte Schattierung mit Blöcken   |

```bash
asciiloom portrait.webp --preset portrait --width 104 --detail 0.9 --output portrait.md
```

Das Studio kann außerdem eigene Presets im Browser speichern und als JSON exportieren.

<a name="limits"></a>

## Grenzen

- Breite Codeblöcke muss man auf dem Smartphone seitlich scrollen. Bleib für ein README zwischen 70 und 96 Spalten.
- Farben bleiben nicht erhalten, und feine fotografische Details gehen verloren. Ein enger Zuschnitt und guter Kontrast zählen mehr als jede Einstellung.
- Die Ausgabe ist höchstens 400 Spalten mal 400 Zeilen groß. Das Studio akzeptiert Bilder bis 32 MiB und 40 Megapixel.

<a name="documentation"></a>

## Dokumentation

Die folgenden Anleitungen sind auf Englisch.

| Seite                                    | Inhalt                                                                  |
| ---------------------------------------- | ----------------------------------------------------------------------- |
| [Kommandozeile](../cli.md)               | Alle Optionen, die Reihenfolge ihrer Anwendung und weitere Rezepte      |
| [Studio im Browser](../studio.md)        | Gespeicherte Presets, Grenzen für Eingaben, Ausführen aus dem Quellcode |
| [Funktionsweise](../how-it-works.md)     | Die Konvertierungspipeline, Stile, Tonwertrampen, Details zur Ausgabe   |
| [Entwicklung](../development.md)         | Architektur, Tests, CI und Deployment                                   |
| [Änderungsprotokoll](../../CHANGELOG.md) | Was sich in jeder Version geändert hat                                  |

<a name="contributing"></a>

## Mitwirken

Fehlerberichte und Pull Requests sind willkommen; lies zuerst [CONTRIBUTING.md](../../CONTRIBUTING.md). Bitte melde Sicherheitsprobleme vertraulich, wie in [SECURITY.md](../../SECURITY.md) beschrieben. Von allen Beteiligten wird erwartet, dass sie den [Verhaltenskodex](../../CODE_OF_CONDUCT.md) einhalten.

<a name="license"></a>

## Lizenz

[MIT](../../LICENSE)
