<p align="center">
  <a href="https://asciiloom.aliyilmaz.co"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/hero-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/hero-light.svg" width="840" alt="Планета с кольцами: левая половина — картинка, правая — та же картинка из ASCII-символов"></picture></a>
</p>

<h1 align="center">AsciiLoom</h1>

<p align="center">
  Превращает изображения в ASCII-арт, который не разваливается в README на GitHub.<br>
  В браузере или в командной строке. Ваше изображение не покидает ваш компьютер.
</p>

<p align="center">
  <a href="https://github.com/aliyilmazco/asciiloom/actions/workflows/ci.yml"><img src="https://github.com/aliyilmazco/asciiloom/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://www.npmjs.com/package/asciiloom"><img src="https://img.shields.io/npm/v/asciiloom" alt="Версия в npm"></a>
  <a href="https://nodejs.org/"><img src="https://img.shields.io/node/v/asciiloom" alt="Поддерживаемые версии Node.js"></a>
  <a href="../../LICENSE"><img src="https://img.shields.io/npm/l/asciiloom" alt="Лицензия MIT"></a>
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
  <b>Русский</b> ·
  <a href="README.uk.md">Українська</a> ·
  <a href="README.pl.md">Polski</a> ·
  <a href="README.tr.md">Türkçe</a> ·
  <a href="README.ar.md">العربية</a> ·
  <a href="README.hi.md">हिन्दी</a> ·
  <a href="README.id.md">Bahasa Indonesia</a> ·
  <a href="README.vi.md">Tiếng Việt</a>
</p>

<p align="center">
  <a href="#quick-start">Быстрый старт</a> ·
  <a href="#styles">Стили</a> ·
  <a href="#why-asciiloom">Почему AsciiLoom</a> ·
  <a href="#output-formats">Форматы вывода</a> ·
  <a href="#presets">Пресеты</a> ·
  <a href="#limits">Ограничения</a> ·
  <a href="#documentation">Документация</a>
</p>

<br>

Это не картинка. Это обычный текст, вставленный прямо из вывода команды под ним:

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

## Быстрый старт

**В браузере.** Откройте **[asciiloom.aliyilmaz.co](https://asciiloom.aliyilmaz.co)**, перетащите изображение и скопируйте Markdown. Ничего не загружается на сервер, нет ни учётной записи, ни аналитики: преобразование выполняется прямо во вкладке.

<p align="center">
  <a href="https://asciiloom.aliyilmaz.co"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/studio.png" width="840" alt="Студия AsciiLoom: слева настройки преобразования, справа живой предпросмотр ASCII и вывод в Markdown"></a>
</p>

**В командной строке.** Нужен Node.js 22.12 или более новый релиз с чётным номером:

```bash
npx asciiloom photo.jpg --output photo.md
```

Теперь в `photo.md` лежит блок кода, который можно вставить в любой README. Чтобы установить команду насовсем, выполните `npm install --global asciiloom`.

<a name="styles"></a>

## Стили

Одно и то же изображение в семи стилях из семнадцати. Стиль выбирается через `--style <name>` или в меню студии.

<table>
  <tr>
    <td align="center" width="50%"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/planet.svg" width="420" alt="Исходное изображение: планета с кольцами и маленькой луной"><br><sub>Исходное изображение</sub></td>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/readme-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/readme-light.svg" width="420" alt="Планета в стиле readme"></picture><br><sub><code>readme</code> · по умолчанию, чистый ASCII</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/shape-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/shape-light.svg" width="420" alt="Планета в стиле shape"></picture><br><sub><code>shape</code> · наибольшее сходство, чистый ASCII</sub></td>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/detailed-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/detailed-light.svg" width="420" alt="Планета в стиле detailed"></picture><br><sub><code>detailed</code> · плавные тона, чистый ASCII</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/blocks-fine-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/blocks-fine-light.svg" width="420" alt="Планета в стиле blocks-fine"></picture><br><sub><code>blocks-fine</code> · Unicode</sub></td>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/braille-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/braille-light.svg" width="420" alt="Планета в стиле braille"></picture><br><sub><code>braille</code> · Unicode, 2×4 точки на символ</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/structure-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/structure-light.svg" width="420" alt="Планета в стиле structure"></picture><br><sub><code>structure</code> · Unicode, повторяет контуры</sub></td>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/matrix-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/matrix-light.svg" width="420" alt="Планета в стиле matrix"></picture><br><sub><code>matrix</code> · нули и единицы</sub></td>
  </tr>
</table>

<details>
<summary><b>Все семнадцать стилей</b></summary>

<br>

| Стиль          | Символы | Для чего подходит                                   |
| -------------- | ------- | --------------------------------------------------- |
| `readme`       | ASCII   | Любые иллюстрации для README; стиль по умолчанию    |
| `shape`        | ASCII   | Наибольшее сходство: очертания, диагонали, кривые   |
| `detailed`     | ASCII   | Лица, текстуры, плавные переходы                    |
| `soft`         | ASCII   | Плавные градиенты                                   |
| `minimal`      | ASCII   | Чёткие силуэты, значки, штриховые рисунки           |
| `calibrated`   | ASCII   | Ровные тона в распространённых моноширинных шрифтах |
| `alphanumeric` | ASCII   | Фактура из букв, без знаков препинания              |
| `classic`      | ASCII   | Привычный ASCII-арт из десяти градаций              |
| `jp2a`         | ASCII   | Фотографии в духе конвертера jp2a                   |
| `bubbles`      | ASCII   | Мягкая, округлая отрисовка точками                  |
| `matrix`       | ASCII   | Нули и единицы                                      |
| `silhouette`   | ASCII   | Двухуровневый трафарет из `#` для логотипов         |
| `blocks`       | Unicode | Компактная контрастная штриховка                    |
| `blocks-fine`  | Unicode | Более плавные блочные градиенты                     |
| `bars`         | Unicode | Вертикальные полосы с равными ступенями             |
| `braille`      | Unicode | Максимум деталей на символ                          |
| `structure`    | Unicode | Схемы, углы и пересечения                           |

</details>

ASCII-стили надёжны на любом устройстве. Unicode-стили нужно включать явно: их вид зависит от моноширинного шрифта у читателя.

<a name="why-asciiloom"></a>

## Почему AsciiLoom

Большинство конвертеров рассчитаны на терминал. В README действуют другие правила:

| В README                                                     | Что делает AsciiLoom                                                                               |
| ------------------------------------------------------------ | -------------------------------------------------------------------------------------------------- |
| Цветовые коды терминала превращаются в мусор                 | Выводит обычные символы или SVG с фиксированными цветами                                           |
| Обратные апострофы в рисунке могут закрыть блок кода         | Подбирает ограничитель блока кода и делает его длиннее любой такой же последовательности в рисунке |
| Высота символов больше ширины, поэтому картинка вытягивается | Вычисляет число строк по изображению и форме знакоместа                                            |
| На ширине в 88 колонок фотографии превращаются в кашу        | Использует перцептивную светлоту, автоуровни, локальную детализацию и дизеринг                     |
| У читателей бывает светлая и тёмная тема                     | Текст подстраивается под тему; SVG сохраняет свои цвета                                            |

У студии и CLI общее ядро преобразования, и при одном и том же изображении и настройках каждая из них всегда выдаёт один и тот же результат.

<a name="output-formats"></a>

## Форматы вывода

| `--format`                | Что вы получите                                             | Для чего                                        |
| ------------------------- | ----------------------------------------------------------- | ----------------------------------------------- |
| `markdown` (по умолчанию) | Блок кода; `--collapsible` оборачивает его в `<details>`    | Вставка в README                                |
| `text`                    | Только символы, ничего лишнего                              | Текстовые файлы, терминалы, комментарии к issue |
| `svg`                     | Изображение с фиксированными цветами и доступным заголовком | Одинаковый вид в любой теме                     |
| `all`                     | Все три файла выше, рядом друг с другом                     | Сравнить перед выбором                          |

```bash
asciiloom logo.png --preset logo --format all --output docs/logo-ascii
```

<a name="presets"></a>

## Пресеты

Пресет разом задаёт ширину, символы и тон. Любой добавленный флаг имеет приоритет над ним.

| `--preset`              | Ширина | Лучше всего для                      |
| ----------------------- | -----: | ------------------------------------ |
| `readme` (по умолчанию) |     88 | Любые иллюстрации для README         |
| `portrait`              |     96 | Лица и фотографии с текстурами       |
| `logo`                  |     76 | Значки, логотипы и штриховые рисунки |
| `ultra`                 |    120 | Широкие композиции и SVG             |
| `unicode`               |     92 | Компактная блочная штриховка         |

```bash
asciiloom portrait.webp --preset portrait --width 104 --detail 0.9 --output portrait.md
```

Студия также умеет сохранять ваши пресеты в браузере и экспортировать их в JSON.

<a name="limits"></a>

## Ограничения

- На телефонах широкие блоки кода прокручиваются вбок. Для README держитесь в пределах 70–96 колонок.
- Цвета не сохраняются, мелкие фотографические детали теряются. Плотное кадрирование и хороший контраст важнее любых настроек.
- Вывод не превышает 400 колонок на 400 строк. Студия принимает изображения до 32 MiB и 40 мегапикселей.

<a name="documentation"></a>

## Документация

Руководства ниже — на английском языке.

| Страница                                | Что внутри                                                               |
| --------------------------------------- | ------------------------------------------------------------------------ |
| [Командная строка](../cli.md)           | Все параметры, порядок их применения и другие примеры                    |
| [Студия в браузере](../studio.md)       | Сохранённые пресеты, ограничения на входные данные, запуск из исходников |
| [Как это работает](../how-it-works.md)  | Конвейер преобразования, стили, тоновые шкалы, особенности вывода        |
| [Разработка](../development.md)         | Архитектура, тесты, CI и развёртывание                                   |
| [История изменений](../../CHANGELOG.md) | Что изменилось в каждом релизе                                           |

<a name="contributing"></a>

## Участие в разработке

Сообщения об ошибках и pull request'ы приветствуются; начните с [CONTRIBUTING.md](../../CONTRIBUTING.md). О проблемах безопасности, пожалуйста, сообщайте приватно, как описано в [SECURITY.md](../../SECURITY.md). Все участники должны соблюдать [кодекс поведения](../../CODE_OF_CONDUCT.md).

<a name="license"></a>

## Лицензия

[MIT](../../LICENSE)
