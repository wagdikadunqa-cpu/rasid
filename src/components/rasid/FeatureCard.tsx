import React from 'react';

interface FeatureCardProps {
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  icon: React.ReactNode;
  isArabic: boolean;
}

const FeatureCard: React.FC<FeatureCardProps> = ({
  titleAr,
  titleEn,
  descriptionAr,
  descriptionEn,
  icon,
  isArabic
}) => {
  return (
    <div 
      className="group relative bg-gradient-to-br from-white to-gray-50 rounded-2xl p-6 border border-gray-100 hover:border-[#d4af37]/30 hover:shadow-xl transition-all duration-300"
      dir={isArabic ? 'rtl' : 'ltr'}
    >
      {/* Decorative corner */}
      <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-[#d4af37]/10 to-transparent rounded-bl-[80px] rounded-tr-2xl"></div>
      
      <div className="relative">
        <div className="w-16 h-16 bg-gradient-to-br from-[#1a2332] to-[#2d3a4f] rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg">
          {icon}
        </div>
        
        <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#d4af37] transition-colors">
          {isArabic ? titleAr : titleEn}
        </h3>
        
        <p className="text-gray-600 leading-relaxed">
          {isArabic ? descriptionAr : descriptionEn}
        </p>
      </div>
    </div>
  );
};

export default FeatureCard;
