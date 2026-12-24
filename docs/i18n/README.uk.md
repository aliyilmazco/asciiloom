<p align="center">
  <a href="https://asciiloom.aliyilmaz.co"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/hero-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/hero-light.svg" width="840" alt="Планета з кільцями: ліва половина — картинка, права — та сама картинка з ASCII-символів"></picture></a>
</p>

<h1 align="center">AsciiLoom</h1>

<p align="center">
  Перетворює зображення на ASCII-арт, який не розсипається в README на GitHub.<br>
  У браузері або в командному рядку. Ваше зображення не залишає ваш комп’ютер.
</p>

<p align="center">
  <a href="https://github.com/aliyilmazco/asciiloom/actions/workflows/ci.yml"><img src="https://github.com/aliyilmazco/asciiloom/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://www.npmjs.com/package/asciiloom"><img src="https://img.shields.io/npm/v/asciiloom" alt="Версія в npm"></a>
  <a href="https://nodejs.org/"><img src="https://img.shields.io/node/v/asciiloom" alt="Підтримувані версії Node.js"></a>
  <a href="../../LICENSE"><img src="https://img.shields.io/npm/l/asciiloom" alt="Ліцензія MIT"></a>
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
  <a href="README.it.md">Italiano</a> ·
  <a href="README.ru.md">Русский</a> ·
  <b>Українська</b> ·
  <a href="README.pl.md">Polski</a> ·
  <a href="README.tr.md">Türkçe</a> ·
  <a href="README.ar.md">العربية</a> ·
  <a href="README.hi.md">हिन्दी</a> ·
  <a href="README.id.md">Bahasa Indonesia</a> ·
  <a href="README.vi.md">Tiếng Việt</a>
</p>

<p align="center">
  <a href="#quick-start">Швидкий старт</a> ·
  <a href="#styles">Стилі</a> ·
  <a href="#why-asciiloom">Чому AsciiLoom</a> ·
  <a href="#output-formats">Формати виведення</a> ·
  <a href="#presets">Пресети</a> ·
  <a href="#limits">Обмеження</a> ·
  <a href="#documentation">Документація</a>
</p>

<br>

Це не зображення. Це звичайний текст, вставлений прямо з результату команди під ним:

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

## Швидкий старт

**У браузері.** Відкрийте **[asciiloom.aliyilmaz.co](https://asciiloom.aliyilmaz.co)**, перетягніть зображення й скопіюйте Markdown. Нічого не завантажується на сервер, немає ні облікового запису, ні аналітики: перетворення відбувається просто у вкладці.

<p align="center">
  <a href="https://asciiloom.aliyilmaz.co"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/studio.png" width="840" alt="Студія AsciiLoom: ліворуч налаштування перетворення, праворуч живий попередній перегляд ASCII та результат у Markdown"></a>
</p>

**У командному рядку.** Потрібен Node.js 22.12 або новіший випуск із парним номером:

```bash
npx asciiloom photo.jpg --output photo.md
```

Тепер у `photo.md` є блок коду, який можна вставити в будь-який README. Щоб установити команду назовсім, виконайте `npm install --global asciiloom`.

<a name="styles"></a>

## Стилі

Те саме зображення в семи з сімнадцяти стилів. Стиль обирають через `--style <name>` або в меню студії.

<table>
  <tr>
    <td align="center" width="50%"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/planet.svg" width="420" alt="Вихідне зображення: планета з кільцями та маленьким супутником"><br><sub>Вихідне зображення</sub></td>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/readme-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/readme-light.svg" width="420" alt="Планета в стилі readme"></picture><br><sub><code>readme</code> · типовий, чистий ASCII</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/shape-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/shape-light.svg" width="420" alt="Планета в стилі shape"></picture><br><sub><code>shape</code> · найбільша схожість, чистий ASCII</sub></td>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/detailed-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/detailed-light.svg" width="420" alt="Планета в стилі detailed"></picture><br><sub><code>detailed</code> · плавні тони, чистий ASCII</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/blocks-fine-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/blocks-fine-light.svg" width="420" alt="Планета в стилі blocks-fine"></picture><br><sub><code>blocks-fine</code> · Unicode</sub></td>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/braille-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/braille-light.svg" width="420" alt="Планета в стилі braille"></picture><br><sub><code>braille</code> · Unicode, 2×4 крапки на символ</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/structure-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/structure-light.svg" width="420" alt="Планета в стилі structure"></picture><br><sub><code>structure</code> · Unicode, повторює контури</sub></td>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/matrix-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/matrix-light.svg" width="420" alt="Планета в стилі matrix"></picture><br><sub><code>matrix</code> · нулі та одиниці</sub></td>
  </tr>
</table>

<details>
<summary><b>Усі сімнадцять стилів</b></summary>

<br>

| Стиль          | Символи | Для чого підходить                            |
| -------------- | ------- | --------------------------------------------- |
| `readme`       | ASCII   | Будь-які ілюстрації для README; типовий стиль |
| `shape`        | ASCII   | Найбільша схожість: обриси, діагоналі, криві  |
| `detailed`     | ASCII   | Обличчя, текстури, плавні переходи            |
| `soft`         | ASCII   | Плавні градієнти                              |
| `minimal`      | ASCII   | Виразні силуети, піктограми, штрихові малюнки |
| `calibrated`   | ASCII   | Рівні тони в поширених моноширинних шрифтах   |
| `alphanumeric` | ASCII   | Фактура з літер, без розділових знаків        |
| `classic`      | ASCII   | Звичний ASCII-арт із десяти градацій          |
| `jp2a`         | ASCII   | Фотографії в дусі конвертера jp2a             |
| `bubbles`      | ASCII   | М’яке, округле відтворення крапками           |
| `matrix`       | ASCII   | Нулі та одиниці                               |
| `silhouette`   | ASCII   | Дворівневий трафарет із `#` для логотипів     |
| `blocks`       | Unicode | Компактне контрастне штрихування              |
| `blocks-fine`  | Unicode | Плавніші блокові градієнти                    |
| `bars`         | Unicode | Вертикальні смуги з рівними сходинками        |
| `braille`      | Unicode | Найбільше деталей на один символ              |
| `structure`    | Unicode | Діаграми, кути та перетини                    |

</details>

ASCII-стилі надійні на будь-якому пристрої. Unicode-стилі треба вмикати окремо, бо їхній вигляд залежить від моноширинного шрифту читача.

<a name="why-asciiloom"></a>

## Чому AsciiLoom

Більшість конвертерів створено для термінала. У README діють інші правила:

| У README                                                      | Що робить AsciiLoom                                                                             |
| ------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| Кольорові коди термінала перетворюються на сміття             | Виводить звичайні символи або SVG з фіксованими кольорами                                       |
| Зворотні апострофи в малюнку можуть закрити блок коду         | Добирає обмежувач блоку коду й робить його довшим за будь-яку таку саму послідовність у малюнку |
| Висота символів більша за ширину, тому зображення витягується | Обчислює кількість рядків за зображенням і формою знакомісця                                    |
| За ширини 88 колонок фотографії перетворюються на кашу        | Використовує перцептивну світлоту, авторівні, локальну деталізацію та дизеринг                  |
| У читачів буває світла й темна тема                           | Текст підлаштовується під тему; SVG зберігає власні кольори                                     |

Студія та CLI мають спільне ядро перетворення, і для того самого зображення з тими самими налаштуваннями кожна з них щоразу дає однаковий результат.

<a name="output-formats"></a>

## Формати виведення

| `--format`          | Що ви отримаєте                                        | Для чого                                      |
| ------------------- | ------------------------------------------------------ | --------------------------------------------- |
| `markdown` (типово) | Блок коду; `--collapsible` обгортає його в `<details>` | Вставлення в README                           |
| `text`              | Самі символи й нічого більше                           | Текстові файли, термінали, коментарі до issue |
| `svg`               | Зображення з фіксованими кольорами та доступною назвою | Однаковий вигляд у будь-якій темі             |
| `all`               | Усі три файли вище, поруч                              | Порівняти перед вибором                       |

```bash
asciiloom logo.png --preset logo --format all --output docs/logo-ascii
```

<a name="presets"></a>

## Пресети

Пресет одразу задає ширину, символи й тон. Будь-який доданий прапорець має перевагу над ним.

| `--preset`        | Ширина | Найкраще для                             |
| ----------------- | -----: | ---------------------------------------- |
| `readme` (типово) |     88 | Будь-які ілюстрації для README           |
| `portrait`        |     96 | Обличчя та фотографії з текстурами       |
| `logo`            |     76 | Піктограми, логотипи та штрихові малюнки |
| `ultra`           |    120 | Широкі композиції та SVG                 |
| `unicode`         |     92 | Компактне блокове штрихування            |

```bash
asciiloom portrait.webp --preset portrait --width 104 --detail 0.9 --output portrait.md
```

Студія також може зберігати ваші власні пресети в браузері й експортувати їх у JSON.

<a name="limits"></a>

## Обмеження

- На телефонах широкі блоки коду прокручуються вбік. Для README тримайтеся в межах 70–96 колонок.
- Кольори не зберігаються, а дрібні фотографічні деталі губляться. Щільне кадрування та добрий контраст важливіші за будь-які налаштування.
- Результат — щонайбільше 400 колонок на 400 рядків. Студія приймає зображення розміром до 32 MiB і 40 мегапікселів.

<a name="documentation"></a>

## Документація

Наведені нижче посібники написані англійською.

| Сторінка                           | Що в ній                                                             |
| ---------------------------------- | -------------------------------------------------------------------- |
| [Командний рядок](../cli.md)       | Усі параметри, порядок їх застосування та інші приклади              |
| [Студія в браузері](../studio.md)  | Збережені пресети, обмеження вхідних даних, запуск із вихідного коду |
| [Як це працює](../how-it-works.md) | Конвеєр перетворення, стилі, тонові шкали, особливості виведення     |
| [Розробка](../development.md)      | Архітектура, тести, CI та розгортання                                |
| [Журнал змін](../../CHANGELOG.md)  | Що змінилося в кожному випуску                                       |

<a name="contributing"></a>

## Участь у розробці

Повідомлення про помилки та pull request'и вітаються; почніть із [CONTRIBUTING.md](../../CONTRIBUTING.md). Про проблеми безпеки, будь ласка, повідомляйте приватно, як описано в [SECURITY.md](../../SECURITY.md). Від усіх учасників очікують дотримання [кодексу поведінки](../../CODE_OF_CONDUCT.md).

<a name="license"></a>

## Ліцензія

[MIT](../../LICENSE)
