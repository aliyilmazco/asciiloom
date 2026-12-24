<p align="center">
  <a href="https://asciiloom.aliyilmaz.co"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/hero-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/hero-light.svg" width="840" alt="Planeta z pierścieniem: lewa połowa to obrazek, prawa to ten sam obrazek ułożony ze znaków ASCII"></picture></a>
</p>

<h1 align="center">AsciiLoom</h1>

<p align="center">
  Zamienia obrazy w ASCII art, który nie rozsypuje się w README na GitHubie.<br>
  W przeglądarce albo w wierszu poleceń. Twój obraz nie opuszcza Twojego komputera.
</p>

<p align="center">
  <a href="https://github.com/aliyilmazco/asciiloom/actions/workflows/ci.yml"><img src="https://github.com/aliyilmazco/asciiloom/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://www.npmjs.com/package/asciiloom"><img src="https://img.shields.io/npm/v/asciiloom" alt="Wersja w npm"></a>
  <a href="https://nodejs.org/"><img src="https://img.shields.io/node/v/asciiloom" alt="Obsługiwane wersje Node.js"></a>
  <a href="../../LICENSE"><img src="https://img.shields.io/npm/l/asciiloom" alt="Licencja MIT"></a>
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
  <a href="README.uk.md">Українська</a> ·
  <b>Polski</b> ·
  <a href="README.tr.md">Türkçe</a> ·
  <a href="README.ar.md">العربية</a> ·
  <a href="README.hi.md">हिन्दी</a> ·
  <a href="README.id.md">Bahasa Indonesia</a> ·
  <a href="README.vi.md">Tiếng Việt</a>
</p>

<p align="center">
  <a href="#quick-start">Szybki start</a> ·
  <a href="#styles">Style</a> ·
  <a href="#why-asciiloom">Dlaczego AsciiLoom</a> ·
  <a href="#output-formats">Formaty wyjściowe</a> ·
  <a href="#presets">Presety</a> ·
  <a href="#limits">Ograniczenia</a> ·
  <a href="#documentation">Dokumentacja</a>
</p>

<br>

To nie jest obrazek. To zwykły tekst, wklejony prosto z wyniku polecenia pod nim:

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

## Szybki start

**W przeglądarce.** Otwórz **[asciiloom.aliyilmaz.co](https://asciiloom.aliyilmaz.co)**, upuść obraz i skopiuj Markdown. Nic nie jest wysyłane na serwer, nie ma kont ani analityki; konwersja odbywa się w karcie przeglądarki.

<p align="center">
  <a href="https://asciiloom.aliyilmaz.co"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/studio.png" width="840" alt="Studio AsciiLoom: po lewej ustawienia konwersji, po prawej podgląd ASCII na żywo i wynik w Markdown"></a>
</p>

**W wierszu poleceń.** Wymagany Node.js 22.12 lub nowsze wydanie o parzystym numerze:

```bash
npx asciiloom photo.jpg --output photo.md
```

W `photo.md` jest teraz blok kodu, który można wkleić do dowolnego README. Aby zainstalować polecenie na stałe, uruchom `npm install --global asciiloom`.

<a name="styles"></a>

## Style

Ten sam obraz w siedmiu z siedemnastu stylów. Styl wybierzesz opcją `--style <name>` albo z menu w studiu.

<table>
  <tr>
    <td align="center" width="50%"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/planet.svg" width="420" alt="Obraz źródłowy: planeta z pierścieniem i małym księżycem"><br><sub>Obraz źródłowy</sub></td>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/readme-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/readme-light.svg" width="420" alt="Planeta w stylu readme"></picture><br><sub><code>readme</code> · domyślny, czyste ASCII</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/shape-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/shape-light.svg" width="420" alt="Planeta w stylu shape"></picture><br><sub><code>shape</code> · największe podobieństwo, czyste ASCII</sub></td>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/detailed-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/detailed-light.svg" width="420" alt="Planeta w stylu detailed"></picture><br><sub><code>detailed</code> · płynne tony, czyste ASCII</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/blocks-fine-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/blocks-fine-light.svg" width="420" alt="Planeta w stylu blocks-fine"></picture><br><sub><code>blocks-fine</code> · Unicode</sub></td>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/braille-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/braille-light.svg" width="420" alt="Planeta w stylu braille"></picture><br><sub><code>braille</code> · Unicode, 2×4 kropki na znak</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/structure-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/structure-light.svg" width="420" alt="Planeta w stylu structure"></picture><br><sub><code>structure</code> · Unicode, podąża za konturami</sub></td>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/matrix-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/matrix-light.svg" width="420" alt="Planeta w stylu matrix"></picture><br><sub><code>matrix</code> · zera i jedynki</sub></td>
  </tr>
</table>

<details>
<summary><b>Wszystkie siedemnaście stylów</b></summary>

<br>

| Styl           | Znaki   | Do czego się nadaje                                     |
| -------------- | ------- | ------------------------------------------------------- |
| `readme`       | ASCII   | Wszelkie grafiki do README; styl domyślny               |
| `shape`        | ASCII   | Największe podobieństwo: zarysy, przekątne, krzywe      |
| `detailed`     | ASCII   | Twarze, faktury, płynne przejścia                       |
| `soft`         | ASCII   | Łagodne gradienty                                       |
| `minimal`      | ASCII   | Wyraziste sylwetki, ikony, rysunki kreskowe             |
| `calibrated`   | ASCII   | Równe tony w popularnych czcionkach o stałej szerokości |
| `alphanumeric` | ASCII   | Faktura z liter, bez znaków interpunkcyjnych            |
| `classic`      | ASCII   | Znajomy dziesięciostopniowy wygląd ASCII artu           |
| `jp2a`         | ASCII   | Zdjęcia w stylu konwertera jp2a                         |
| `bubbles`      | ASCII   | Miękki, zaokrąglony obraz z kropek                      |
| `matrix`       | ASCII   | Zera i jedynki                                          |
| `silhouette`   | ASCII   | Dwupoziomowy szablon z `#` do logotypów                 |
| `blocks`       | Unicode | Zwarte cieniowanie o wysokim kontraście                 |
| `blocks-fine`  | Unicode | Gładsze gradienty blokowe                               |
| `bars`         | Unicode | Pionowe słupki o równych stopniach                      |
| `braille`      | Unicode | Najwięcej szczegółów na znak                            |
| `structure`    | Unicode | Diagramy, narożniki i skrzyżowania                      |

</details>

Style ASCII to bezpieczny wybór na każdym urządzeniu. Style Unicode włącza się świadomie, bo ich kształt zależy od czcionki o stałej szerokości u czytelnika.

<a name="why-asciiloom"></a>

## Dlaczego AsciiLoom

Większość konwerterów powstała z myślą o terminalu. W README obowiązują inne zasady:

| W README                                                              | Co robi AsciiLoom                                                                            |
| --------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| Kody kolorów terminala wyświetlają się jako krzaki                    | Zapisuje zwykłe znaki albo SVG ze stałymi kolorami                                           |
| Grawisy w grafice mogą zamknąć blok kodu                              | Dobiera ogranicznik bloku kodu i wydłuża go ponad każdy taki sam ciąg w grafice              |
| Znaki mają większą wysokość niż szerokość, więc obrazy się rozciągają | Wylicza liczbę wierszy na podstawie obrazu i kształtu komórki znaku                          |
| Przy 88 kolumnach zdjęcia zamieniają się w papkę                      | Korzysta z percepcyjnej jasności, automatycznych poziomów, lokalnych szczegółów i ditheringu |
| Czytelnicy używają jasnych i ciemnych motywów                         | Tekst dopasowuje się do motywu; SVG zachowuje własne kolory                                  |

Studio i CLI mają wspólny rdzeń konwersji i każde z nich dla tego samego obrazu i ustawień zawsze daje ten sam wynik.

<a name="output-formats"></a>

## Formaty wyjściowe

| `--format`             | Co dostajesz                                                 | Do czego                                       |
| ---------------------- | ------------------------------------------------------------ | ---------------------------------------------- |
| `markdown` (domyślnie) | Blok kodu; `--collapsible` otacza go znacznikiem `<details>` | Wklejanie do README                            |
| `text`                 | Same znaki i nic więcej                                      | Pliki tekstowe, terminale, komentarze do issue |
| `svg`                  | Obraz ze stałymi kolorami i dostępnym tytułem                | Ten sam wygląd w każdym motywie                |
| `all`                  | Trzy powyższe pliki obok siebie                              | Porównanie przed wyborem                       |

```bash
asciiloom logo.png --preset logo --format all --output docs/logo-ascii
```

<a name="presets"></a>

## Presety

Preset za jednym razem ustawia szerokość, znaki i tonację. Każda dodana flaga ma nad nim pierwszeństwo.

| `--preset`           | Szerokość | Najlepszy do                       |
| -------------------- | --------: | ---------------------------------- |
| `readme` (domyślnie) |        88 | Wszelkie grafiki do README         |
| `portrait`           |        96 | Twarze i zdjęcia z bogatą fakturą  |
| `logo`               |        76 | Ikony, logotypy i rysunki kreskowe |
| `ultra`              |       120 | Szerokie układy i SVG              |
| `unicode`            |        92 | Zwarte cieniowanie blokowe         |

```bash
asciiloom portrait.webp --preset portrait --width 104 --detail 0.9 --output portrait.md
```

Studio potrafi też zapisywać Twoje własne presety w przeglądarce i eksportować je jako JSON.

<a name="limits"></a>

## Ograniczenia

- Szerokie bloki kodu na telefonach przewijają się w bok. W README trzymaj się zakresu od 70 do 96 kolumn.
- Kolory nie są zachowywane, a drobne szczegóły fotograficzne giną. Ciasne kadrowanie i dobry kontrast znaczą więcej niż jakiekolwiek ustawienie.
- Wynik ma najwyżej 400 kolumn na 400 wierszy. Studio przyjmuje obrazy do 32 MiB i 40 megapikseli.

<a name="documentation"></a>

## Dokumentacja

Poniższe przewodniki są w języku angielskim.

| Strona                                | Co zawiera                                                          |
| ------------------------------------- | ------------------------------------------------------------------- |
| [Wiersz poleceń](../cli.md)           | Wszystkie opcje, kolejność ich stosowania i więcej przykładów       |
| [Studio w przeglądarce](../studio.md) | Zapisane presety, limity danych wejściowych, uruchamianie ze źródeł |
| [Jak to działa](../how-it-works.md)   | Potok konwersji, style, rampy tonalne, szczegóły wyniku             |
| [Rozwój projektu](../development.md)  | Architektura, testy, CI i wdrażanie                                 |
| [Historia zmian](../../CHANGELOG.md)  | Co zmieniło się w każdym wydaniu                                    |

<a name="contributing"></a>

## Współtworzenie

Zgłoszenia błędów i pull requesty są mile widziane; zacznij od [CONTRIBUTING.md](../../CONTRIBUTING.md). Problemy z bezpieczeństwem zgłaszaj prywatnie, zgodnie z opisem w [SECURITY.md](../../SECURITY.md). Od wszystkich uczestników oczekujemy przestrzegania [kodeksu postępowania](../../CODE_OF_CONDUCT.md).

<a name="license"></a>

## Licencja

[MIT](../../LICENSE)
