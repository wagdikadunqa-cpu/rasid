import React, { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';

interface User {
  id: string;
  email: string;
  fullName: string;
  emailVerified: boolean;
  preferredLanguage: string;
  avatarUrl?: string;
}

interface AnalysisItem {
  id: string;
  query: string;
  response: string;
  analysis_type: string;
  created_at: string;
}

interface BookmarkItem {
  id: string;
  report_id: string;
  report_title: string;
  report_category: string;
  created_at: string;
}

interface UserDashboardProps {
  isOpen: boolean;
  onClose: () => void;
  isArabic: boolean;
  user: User;
  token: string;
  onLogout: () => void;
  onUpdateUser: (user: User) => void;
}

type DashboardTab = 'overview' | 'history' | 'bookmarks' | 'settings';

const UserDashboard: React.FC<UserDashboardProps> = ({
  isOpen,
  onClose,
  isArabic,
  user,
  token,
  onLogout,
  onUpdateUser
}) => {
  const [activeTab, setActiveTab] = useState<DashboardTab>('overview');
  const [analysisHistory, setAnalysisHistory] = useState<AnalysisItem[]>([]);
  const [bookmarks, setBookmarks] = useState<BookmarkItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [editName, setEditName] = useState(user.fullName);
  const [isSaving, setIsSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState('');

  useEffect(() => {
    if (isOpen) {
      loadUserData();
    }
  }, [isOpen, activeTab]);

  const loadUserData = async () => {
    setIsLoading(true);
    try {
      if (activeTab === 'history' || activeTab === 'overview') {
        const { data: history } = await supabase
          .from('analysis_history')
          .select('*')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false })
          .limit(activeTab === 'overview' ? 5 : 50);
        
        setAnalysisHistory(history || []);
      }

      if (activeTab === 'bookmarks' || activeTab === 'overview') {
        const { data: bookmarkData } = await supabase
          .from('bookmarked_reports')
          .select('*')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false });
        
        setBookmarks(bookmarkData || []);
      }
    } catch (error) {
      console.error('Error loading user data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdateProfile = async () => {
    setIsSaving(true);
    setSaveMessage('');

    try {
      const { data, error } = await supabase.functions.invoke('rasid-auth', {
        body: {
          action: 'update-profile',
          token,
          fullName: editName,
          preferredLanguage: isArabic ? 'ar' : 'en'
        }
      });

      if (error) throw error;

      if (data.success) {
        onUpdateUser(data.user);
        setSaveMessage(isArabic ? 'تم الحفظ بنجاح' : 'Saved successfully');
        setTimeout(() => setSaveMessage(''), 3000);
      }
    } catch (error) {
      setSaveMessage(isArabic ? 'فشل الحفظ' : 'Save failed');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteHistory = async (id: string) => {
    try {
      await supabase.from('analysis_history').delete().eq('id', id);
      setAnalysisHistory(prev => prev.filter(item => item.id !== id));
    } catch (error) {
      console.error('Error deleting history:', error);
    }
  };

  const handleRemoveBookmark = async (id: string) => {
    try {
      await supabase.from('bookmarked_reports').delete().eq('id', id);
      setBookmarks(prev => prev.filter(item => item.id !== id));
    } catch (error) {
      console.error('Error removing bookmark:', error);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString(isArabic ? 'ar-SA' : 'en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getAnalysisTypeLabel = (type: string) => {
    const labels: Record<string, { ar: string; en: string }> = {
      general: { ar: 'عام', en: 'General' },
      political: { ar: 'سياسي', en: 'Political' },
      media: { ar: 'إعلامي', en: 'Media' },
      executive: { ar: 'تنفيذي', en: 'Executive' }
    };
    return labels[type]?.[isArabic ? 'ar' : 'en'] || type;
  };

  if (!isOpen) return null;

  const tabs: { id: DashboardTab; labelAr: string; labelEn: string; icon: React.ReactNode }[] = [
    {
      id: 'overview',
      labelAr: 'نظرة عامة',
      labelEn: 'Overview',
      icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>
    },
    {
      id: 'history',
      labelAr: 'سجل التحليلات',
      labelEn: 'Analysis History',
      icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
    },
    {
      id: 'bookmarks',
      labelAr: 'المحفوظات',
      labelEn: 'Bookmarks',
      icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" /></svg>
    },
    {
      id: 'settings',
      labelAr: 'الإعدادات',
      labelEn: 'Settings',
      icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div 
        className="relative bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col"
        dir={isArabic ? 'rtl' : 'ltr'}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-[#1a2332] to-[#2d3a4f] px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-[#d4af37] to-[#b8962e] rounded-xl flex items-center justify-center text-white font-bold text-lg">
              {user.fullName?.charAt(0) || user.email.charAt(0).toUpperCase()}
            </div>
            <div>
              <h2 className="text-white font-bold text-lg">{user.fullName || user.email}</h2>
              <p className="text-gray-300 text-sm">{user.email}</p>
            </div>
          </div>
          <button onClick={onClose} className="text-gray-300 hover:text-white transition-colors p-2">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200 px-6">
          <div className="flex gap-1 overflow-x-auto">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'border-[#d4af37] text-[#d4af37]'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab.icon}
                {isArabic ? tab.labelAr : tab.labelEn}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {isLoading ? (
            <div className="flex items-center justify-center h-48">
              <svg className="animate-spin w-8 h-8 text-[#d4af37]" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            </div>
          ) : (
            <>
              {/* Overview Tab */}
              {activeTab === 'overview' && (
                <div className="space-y-6">
                  {/* Stats */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4">
                      <div className="text-3xl font-bold text-blue-600">{analysisHistory.length}</div>
                      <div className="text-sm text-blue-700">{isArabic ? 'تحليل' : 'Analyses'}</div>
                    </div>
                    <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-4">
                      <div className="text-3xl font-bold text-purple-600">{bookmarks.length}</div>
                      <div className="text-sm text-purple-700">{isArabic ? 'محفوظ' : 'Bookmarks'}</div>
                    </div>
                    <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-4">
                      <div className="text-3xl font-bold text-green-600">
                        {user.emailVerified ? (isArabic ? 'مؤكد' : 'Verified') : (isArabic ? 'غير مؤكد' : 'Unverified')}
                      </div>
                      <div className="text-sm text-green-700">{isArabic ? 'البريد' : 'Email'}</div>
                    </div>
                    <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-4">
                      <div className="text-3xl font-bold text-orange-600">{isArabic ? 'عربي' : 'EN'}</div>
                      <div className="text-sm text-orange-700">{isArabic ? 'اللغة' : 'Language'}</div>
                    </div>
                  </div>

                  {/* Recent Activity */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">
                      {isArabic ? 'النشاط الأخير' : 'Recent Activity'}
                    </h3>
                    {analysisHistory.length > 0 ? (
                      <div className="space-y-3">
                        {analysisHistory.slice(0, 5).map(item => (
                          <div key={item.id} className="bg-gray-50 rounded-xl p-4">
                            <div className="flex items-start justify-between gap-4">
                              <div className="flex-1 min-w-0">
                                <p className="text-gray-900 font-medium truncate">{item.query}</p>
                                <div className="flex items-center gap-2 mt-1">
                                  <span className="text-xs px-2 py-1 bg-[#d4af37]/10 text-[#d4af37] rounded-full">
                                    {getAnalysisTypeLabel(item.analysis_type)}
                                  </span>
                                  <span className="text-xs text-gray-400">{formatDate(item.created_at)}</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-gray-500 text-center py-8">
                        {isArabic ? 'لا يوجد نشاط بعد' : 'No activity yet'}
                      </p>
                    )}
                  </div>
                </div>
              )}

              {/* History Tab */}
              {activeTab === 'history' && (
                <div className="space-y-4">
                  {analysisHistory.length > 0 ? (
                    analysisHistory.map(item => (
                      <div key={item.id} className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1 min-w-0">
                            <p className="text-gray-900 font-medium mb-2">{item.query}</p>
                            <p className="text-gray-600 text-sm line-clamp-3">{item.response}</p>
                            <div className="flex items-center gap-2 mt-3">
                              <span className="text-xs px-2 py-1 bg-[#d4af37]/10 text-[#d4af37] rounded-full">
                                {getAnalysisTypeLabel(item.analysis_type)}
                              </span>
                              <span className="text-xs text-gray-400">{formatDate(item.created_at)}</span>
                            </div>
                          </div>
                          <button
                            onClick={() => handleDeleteHistory(item.id)}
                            className="text-gray-400 hover:text-red-500 transition-colors p-1"
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-12">
                      <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <p className="text-gray-500">{isArabic ? 'لا يوجد سجل تحليلات' : 'No analysis history'}</p>
                    </div>
                  )}
                </div>
              )}

              {/* Bookmarks Tab */}
              {activeTab === 'bookmarks' && (
                <div className="space-y-4">
                  {bookmarks.length > 0 ? (
                    bookmarks.map(item => (
                      <div key={item.id} className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                        <div className="flex items-center justify-between gap-4">
                          <div className="flex-1 min-w-0">
                            <p className="text-gray-900 font-medium">{item.report_title}</p>
                            <div className="flex items-center gap-2 mt-2">
                              <span className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded-full">
                                {item.report_category}
                              </span>
                              <span className="text-xs text-gray-400">{formatDate(item.created_at)}</span>
                            </div>
                          </div>
                          <button
                            onClick={() => handleRemoveBookmark(item.id)}
                            className="text-gray-400 hover:text-red-500 transition-colors p-1"
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                          </button>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-12">
                      <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                      </svg>
                      <p className="text-gray-500">{isArabic ? 'لا يوجد محفوظات' : 'No bookmarks'}</p>
                    </div>
                  )}
                </div>
              )}

              {/* Settings Tab */}
              {activeTab === 'settings' && (
                <div className="space-y-6 max-w-lg">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {isArabic ? 'الاسم الكامل' : 'Full Name'}
                    </label>
                    <input
                      type="text"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#d4af37]/50 focus:border-[#d4af37]"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {isArabic ? 'البريد الإلكتروني' : 'Email'}
                    </label>
                    <input
                      type="email"
                      value={user.email}
                      disabled
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl bg-gray-50 text-gray-500"
                      dir="ltr"
                    />
                  </div>

                  {saveMessage && (
                    <div className={`p-3 rounded-xl text-sm ${saveMessage.includes('success') || saveMessage.includes('نجاح') ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                      {saveMessage}
                    </div>
                  )}

                  <button
                    onClick={handleUpdateProfile}
                    disabled={isSaving}
                    className="w-full py-3 bg-gradient-to-r from-[#d4af37] to-[#b8962e] text-white font-semibold rounded-xl hover:shadow-lg transition-all disabled:opacity-50"
                  >
                    {isSaving ? (isArabic ? 'جاري الحفظ...' : 'Saving...') : (isArabic ? 'حفظ التغييرات' : 'Save Changes')}
                  </button>

                  <hr className="border-gray-200" />

                  <button
                    onClick={onLogout}
                    className="w-full py-3 bg-red-50 text-red-600 font-semibold rounded-xl hover:bg-red-100 transition-all flex items-center justify-center gap-2"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                    </svg>
                    {isArabic ? 'تسجيل الخروج' : 'Sign Out'}
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
