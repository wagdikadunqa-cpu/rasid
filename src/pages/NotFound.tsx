import React from 'react';
import { useNavigate } from 'react-router-dom';

const NotFound: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        {/* 404 Icon */}
        <div className="mb-8">
          <div className="inline-flex items-center justify-center w-32 h-32 bg-gradient-to-br from-[#1a2332] to-[#2d3a4f] rounded-full shadow-2xl">
            <svg className="w-16 h-16 text-[#d4af37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
        </div>

        {/* Error Message */}
        <h1 className="text-6xl font-bold text-gray-900 mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-gray-800 mb-3">
          <span className="block">الصفحة غير موجودة</span>
          <span className="block text-xl text-gray-600 mt-2">Page Not Found</span>
        </h2>
        <p className="text-gray-600 mb-8 leading-relaxed">
          <span className="block mb-2">عذراً، الصفحة التي تبحث عنها غير موجودة.</span>
          <span className="block text-sm">Sorry, the page you're looking for doesn't exist.</span>
        </p>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={() => navigate('/')}
            className="px-6 py-3 bg-gradient-to-r from-[#d4af37] to-[#b8962e] text-white font-semibold rounded-xl hover:shadow-lg transition-all transform hover:-translate-y-0.5"
          >
            العودة للرئيسية / Go Home
          </button>
          <button
            onClick={() => navigate(-1)}
            className="px-6 py-3 bg-white text-gray-700 font-semibold rounded-xl border border-gray-300 hover:bg-gray-50 transition-all"
          >
            رجوع / Go Back
          </button>
        </div>

        {/* Decorative Elements */}
        <div className="mt-12 text-sm text-gray-500">
          <p>راصد - منصة التحليل السياسي والإعلامي</p>
          <p className="mt-1">Rasid - Political & Media Analysis Platform</p>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
