# Phase 10A — Three-City Metadata Pilot Implementation Report

**المشروع:** MawaqetSalat.com (`C:\Users\HP\Desktop\mawaqetsalat`)  
**الفرع:** `master`  
**الـ Commit المرجعي (`HEAD`):** `ca25f5a5dfa64786452924f853f5843b4fa74ddc`  
**المصدر المرجعي:** [PHASE_9_1_UPDATED_GSC_REVALIDATION.md](file:///c:/Users/HP/Desktop/mawaqetsalat/docs/PHASE_9_1_UPDATED_GSC_REVALIDATION.md)  
**تاريخ التنفيذ:** 20 ديسمبر 2026  
**الحالة:** مكتمل محلياً ومُتحقَّق منه — **دون `commit` أو `push` أو نشر** (بانتظار مراجعتك وموافقتك الصريحة).

---

## 1. Git State Before Implementation

- **الفرع الحالي:** `master`
- **`HEAD`:** `ca25f5a5dfa64786452924f853f5843b4fa74ddc` (`fix(seo): improve metadata for three priority cities`)
- **فحص `git diff -- data/normalized/cities.json` قبل التعديل:** فارغ تماماً (لا توجد تعديلات مسبقة غير مصرح بها على `cities.json`).
- **حالة شجرة العمل قبل التعديل (`git status --short --branch`):**
  - `## master...origin/master`
  - ` M tsconfig.tsbuildinfo` (تغيير مسبق غير مرتبط).
  - ملفات غير متتبعة محفوظة كما هي (`data/normalized/*.bak` وتقارير المراحل السابقة و`docs/seo_audit_export/`).

---

## 2. Exact Files Changed

### ضمن نطاق Phase 10A:
1. **تعديل:** `data/normalized/cities.json` (`+6/-6` أسطر فقط — `seoTitle` و`seoDescription` لـ 3 مدن فقط).
2. **إضافة:** `tests/phase10a-three-city-metadata.test.ts` (3 اختبارات آلية تتحقق من القيم الثلاث حرفياً والحقول الحساسة والمدن الـ 8 المرجعية).
3. **إضافة (توثيق):** `docs/PHASE_10A_IMPLEMENTATION_REPORT.md`.

### ملفات لم يُمسّ أي منها:
- لم يُعدَّل أي ملف كود واجهة أو `layout.tsx` أو `city/[slug]/page.tsx` أو `sitemap.ts` أو Redirects أو إعدادات حساب الصلاة أو `countries.json`.
- لم يُنفَّذ أي `git add` أو `commit` أو `push` أو `deploy` أو تعديل على Railway.

---

## 3. Old and New Metadata

### 1) وجدة (`prayer-times-in-oujda` — ID: `232` — MA)
- **`seoTitle` قبل:** `مواقيت الصلاة في وجدة %sitename%`
- **`seoTitle` بعد:** `توقيت الصلاة في وجدة اليوم` *(تُحقن السنة والقالب العام تلقائياً وقت العرض: `توقيت الصلاة في وجدة اليوم 2026 | مواقيت الصلاة`)*
- **`seoDescription` قبل:** `مواقيت الصلاة في وجدة , حصة مواقيت الصلاة الشهرية بمدينة وجدة، مواعيد و مواقيت الصلاة  والاذان اليوم في وجدة، احصل على مواعيد الصلاة الفجر، اذان الظهر، اذان`
- **`seoDescription` بعد:** `توقيت الصلاة في وجدة اليوم مع مواعيد أذان الفجر والظهر والعصر والمغرب والعشاء، والعد التنازلي للصلاة القادمة وجدول مواقيت الصلاة الشهري.`

### 2) بركان (`prayer-times-in-berkane` — ID: `210` — MA)
- **`seoTitle` قبل:** `مواقيت الصلاة في بركان %sitename%`
- **`seoTitle` بعد:** `توقيت الصلاة في بركان اليوم`
- **`seoDescription` قبل:** `مواقيت الصلاة في بركان , حصة مواقيت الصلاة الشهرية بمدينة بركان، مواعيد و مواقيت الصلاة  والاذان اليوم في بركان، احصل على مواعيد الصلاة الفجر، اذان الظهر، اذان`
- **`seoDescription` بعد:** `توقيت الصلاة في بركان اليوم، مع مواعيد أذان الفجر والظهر والعصر والمغرب والعشاء، والوقت المتبقي للصلاة القادمة وجدول مواقيت الصلاة الشهري.`

### 3) حماة (`prayer-times-in-hama` — ID: `139` — SY)
- **`seoTitle` قبل:** `مواقيت الصلاة في حماة`
- **`seoTitle` بعد:** `مواقيت الصلاة في حماة اليوم`
- **`seoDescription` قبل:** `مواقيت الصلاة في حماة, حصة مواقيت الصلاة الشهرية بمدينة حماة، مواعيد و مواقيت الصلاة والاذان اليوم في حماة، احصل على مواعيد الصلاة الفجر، اذان الظهر، اذان`
- **`seoDescription` بعد:** `أوقات الصلاة في حماة اليوم، مع مواعيد أذان الفجر والظهر والعصر والمغرب والعشاء، والعد التنازلي للصلاة القادمة والجدول الشهري للمواقيت.`

---

## 4. Fields Preserved & Structural Verification

تم التحقق آلياً بمقارنة `HEAD:data/normalized/cities.json` بالنسخة المحلية الحالية:
- **عدد المدن قبل التعديل:** `679`
- **عدد المدن بعد التعديل:** `679`
- **عدد السجلات المتغيرة:** **`3` فقط** (`id: 139`, `id: 210`, `id: 232`)
- **الحقول المتغيرة في السجلات الثلاثة فقط:** `["seoTitle", "seoDescription"]` فقط.

| المدينة | ID | `urlPath` / Canonical | `calculationMethodId` | `timezone` | الإحداثيات (`lat, lng`) |
| --- | ---: | --- | ---: | --- | --- |
| وجدة (`prayer-times-in-oujda`) | `232` | `/city/prayer-times-in-oujda/` | `15` | `Africa/Casablanca` | `34.69001304, -1.909971559` |
| بركان (`prayer-times-in-berkane`) | `210` | `/city/prayer-times-in-berkane/` | `15` | `Africa/Casablanca` | `34.9266755, -2.3294087` |
| حماة (`prayer-times-in-hama`) | `139` | `/city/prayer-times-in-hama/` | `8` | `Asia/Damascus` | `35.1343368, 36.7496276` |

جميع الحقول الأخرى (`coordinates`, `timezone`, `calculationMethodId`, `slug`, `urlPath`, `contentAr`, `legacyPostId`, `verificationStatus`, `enrichmentSource`, `notes`) بقيت مطابقة حرفياً بنسبة 100%.

---

## 5. Tests and Build Results

| الفحص | الأمر | النتيجة |
| --- | --- | --- |
| حزمة Vitest الكاملة (تشمل `phase10a`, `phase8`, `priority-cities-metadata` واختبارات البيانات) | `npm test` (`vitest run`) | **نجح** (`25` ملفاً، `312` اختباراً، المدة `3.17s`) |
| فحص TypeScript | `npm run typecheck` (`tsc --noEmit`) | **نجح** (خروج `0`) |
| فحص ESLint | `npm run lint` (`next lint`) | **نجح** (`No ESLint warnings or errors`، خروج `0`) |
| فحص التنسيق والمسافات | `git diff --check` | **نجح** (خروج `0`) |
| مقارنة JSON الشاملة | مقارنة `HEAD:data/normalized/cities.json` بالحالي | **نجح** (`679 === 679`، `3` سجلات فقط، حقلا `seoTitle`/`seoDescription` فقط) |
| بناء الإنتاج | `npm run build` (`next build`) | **نجح** (`Compiled successfully in 7.8s`، `Generating static pages (731/731)` منها `679` صفحة مدينة ثابتة `/city/[slug]`) |

*(ملاحظة بيئة: فشل `npm run build` داخل الـ sandbox بسبب عدم توفر شبكة لجلب خط `Tajawal` من `fonts.googleapis.com`، ثم نجح بالكامل عند تشغيله مع صلاحية الشبكة).*

---

## 6. Regression Results

تم التحقق عبر الاختبار الآلي `tests/phase10a-three-city-metadata.test.ts` ومقارنة JSON الكاملة من عدم تغيّر أي حقل (`seoTitle`, `seoDescription`, `canonical`, `slug`, `calculationMethodId`, `coordinates`, `timezone`) في المدن الثماني المرجعية:

| المدينة | ID | `calculationMethodId` | `timezone` | Canonical | النتيجة |
| --- | ---: | ---: | --- | --- | --- |
| بغداد (`baghdad`) | `111` | `8` | `Asia/Baghdad` | `https://mawaqetsalat.com/city/prayer-times-in-baghdad/` | **PASS (دون تغيير)** |
| حمص (`homs`) | `136` | `8` | `Asia/Damascus` | `https://mawaqetsalat.com/city/prayer-times-in-homs/` | **PASS (دون تغيير)** |
| الدار البيضاء (`casablanca`) | `7` | `15` | `Africa/Casablanca` | `https://mawaqetsalat.com/city/prayer-times-in-casablanca/` | **PASS (دون تغيير)** |
| أكادير (`agadir`) | `206` | `15` | `Africa/Casablanca` | `https://mawaqetsalat.com/city/prayer-times-in-agadir/` | **PASS (دون تغيير)** |
| المحمدية (`mohammedia`) | `208` | `15` | `Africa/Casablanca` | `https://mawaqetsalat.com/city/prayer-times-in-mohammedia/` | **PASS (دون تغيير)** |
| حلب (`aleppo`) | `135` | `8` | `Asia/Damascus` | `https://mawaqetsalat.com/city/prayer-times-in-aleppo/` | **PASS (دون تغيير)** |
| طرطوس (`tartus`) | `137` | `8` | `Asia/Damascus` | `https://mawaqetsalat.com/city/prayer-times-in-tartus/` | **PASS (دون تغيير)** |
| الرباط (`rabat`) | `8` | `15` | `Africa/Casablanca` | `https://mawaqetsalat.com/city/prayer-times-in-rabat/` | **PASS (دون تغيير)** |

*(تحقق أيضاً `tests/phase8-three-city-metadata.test.ts` و`tests/priority-cities-metadata.test.ts` بالكامل).*

---

## 7. Diff Summary

```text
data/normalized/cities.json | 12 ++++++------
1 file changed, 6 insertions(+), 6 deletions(-)
```

**الملفات الجديدة غير المتتبعة المضافة في Phase 10A:**
- `tests/phase10a-three-city-metadata.test.ts`
- `docs/PHASE_10A_IMPLEMENTATION_REPORT.md`

*(بقي `tsconfig.tsbuildinfo` معدلاً بشكل مسبق غير مرتبط، ولم يُعدَّل أو يُضمَّن في نطاق المرحلة).*

---

## 8. Remaining Risks

1. **خطر Google Direct Answer في حماة (سوريا):** قد يكون ارتفاع CTR في سوريا محدوداً مقارنة بالمغرب بسبب لوحة الإجابة المباشرة في نتائج البحث؛ هذا جزء مقصود من التجربة للقياس قبل تعميم التعديل على بقية مدن سوريا.
2. **مدة قياس الأثر:** يجب الانتظار **`28–42` يوماً** من بيانات GSC غير المتداخلة بعد النشر الفعلي قبل الحكم على نجاح أو فشل التجربة.
3. **ملاحظات غير مانعة من مراحل سابقة:** بقاء وسم `og:site_name` غير معروض في صفحات المدن (دمج `openGraph` السطحي في Next.js) — خارج نطاق Phase 10A.
4. **تنبيه LF/CRLF الاعتيادي في Git على Windows:** تحذير تشغيلي طبيعي لم يؤثر على أي اختبار أو بناء.

---

## 9. Deployment Readiness

**`READY FOR REVIEW — Commit & Push Pending Explicit User Approval`**

- جميع الاختبارات (`312/312`) وفحوصات TypeScript وESLint و`git diff --check` وبناء الإنتاج (`731/731`) نجحت تماماً.
- **الخطوة التالية المقترحة (بعد موافقتك):** عمل `commit` و`push` للملفات الثلاثة الخاصة بـ Phase 10A فقط (`data/normalized/cities.json`، `tests/phase10a-three-city-metadata.test.ts`، `docs/PHASE_10A_IMPLEMENTATION_REPORT.md`) ثم التحقق من النشر الحي على الإنتاج كما فعلنا في Phase 8.3.
