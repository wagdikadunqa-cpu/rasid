# Deployment README - منصة راصد

## نظرة عامة (Overview)

منصة راصد هي منصة تحليل سياسي وإعلامي ذكية تستخدم الذكاء الاصطناعي لتقديم تحليلات موضوعية ومحايدة.

Rasid is an intelligent political and media analysis platform using AI to provide objective and neutral analysis.

---

## المتطلبات الأساسية (Prerequisites)

- Node.js 18+ 
- npm أو yarn
- حساب Supabase
- مفتاح API من ZhipuAI (GLM-4)

---

## خطوات التثبيت (Installation Steps)

### 1. تثبيت المكتبات (Install Dependencies)

```bash
cd "c:\Users\wagdi\Desktop\مدائح\راصد"
npm install
```

### 2. إعداد قاعدة البيانات (Database Setup)

أولاً، قم بتطبيق ملف الـ migration على قاعدة بيانات Supabase الخاصة بك:

```bash
# إذا كنت تستخدم Supabase CLI
supabase db push

# أو قم بتنفيذ الملف SQL يدوياً من Supabase Dashboard
# افتح: supabase/migrations/001_initial_schema.sql
# ونفذه في SQL Editor
```

### 3. إعداد متغيرات البيئة (Environment Variables)

أنشئ ملف `.env.local` من النموذج:

```bash
# في Windows PowerShell
Copy-Item .env.example .env.local

# في Linux/Mac
cp .env.example .env.local
```

ثم قم بتحديث `.env.local` بالقيم الصحيحة:

```env
VITE_SUPABASE_URL=https://wjsxezukoucsrbyskrqy.databasepad.com
VITE_SUPABASE_ANON_KEY=your-actual-anon-key
VITE_ZHIPU_API_KEY=eb4b1bbc53f64588a5ef91c77a798bc9.H2sSQ8TqNy1kozOJ
```

### 4. نشر Edge Functions (Deploy Edge Functions)

قم برفع Edge Functions إلى Supabase:

```bash
# تسجيل الدخول إلى Supabase
supabase login

# ربط المشروع
supabase link --project-ref wjsxezukoucsrbyskrqy

# نشر Functions
supabase functions deploy rasid-auth
supabase functions deploy rasid-chat

# تعيين أسرار البيئة
supabase secrets set ZHIPU_API_KEY=eb4b1bbc53f64588a5ef91c77a798bc9.H2sSQ8TqNy1kozOJ
```

---

## التشغيل المحلي (Local Development)

```bash
# تشغيل السيرفر المحلي
npm run dev

# سيعمل التطبيق على:
# http://localhost:5173
```

---

## البناء للإنتاج (Production Build)

```bash
# بناء التطبيق
npm run build

# معاينة البناء
npm run preview
```

---

## النشر (Deployment)

### خيار 1: Vercel

1. قم بإنشاء حساب على [Vercel](https://vercel.com)
2. اربط مستودع GitHub الخاص بك
3. أضف متغيرات البيئة في إعدادات Vercel
4. انشر!

```bash
# أو استخدم Vercel CLI
npx vercel
```

### خيار 2: Netlify

1. قم بإنشاء حساب على [Netlify](https://netlify.com)
2. اربط المستودع
3. أضف متغيرات البيئة
4. Build command: `npm run build`
5. Publish directory: `dist`

---

## الاختبار (Testing)

### 1. اختبار التسجيل والدخول

- افتح التطبيق على المتصفح
- انقر على "تسجيل الدخول"
- أنشئ حساب جديد
- تحقق من إنشاء المستخدم في قاعدة البيانات

### 2. اختبار المحادثة

- أرسل سؤال: "حلل العلاقات الخليجية"
- تحقق من استلام رد من الذكاء الاصطناعي
- تحقق من حفظ المحادثة في قاعدة البيانات

### 3. اختبار لوحة المستخدم

- افتح "حسابي"
- تحقق من عرض سجل التحليلات
- جرب حفظ تقرير
- جرب حذف عنصر

---

## استكشاف الأخطاء (Troubleshooting)

### مشكلة: لا يعمل الاتصال بقاعدة البيانات

**الحل:**
- تحقق من صحة `VITE_SUPABASE_URL` و `VITE_SUPABASE_ANON_KEY`
- تأكد من تطبيق ملف الـ migration
- تحقق من Console في المتصفح

### مشكلة: لا يستجيب الذكاء الاصطناعي

**الحل:**
- تحقق من صحة `VITE_ZHIPU_API_KEY`
- تأكد من نشر `rasid-chat` function
- تأكد من إضافة `ZHIPU_API_KEY` في Supabase secrets

### مشكلة: خطأ في تسجيل الدخول

**الحل:**
- تأكد من نشر `rasid-auth` function
- تحقق من جداول `users` و `user_sessions` في قاعدة البيانات
- راجع logs في Supabase Dashboard

---

## الدعم (Support)

للمساعدة أو الإبلاغ عن مشاكل، يرجى فتح issue في المستودع.

---

## الترخيص (License)

جميع الحقوق محفوظة © 2026 منصة راصد
