<p align="center">
  <a href="https://asciiloom.aliyilmaz.co"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/hero-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/hero-light.svg" width="840" alt="Um planeta com anéis: a metade esquerda é uma figura e a metade direita é a mesma figura feita de caracteres ASCII"></picture></a>
</p>

<h1 align="center">AsciiLoom</h1>

<p align="center">
  Transforma imagens em arte ASCII que continua intacta em um README do GitHub.<br>
  No navegador ou na linha de comando. Sua imagem nunca sai do seu computador.
</p>

<p align="center">
  <a href="https://github.com/aliyilmazco/asciiloom/actions/workflows/ci.yml"><img src="https://github.com/aliyilmazco/asciiloom/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://www.npmjs.com/package/asciiloom"><img src="https://img.shields.io/npm/v/asciiloom" alt="Versão no npm"></a>
  <a href="https://nodejs.org/"><img src="https://img.shields.io/node/v/asciiloom" alt="Versões do Node.js compatíveis"></a>
  <a href="../../LICENSE"><img src="https://img.shields.io/npm/l/asciiloom" alt="Licença MIT"></a>
</p>

<p align="center">
  <a href="../../README.md">English</a> ·
  <a href="README.zh-CN.md">简体中文</a> ·
  <a href="README.zh-TW.md">繁體中文</a> ·
  <a href="README.ja.md">日本語</a> ·
  <a href="README.ko.md">한국어</a> ·
  <a href="README.es.md">Español</a> ·
  <b>Português</b> ·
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
  <a href="#quick-start">Início rápido</a> ·
  <a href="#styles">Estilos</a> ·
  <a href="#why-asciiloom">Por que AsciiLoom</a> ·
  <a href="#output-formats">Formatos de saída</a> ·
  <a href="#presets">Predefinições</a> ·
  <a href="#limits">Limites</a> ·
  <a href="#documentation">Documentação</a>
</p>

<br>

Isto não é uma imagem. É texto puro, colado direto da saída do comando logo abaixo:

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

## Início rápido

**No navegador.** Abra **[asciiloom.aliyilmaz.co](https://asciiloom.aliyilmaz.co)**, arraste uma imagem para a página e copie o Markdown. Não há upload, conta nem analytics; a conversão roda na própria aba.

<p align="center">
  <a href="https://asciiloom.aliyilmaz.co"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/studio.png" width="840" alt="Estúdio do AsciiLoom: os controles de conversão à esquerda; a prévia ASCII ao vivo e a saída em Markdown à direita"></a>
</p>

**Na linha de comando.** Node.js 22.12 ou uma versão posterior de número par:

```bash
npx asciiloom photo.jpg --output photo.md
```

Agora o `photo.md` contém um bloco de código que você pode colar em qualquer README. Para instalar o comando de forma permanente, execute `npm install --global asciiloom`.

<a name="styles"></a>

## Estilos

A mesma imagem em sete dos dezessete estilos. Escolha um com `--style <name>` ou pelo menu do estúdio.

<table>
  <tr>
    <td align="center" width="50%"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/planet.svg" width="420" alt="Imagem original: um planeta com anéis e uma pequena lua"><br><sub>A imagem original</sub></td>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/readme-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/readme-light.svg" width="420" alt="O planeta no estilo readme"></picture><br><sub><code>readme</code> · o padrão, ASCII puro</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/shape-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/shape-light.svg" width="420" alt="O planeta no estilo shape"></picture><br><sub><code>shape</code> · maior semelhança, ASCII puro</sub></td>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/detailed-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/detailed-light.svg" width="420" alt="O planeta no estilo detailed"></picture><br><sub><code>detailed</code> · tons suaves, ASCII puro</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/blocks-fine-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/blocks-fine-light.svg" width="420" alt="O planeta no estilo blocks-fine"></picture><br><sub><code>blocks-fine</code> · Unicode</sub></td>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/braille-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/braille-light.svg" width="420" alt="O planeta no estilo braille"></picture><br><sub><code>braille</code> · Unicode, 2×4 pontos por caractere</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/structure-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/structure-light.svg" width="420" alt="O planeta no estilo structure"></picture><br><sub><code>structure</code> · Unicode, segue os contornos</sub></td>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/matrix-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/matrix-light.svg" width="420" alt="O planeta no estilo matrix"></picture><br><sub><code>matrix</code> · zeros e uns</sub></td>
  </tr>
</table>

<details>
<summary><b>Todos os dezessete estilos</b></summary>

<br>

| Estilo         | Caracteres | Indicado para                                       |
| -------------- | ---------- | --------------------------------------------------- |
| `readme`       | ASCII      | Ilustrações de README em geral; é o padrão          |
| `shape`        | ASCII      | Maior semelhança: contornos, diagonais e curvas     |
| `detailed`     | ASCII      | Rostos, texturas e transições suaves                |
| `soft`         | ASCII      | Degradês sutis                                      |
| `minimal`      | ASCII      | Silhuetas marcantes, ícones e desenhos de linha     |
| `calibrated`   | ASCII      | Tons uniformes nas fontes monoespaçadas mais comuns |
| `alphanumeric` | ASCII      | Uma textura de letras, sem pontuação                |
| `classic`      | ASCII      | O conhecido visual de arte ASCII com dez níveis     |
| `jp2a`         | ASCII      | Fotos no estilo do conversor jp2a                   |
| `bubbles`      | ASCII      | Um visual suave, arredondado e pontilhado           |
| `matrix`       | ASCII      | Zeros e uns                                         |
| `silhouette`   | ASCII      | Um estêncil de `#` em dois níveis para logotipos    |
| `blocks`       | Unicode    | Sombreamento compacto e de alto contraste           |
| `blocks-fine`  | Unicode    | Degradês de blocos mais suaves                      |
| `bars`         | Unicode    | Barras verticais com degraus uniformes              |
| `braille`      | Unicode    | O máximo de detalhe por caractere                   |
| `structure`    | Unicode    | Diagramas, cantos e junções                         |

</details>

Os estilos ASCII são a escolha segura em qualquer dispositivo. Os estilos Unicode precisam ser escolhidos explicitamente, porque as formas dependem da fonte monoespaçada de quem lê.

<a name="why-asciiloom"></a>

## Por que AsciiLoom

A maioria dos conversores é feita para o terminal. Um README tem outras regras:

| Em um README                                                              | O que o AsciiLoom faz                                                                       |
| ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| Códigos de cor do terminal aparecem como caracteres ilegíveis             | Gera caracteres puros, ou um SVG com cores fixas                                            |
| Crases no desenho podem fechar o bloco de código                          | Escolhe o delimitador e o deixa mais longo que qualquer sequência igual presente no desenho |
| Os caracteres são mais altos que largos, então as imagens ficam esticadas | Calcula as linhas a partir da imagem e do formato de uma célula de caractere                |
| Com 88 colunas, as fotos viram um borrão irreconhecível                   | Usa luminosidade perceptual, níveis automáticos, detalhe local e pontilhamento              |
| Os leitores usam temas claros e escuros                                   | O texto acompanha o tema; o SVG mantém as próprias cores                                    |

O estúdio e a CLI compartilham o mesmo núcleo de conversão, e cada um gera sempre o mesmo resultado para a mesma imagem e as mesmas configurações.

<a name="output-formats"></a>

## Formatos de saída

| `--format`          | O que você recebe                                            | Use para                                             |
| ------------------- | ------------------------------------------------------------ | ---------------------------------------------------- |
| `markdown` (padrão) | Um bloco de código; `--collapsible` o envolve em `<details>` | Colar em um README                                   |
| `text`              | Os caracteres e nada mais                                    | Arquivos de texto, terminais e comentários em issues |
| `svg`               | Uma imagem com cores fixas e um título acessível             | O mesmo visual em qualquer tema                      |
| `all`               | Os três arquivos acima, lado a lado                          | Comparar antes de escolher                           |

```bash
asciiloom logo.png --preset logo --format all --output docs/logo-ascii
```

<a name="presets"></a>

## Predefinições

Uma predefinição ajusta de uma só vez a largura, os caracteres e o tom. Qualquer opção que você adicionar prevalece sobre ela.

| `--preset`        | Largura | Ideal para                            |
| ----------------- | ------: | ------------------------------------- |
| `readme` (padrão) |      88 | Ilustrações de README em geral        |
| `portrait`        |      96 | Rostos e fotos com textura            |
| `logo`            |      76 | Ícones, logotipos e desenhos de linha |
| `ultra`           |     120 | Layouts largos e SVG                  |
| `unicode`         |      92 | Sombreamento compacto com blocos      |

```bash
asciiloom portrait.webp --preset portrait --width 104 --detail 0.9 --output portrait.md
```

O estúdio também pode salvar no navegador as suas próprias predefinições e exportá-las como JSON.

<a name="limits"></a>

## Limites

- No celular, blocos de código largos rolam para os lados. Em um README, fique entre 70 e 96 colunas.
- As cores não são mantidas, e os detalhes finos da foto se perdem. Um bom recorte e um bom contraste importam mais do que qualquer configuração.
- A saída tem no máximo 400 colunas por 400 linhas. O estúdio aceita imagens de até 32 MiB e 40 megapixels.

<a name="documentation"></a>

## Documentação

Os guias abaixo estão em inglês.

| Página                                       | O que ela contém                                                                    |
| -------------------------------------------- | ----------------------------------------------------------------------------------- |
| [Linha de comando](../cli.md)                | Todas as opções, a ordem em que são aplicadas e mais exemplos                       |
| [Estúdio no navegador](../studio.md)         | Predefinições salvas, limites de entrada e como executá-lo a partir do código-fonte |
| [Como funciona](../how-it-works.md)          | O pipeline de conversão, os estilos, as rampas de tons e os detalhes da saída       |
| [Desenvolvimento](../development.md)         | Arquitetura, testes, CI e implantação                                               |
| [Registro de alterações](../../CHANGELOG.md) | O que mudou em cada versão                                                          |

<a name="contributing"></a>

## Como contribuir

Relatos de bugs e pull requests são bem-vindos; comece pelo [CONTRIBUTING.md](../../CONTRIBUTING.md). Informe problemas de segurança em particular, conforme descrito em [SECURITY.md](../../SECURITY.md). Espera-se que todos os participantes sigam o [código de conduta](../../CODE_OF_CONDUCT.md).

<a name="license"></a>

## Licença

[MIT](../../LICENSE)
