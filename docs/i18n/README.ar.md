<p align="center">
  <a href="https://asciiloom.aliyilmaz.co"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/hero-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/hero-light.svg" width="840" alt="كوكب ذو حلقات: النصف الأيسر صورة، والنصف الأيمن هو الصورة نفسها مكوّنة من محارف ASCII"></picture></a>
</p>

<h1 align="center">AsciiLoom</h1>

<p align="center" dir="rtl">
  يحوّل الصور إلى فن ASCII يبقى سليمًا داخل ملف README على GitHub.<br>
  في المتصفح أو من سطر الأوامر. صورتك لا تغادر جهازك أبدًا.
</p>

<p align="center">
  <a href="https://github.com/aliyilmazco/asciiloom/actions/workflows/ci.yml"><img src="https://github.com/aliyilmazco/asciiloom/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://www.npmjs.com/package/asciiloom"><img src="https://img.shields.io/npm/v/asciiloom" alt="إصدار npm"></a>
  <a href="https://nodejs.org/"><img src="https://img.shields.io/node/v/asciiloom" alt="إصدارات Node.js المدعومة"></a>
  <a href="../../LICENSE"><img src="https://img.shields.io/npm/l/asciiloom" alt="رخصة MIT"></a>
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
  <b>العربية</b> ·
  <a href="README.hi.md">हिन्दी</a> ·
  <a href="README.id.md">Bahasa Indonesia</a> ·
  <a href="README.vi.md">Tiếng Việt</a>
</p>

<p align="center">
  <a href="#quick-start">البدء السريع</a> ·
  <a href="#styles">الأنماط</a> ·
  <a href="#why-asciiloom">لماذا AsciiLoom</a> ·
  <a href="#output-formats">صيغ الإخراج</a> ·
  <a href="#presets">الإعدادات المسبقة</a> ·
  <a href="#limits">القيود</a> ·
  <a href="#documentation">التوثيق</a>
</p>

<br>

هذه ليست صورة، بل نص عادي منسوخ مباشرةً من ناتج الأمر الذي تحته:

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

## البدء السريع

**في المتصفح.** افتح **[asciiloom.aliyilmaz.co](https://asciiloom.aliyilmaz.co)** وأفلت صورة فيه ثم انسخ Markdown. لا يوجد رفع للملفات ولا حساب ولا أدوات تحليل؛ فالتحويل يجري داخل علامة التبويب.

<p align="center">
  <a href="https://asciiloom.aliyilmaz.co"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/studio.png" width="840" alt="استوديو AsciiLoom: أدوات التحكم بالتحويل على اليسار، والمعاينة الحية بصيغة ASCII وناتج Markdown على اليمين"></a>
</p>

**من سطر الأوامر.** يتطلب Node.js 22.12 أو إصدارًا أحدث ذا رقم زوجي:

```bash
npx asciiloom photo.jpg --output photo.md
```

يحتوي `photo.md` الآن على كتلة شيفرة يمكنك لصقها في أي README. ولتثبيت الأمر بشكل دائم، شغّل `npm install --global asciiloom`.

<a name="styles"></a>

## الأنماط

الصورة نفسها بسبعة من الأنماط السبعة عشر. اختر أحدها بالخيار &lrm;`--style <name>`&lrm; أو من قائمة الاستوديو.

<table dir="rtl">
  <tr>
    <td align="center" width="50%"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/planet.svg" width="420" alt="الصورة المصدر: كوكب ذو حلقات مع قمر صغير"><br><sub>الصورة المصدر</sub></td>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/readme-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/readme-light.svg" width="420" alt="الكوكب بنمط readme"></picture><br><sub><code>readme</code>&rlm; · النمط الافتراضي، ASCII خالص</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/shape-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/shape-light.svg" width="420" alt="الكوكب بنمط shape"></picture><br><sub><code>shape</code>&rlm; · أقرب شبه بالأصل، ASCII خالص</sub></td>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/detailed-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/detailed-light.svg" width="420" alt="الكوكب بنمط detailed"></picture><br><sub><code>detailed</code>&rlm; · تدرجات ناعمة، ASCII خالص</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/blocks-fine-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/blocks-fine-light.svg" width="420" alt="الكوكب بنمط blocks-fine"></picture><br><sub><code>blocks-fine</code>&rlm; · Unicode</sub></td>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/braille-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/braille-light.svg" width="420" alt="الكوكب بنمط braille"></picture><br><sub><code>braille</code>&rlm; · Unicode،&rlm; 2×4 نقاط في كل محرف</sub></td>
  </tr>
  <tr>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/structure-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/structure-light.svg" width="420" alt="الكوكب بنمط structure"></picture><br><sub><code>structure</code>&rlm; · Unicode، يتتبّع الحواف</sub></td>
    <td align="center" width="50%"><picture><source media="(prefers-color-scheme: dark)" srcset="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/matrix-dark.svg"><img src="https://github.com/aliyilmazco/asciiloom/raw/main/docs/images/styles/matrix-light.svg" width="420" alt="الكوكب بنمط matrix"></picture><br><sub><code>matrix</code>&rlm; · أصفار وآحاد</sub></td>
  </tr>
</table>

<details dir="rtl">
<summary><b>الأنماط السبعة عشر كلها</b></summary>

<br>

<div dir="rtl">

| النمط          | المحارف | يناسب                                                       |
| -------------- | ------- | ----------------------------------------------------------- |
| `readme`       | ASCII   | رسومات README عمومًا؛ وهو النمط الافتراضي                    |
| `shape`        | ASCII   | أقرب شبه بالأصل: الحدود الخارجية والخطوط المائلة والمنحنيات |
| `detailed`     | ASCII   | الوجوه والخامات والانتقالات الناعمة                         |
| `soft`         | ASCII   | التدرجات الخفيفة                                            |
| `minimal`      | ASCII   | الأشكال الظلية البارزة والأيقونات والرسوم الخطية            |
| `calibrated`   | ASCII   | درجات متوازنة في الخطوط أحادية العرض الشائعة                |
| `alphanumeric` | ASCII   | ملمس من الحروف، بلا علامات ترقيم                            |
| `classic`      | ASCII   | المظهر المألوف لفن ASCII بعشر درجات                         |
| `jp2a`         | ASCII   | صور فوتوغرافية على طريقة المحوّل jp2a                        |
| `bubbles`      | ASCII   | رسم ناعم ومستدير ومنقّط                                      |
| `matrix`       | ASCII   | أصفار وآحاد                                                 |
| `silhouette`   | ASCII   | قالب من مستويين بالرمز &lrm;`#`&lrm; للشعارات               |
| `blocks`       | Unicode | تظليل متراص عالي التباين                                    |
| `blocks-fine`  | Unicode | تدرجات كتلية أكثر نعومة                                     |
| `bars`         | Unicode | أعمدة رأسية بدرجات متساوية                                  |
| `braille`      | Unicode | أكبر قدر من التفاصيل في كل محرف                             |
| `structure`    | Unicode | المخططات والزوايا ونقاط الالتقاء                            |

</div>

</details>

أنماط ASCII هي الخيار الآمن على أي جهاز. أما أنماط Unicode فتُفعَّل اختياريًا، لأن أشكالها تعتمد على الخط أحادي العرض لدى القارئ.

<a name="why-asciiloom"></a>

## لماذا AsciiLoom

معظم المحوّلات مصممة للطرفية، أما ملف README فله قواعد مختلفة:

<div dir="rtl">

| في ملف README                                                     | ما يفعله AsciiLoom                                                                      |
| ----------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| رموز ألوان الطرفية تظهر على شكل رموز غير مفهومة                   | يكتب محارف عادية، أو ملف SVG بألوان ثابتة                                               |
| علامات الاقتباس المائلة (backticks) في الرسم قد تغلق كتلة الشيفرة | يختار محدِّد كتلة الشيفرة ويجعله أطول من أي تتابع مماثل داخل الرسم                        |
| ارتفاع المحرف أكبر من عرضه، فتتمدد الصور                          | يحسب عدد الأسطر من أبعاد الصورة وشكل خانة المحرف                                        |
| تتحول الصور الفوتوغرافية إلى لطخة مبهمة عند عرض 88 عمودًا          | يستخدم الإضاءة الإدراكية وضبط المستويات تلقائيًا والتفاصيل الموضعية والتنقيط (dithering) |
| القرّاء يستخدمون السمات الفاتحة والداكنة                           | النص يتبع السمة، وملف SVG يحتفظ بألوانه                                                 |

</div>

يشترك الاستوديو وأداة CLI في نواة تحويل واحدة، ويعطي كل منهما الناتج نفسه في كل مرة للصورة نفسها والإعدادات نفسها.

<a name="output-formats"></a>

## صيغ الإخراج

<div dir="rtl">

| &lrm;`--format`&lrm;   | ما تحصل عليه                                                                    | استخدمه من أجل                           |
| ---------------------- | ------------------------------------------------------------------------------- | ---------------------------------------- |
| `markdown` (الافتراضي) | كتلة شيفرة؛ والخيار &lrm;`--collapsible`&lrm; يغلّفها داخل &lrm;`<details>`&lrm; | اللصق في README                          |
| `text`                 | المحارف ولا شيء غيرها                                                           | الملفات النصية والطرفيات وتعليقات issues |
| `svg`                  | صورة بألوان ثابتة وعنوان متوافق مع قارئات الشاشة                                | المظهر نفسه في كل السمات                 |
| `all`                  | الملفات الثلاثة أعلاه معًا، جنبًا إلى جنب                                         | المقارنة قبل الاختيار                    |

</div>

```bash
asciiloom logo.png --preset logo --format all --output docs/logo-ascii
```

<a name="presets"></a>

## الإعدادات المسبقة

يضبط الإعداد المسبق العرض والمحارف والدرجات اللونية دفعة واحدة. وأي خيار تضيفه تكون له الأولوية عليه.

<div dir="rtl">

| &lrm;`--preset`&lrm; | العرض | الأنسب لـ                          |
| -------------------- | ----: | ---------------------------------- |
| `readme` (الافتراضي) |    88 | رسومات README عمومًا                |
| `portrait`           |    96 | الوجوه والصور الغنية بالخامات      |
| `logo`               |    76 | الأيقونات والشعارات والرسوم الخطية |
| `ultra`              |   120 | التخطيطات العريضة وملفات SVG       |
| `unicode`            |    92 | تظليل كتلي متراص                   |

</div>

```bash
asciiloom portrait.webp --preset portrait --width 104 --detail 0.9 --output portrait.md
```

يمكن للاستوديو أيضًا حفظ إعداداتك المسبقة الخاصة في المتصفح وتصديرها بصيغة JSON.

<a name="limits"></a>

## القيود

- كتل الشيفرة العريضة تُمرَّر أفقيًا على الهواتف. التزم بما بين 70 و96 عمودًا في ملف README.
- لا تُحفظ الألوان، وتضيع التفاصيل الفوتوغرافية الدقيقة. القص المحكم والتباين الجيد أهم من أي إعداد.
- الحد الأقصى للناتج 400 عمود في 400 سطر. ويقبل الاستوديو صورًا حجمها حتى 32 MiB ودقتها حتى 40 ميغابكسل.

<a name="documentation"></a>

## التوثيق

الأدلة أدناه مكتوبة باللغة الإنجليزية.

<div dir="rtl">

| الصفحة                              | محتواها                                                                  |
| ----------------------------------- | ------------------------------------------------------------------------ |
| [سطر الأوامر](../cli.md)            | جميع الخيارات وترتيب تطبيقها ومزيد من الوصفات                            |
| [استوديو المتصفح](../studio.md)     | الإعدادات المسبقة المحفوظة، وحدود المدخلات، والتشغيل من الشيفرة المصدرية |
| [آلية العمل](../how-it-works.md)    | مراحل التحويل، والأنماط، وسلالم الدرجات اللونية، وتفاصيل الإخراج         |
| [التطوير](../development.md)        | البنية، والاختبارات، وCI، والنشر                                         |
| [سجل التغييرات](../../CHANGELOG.md) | ما تغيّر في كل إصدار                                                      |

</div>

<a name="contributing"></a>

## المساهمة

نرحّب ببلاغات الأخطاء وطلبات السحب (pull requests)؛ ابدأ بملف [CONTRIBUTING.md](../../CONTRIBUTING.md). يُرجى الإبلاغ عن المشكلات الأمنية بشكل خاص، كما هو موضّح في [SECURITY.md](../../SECURITY.md). ويُنتظر من جميع المشاركين الالتزام بـ[قواعد السلوك](../../CODE_OF_CONDUCT.md).

<a name="license"></a>

## الرخصة

[MIT](../../LICENSE)
