<p align="center">
  <a href="https://asciiloom.aliyilmaz.co"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/hero-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/hero-light.svg" width="840" alt="छल्लों वाला ग्रह: बायाँ आधा हिस्सा तस्वीर है, दायाँ आधा वही तस्वीर ASCII कैरेक्टरों से बनी हुई"></picture></a>
</p>

<h1 align="center">AsciiLoom</h1>

<p align="center">
  इमेज को ऐसे ASCII art में बदलता है जो GitHub README में भी सही-सलामत दिखता है।<br>
  ब्राउज़र में या कमांड लाइन पर। आपकी इमेज आपकी मशीन से बाहर कभी नहीं जाती।
</p>

<p align="center">
  <a href="https://github.com/aliyilmazco/asciiloom/actions/workflows/ci.yml"><img src="https://github.com/aliyilmazco/asciiloom/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://www.npmjs.com/package/asciiloom"><img src="https://img.shields.io/npm/v/asciiloom" alt="npm वर्शन"></a>
  <a href="https://nodejs.org/"><img src="https://img.shields.io/node/v/asciiloom" alt="समर्थित Node.js वर्शन"></a>
  <a href="../../LICENSE"><img src="https://img.shields.io/npm/l/asciiloom" alt="MIT लाइसेंस"></a>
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
  <a href="README.pl.md">Polski</a> ·
  <a href="README.tr.md">Türkçe</a> ·
  <a href="README.ar.md">العربية</a> ·
  <b>हिन्दी</b> ·
  <a href="README.id.md">Bahasa Indonesia</a> ·
  <a href="README.vi.md">Tiếng Việt</a>
</p>

<p align="center">
  <a href="#quick-start">क्विक स्टार्ट</a> ·
  <a href="#styles">स्टाइल</a> ·
  <a href="#why-asciiloom">AsciiLoom क्यों</a> ·
  <a href="#output-formats">आउटपुट फ़ॉर्मैट</a> ·
  <a href="#presets">प्रीसेट</a> ·
  <a href="#limits">सीमाएँ</a> ·
  <a href="#documentation">डॉक्यूमेंटेशन</a>
</p>

<br>

यह कोई इमेज नहीं है। यह सादा टेक्स्ट है, जिसे इसके नीचे वाली कमांड के आउटपुट से सीधे पेस्ट किया गया है:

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

## क्विक स्टार्ट

**ब्राउज़र में।** **[asciiloom.aliyilmaz.co](https://asciiloom.aliyilmaz.co)** खोलें, कोई इमेज ड्रॉप करें और Markdown कॉपी करें। न कुछ अपलोड होता है, न अकाउंट चाहिए, न कोई analytics है; कन्वर्ज़न टैब के अंदर ही होता है।

<p align="center">
  <a href="https://asciiloom.aliyilmaz.co"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/studio.png" width="840" alt="AsciiLoom studio: बाईं ओर कन्वर्ज़न कंट्रोल, दाईं ओर लाइव ASCII प्रीव्यू और Markdown आउटपुट"></a>
</p>

**कमांड लाइन पर।** Node.js 22.12 या उसके बाद की कोई सम-संख्या वाली रिलीज़ चाहिए:

```bash
npx asciiloom photo.jpg --output photo.md
```

अब `photo.md` में एक कोड ब्लॉक है जिसे आप किसी भी README में पेस्ट कर सकते हैं। कमांड को स्थायी रूप से इंस्टॉल करने के लिए `npm install --global asciiloom` चलाएँ।

<a name="styles"></a>

## स्टाइल

सत्रह में से सात स्टाइल में एक ही इमेज। `--style <name>` से या studio के मेन्यू से कोई स्टाइल चुनें।

<table>
  <tr>
    <td align="center" width="50%"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/planet.svg" width="420" alt="सोर्स इमेज: एक छोटे चाँद वाला छल्लेदार ग्रह"><br><sub>सोर्स इमेज</sub></td>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/readme-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/readme-light.svg" width="420" alt="readme स्टाइल में ग्रह"></picture><br><sub><code>readme</code> · डिफ़ॉल्ट, सादा ASCII</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/shape-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/shape-light.svg" width="420" alt="shape स्टाइल में ग्रह"></picture><br><sub><code>shape</code> · मूल से सबसे ज़्यादा मेल, सादा ASCII</sub></td>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/detailed-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/detailed-light.svg" width="420" alt="detailed स्टाइल में ग्रह"></picture><br><sub><code>detailed</code> · स्मूद टोन, सादा ASCII</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/blocks-fine-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/blocks-fine-light.svg" width="420" alt="blocks-fine स्टाइल में ग्रह"></picture><br><sub><code>blocks-fine</code> · Unicode</sub></td>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/braille-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/braille-light.svg" width="420" alt="braille स्टाइल में ग्रह"></picture><br><sub><code>braille</code> · Unicode, हर कैरेक्टर में 2×4 डॉट</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/structure-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/structure-light.svg" width="420" alt="structure स्टाइल में ग्रह"></picture><br><sub><code>structure</code> · Unicode, आकृति की रेखाओं के साथ चलता है</sub></td>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/matrix-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/matrix-light.svg" width="420" alt="matrix स्टाइल में ग्रह"></picture><br><sub><code>matrix</code> · शून्य और एक</sub></td>
  </tr>
</table>

<details>
<summary><b>सभी सत्रह स्टाइल</b></summary>

<br>

| स्टाइल          | कैरेक्टर   | किसके लिए अच्छा                               |
| -------------- | ------- | ------------------------------------------- |
| `readme`       | ASCII   | README के लिए आम आर्टवर्क; डिफ़ॉल्ट स्टाइल        |
| `shape`        | ASCII   | मूल से सबसे ज़्यादा मेल: आउटलाइन, तिरछी रेखाएँ, कर्व |
| `detailed`     | ASCII   | चेहरे, टेक्सचर, स्मूद ट्रांज़िशन                     |
| `soft`         | ASCII   | हल्के ग्रेडिएंट                                  |
| `minimal`      | ASCII   | उभरे हुए सिल्हूट, आइकन, लाइन ड्रॉइंग              |
| `calibrated`   | ASCII   | आम monospace फ़ॉन्ट में एक-समान टोन             |
| `alphanumeric` | ASCII   | अक्षरों से बना टेक्सचर, बिना विराम-चिह्नों के       |
| `classic`      | ASCII   | दस स्तरों वाला जाना-पहचाना ASCII-art लुक       |
| `jp2a`         | ASCII   | jp2a कन्वर्टर की शैली में फ़ोटो                   |
| `bubbles`      | ASCII   | मुलायम, गोल, बिंदीदार रेंडरिंग                   |
| `matrix`       | ASCII   | शून्य और एक                                   |
| `silhouette`   | ASCII   | लोगो के लिए `#` वाला दो-स्तरीय स्टेंसिल          |
| `blocks`       | Unicode | कॉम्पैक्ट, हाई-कॉन्ट्रास्ट शेडिंग                   |
| `blocks-fine`  | Unicode | ज़्यादा स्मूद ब्लॉक ग्रेडिएंट                       |
| `bars`         | Unicode | बराबर स्टेप वाली खड़ी पट्टियाँ                   |
| `braille`      | Unicode | हर कैरेक्टर में सबसे ज़्यादा डिटेल                   |
| `structure`    | Unicode | डायग्राम, कोने और जोड़                         |

</details>

ASCII स्टाइल हर डिवाइस पर सुरक्षित विकल्प हैं। Unicode स्टाइल आपको खुद चुनने पड़ते हैं, क्योंकि उनका आकार पढ़ने वाले के monospace फ़ॉन्ट पर निर्भर करता है।

<a name="why-asciiloom"></a>

## AsciiLoom क्यों

ज़्यादातर कन्वर्टर टर्मिनल के लिए बने हैं। README के नियम अलग होते हैं:

| README में                                             | AsciiLoom क्या करता है                                                          |
| ---------------------------------------------------- | ----------------------------------------------------------------------------- |
| टर्मिनल के कलर कोड बेमतलब अक्षरों के रूप में दिखते हैं           | सादे कैरेक्टर लिखता है, या तय रंगों वाली SVG                                         |
| आर्ट में मौजूद backticks कोड ब्लॉक को बंद कर सकते हैं         | सही fence चुनता है और उसे आर्ट में मौजूद उसी कैरेक्टर के किसी भी लगातार क्रम से लंबा रखता है |
| कैरेक्टर चौड़े कम और ऊँचे ज़्यादा होते हैं, इसलिए इमेज खिंच जाती है | इमेज और कैरेक्टर सेल के आकार से पंक्तियों की संख्या निकालता है                             |
| 88 कॉलम पर फ़ोटो धुंधले धब्बे बन जाती हैं                    | perceptual lightness, auto levels, local detail और dithering का इस्तेमाल करता है |
| पढ़ने वाले लाइट और डार्क दोनों थीम इस्तेमाल करते हैं           | टेक्स्ट थीम के साथ बदलता है; SVG अपने रंग बनाए रखती है                                |

studio और CLI एक ही कन्वर्ज़न कोर इस्तेमाल करते हैं, और एक ही इमेज व सेटिंग के लिए दोनों हर बार वही आउटपुट देते हैं।

<a name="output-formats"></a>

## आउटपुट फ़ॉर्मैट

| `--format`          | आपको क्या मिलता है                                            | किस काम के लिए                |
| ------------------- | ----------------------------------------------------------- | ---------------------------- |
| `markdown` (डिफ़ॉल्ट) | fenced कोड ब्लॉक; `--collapsible` उसे `<details>` में लपेट देता है | README में पेस्ट करना            |
| `text`              | सिर्फ़ कैरेक्टर, और कुछ नहीं                                       | टेक्स्ट फ़ाइलें, टर्मिनल, issue कमेंट |
| `svg`               | तय रंगों और accessible टाइटल वाली इमेज                         | हर थीम में एक जैसा लुक           |
| `all`               | ऊपर की तीनों फ़ाइलें, एक साथ                                    | चुनने से पहले तुलना करना          |

```bash
asciiloom logo.png --preset logo --format all --output docs/logo-ascii
```

<a name="presets"></a>

## प्रीसेट

प्रीसेट एक बार में चौड़ाई, कैरेक्टर और टोन सेट कर देता है। आप जो भी फ़्लैग जोड़ते हैं, वह प्रीसेट की वैल्यू को ओवरराइड करता है।

| `--preset`        | चौड़ाई | किसके लिए बेहतर            |
| ----------------- | ----: | ------------------------ |
| `readme` (डिफ़ॉल्ट) |    88 | README के लिए आम आर्टवर्क   |
| `portrait`        |    96 | चेहरे और टेक्सचर वाली फ़ोटो   |
| `logo`            |    76 | आइकन, लोगो और लाइन ड्रॉइंग |
| `ultra`           |   120 | चौड़े लेआउट और SVG          |
| `unicode`         |    92 | कॉम्पैक्ट ब्लॉक शेडिंग         |

```bash
asciiloom portrait.webp --preset portrait --width 104 --detail 0.9 --output portrait.md
```

studio आपके अपने प्रीसेट ब्राउज़र में सेव भी कर सकता है और उन्हें JSON के रूप में एक्सपोर्ट कर सकता है।

<a name="limits"></a>

## सीमाएँ

- चौड़े कोड ब्लॉक फ़ोन पर आड़े स्क्रॉल होते हैं। README के लिए 70 से 96 कॉलम के बीच रहें।
- रंग सुरक्षित नहीं रहते, और फ़ोटो की बारीक डिटेल खो जाती है। कसकर किया गया क्रॉप और अच्छा कॉन्ट्रास्ट किसी भी सेटिंग से ज़्यादा मायने रखते हैं।
- आउटपुट अधिकतम 400 कॉलम × 400 पंक्तियों का होता है। studio 32 MiB और 40 मेगापिक्सल तक की इमेज स्वीकार करता है।

<a name="documentation"></a>

## डॉक्यूमेंटेशन

नीचे दी गई गाइड अंग्रेज़ी में हैं।

| पेज                                     | इसमें क्या है                                         |
| -------------------------------------- | ------------------------------------------------- |
| [कमांड लाइन](../cli.md)                 | हर विकल्प, उनके लागू होने का क्रम और कुछ और रेसिपी       |
| [ब्राउज़र studio](../studio.md)          | सेव किए गए प्रीसेट, इनपुट की सीमाएँ, सोर्स से चलाना      |
| [यह कैसे काम करता है](../how-it-works.md) | कन्वर्ज़न पाइपलाइन, स्टाइल, टोन रैंप, आउटपुट की बारीकियाँ |
| [डेवलपमेंट](../development.md)            | आर्किटेक्चर, टेस्ट, CI और डिप्लॉयमेंट                     |
| [चेंजलॉग](../../CHANGELOG.md)            | हर रिलीज़ में क्या बदला                               |

<a name="contributing"></a>

## योगदान

बग रिपोर्ट और pull request का स्वागत है; शुरुआत [CONTRIBUTING.md](../../CONTRIBUTING.md) से करें। सुरक्षा से जुड़ी समस्याएँ कृपया निजी तौर पर बताएँ, जैसा [SECURITY.md](../../SECURITY.md) में लिखा है। हिस्सा लेने वाले हर व्यक्ति से [आचार संहिता](../../CODE_OF_CONDUCT.md) का पालन करने की अपेक्षा है।

<a name="license"></a>

## लाइसेंस

[MIT](../../LICENSE)
