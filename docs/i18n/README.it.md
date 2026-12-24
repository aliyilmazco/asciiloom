<p align="center">
  <a href="https://asciiloom.aliyilmaz.co"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/hero-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/hero-light.svg" width="840" alt="Un pianeta con gli anelli: la metà sinistra è un’immagine, la metà destra è la stessa immagine fatta di caratteri ASCII"></picture></a>
</p>

<h1 align="center">AsciiLoom</h1>

<p align="center">
  Trasforma le immagini in ASCII art che resta intatta in un README di GitHub.<br>
  Nel browser o da riga di comando. La tua immagine non lascia mai il tuo computer.
</p>

<p align="center">
  <a href="https://github.com/aliyilmazco/asciiloom/actions/workflows/ci.yml"><img src="https://github.com/aliyilmazco/asciiloom/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://www.npmjs.com/package/asciiloom"><img src="https://img.shields.io/npm/v/asciiloom" alt="Versione npm"></a>
  <a href="https://nodejs.org/"><img src="https://img.shields.io/node/v/asciiloom" alt="Versioni di Node.js supportate"></a>
  <a href="../../LICENSE"><img src="https://img.shields.io/npm/l/asciiloom" alt="Licenza MIT"></a>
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
  <b>Italiano</b> ·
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
  <a href="#quick-start">Avvio rapido</a> ·
  <a href="#styles">Stili</a> ·
  <a href="#why-asciiloom">Perché AsciiLoom</a> ·
  <a href="#output-formats">Formati di output</a> ·
  <a href="#presets">Preset</a> ·
  <a href="#limits">Limiti</a> ·
  <a href="#documentation">Documentazione</a>
</p>

<br>

Questa non è un’immagine. È testo semplice, incollato direttamente dall’output del comando qui sotto:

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

## Avvio rapido

**Nel browser.** Apri **[asciiloom.aliyilmaz.co](https://asciiloom.aliyilmaz.co)**, trascina un’immagine e copia il Markdown. Nessun caricamento, nessun account e nessun tracciamento; la conversione avviene nella scheda.

<p align="center">
  <a href="https://asciiloom.aliyilmaz.co"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/studio.png" width="840" alt="Lo studio di AsciiLoom: i controlli di conversione a sinistra, l’anteprima ASCII in tempo reale e l’output Markdown a destra"></a>
</p>

**Da riga di comando.** Node.js 22.12 o una versione successiva con numero pari:

```bash
npx asciiloom photo.jpg --output photo.md
```

Ora `photo.md` contiene un blocco di codice che puoi incollare in qualsiasi README. Per installare il comando in modo permanente, esegui `npm install --global asciiloom`.

<a name="styles"></a>

## Stili

La stessa immagine in sette dei diciassette stili. Scegline uno con `--style <name>` o dal menu dello studio.

<table>
  <tr>
    <td align="center" width="50%"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/planet.svg" width="420" alt="Immagine di partenza: un pianeta con gli anelli e una piccola luna"><br><sub>L’immagine di partenza</sub></td>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/readme-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/readme-light.svg" width="420" alt="Il pianeta nello stile readme"></picture><br><sub><code>readme</code> · lo stile predefinito, ASCII puro</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/shape-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/shape-light.svg" width="420" alt="Il pianeta nello stile shape"></picture><br><sub><code>shape</code> · massima somiglianza, ASCII puro</sub></td>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/detailed-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/detailed-light.svg" width="420" alt="Il pianeta nello stile detailed"></picture><br><sub><code>detailed</code> · toni sfumati, ASCII puro</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/blocks-fine-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/blocks-fine-light.svg" width="420" alt="Il pianeta nello stile blocks-fine"></picture><br><sub><code>blocks-fine</code> · Unicode</sub></td>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/braille-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/braille-light.svg" width="420" alt="Il pianeta nello stile braille"></picture><br><sub><code>braille</code> · Unicode, 2×4 punti per carattere</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/structure-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/structure-light.svg" width="420" alt="Il pianeta nello stile structure"></picture><br><sub><code>structure</code> · Unicode, segue i contorni</sub></td>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/matrix-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/matrix-light.svg" width="420" alt="Il pianeta nello stile matrix"></picture><br><sub><code>matrix</code> · zeri e uno</sub></td>
  </tr>
</table>

<details>
<summary><b>Tutti i diciassette stili</b></summary>

<br>

| Stile          | Caratteri | Adatto a                                                   |
| -------------- | --------- | ---------------------------------------------------------- |
| `readme`       | ASCII     | Illustrazioni per README in genere; è lo stile predefinito |
| `shape`        | ASCII     | Massima somiglianza: contorni, diagonali, curve            |
| `detailed`     | ASCII     | Volti, texture, passaggi sfumati                           |
| `soft`         | ASCII     | Gradienti leggeri                                          |
| `minimal`      | ASCII     | Sagome nette, icone, disegni al tratto                     |
| `calibrated`   | ASCII     | Toni uniformi con i più comuni font monospaziati           |
| `alphanumeric` | ASCII     | Una trama di lettere, senza punteggiatura                  |
| `classic`      | ASCII     | Il classico stile ASCII art a dieci livelli                |
| `jp2a`         | ASCII     | Foto nello stile del convertitore jp2a                     |
| `bubbles`      | ASCII     | Una resa morbida, tonda e puntinata                        |
| `matrix`       | ASCII     | Zeri e uno                                                 |
| `silhouette`   | ASCII     | Uno stencil di `#` a due livelli per i loghi               |
| `blocks`       | Unicode   | Ombreggiatura compatta e ad alto contrasto                 |
| `blocks-fine`  | Unicode   | Gradienti a blocchi più morbidi                            |
| `bars`         | Unicode   | Barre verticali con gradini regolari                       |
| `braille`      | Unicode   | Il massimo dettaglio per carattere                         |
| `structure`    | Unicode   | Diagrammi, angoli e giunzioni                              |

</details>

Gli stili ASCII sono la scelta sicura su qualsiasi dispositivo. Gli stili Unicode vanno scelti esplicitamente, perché le loro forme dipendono dal font monospaziato di chi legge.

<a name="why-asciiloom"></a>

## Perché AsciiLoom

La maggior parte dei convertitori è pensata per il terminale. Un README ha regole diverse:

| In un README                                                                 | Cosa fa AsciiLoom                                                                                |
| ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| I codici colore del terminale compaiono come caratteri illeggibili           | Scrive caratteri semplici, oppure un SVG con colori fissi                                        |
| Gli apici inversi nel disegno possono chiudere il blocco di codice           | Sceglie il delimitatore e lo rende più lungo di qualsiasi sequenza identica presente nel disegno |
| I caratteri sono più alti che larghi, quindi le immagini risultano allungate | Calcola le righe in base all’immagine e alla forma di una cella di carattere                     |
| A 88 colonne le foto diventano una macchia irriconoscibile                   | Usa la luminosità percettiva, i livelli automatici, il dettaglio locale e il dithering           |
| Chi legge usa temi chiari e scuri                                            | Il testo segue il tema; l’SVG mantiene i propri colori                                           |

Lo studio e la CLI condividono lo stesso motore di conversione, e ciascuno produce ogni volta lo stesso risultato a parità di immagine e impostazioni.

<a name="output-formats"></a>

## Formati di output

| `--format`               | Cosa ottieni                                                     | Usalo per                                     |
| ------------------------ | ---------------------------------------------------------------- | --------------------------------------------- |
| `markdown` (predefinito) | Un blocco di codice; `--collapsible` lo racchiude in `<details>` | Incollare in un README                        |
| `text`                   | I caratteri e nient’altro                                        | File di testo, terminali, commenti alle issue |
| `svg`                    | Un’immagine con colori fissi e un titolo accessibile             | Lo stesso aspetto con qualsiasi tema          |
| `all`                    | I tre file qui sopra, uno accanto all’altro                      | Confrontare prima di scegliere                |

```bash
asciiloom logo.png --preset logo --format all --output docs/logo-ascii
```

<a name="presets"></a>

## Preset

Un preset imposta in un colpo solo larghezza, caratteri e tono. Qualsiasi opzione aggiunta ha la precedenza.

| `--preset`             | Larghezza | Ideale per                         |
| ---------------------- | --------: | ---------------------------------- |
| `readme` (predefinito) |        88 | Illustrazioni per README in genere |
| `portrait`             |        96 | Volti e foto ricche di texture     |
| `logo`                 |        76 | Icone, loghi e disegni al tratto   |
| `ultra`                |       120 | Layout ampi e SVG                  |
| `unicode`              |        92 | Ombreggiatura compatta a blocchi   |

```bash
asciiloom portrait.webp --preset portrait --width 104 --detail 0.9 --output portrait.md
```

Lo studio può anche salvare i tuoi preset nel browser ed esportarli in JSON.

<a name="limits"></a>

## Limiti

- Sui telefoni i blocchi di codice larghi scorrono in orizzontale. Per un README, resta tra 70 e 96 colonne.
- I colori non vengono conservati e i dettagli fotografici fini si perdono. Un ritaglio stretto e un buon contrasto contano più di qualsiasi impostazione.
- L’output è al massimo di 400 colonne per 400 righe. Lo studio accetta immagini fino a 32 MiB e 40 megapixel.

<a name="documentation"></a>

## Documentazione

Le guide qui sotto sono in inglese.

| Pagina                                         | Cosa contiene                                                                  |
| ---------------------------------------------- | ------------------------------------------------------------------------------ |
| [Riga di comando](../cli.md)                   | Tutte le opzioni, l’ordine in cui vengono applicate e altri esempi             |
| [Studio nel browser](../studio.md)             | Preset salvati, limiti di input, esecuzione dal codice sorgente                |
| [Come funziona](../how-it-works.md)            | La pipeline di conversione, gli stili, le rampe tonali, i dettagli dell’output |
| [Sviluppo](../development.md)                  | Architettura, test, CI e distribuzione                                         |
| [Registro delle modifiche](../../CHANGELOG.md) | Cosa è cambiato in ogni versione                                               |

<a name="contributing"></a>

## Contribuire

Segnalazioni di bug e pull request sono benvenute; parti da [CONTRIBUTING.md](../../CONTRIBUTING.md). Segnala i problemi di sicurezza in privato, come descritto in [SECURITY.md](../../SECURITY.md). Chiunque partecipi è tenuto a rispettare il [codice di condotta](../../CODE_OF_CONDUCT.md).

<a name="license"></a>

## Licenza

[MIT](../../LICENSE)
