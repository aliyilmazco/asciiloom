<p align="center">
  <a href="https://asciiloom.aliyilmaz.co"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/hero-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/hero-light.svg" width="840" alt="Un planeta con anillos: la mitad izquierda es una imagen y la mitad derecha es la misma imagen hecha con caracteres ASCII"></picture></a>
</p>

<h1 align="center">AsciiLoom</h1>

<p align="center">
  Convierte imágenes en arte ASCII que se ve bien en un README de GitHub.<br>
  En el navegador o en la línea de comandos. Tu imagen nunca sale de tu equipo.
</p>

<p align="center">
  <a href="https://github.com/aliyilmazco/asciiloom/actions/workflows/ci.yml"><img src="https://github.com/aliyilmazco/asciiloom/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://www.npmjs.com/package/asciiloom"><img src="https://img.shields.io/npm/v/asciiloom" alt="Versión en npm"></a>
  <a href="https://nodejs.org/"><img src="https://img.shields.io/node/v/asciiloom" alt="Versiones de Node.js compatibles"></a>
  <a href="../../LICENSE"><img src="https://img.shields.io/npm/l/asciiloom" alt="Licencia MIT"></a>
</p>

<p align="center">
  <a href="../../README.md">English</a> ·
  <a href="README.zh-CN.md">简体中文</a> ·
  <a href="README.zh-TW.md">繁體中文</a> ·
  <a href="README.ja.md">日本語</a> ·
  <a href="README.ko.md">한국어</a> ·
  <b>Español</b> ·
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
  <a href="#quick-start">Inicio rápido</a> ·
  <a href="#styles">Estilos</a> ·
  <a href="#why-asciiloom">Por qué AsciiLoom</a> ·
  <a href="#output-formats">Formatos de salida</a> ·
  <a href="#presets">Preajustes</a> ·
  <a href="#limits">Límites</a> ·
  <a href="#documentation">Documentación</a>
</p>

<br>

Esto no es una imagen. Es texto sin formato, pegado tal cual de la salida del comando de abajo:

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

## Inicio rápido

**En el navegador.** Abre **[asciiloom.aliyilmaz.co](https://asciiloom.aliyilmaz.co)**, suelta una imagen y copia el Markdown. No se sube nada, no hace falta cuenta y no hay analítica; la conversión se hace en la propia pestaña.

<p align="center">
  <a href="https://asciiloom.aliyilmaz.co"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/studio.png" width="840" alt="Estudio de AsciiLoom: los controles de conversión a la izquierda; la vista previa ASCII en vivo y la salida Markdown a la derecha"></a>
</p>

**En la línea de comandos.** Node.js 22.12 o una versión posterior con número par:

```bash
npx asciiloom photo.jpg --output photo.md
```

`photo.md` contiene ahora un bloque de código que puedes pegar en cualquier README. Para instalar el comando de forma permanente, ejecuta `npm install --global asciiloom`.

<a name="styles"></a>

## Estilos

La misma imagen en siete de los diecisiete estilos. Elige uno con `--style <name>` o desde el menú del estudio.

<table>
  <tr>
    <td align="center" width="50%"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/planet.svg" width="420" alt="Imagen original: un planeta con anillos y una pequeña luna"><br><sub>La imagen original</sub></td>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/readme-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/readme-light.svg" width="420" alt="El planeta con el estilo readme"></picture><br><sub><code>readme</code> · el predeterminado, ASCII puro</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/shape-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/shape-light.svg" width="420" alt="El planeta con el estilo shape"></picture><br><sub><code>shape</code> · el mayor parecido, ASCII puro</sub></td>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/detailed-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/detailed-light.svg" width="420" alt="El planeta con el estilo detailed"></picture><br><sub><code>detailed</code> · tonos suaves, ASCII puro</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/blocks-fine-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/blocks-fine-light.svg" width="420" alt="El planeta con el estilo blocks-fine"></picture><br><sub><code>blocks-fine</code> · Unicode</sub></td>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/braille-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/braille-light.svg" width="420" alt="El planeta con el estilo braille"></picture><br><sub><code>braille</code> · Unicode, 2×4 puntos por carácter</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/structure-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/structure-light.svg" width="420" alt="El planeta con el estilo structure"></picture><br><sub><code>structure</code> · Unicode, sigue los contornos</sub></td>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/matrix-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/matrix-light.svg" width="420" alt="El planeta con el estilo matrix"></picture><br><sub><code>matrix</code> · ceros y unos</sub></td>
  </tr>
</table>

<details>
<summary><b>Los diecisiete estilos</b></summary>

<br>

| Estilo         | Caracteres | Indicado para                                            |
| -------------- | ---------- | -------------------------------------------------------- |
| `readme`       | ASCII      | Ilustraciones para README en general; el predeterminado  |
| `shape`        | ASCII      | El mayor parecido: contornos, diagonales y curvas        |
| `detailed`     | ASCII      | Rostros, texturas y transiciones suaves                  |
| `soft`         | ASCII      | Degradados sutiles                                       |
| `minimal`      | ASCII      | Siluetas marcadas, iconos y dibujos de líneas            |
| `calibrated`   | ASCII      | Tonos uniformes en las fuentes monoespaciadas habituales |
| `alphanumeric` | ASCII      | Una textura de letras, sin signos de puntuación          |
| `classic`      | ASCII      | El clásico aspecto del arte ASCII de diez niveles        |
| `jp2a`         | ASCII      | Fotos al estilo del conversor jp2a                       |
| `bubbles`      | ASCII      | Un acabado suave, redondeado y punteado                  |
| `matrix`       | ASCII      | Ceros y unos                                             |
| `silhouette`   | ASCII      | Una plantilla de `#` en dos niveles para logotipos       |
| `blocks`       | Unicode    | Sombreado compacto y de alto contraste                   |
| `blocks-fine`  | Unicode    | Degradados de bloques más suaves                         |
| `bars`         | Unicode    | Barras verticales con pasos uniformes                    |
| `braille`      | Unicode    | El máximo detalle por carácter                           |
| `structure`    | Unicode    | Diagramas, esquinas y uniones                            |

</details>

Los estilos ASCII son la opción segura en cualquier dispositivo. Los estilos Unicode hay que elegirlos expresamente, porque sus formas dependen de la fuente monoespaciada del lector.

<a name="why-asciiloom"></a>

## Por qué AsciiLoom

La mayoría de los conversores están pensados para la terminal. Un README tiene otras reglas:

| En un README                                                             | Lo que hace AsciiLoom                                                                        |
| ------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------- |
| Los códigos de color de la terminal aparecen como caracteres ilegibles   | Escribe caracteres sin formato, o un SVG con colores fijos                                   |
| Las comillas invertidas del dibujo pueden cerrar el bloque de código     | Elige el delimitador y lo hace más largo que cualquier secuencia igual que haya en el dibujo |
| Los caracteres son más altos que anchos, así que las imágenes se estiran | Calcula las filas a partir de la imagen y de la forma de una celda de carácter               |
| A 88 columnas, las fotos se convierten en un borrón irreconocible        | Usa luminosidad perceptual, niveles automáticos, detalle local y tramado                     |
| Los lectores usan temas claros y oscuros                                 | El texto sigue el tema; el SVG mantiene sus propios colores                                  |

El estudio y la CLI comparten el mismo núcleo de conversión, y cada uno da siempre el mismo resultado con la misma imagen y los mismos ajustes.

<a name="output-formats"></a>

## Formatos de salida

| `--format`                  | Qué obtienes                                                    | Úsalo para                                            |
| --------------------------- | --------------------------------------------------------------- | ----------------------------------------------------- |
| `markdown` (predeterminado) | Un bloque de código; `--collapsible` lo envuelve en `<details>` | Pegarlo en un README                                  |
| `text`                      | Los caracteres y nada más                                       | Archivos de texto, terminales y comentarios en issues |
| `svg`                       | Una imagen con colores fijos y un título accesible              | El mismo aspecto en todos los temas                   |
| `all`                       | Los tres archivos anteriores, uno junto a otro                  | Comparar antes de elegir                              |

```bash
asciiloom logo.png --preset logo --format all --output docs/logo-ascii
```

<a name="presets"></a>

## Preajustes

Un preajuste define de una vez el ancho, los caracteres y el tono. Cualquier opción que añadas lo sustituye.

| `--preset`                | Ancho | Ideal para                            |
| ------------------------- | ----: | ------------------------------------- |
| `readme` (predeterminado) |    88 | Ilustraciones para README en general  |
| `portrait`                |    96 | Rostros y fotos con textura           |
| `logo`                    |    76 | Iconos, logotipos y dibujos de líneas |
| `ultra`                   |   120 | Composiciones anchas y SVG            |
| `unicode`                 |    92 | Sombreado compacto con bloques        |

```bash
asciiloom portrait.webp --preset portrait --width 104 --detail 0.9 --output portrait.md
```

El estudio también puede guardar tus propios preajustes en el navegador y exportarlos como JSON.

<a name="limits"></a>

## Límites

- En el móvil, los bloques de código anchos se desplazan en horizontal. Para un README, quédate entre 70 y 96 columnas.
- Los colores no se conservan y se pierde el detalle fotográfico fino. Un recorte ajustado y un buen contraste importan más que cualquier ajuste.
- La salida tiene como máximo 400 columnas por 400 filas. El estudio admite imágenes de hasta 32 MiB y 40 megapíxeles.

<a name="documentation"></a>

## Documentación

Las guías siguientes están en inglés.

| Página                                    | Qué contiene                                                                           |
| ----------------------------------------- | -------------------------------------------------------------------------------------- |
| [Línea de comandos](../cli.md)            | Todas las opciones, el orden en que se aplican y más ejemplos                          |
| [Estudio en el navegador](../studio.md)   | Preajustes guardados, límites de entrada y cómo ejecutarlo desde el código fuente      |
| [Cómo funciona](../how-it-works.md)       | El proceso de conversión, los estilos, las rampas de tonos y los detalles de la salida |
| [Desarrollo](../development.md)           | Arquitectura, pruebas, CI y despliegue                                                 |
| [Registro de cambios](../../CHANGELOG.md) | Qué ha cambiado en cada versión                                                        |

<a name="contributing"></a>

## Cómo contribuir

Los informes de errores y las pull requests son bienvenidos; empieza por [CONTRIBUTING.md](../../CONTRIBUTING.md). Comunica los problemas de seguridad en privado, como se describe en [SECURITY.md](../../SECURITY.md). Se espera que todas las personas que participan respeten el [código de conducta](../../CODE_OF_CONDUCT.md).

<a name="license"></a>

## Licencia

[MIT](../../LICENSE)
