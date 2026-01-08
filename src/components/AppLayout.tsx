import React, { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import ChatInterface from './rasid/ChatInterface';
import FeatureCard from './rasid/FeatureCard';
import ReportCard from './rasid/ReportCard';
import ValueCard from './rasid/ValueCard';
import StatCard from './rasid/StatCard';
import AuthModal from './rasid/AuthModal';
import UserDashboard from './rasid/UserDashboard';

interface User {
  id: string;
  email: string;
  fullName: string;
  emailVerified: boolean;
  preferredLanguage: string;
  avatarUrl?: string;
}

const AppLayout: React.FC = () => {
  const [isArabic, setIsArabic] = useState(true);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showDashboard, setShowDashboard] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [authToken, setAuthToken] = useState<string | null>(null);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  // Check for existing session on mount
  useEffect(() => {
    const checkSession = async () => {
      const token = localStorage.getItem('rasid_token');
      if (token) {
        try {
          const { data, error } = await supabase.functions.invoke('rasid-auth', {
            body: { action: 'verify-session', token }
          });
          
          if (!error && data.success) {
            setUser(data.user);
            setAuthToken(token);
            if (data.user.preferredLanguage) {
              setIsArabic(data.user.preferredLanguage === 'ar');
            }
          } else {
            localStorage.removeItem('rasid_token');
          }
        } catch (err) {
          localStorage.removeItem('rasid_token');
        }
      }
      setIsCheckingAuth(false);
    };

    checkSession();
  }, []);

  const handleAuthSuccess = (userData: User, token: string) => {
    setUser(userData);
    setAuthToken(token);
    if (userData.preferredLanguage) {
      setIsArabic(userData.preferredLanguage === 'ar');
    }
  };

  const handleLogout = async () => {
    if (authToken) {
      await supabase.functions.invoke('rasid-auth', {
        body: { action: 'logout', token: authToken }
      });
    }
    localStorage.removeItem('rasid_token');
    setUser(null);
    setAuthToken(null);
    setShowDashboard(false);
  };

  const handleUpdateUser = (updatedUser: User) => {
    setUser(updatedUser);
  };


  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    setMobileMenuOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navItems = [
    { id: 'home', labelAr: 'الرئيسية', labelEn: 'Home' },
    { id: 'features', labelAr: 'القدرات', labelEn: 'Features' },
    { id: 'chat', labelAr: 'التحليل', labelEn: 'Analysis' },
    { id: 'reports', labelAr: 'التقارير', labelEn: 'Reports' },
    { id: 'about', labelAr: 'عن راصد', labelEn: 'About' }
  ];

  const features = [
    {
      titleAr: 'التحليل السياسي',
      titleEn: 'Political Analysis',
      descriptionAr: 'تحليل شامل للأحداث السياسية والجيوسياسية مع تقديم السياق التاريخي والتداعيات المحتملة',
      descriptionEn: 'Comprehensive analysis of political and geopolitical events with historical context and potential implications',
      icon: <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
    },
    {
      titleAr: 'الرصد الإعلامي',
      titleEn: 'Media Monitoring',
      descriptionAr: 'متابعة التغطية الإعلامية وتحليل التوجهات والروايات المختلفة في وسائل الإعلام',
      descriptionEn: 'Track media coverage and analyze different narratives and trends across media outlets',
      icon: <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
    },
    {
      titleAr: 'الملخصات التنفيذية',
      titleEn: 'Executive Summaries',
      descriptionAr: 'إعداد ملخصات موجزة ومركزة للمسؤولين وصناع القرار مع التوصيات العملية',
      descriptionEn: 'Prepare concise summaries for executives and decision-makers with actionable recommendations',
      icon: <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
    },
    {
      titleAr: 'تحليل الخطاب',
      titleEn: 'Discourse Analysis',
      descriptionAr: 'تفكيك الخطابات والتصريحات السياسية وتحليل الرسائل الصريحة والضمنية',
      descriptionEn: 'Deconstruct political speeches and statements, analyzing explicit and implicit messages',
      icon: <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
    },
    {
      titleAr: 'رصد التوجهات',
      titleEn: 'Trend Detection',
      descriptionAr: 'اكتشاف الأنماط والتوجهات الناشئة في المشهد السياسي والإعلامي',
      descriptionEn: 'Discover emerging patterns and trends in the political and media landscape',
      icon: <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
    },
    {
      titleAr: 'تحليل الأزمات',
      titleEn: 'Crisis Analysis',
      descriptionAr: 'تقييم سريع للأزمات مع تقديم السيناريوهات المحتملة والتوصيات',
      descriptionEn: 'Rapid crisis assessment with potential scenarios and recommendations',
      icon: <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
    }
  ];

  const sampleReports = [
    {
      titleAr: 'تحليل: مستقبل العلاقات الخليجية',
      titleEn: 'Analysis: Future of Gulf Relations',
      summaryAr: 'نظرة تحليلية على مسار العلاقات بين دول مجلس التعاون الخليجي والتحديات والفرص المستقبلية',
      summaryEn: 'An analytical look at the trajectory of GCC relations and future challenges and opportunities',
      contentAr: `## السياق التاريخي
شهدت العلاقات الخليجية تحولات جوهرية خلال العقد الأخير، تراوحت بين فترات التوتر والتقارب.

## الأطراف الرئيسية
- المملكة العربية السعودية: الدور القيادي في المنظومة الخليجية
- الإمارات العربية المتحدة: الشريك الاستراتيجي الأبرز
- قطر: العودة للمنظومة بعد الأزمة
- الكويت وعُمان: دور الوساطة التقليدي

## التداعيات المحتملة
1. تعزيز التكامل الاقتصادي
2. توحيد المواقف تجاه التحديات الإقليمية
3. تطوير منظومة الدفاع المشترك

## السيناريوهات
**السيناريو الأول:** استمرار التقارب وتعميق التعاون
**السيناريو الثاني:** تقارب محدود مع بقاء بعض الخلافات
**السيناريو الثالث:** عودة التوترات بسبب ملفات إقليمية`,
      contentEn: `## Historical Context
Gulf relations have witnessed fundamental transformations over the past decade, ranging between periods of tension and rapprochement.

## Key Parties
- Saudi Arabia: Leadership role in the Gulf system
- UAE: The most prominent strategic partner
- Qatar: Return to the system after the crisis
- Kuwait and Oman: Traditional mediation role

## Potential Implications
1. Strengthening economic integration
2. Unifying positions on regional challenges
3. Developing joint defense system

## Scenarios
**Scenario One:** Continued rapprochement and deepening cooperation
**Scenario Two:** Limited rapprochement with some remaining differences
**Scenario Three:** Return of tensions due to regional files`,
      date: '2026-01-07',
      category: isArabic ? 'سياسي' : 'Political',
      categoryColor: 'bg-blue-600',
      readTime: 5
    },
    {
      titleAr: 'رصد: التغطية الإعلامية للقمة العربية',
      titleEn: 'Monitoring: Media Coverage of Arab Summit',
      summaryAr: 'تحليل مقارن للتغطية الإعلامية العربية والدولية لأعمال القمة العربية الأخيرة',
      summaryEn: 'Comparative analysis of Arab and international media coverage of the recent Arab Summit',
      contentAr: `## نطاق الرصد
تم رصد 50 مصدراً إعلامياً عربياً ودولياً خلال فترة انعقاد القمة.

## توزيع التغطية
- الإعلام العربي الرسمي: تغطية إيجابية مع التركيز على الإنجازات
- الإعلام العربي المستقل: تغطية متوازنة مع بعض النقد
- الإعلام الغربي: تركيز على الملفات الخلافية

## المصطلحات السائدة
- "التضامن العربي" - الأكثر استخداماً في الإعلام الرسمي
- "التحديات المشتركة" - مصطلح محايد شائع
- "الانقسامات" - استخدام محدود في الإعلام الغربي

## الخلاصة
تعكس التغطية الإعلامية تباين المواقف والأولويات بين المنصات المختلفة`,
      contentEn: `## Monitoring Scope
50 Arab and international media sources were monitored during the summit period.

## Coverage Distribution
- Official Arab media: Positive coverage focusing on achievements
- Independent Arab media: Balanced coverage with some criticism
- Western media: Focus on controversial issues

## Prevalent Terms
- "Arab solidarity" - Most used in official media
- "Common challenges" - Common neutral term
- "Divisions" - Limited use in Western media

## Conclusion
Media coverage reflects varying positions and priorities across different platforms`,
      date: '2026-01-05',
      category: isArabic ? 'إعلامي' : 'Media',
      categoryColor: 'bg-purple-600',
      readTime: 4
    },
    {
      titleAr: 'ملخص تنفيذي: الوضع الاقتصادي الإقليمي',
      titleEn: 'Executive Summary: Regional Economic Situation',
      summaryAr: 'ملخص موجز للمؤشرات الاقتصادية الرئيسية في منطقة الشرق الأوسط وشمال أفريقيا',
      summaryEn: 'Brief summary of key economic indicators in the MENA region',
      contentAr: `## الموقف الراهن
تشهد المنطقة تعافياً اقتصادياً متفاوتاً بين الدول المصدرة والمستوردة للنفط.

## المؤشرات الرئيسية
| المؤشر | الوضع | الاتجاه |
|--------|-------|---------|
| النمو الاقتصادي | 3.2% | ↑ |
| التضخم | 8.5% | ↓ |
| البطالة | 11% | → |

## التوصيات
1. تسريع برامج التنويع الاقتصادي
2. تعزيز التكامل الاقتصادي الإقليمي
3. الاستثمار في رأس المال البشري

## نقاط المراقبة
- أسعار النفط العالمية
- السياسات النقدية للبنوك المركزية الكبرى
- التوترات الجيوسياسية`,
      contentEn: `## Current Situation
The region is experiencing uneven economic recovery between oil-exporting and importing countries.

## Key Indicators
| Indicator | Status | Trend |
|-----------|--------|-------|
| Economic Growth | 3.2% | ↑ |
| Inflation | 8.5% | ↓ |
| Unemployment | 11% | → |

## Recommendations
1. Accelerate economic diversification programs
2. Strengthen regional economic integration
3. Invest in human capital

## Monitoring Points
- Global oil prices
- Monetary policies of major central banks
- Geopolitical tensions`,
      date: '2026-01-03',
      category: isArabic ? 'اقتصادي' : 'Economic',
      categoryColor: 'bg-green-600',
      readTime: 3
    },
    {
      titleAr: 'تقييم: الأمن الإقليمي والتحديات',
      titleEn: 'Assessment: Regional Security and Challenges',
      summaryAr: 'تقييم شامل للتحديات الأمنية في المنطقة والجهود المبذولة لمواجهتها',
      summaryEn: 'Comprehensive assessment of security challenges in the region and efforts to address them',
      contentAr: `## التحديات الأمنية الرئيسية
1. التنظيمات المتطرفة
2. الصراعات المسلحة
3. الأمن السيبراني
4. أمن الطاقة

## الجهود الإقليمية
- تعزيز التعاون الاستخباراتي
- تطوير القدرات الدفاعية المشتركة
- مكافحة تمويل الإرهاب

## التوقعات
تشير المعطيات إلى استمرار التحديات مع تطور في أساليب المواجهة`,
      contentEn: `## Key Security Challenges
1. Extremist organizations
2. Armed conflicts
3. Cybersecurity
4. Energy security

## Regional Efforts
- Strengthening intelligence cooperation
- Developing joint defense capabilities
- Combating terrorism financing

## Outlook
Data indicates continued challenges with evolving response methods`,
      date: '2026-01-01',
      category: isArabic ? 'أمني' : 'Security',
      categoryColor: 'bg-red-600',
      readTime: 4
    }
  ];

  const values = [
    {
      titleAr: 'الحياد',
      titleEn: 'Neutrality',
      descriptionAr: 'عدم الانحياز لأي طرف سياسي أو أيديولوجي',
      descriptionEn: 'No bias towards any political party or ideology',
      icon: <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" /></svg>,
      color: 'bg-gradient-to-br from-blue-500 to-blue-700'
    },
    {
      titleAr: 'الدقة',
      titleEn: 'Accuracy',
      descriptionAr: 'الاعتماد على مصادر موثوقة ومعلومات مؤكدة',
      descriptionEn: 'Relying on reliable sources and verified information',
      icon: <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
      color: 'bg-gradient-to-br from-green-500 to-green-700'
    },
    {
      titleAr: 'العمق',
      titleEn: 'Depth',
      descriptionAr: 'تقديم تحليل يتجاوز السطح إلى الجذور',
      descriptionEn: 'Providing analysis that goes beyond the surface to the roots',
      icon: <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>,
      color: 'bg-gradient-to-br from-purple-500 to-purple-700'
    },
    {
      titleAr: 'الوضوح',
      titleEn: 'Clarity',
      descriptionAr: 'إيصال المعلومات بأسلوب سهل ومفهوم',
      descriptionEn: 'Delivering information in an easy and understandable manner',
      icon: <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>,
      color: 'bg-gradient-to-br from-yellow-500 to-orange-600'
    },
    {
      titleAr: 'المسؤولية',
      titleEn: 'Responsibility',
      descriptionAr: 'إدراك أثر التحليل على القرارات والرأي العام',
      descriptionEn: 'Understanding the impact of analysis on decisions and public opinion',
      icon: <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>,
      color: 'bg-gradient-to-br from-red-500 to-red-700'
    }
  ];

  return (
    <div className={`min-h-screen bg-gray-50 ${isArabic ? 'font-arabic' : 'font-sans'}`} dir={isArabic ? 'rtl' : 'ltr'}>
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-[#1a2332] to-[#2d3a4f] rounded-xl flex items-center justify-center shadow-lg">
                <svg className="w-6 h-6 text-[#d4af37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
              <span className="text-xl font-bold text-[#1a2332]">
                {isArabic ? 'راصد' : 'Rasid'}
              </span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-1">
              {navItems.map(item => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    activeSection === item.id
                      ? 'bg-[#1a2332] text-white'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  {isArabic ? item.labelAr : item.labelEn}
                </button>
              ))}
            </div>

            {/* Auth & Language Toggle */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsArabic(!isArabic)}
                className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-medium text-gray-700 transition-colors"
              >
                {isArabic ? 'EN' : 'عربي'}
              </button>

              {/* User Auth Button */}
              {!isCheckingAuth && (
                user ? (
                  <button
                    onClick={() => setShowDashboard(true)}
                    className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#d4af37] to-[#b8962e] text-white rounded-lg text-sm font-medium hover:shadow-lg transition-all"
                  >
                    <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center text-xs font-bold">
                      {user.fullName?.charAt(0) || user.email.charAt(0).toUpperCase()}
                    </div>
                    <span className="hidden sm:inline">{user.fullName || (isArabic ? 'حسابي' : 'My Account')}</span>
                  </button>
                ) : (
                  <button
                    onClick={() => setShowAuthModal(true)}
                    className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#1a2332] to-[#2d3a4f] text-white rounded-lg text-sm font-medium hover:shadow-lg transition-all"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    <span className="hidden sm:inline">{isArabic ? 'تسجيل الدخول' : 'Sign In'}</span>
                  </button>
                )
              )}
              
              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {mobileMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>

          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-gray-100">
              {navItems.map(item => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`block w-full text-${isArabic ? 'right' : 'left'} px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                    activeSection === item.id
                      ? 'bg-[#1a2332] text-white'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  {isArabic ? item.labelAr : item.labelEn}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center pt-16 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a2332] via-[#2d3a4f] to-[#1a2332]">
          {/* Animated Grid Pattern */}
          <div className="absolute inset-0 opacity-10">
            <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5"/>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
          </div>
          {/* Decorative Elements */}
          <div className="absolute top-20 left-10 w-72 h-72 bg-[#d4af37]/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#d4af37]/5 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Hero Content */}
            <div className={`${isArabic ? 'lg:order-2' : ''}`}>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full mb-6">
                <span className="w-2 h-2 bg-[#d4af37] rounded-full animate-pulse"></span>
                <span className="text-gray-300 text-sm">
                  {isArabic ? 'منصة التحليل السياسي والإعلامي' : 'Political & Media Analysis Platform'}
                </span>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
                {isArabic ? (
                  <>
                    <span className="text-[#d4af37]">راصد</span>
                    <br />
                    عينك على المشهد
                  </>
                ) : (
                  <>
                    <span className="text-[#d4af37]">Rasid</span>
                    <br />
                    Your Eye on the Scene
                  </>
                )}
              </h1>
              
              <p className="text-xl text-gray-300 mb-8 leading-relaxed max-w-xl">
                {isArabic 
                  ? 'مساعد ذكي متخصص في التحليل السياسي والرصد الإعلامي، يقدم تحليلات موضوعية ومحايدة لصناع القرار والباحثين والإعلاميين.'
                  : 'An intelligent assistant specialized in political analysis and media monitoring, providing objective and neutral analysis for decision-makers, researchers, and journalists.'}
              </p>

              <div className="flex flex-wrap gap-4">
                <button 
                  onClick={() => scrollToSection('chat')}
                  className="px-8 py-4 bg-gradient-to-r from-[#d4af37] to-[#b8962e] text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-[#d4af37]/30 transition-all transform hover:-translate-y-1"
                >
                  {isArabic ? 'ابدأ التحليل' : 'Start Analysis'}
                </button>
                <button 
                  onClick={() => scrollToSection('about')}
                  className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-xl border border-white/20 hover:bg-white/20 transition-all"
                >
                  {isArabic ? 'تعرف أكثر' : 'Learn More'}
                </button>
              </div>
            </div>

            {/* Hero Visual */}
            <div className={`${isArabic ? 'lg:order-1' : ''}`}>
              <div className="relative">
                {/* Main Card */}
                <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-14 h-14 bg-gradient-to-br from-[#d4af37] to-[#b8962e] rounded-2xl flex items-center justify-center">
                      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-white font-bold text-lg">{isArabic ? 'راصد' : 'Rasid'}</h3>
                      <p className="text-gray-400 text-sm">{isArabic ? 'جاهز للتحليل' : 'Ready to analyze'}</p>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="bg-white/5 rounded-xl p-4">
                      <p className="text-gray-300 text-sm">
                        {isArabic 
                          ? '💡 حلل العلاقات الخليجية الإيرانية في ضوء التطورات الأخيرة'
                          : '💡 Analyze Gulf-Iranian relations in light of recent developments'}
                      </p>
                    </div>
                    <div className="bg-[#d4af37]/20 rounded-xl p-4 border border-[#d4af37]/30">
                      <p className="text-gray-200 text-sm leading-relaxed">
                        {isArabic 
                          ? 'تشهد العلاقات الخليجية الإيرانية تحولات ملحوظة، حيث تتقاطع المصالح الاقتصادية مع التنافس الإقليمي...'
                          : 'Gulf-Iranian relations are witnessing notable transformations, where economic interests intersect with regional competition...'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Floating Elements */}
                <div className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl flex items-center justify-center shadow-xl animate-bounce" style={{ animationDuration: '3s' }}>
                  <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-700 rounded-2xl flex items-center justify-center shadow-xl animate-bounce" style={{ animationDuration: '4s', animationDelay: '1s' }}>
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6">
            <StatCard
              value={1000}
              suffix="+"
              labelAr="تحليل منجز"
              labelEn="Analyses Completed"
              icon={<svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>}
              isArabic={isArabic}
            />
            <StatCard
              value={50}
              suffix="+"
              labelAr="مصدر إعلامي"
              labelEn="Media Sources"
              icon={<svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" /></svg>}
              isArabic={isArabic}
            />
            <StatCard
              value={22}
              labelAr="دولة مغطاة"
              labelEn="Countries Covered"
              icon={<svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
              isArabic={isArabic}
            />
            <StatCard
              value={99}
              suffix="%"
              labelAr="دقة التحليل"
              labelEn="Analysis Accuracy"
              icon={<svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
              isArabic={isArabic}
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 bg-[#d4af37]/10 text-[#d4af37] rounded-full text-sm font-medium mb-4">
              {isArabic ? 'القدرات' : 'Capabilities'}
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              {isArabic ? 'ماذا يقدم راصد؟' : 'What Does Rasid Offer?'}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {isArabic 
                ? 'مجموعة متكاملة من الأدوات التحليلية المصممة لدعم صناع القرار والباحثين والإعلاميين'
                : 'A comprehensive set of analytical tools designed to support decision-makers, researchers, and journalists'}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <FeatureCard
                key={index}
                titleAr={feature.titleAr}
                titleEn={feature.titleEn}
                descriptionAr={feature.descriptionAr}
                descriptionEn={feature.descriptionEn}
                icon={feature.icon}
                isArabic={isArabic}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Chat Section */}
      <section id="chat" className="py-24 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 bg-[#1a2332] text-white rounded-full text-sm font-medium mb-4">
              {isArabic ? 'التحليل التفاعلي' : 'Interactive Analysis'}
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              {isArabic ? 'تحدث مع راصد' : 'Chat with Rasid'}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {isArabic 
                ? 'اطرح أسئلتك واحصل على تحليلات موضوعية ومتوازنة في الوقت الفعلي'
                : 'Ask your questions and get objective, balanced analysis in real-time'}
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <ChatInterface isArabic={isArabic} />
          </div>
        </div>
      </section>

      {/* Reports Section */}
      <section id="reports" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 bg-[#d4af37]/10 text-[#d4af37] rounded-full text-sm font-medium mb-4">
              {isArabic ? 'نماذج التقارير' : 'Sample Reports'}
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              {isArabic ? 'تقارير وتحليلات' : 'Reports & Analyses'}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {isArabic 
                ? 'نماذج من التقارير والتحليلات التي يقدمها راصد'
                : 'Examples of reports and analyses provided by Rasid'}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {sampleReports.map((report, index) => (
              <ReportCard
                key={index}
                titleAr={report.titleAr}
                titleEn={report.titleEn}
                summaryAr={report.summaryAr}
                summaryEn={report.summaryEn}
                contentAr={report.contentAr}
                contentEn={report.contentEn}
                date={report.date}
                category={report.category}
                categoryColor={report.categoryColor}
                readTime={report.readTime}
                isArabic={isArabic}
              />
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-gradient-to-br from-[#1a2332] to-[#2d3a4f]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 bg-white/10 text-[#d4af37] rounded-full text-sm font-medium mb-4">
              {isArabic ? 'عن راصد' : 'About Rasid'}
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              {isArabic ? 'قيمنا ومبادئنا' : 'Our Values & Principles'}
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              {isArabic 
                ? 'نلتزم بمجموعة من القيم الأساسية التي توجه عملنا وتحليلاتنا'
                : 'We are committed to a set of core values that guide our work and analyses'}
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {values.map((value, index) => (
              <ValueCard
                key={index}
                titleAr={value.titleAr}
                titleEn={value.titleEn}
                descriptionAr={value.descriptionAr}
                descriptionEn={value.descriptionEn}
                icon={value.icon}
                color={value.color}
                isArabic={isArabic}
              />
            ))}
          </div>

          {/* Mission & Vision */}
          <div className="mt-20 grid md:grid-cols-2 gap-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <div className="w-14 h-14 bg-gradient-to-br from-[#d4af37] to-[#b8962e] rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">
                {isArabic ? 'الرؤية' : 'Vision'}
              </h3>
              <p className="text-gray-300 leading-relaxed">
                {isArabic 
                  ? 'تمكين صناع القرار والإعلاميين والباحثين من فهم المشهد السياسي والإعلامي العربي بدقة وعمق، ليكونوا قادرين على اتخاذ قرارات مستنيرة.'
                  : 'Empowering decision-makers, journalists, and researchers to understand the Arab political and media landscape with accuracy and depth, enabling them to make informed decisions.'}
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <div className="w-14 h-14 bg-gradient-to-br from-[#d4af37] to-[#b8962e] rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">
                {isArabic ? 'الرسالة' : 'Mission'}
              </h3>
              <p className="text-gray-300 leading-relaxed">
                {isArabic 
                  ? 'تقديم تحليلات سياسية وإعلامية موضوعية ومحايدة، تساعد على فهم الأحداث والتوجهات، وتدعم صناعة القرار بمعلومات دقيقة وموثوقة.'
                  : 'Providing objective and neutral political and media analyses that help understand events and trends, supporting decision-making with accurate and reliable information.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0f1419] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12">
            {/* Brand */}
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-[#d4af37] to-[#b8962e] rounded-xl flex items-center justify-center">
                  <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </div>
                <span className="text-2xl font-bold">{isArabic ? 'راصد' : 'Rasid'}</span>
              </div>
              <p className="text-gray-400 leading-relaxed max-w-md">
                {isArabic 
                  ? 'منصة ذكاء اصطناعي متخصصة في التحليل السياسي والرصد الإعلامي، تقدم تحليلات موضوعية ومحايدة لصناع القرار والباحثين والإعلاميين.'
                  : 'An AI platform specialized in political analysis and media monitoring, providing objective and neutral analyses for decision-makers, researchers, and journalists.'}
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-semibold mb-6">{isArabic ? 'روابط سريعة' : 'Quick Links'}</h4>
              <ul className="space-y-3">
                {navItems.map(item => (
                  <li key={item.id}>
                    <button
                      onClick={() => scrollToSection(item.id)}
                      className="text-gray-400 hover:text-[#d4af37] transition-colors"
                    >
                      {isArabic ? item.labelAr : item.labelEn}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-lg font-semibold mb-6">{isArabic ? 'تواصل معنا' : 'Contact Us'}</h4>
              <ul className="space-y-3">
                <li className="flex items-center gap-3 text-gray-400">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  support@rasid.ai
                </li>
                <li className="flex items-center gap-3 text-gray-400">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                  </svg>
                  www.rasid.ai
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-sm">
              {isArabic 
                ? '© 2026 راصد. جميع الحقوق محفوظة.'
                : '© 2026 Rasid. All rights reserved.'}
            </p>
            <div className="flex items-center gap-6">
              <button className="text-gray-500 hover:text-[#d4af37] text-sm transition-colors">
                {isArabic ? 'سياسة الخصوصية' : 'Privacy Policy'}
              </button>
              <button className="text-gray-500 hover:text-[#d4af37] text-sm transition-colors">
                {isArabic ? 'شروط الاستخدام' : 'Terms of Use'}
              </button>
              <button className="text-gray-500 hover:text-[#d4af37] text-sm transition-colors">
                {isArabic ? 'الأخلاقيات' : 'Ethics'}
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Auth Modal */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        isArabic={isArabic}
        onAuthSuccess={handleAuthSuccess}
      />

      {/* User Dashboard */}
      {user && authToken && (
        <UserDashboard
          isOpen={showDashboard}
          onClose={() => setShowDashboard(false)}
          isArabic={isArabic}
          user={user}
          token={authToken}
          onLogout={handleLogout}
          onUpdateUser={handleUpdateUser}
        />
      )}
    </div>
  );
};

export default AppLayout;
