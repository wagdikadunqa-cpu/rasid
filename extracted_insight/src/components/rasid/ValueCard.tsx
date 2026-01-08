import React from 'react';

interface ValueCardProps {
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  icon: React.ReactNode;
  color: string;
  isArabic: boolean;
}

const ValueCard: React.FC<ValueCardProps> = ({
  titleAr,
  titleEn,
  descriptionAr,
  descriptionEn,
  icon,
  color,
  isArabic
}) => {
  return (
    <div 
      className="group text-center p-6"
      dir={isArabic ? 'rtl' : 'ltr'}
    >
      <div className={`w-20 h-20 mx-auto rounded-full ${color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
        {icon}
      </div>
      
      <h4 className="text-lg font-bold text-gray-900 mb-2">
        {isArabic ? titleAr : titleEn}
      </h4>
      
      <p className="text-gray-600 text-sm leading-relaxed">
        {isArabic ? descriptionAr : descriptionEn}
      </p>
    </div>
  );
};

export default ValueCard;
