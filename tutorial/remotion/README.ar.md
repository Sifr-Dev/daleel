# درس دليل على Remotion

فيديان من إنتاج Remotion يشرحان تثبيت دليل واستخدامه. دليل هو تطبيق SerpApi
كامل في المستودع الأصلي، وليس عرضا تعليميا منفصلا. نسخة بالإنجليزية
(`DaleelTutorial`) وأخرى بالعربية (`DaleelTutorialAr`) تغطيان الخطوات الثماني
نفسها والشفرة نفسها.

[English](README.md)

## ما يغطيه الفيديان

| الخطوة | المشهد | المحتوى |
| --- | --- | --- |
| مقدمة | `Intro.tsx` | استعلام عربي واحد، أربعة أسواق جوجل |
| ٠١ | `Install.tsx` | استنساخ المشروع وتثبيت الحزم وهيكله |
| ٠٢ | `SetKey.tsx` | `SERPAPI_KEY` و`MONGODB_URI` كأسرار |
| ٠٣ | `RunCompare.tsx` | تشغيل الخادم وأربعة بحوث متوازية |
| ٠٤ | `ReadResults.tsx` | نتائج مشتركة وحصرية وإعلانات وأسئلة |
| ٠٥ | `RankTracker.tsx` | `/track` وفحص عند الطلب والسجل |
| ٠٦ | `Language.tsx` | تبديل العربية والإنجليزية والأرقام المشرقية |
| ٠٧ | `Tests.tsx` | اختبارات وفحص أنواع وبناء وعقود serpkit |
| ٠٨ | `Deploy.tsx` | قائمة نشر على Vercel مع MongoDB |
| خلاصة | `Outro.tsx` | مراجعة وروابط |

كل تركيبة 1920×1080 و30 إطارا/ثانية و1575 إطارا (52.5 ثانية). لا يستخدم
العرض أسرارا ولا شبكة. النسخة العربية كاملة من اليمين إلى اليسار، والإنجليزية
متاحة في الخطوة السادسة.

## المتطلبات

- Node 20+
- تشغيل `npm install` مرة في هذا المجلد

## المعاينة والعرض

```
npm install
npm run dev          # Remotion Studio — كلا التركيبتين
npm run render       # out/daleel-tutorial-en.mp4
npm run render:ar    # out/daleel-tutorial-ar.mp4
npm run render:both  # كلا الملفين
npm run still        # صورة إنجليزية عند الإطار 90
npm run still:ar     # صورة عربية عند الإطار 90
npm run typecheck    # tsc --noEmit
```

## الهيكل

```
src/
  index.ts        يستدعي registerRoot(RemotionRoot)
  Root.tsx        يسجّل التركيبتين
  Tutorial.tsx    مشاهد النسخة الإنجليزية
  TutorialAr.tsx  مشاهد النسخة العربية
  theme.ts        الألوان والخطوط والأنماط
  components/     إطار المشهد وبطاقة الطرفية ومعاينة المقارنة
  scenes/         المشاهد الإنجليزية
  scenes/ar/      المشاهد العربية
```

المجلدان `node_modules/` و`out/` مستبعدان في git.

## روابط

- دليل: [../..](../..)
- serpkit: [`../../serpkit`](../../serpkit)
- Remotion: <https://www.remotion.dev/docs>
