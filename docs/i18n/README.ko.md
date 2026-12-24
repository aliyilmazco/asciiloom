<p align="center">
  <a href="https://asciiloom.aliyilmaz.co"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/hero-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/hero-light.svg" width="840" alt="고리가 있는 행성: 왼쪽 절반은 그림, 오른쪽 절반은 같은 그림을 ASCII 문자로 그린 것"></picture></a>
</p>

<h1 align="center">AsciiLoom</h1>

<p align="center">
  이미지를 GitHub README에서도 깨지지 않는 ASCII 아트로 바꿔 줍니다.<br>
  브라우저나 명령줄에서 사용합니다. 이미지는 사용자의 컴퓨터를 벗어나지 않습니다.
</p>

<p align="center">
  <a href="https://github.com/aliyilmazco/asciiloom/actions/workflows/ci.yml"><img src="https://github.com/aliyilmazco/asciiloom/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://www.npmjs.com/package/asciiloom"><img src="https://img.shields.io/npm/v/asciiloom" alt="npm 버전"></a>
  <a href="https://nodejs.org/"><img src="https://img.shields.io/node/v/asciiloom" alt="지원하는 Node.js 버전"></a>
  <a href="../../LICENSE"><img src="https://img.shields.io/npm/l/asciiloom" alt="MIT 라이선스"></a>
</p>

<p align="center">
  <a href="../../README.md">English</a> ·
  <a href="README.zh-CN.md">简体中文</a> ·
  <a href="README.zh-TW.md">繁體中文</a> ·
  <a href="README.ja.md">日本語</a> ·
  <b>한국어</b> ·
  <a href="README.es.md">Español</a> ·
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
  <a href="#quick-start">빠른 시작</a> ·
  <a href="#styles">스타일</a> ·
  <a href="#why-asciiloom">AsciiLoom의 장점</a> ·
  <a href="#output-formats">출력 형식</a> ·
  <a href="#presets">프리셋</a> ·
  <a href="#limits">제한 사항</a> ·
  <a href="#documentation">문서</a>
</p>

<br>

이것은 이미지가 아닙니다. 아래 명령의 출력을 그대로 붙여 넣은 일반 텍스트입니다.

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

## 빠른 시작

**브라우저에서.** **[asciiloom.aliyilmaz.co](https://asciiloom.aliyilmaz.co)** 사이트를 열고 이미지를 끌어다 놓은 다음 Markdown을 복사합니다. 업로드도, 계정도, 사용 통계 수집도 없으며 변환은 브라우저 탭 안에서 이루어집니다.

<p align="center">
  <a href="https://asciiloom.aliyilmaz.co"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/studio.png" width="840" alt="AsciiLoom 스튜디오: 왼쪽에는 변환 설정, 오른쪽에는 실시간 ASCII 미리보기와 Markdown 출력"></a>
</p>

**명령줄에서.** Node.js 22.12 또는 그 이후의 짝수 번호 릴리스가 필요합니다.

```bash
npx asciiloom photo.jpg --output photo.md
```

이제 `photo.md`에는 어떤 README에든 붙여 넣을 수 있는 코드 블록이 들어 있습니다. 명령을 계속 사용하려면 `npm install --global asciiloom`을 실행합니다.

<a name="styles"></a>

## 스타일

같은 이미지를 열일곱 가지 스타일 중 일곱 가지로 나타낸 것입니다. 스타일은 `--style <name>` 옵션이나 스튜디오 메뉴에서 선택합니다.

<table>
  <tr>
    <td align="center" width="50%"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/planet.svg" width="420" alt="원본 이미지: 고리가 있는 행성과 작은 위성"><br><sub>원본 이미지</sub></td>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/readme-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/readme-light.svg" width="420" alt="readme 스타일의 행성"></picture><br><sub><code>readme</code> · 기본값, 순수 ASCII</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/shape-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/shape-light.svg" width="420" alt="shape 스타일의 행성"></picture><br><sub><code>shape</code> · 원본에 가장 가까운 형태, 순수 ASCII</sub></td>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/detailed-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/detailed-light.svg" width="420" alt="detailed 스타일의 행성"></picture><br><sub><code>detailed</code> · 부드러운 명암, 순수 ASCII</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/blocks-fine-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/blocks-fine-light.svg" width="420" alt="blocks-fine 스타일의 행성"></picture><br><sub><code>blocks-fine</code> · Unicode</sub></td>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/braille-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/braille-light.svg" width="420" alt="braille 스타일의 행성"></picture><br><sub><code>braille</code> · Unicode, 문자당 2×4 점</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/structure-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/structure-light.svg" width="420" alt="structure 스타일의 행성"></picture><br><sub><code>structure</code> · Unicode, 윤곽선을 따라 표현</sub></td>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/matrix-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/matrix-light.svg" width="420" alt="matrix 스타일의 행성"></picture><br><sub><code>matrix</code> · 0과 1</sub></td>
  </tr>
</table>

<details>
<summary><b>전체 17가지 스타일</b></summary>

<br>

| 스타일         | 문자    | 적합한 용도                                   |
| -------------- | ------- | --------------------------------------------- |
| `readme`       | ASCII   | 일반적인 README 그림, 기본값                  |
| `shape`        | ASCII   | 원본에 가장 가까운 표현: 윤곽선, 대각선, 곡선 |
| `detailed`     | ASCII   | 얼굴, 질감, 부드러운 전환                     |
| `soft`         | ASCII   | 부드러운 그러데이션                           |
| `minimal`      | ASCII   | 선명한 실루엣, 아이콘, 선화                   |
| `calibrated`   | ASCII   | 흔히 쓰는 고정폭 글꼴에서 고른 명암           |
| `alphanumeric` | ASCII   | 문장 부호 없이 글자로만 이루어진 질감         |
| `classic`      | ASCII   | 익숙한 10단계 ASCII 아트 느낌                 |
| `jp2a`         | ASCII   | jp2a 변환기 스타일의 사진                     |
| `bubbles`      | ASCII   | 부드럽고 둥근 점묘 표현                       |
| `matrix`       | ASCII   | 0과 1                                         |
| `silhouette`   | ASCII   | 로고용 `#` 2단계 스텐실                       |
| `blocks`       | Unicode | 촘촘하고 대비가 강한 음영                     |
| `blocks-fine`  | Unicode | 더 부드러운 블록 그러데이션                   |
| `bars`         | Unicode | 높이가 일정하게 늘어나는 세로 막대            |
| `braille`      | Unicode | 문자당 가장 많은 세부 표현                    |
| `structure`    | Unicode | 다이어그램, 모서리, 교차점                    |

</details>

ASCII 스타일은 어떤 기기에서도 안전한 선택입니다. Unicode 스타일은 모양이 보는 사람의 고정폭 글꼴에 따라 달라지므로 직접 선택해야 적용됩니다.

<a name="why-asciiloom"></a>

## AsciiLoom의 장점

대부분의 변환기는 터미널용으로 만들어졌습니다. README에는 다른 규칙이 적용됩니다.

| README에서의 문제                            | AsciiLoom의 해결 방식                                                        |
| -------------------------------------------- | ---------------------------------------------------------------------------- |
| 터미널 색상 코드가 깨진 문자로 표시됨        | 일반 문자 또는 색상이 고정된 SVG로 출력                                      |
| 아트 속 백틱 때문에 코드 블록이 닫힐 수 있음 | 코드 펜스 문자를 고르고, 아트 안에서 같은 문자가 연속되는 길이보다 길게 설정 |
| 문자는 세로가 가로보다 길어 이미지가 늘어남  | 이미지와 문자 칸의 모양으로 행 수를 계산                                     |
| 88열에서 사진이 형체를 알아볼 수 없게 뭉개짐 | 지각 밝기, 자동 레벨, 국부 디테일, 디더링을 사용                             |
| 읽는 사람마다 밝은 테마나 어두운 테마를 사용 | 텍스트는 테마를 따르고 SVG는 자체 색상을 유지                                |

스튜디오와 CLI는 하나의 변환 코어를 공유하며, 각각 같은 이미지와 설정에 대해 항상 같은 결과를 냅니다.

<a name="output-formats"></a>

## 출력 형식

| `--format`         | 출력 결과                                                 | 용도                           |
| ------------------ | --------------------------------------------------------- | ------------------------------ |
| `markdown`(기본값) | 펜스 코드 블록, `--collapsible`을 쓰면 `<details>`로 감쌈 | README에 붙여 넣기             |
| `text`             | 문자만 포함                                               | 텍스트 파일, 터미널, 이슈 댓글 |
| `svg`              | 색상이 고정되고 접근성 제목이 있는 이미지                 | 모든 테마에서 동일한 모습      |
| `all`              | 위의 세 파일을 모두 생성                                  | 선택하기 전 비교               |

```bash
asciiloom logo.png --preset logo --format all --output docs/logo-ascii
```

<a name="presets"></a>

## 프리셋

프리셋은 너비, 문자, 명암을 한 번에 설정합니다. 추가로 지정한 플래그는 프리셋 값을 덮어씁니다.

| `--preset`       | 너비 | 적합한 용도             |
| ---------------- | ---: | ----------------------- |
| `readme`(기본값) |   88 | 일반적인 README 그림    |
| `portrait`       |   96 | 얼굴과 질감이 있는 사진 |
| `logo`           |   76 | 아이콘, 로고, 선화      |
| `ultra`          |  120 | 넓은 레이아웃과 SVG     |
| `unicode`        |   92 | 촘촘한 블록 음영        |

```bash
asciiloom portrait.webp --preset portrait --width 104 --detail 0.9 --output portrait.md
```

스튜디오에서는 직접 만든 프리셋을 브라우저에 저장하고 JSON으로 내보낼 수도 있습니다.

<a name="limits"></a>

## 제한 사항

- 너비가 넓은 코드 블록은 휴대전화에서 가로로 스크롤됩니다. README에는 70~96열을 유지하는 것이 좋습니다.
- 색상은 유지되지 않으며 사진의 미세한 디테일은 사라집니다. 어떤 설정보다도 피사체에 맞춘 자르기와 충분한 대비가 중요합니다.
- 출력은 최대 400열 × 400행입니다. 스튜디오는 32 MiB, 4천만 화소 이하의 이미지를 받습니다.

<a name="documentation"></a>

## 문서

아래 안내서는 영어로 작성되어 있습니다.

| 페이지                            | 내용                                           |
| --------------------------------- | ---------------------------------------------- |
| [명령줄](../cli.md)               | 모든 옵션, 적용 순서, 추가 사용 예             |
| [브라우저 스튜디오](../studio.md) | 저장한 프리셋, 입력 제한, 소스에서 실행하기    |
| [작동 원리](../how-it-works.md)   | 변환 과정, 스타일, 명암 문자열, 출력 세부 사항 |
| [개발](../development.md)         | 아키텍처, 테스트, CI, 배포                     |
| [변경 이력](../../CHANGELOG.md)   | 릴리스별 변경 내용                             |

<a name="contributing"></a>

## 기여하기

버그 제보와 풀 리퀘스트를 환영합니다. 먼저 [CONTRIBUTING.md](../../CONTRIBUTING.md)를 읽어 주십시오. 보안 문제는 [SECURITY.md](../../SECURITY.md)의 안내에 따라 비공개로 알려 주십시오. 참여하는 모든 분은 [행동 강령](../../CODE_OF_CONDUCT.md)을 지켜야 합니다.

<a name="license"></a>

## 라이선스

[MIT](../../LICENSE)
