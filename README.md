# منصة راصد للتحليل السياسي والإعلامي
# Rasid Political & Media Analysis Platform

<div dir="rtl">

## 🎯 نظرة عامة

**راصد** هي منصة تحليل سياسي وإعلامي ذكية تستخدم الذكاء الاصطناعي (GLM-4 من ZhipuAI) لتقديم تحليلات موضوعية ومحايدة للمنطقة العربية. تم تطويرها باستخدام React، TypeScript، و Supabase.

### ✨ المزايا الرئيسية

- 🤖 **تحليل ذكي**: يستخدم نموذج GLM-4 من ZhipuAI للتحليل المتطور
- 🌍 **دعم ثنائي اللغة**: واجهة كاملة بالعربية والإنجليزية
- 🔐 **نظام مستخدمين آمن**: تسجيل دخول وإدارة حسابات
- 📊 **أنواع تحليل متعددة**: سياسي، إعلامي، ملخصات تنفيذية
- 💾 **حفظ السجل**: احفظ تحليلاتك وقارير المفضلة
- 📱 **تصميم متجاوب**: يعمل على جميع الأجهزة

### 🛠️ التقنيات المستخدمة

- **Frontend**: React 18 + TypeScript + Vite
- **UI**: Tailwind CSS + Shadcn/ui + Radix UI
- **Backend**: Supabase (Database + Edge Functions)
- **AI**: ZhipuAI GLM-4
- **Authentication**: Custom JWT-based auth

</div>

---

## 📦 Installation | التثبيت

### Prerequisites | المتطلبات

- Node.js 18 or higher
- npm or yarn
- Supabase account
- ZhipuAI API key

### Quick Start | البداية السريعة

```bash
# 1. Clone the repository | استنساخ المشروع
git clone <repository-url>
cd راصد

# 2. Install dependencies | تثبيت المكتبات
npm install

# 3. Set up environment variables | إعداد متغيرات البيئة
# Copy .env.example to .env.local and update values
cp .env.example .env.local

# 4. Run development server | تشغيل السيرفر المحلي
npm run dev
```

The app will be available at `http://localhost:5173`

---

## 🚀 Deployment Guide | دليل النشر

For detailed deployment instructions, see [DEPLOYMENT.md](./DEPLOYMENT.md)

### Database Setup | إعداد قاعدة البيانات

1. Go to [Supabase Dashboard](https://supabase.com/dashboard)
2. Open SQL Editor
3. Copy contents of `supabase/migrations/001_initial_schema.sql`
4. Execute the SQL script

Or use the PowerShell script:

```powershell
.\scripts\apply-migration.ps1
```

### Deploy Edge Functions | نشر Edge Functions

```bash
# Login to Supabase
supabase login

# Link project
supabase link --project-ref wjsxezukoucsrbyskrqy

# Deploy functions
supabase functions deploy rasid-auth
supabase functions deploy rasid-chat

# Set secrets
supabase secrets set ZHIPU_API_KEY=your-api-key
```

---

## 🎨 Features | المزايا

### 1. Political Analysis | التحليل السياسي
- Comprehensive analysis of political events
- Historical context and geopolitical insights
- Multiple scenarios and implications

### 2. Media Monitoring | الرصد الإعلامي
- Track media coverage across platforms
- Analyze narratives and trends
- Compare different media perspectives

### 3. Executive Summaries | الملخصات التنفيذية
- Concise summaries for decision-makers
- Actionable recommendations
- Key indicators and monitoring points

### 4. Discourse Analysis | تحليل الخطاب
- Deconstruct political statements
- Identify explicit and implicit messages
- Analyze rhetorical strategies

---

## 📝 Environment Variables | متغيرات البيئة

Create a `.env.local` file with the following variables:

```env
# Supabase
VITE_SUPABASE_URL=your-supabase-url
VITE_SUPABASE_ANON_KEY=your-anon-key

# ZhipuAI
VITE_ZHIPU_API_KEY=your-zhipu-api-key
VITE_ZHIPU_MODEL=glm-4-flash

# App Settings
VITE_APP_NAME=Rasid Analysis Assistant
VITE_APP_ENV=development
VITE_APP_URL=http://localhost:5173
```

---

## 🧪 Testing | الاختبار

```bash
# Build the project
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

---

## 📁 Project Structure | بنية المشروع

```
راصد/
├── src/
│   ├── components/        # React components
│   │   ├── rasid/        # Rasid-specific components
│   │   └── ui/           # Shadcn UI components
│   ├── contexts/         # React contexts
│   ├── lib/              # Utilities and configurations
│   ├── pages/            # Page components
│   └── App.tsx           # Main App component
├── supabase/
│   ├── functions/        # Edge Functions
│   │   ├── rasid-auth/  # Authentication function
│   │   └── rasid-chat/  # Chat/Analysis function
│   └── migrations/       # Database migrations
├── public/              # Static assets
└── scripts/             # Utility scripts
```

---

## 🔐 Security | الأمان

- Passwords are hashed using bcrypt
- Row Level Security (RLS) policies on all tables
- JWT-based session management
- Environment variables for sensitive data
- CORS protection on Edge Functions

---

## 🐛 Troubleshooting | استكشاف الأخطاء

### Common Issues | المشاكل الشائعة

**Database connection fails:**
- Verify SUPABASE_URL and SUPABASE_ANON_KEY
- Ensure migration has been applied
- Check Supabase project status

**AI doesn't respond:**
- Verify ZHIPU_API_KEY is correct
- Ensure Edge Function is deployed
- Check API quota and limits

**Authentication errors:**
- Ensure rasid-auth function is deployed
- Check users and user_sessions tables exist
- Verify JWT secret is set

---

## 📄 License | الترخيص

All rights reserved © 2026 Rasid Platform

---

## 👥 Support | الدعم

<div dir="rtl">

للمساعدة أو الإبلاغ عن مشاكل، يرجى فتح issue في المستودع.

For help or to report issues, please open an issue in the repository.

</div>

---

<div align="center">

**Made with ❤️ for objective political analysis**

**صُنع بـ ❤️ للتحليل السياسي الموضوعي**

</div>
