<p align="center">
  <a href="https://asciiloom.aliyilmaz.co"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/hero-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/hero-light.svg" width="840" alt="Une planète à anneaux : la moitié gauche est une image, la moitié droite est la même image composée de caractères ASCII"></picture></a>
</p>

<h1 align="center">AsciiLoom</h1>

<p align="center">
  Convertit des images en art ASCII qui reste intact dans un README GitHub.<br>
  Dans le navigateur ou en ligne de commande. Votre image ne quitte jamais votre machine.
</p>

<p align="center">
  <a href="https://github.com/aliyilmazco/asciiloom/actions/workflows/ci.yml"><img src="https://github.com/aliyilmazco/asciiloom/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://www.npmjs.com/package/asciiloom"><img src="https://img.shields.io/npm/v/asciiloom" alt="Version npm"></a>
  <a href="https://nodejs.org/"><img src="https://img.shields.io/node/v/asciiloom" alt="Versions de Node.js prises en charge"></a>
  <a href="../../LICENSE"><img src="https://img.shields.io/npm/l/asciiloom" alt="Licence MIT"></a>
</p>

<p align="center">
  <a href="../../README.md">English</a> ·
  <a href="README.zh-CN.md">简体中文</a> ·
  <a href="README.zh-TW.md">繁體中文</a> ·
  <a href="README.ja.md">日本語</a> ·
  <a href="README.ko.md">한국어</a> ·
  <a href="README.es.md">Español</a> ·
  <a href="README.pt-BR.md">Português</a> ·
  <b>Français</b> ·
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
  <a href="#quick-start">Démarrage rapide</a> ·
  <a href="#styles">Styles</a> ·
  <a href="#why-asciiloom">Pourquoi AsciiLoom</a> ·
  <a href="#output-formats">Formats de sortie</a> ·
  <a href="#presets">Préréglages</a> ·
  <a href="#limits">Limites</a> ·
  <a href="#documentation">Documentation</a>
</p>

<br>

Ceci n’est pas une image. C’est du texte brut, collé tel quel depuis la sortie de la commande ci-dessous :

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

## Démarrage rapide

**Dans le navigateur.** Ouvrez **[asciiloom.aliyilmaz.co](https://asciiloom.aliyilmaz.co)**, déposez une image et copiez le Markdown. Il n’y a ni envoi de fichier, ni compte, ni outil de mesure d’audience ; la conversion s’exécute dans l’onglet.

<p align="center">
  <a href="https://asciiloom.aliyilmaz.co"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/studio.png" width="840" alt="Studio AsciiLoom : les réglages de conversion à gauche, l’aperçu ASCII en direct et la sortie Markdown à droite"></a>
</p>

**En ligne de commande.** Node.js 22.12 ou une version ultérieure de numéro pair :

```bash
npx asciiloom photo.jpg --output photo.md
```

`photo.md` contient maintenant un bloc de code que vous pouvez coller dans n’importe quel README. Pour installer la commande de façon permanente, exécutez `npm install --global asciiloom`.

<a name="styles"></a>

## Styles

La même image dans sept des dix-sept styles. Choisissez-en un avec `--style <name>` ou dans le menu du studio.

<table>
  <tr>
    <td align="center" width="50%"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/planet.svg" width="420" alt="Image source : une planète à anneaux avec une petite lune"><br><sub>L’image source</sub></td>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/readme-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/readme-light.svg" width="420" alt="La planète dans le style readme"></picture><br><sub><code>readme</code> · le style par défaut, ASCII simple</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/shape-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/shape-light.svg" width="420" alt="La planète dans le style shape"></picture><br><sub><code>shape</code> · le plus ressemblant, ASCII simple</sub></td>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/detailed-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/detailed-light.svg" width="420" alt="La planète dans le style detailed"></picture><br><sub><code>detailed</code> · tons nuancés, ASCII simple</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/blocks-fine-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/blocks-fine-light.svg" width="420" alt="La planète dans le style blocks-fine"></picture><br><sub><code>blocks-fine</code> · Unicode</sub></td>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/braille-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/braille-light.svg" width="420" alt="La planète dans le style braille"></picture><br><sub><code>braille</code> · Unicode, 2×4 points par caractère</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/structure-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/structure-light.svg" width="420" alt="La planète dans le style structure"></picture><br><sub><code>structure</code> · Unicode, suit les contours</sub></td>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/matrix-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/matrix-light.svg" width="420" alt="La planète dans le style matrix"></picture><br><sub><code>matrix</code> · des zéros et des uns</sub></td>
  </tr>
</table>

<details>
<summary><b>Les dix-sept styles</b></summary>

<br>

| Style          | Caractères | Adapté à                                                    |
| -------------- | ---------- | ----------------------------------------------------------- |
| `readme`       | ASCII      | Les illustrations de README en général ; style par défaut   |
| `shape`        | ASCII      | La meilleure ressemblance : contours, diagonales, courbes   |
| `detailed`     | ASCII      | Visages, textures, transitions douces                       |
| `soft`         | ASCII      | Dégradés légers                                             |
| `minimal`      | ASCII      | Silhouettes marquées, icônes, dessins au trait              |
| `calibrated`   | ASCII      | Des tons réguliers avec les polices à chasse fixe courantes |
| `alphanumeric` | ASCII      | Une texture de lettres, sans ponctuation                    |
| `classic`      | ASCII      | L’aspect classique de l’art ASCII à dix niveaux             |
| `jp2a`         | ASCII      | Des photos à la manière du convertisseur jp2a               |
| `bubbles`      | ASCII      | Un rendu doux, rond et pointillé                            |
| `matrix`       | ASCII      | Des zéros et des uns                                        |
| `silhouette`   | ASCII      | Un pochoir à deux niveaux en `#` pour les logos             |
| `blocks`       | Unicode    | Un ombrage compact et très contrasté                        |
| `blocks-fine`  | Unicode    | Des dégradés en blocs plus doux                             |
| `bars`         | Unicode    | Des barres verticales à paliers réguliers                   |
| `braille`      | Unicode    | Le plus de détails par caractère                            |
| `structure`    | Unicode    | Diagrammes, angles et jonctions                             |

</details>

Les styles ASCII sont le choix sûr sur n’importe quel appareil. Les styles Unicode doivent être choisis explicitement, car leurs formes dépendent de la police à chasse fixe du lecteur.

<a name="why-asciiloom"></a>

## Pourquoi AsciiLoom

La plupart des convertisseurs sont conçus pour le terminal. Un README obéit à d’autres règles :

| Dans un README                                                                | Ce que fait AsciiLoom                                                                       |
| ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| Les codes couleur du terminal s’affichent sous forme de caractères illisibles | Écrit des caractères simples, ou un SVG aux couleurs fixes                                  |
| Les accents graves du dessin peuvent fermer le bloc de code                   | Choisit le délimiteur et l’allonge au-delà de toute suite identique présente dans le dessin |
| Les caractères sont plus hauts que larges, ce qui étire les images            | Calcule le nombre de lignes d’après l’image et la forme d’une cellule de caractère          |
| Sur 88 colonnes, les photos deviennent une bouillie informe                   | Utilise la luminosité perceptuelle, les niveaux automatiques, le détail local et le tramage |
| Les lecteurs utilisent des thèmes clairs et sombres                           | Le texte suit le thème ; le SVG garde ses propres couleurs                                  |

Le studio et la CLI partagent le même cœur de conversion, et chacun produit à chaque fois le même résultat pour la même image et les mêmes réglages.

<a name="output-formats"></a>

## Formats de sortie

| `--format`              | Ce que vous obtenez                                         | À utiliser pour                                  |
| ----------------------- | ----------------------------------------------------------- | ------------------------------------------------ |
| `markdown` (par défaut) | Un bloc de code ; `--collapsible` le place dans `<details>` | Coller dans un README                            |
| `text`                  | Les caractères, et rien d’autre                             | Fichiers texte, terminaux, commentaires d’issues |
| `svg`                   | Une image aux couleurs fixes avec un titre accessible       | Le même rendu dans tous les thèmes               |
| `all`                   | Les trois fichiers ci-dessus, côte à côte                   | Comparer avant de choisir                        |

```bash
asciiloom logo.png --preset logo --format all --output docs/logo-ascii
```

<a name="presets"></a>

## Préréglages

Un préréglage définit d’un coup la largeur, les caractères et le ton. Toute option que vous ajoutez prend le dessus.

| `--preset`            | Largeur | Idéal pour                             |
| --------------------- | ------: | -------------------------------------- |
| `readme` (par défaut) |      88 | Les illustrations de README en général |
| `portrait`            |      96 | Visages et photos texturées            |
| `logo`                |      76 | Icônes, logos et dessins au trait      |
| `ultra`               |     120 | Mises en page larges et SVG            |
| `unicode`             |      92 | Ombrage compact en blocs               |

```bash
asciiloom portrait.webp --preset portrait --width 104 --detail 0.9 --output portrait.md
```

Le studio peut aussi enregistrer vos propres préréglages dans le navigateur et les exporter en JSON.

<a name="limits"></a>

## Limites

- Sur téléphone, les blocs de code larges défilent horizontalement. Pour un README, restez entre 70 et 96 colonnes.
- Les couleurs ne sont pas conservées et les détails photographiques fins sont perdus. Un cadrage serré et un bon contraste comptent plus que n’importe quel réglage.
- La sortie est limitée à 400 colonnes sur 400 lignes. Le studio accepte des images allant jusqu’à 32 MiB et 40 mégapixels.

<a name="documentation"></a>

## Documentation

Les guides ci-dessous sont en anglais.

| Page                                            | Contenu                                                                             |
| ----------------------------------------------- | ----------------------------------------------------------------------------------- |
| [Ligne de commande](../cli.md)                  | Toutes les options, leur ordre d’application et d’autres exemples                   |
| [Studio dans le navigateur](../studio.md)       | Préréglages enregistrés, limites d’entrée, exécution depuis les sources             |
| [Fonctionnement](../how-it-works.md)            | La chaîne de conversion, les styles, les rampes de tons et les détails de la sortie |
| [Développement](../development.md)              | Architecture, tests, CI et déploiement                                              |
| [Journal des modifications](../../CHANGELOG.md) | Ce qui a changé à chaque version                                                    |

<a name="contributing"></a>

## Contribuer

Les rapports de bugs et les pull requests sont les bienvenus ; commencez par [CONTRIBUTING.md](../../CONTRIBUTING.md). Merci de signaler les problèmes de sécurité en privé, comme indiqué dans [SECURITY.md](../../SECURITY.md). Toute personne participant au projet est tenue de respecter le [code de conduite](../../CODE_OF_CONDUCT.md).

<a name="license"></a>

## Licence

[MIT](../../LICENSE)
