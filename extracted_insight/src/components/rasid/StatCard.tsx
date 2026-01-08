import React, { useState, useEffect, useRef } from 'react';

interface StatCardProps {
  value: number;
  suffix?: string;
  labelAr: string;
  labelEn: string;
  icon: React.ReactNode;
  isArabic: boolean;
}

const StatCard: React.FC<StatCardProps> = ({
  value,
  suffix = '',
  labelAr,
  labelEn,
  icon,
  isArabic
}) => {
  const [displayValue, setDisplayValue] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const duration = 2000;
    const steps = 60;
    const increment = value / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setDisplayValue(value);
        clearInterval(timer);
      } else {
        setDisplayValue(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [isVisible, value]);

  return (
    <div 
      ref={ref}
      className="text-center p-6 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20"
      dir={isArabic ? 'rtl' : 'ltr'}
    >
      <div className="w-12 h-12 mx-auto mb-4 bg-white/20 rounded-xl flex items-center justify-center">
        {icon}
      </div>
      <div className="text-4xl font-bold text-white mb-2">
        {displayValue.toLocaleString(isArabic ? 'ar-SA' : 'en-US')}{suffix}
      </div>
      <div className="text-gray-300 text-sm">
        {isArabic ? labelAr : labelEn}
      </div>
    </div>
  );
};

export default StatCard;
