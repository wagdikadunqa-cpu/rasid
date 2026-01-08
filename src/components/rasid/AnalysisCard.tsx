import React from 'react';

interface AnalysisCardProps {
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  icon: React.ReactNode;
  category: string;
  categoryColor: string;
  isArabic: boolean;
  onClick?: () => void;
}

const AnalysisCard: React.FC<AnalysisCardProps> = ({
  titleAr,
  titleEn,
  descriptionAr,
  descriptionEn,
  icon,
  category,
  categoryColor,
  isArabic,
  onClick
}) => {
  return (
    <div
      onClick={onClick}
      className="group bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-xl hover:border-[#d4af37]/30 transition-all duration-300 cursor-pointer"
      dir={isArabic ? 'rtl' : 'ltr'}
    >
      <div className="flex items-start gap-4">
        <div className={`w-14 h-14 rounded-xl ${categoryColor} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
          {icon}
        </div>
        <div className="flex-1 min-w-0">
          <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium mb-2 ${categoryColor.replace('bg-', 'bg-opacity-20 text-').replace('/20', '')}`}>
            {category}
          </span>
          <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-[#d4af37] transition-colors">
            {isArabic ? titleAr : titleEn}
          </h3>
          <p className="text-gray-600 text-sm leading-relaxed line-clamp-2">
            {isArabic ? descriptionAr : descriptionEn}
          </p>
        </div>
      </div>
      <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
        <span className="text-sm text-gray-400">
          {isArabic ? 'اضغط للمزيد' : 'Click for more'}
        </span>
        <svg 
          className={`w-5 h-5 text-gray-400 group-hover:text-[#d4af37] transition-all group-hover:translate-x-1 ${isArabic ? 'rotate-180 group-hover:-translate-x-1' : ''}`} 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </div>
    </div>
  );
};

export default AnalysisCard;
