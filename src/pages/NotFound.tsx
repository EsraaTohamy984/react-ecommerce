import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { Ghost, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  const { language } = useLanguage();

  return (
    <div className="flex flex-col items-center justify-center py-32 text-center gap-6">
      <Ghost size={80} className="opacity-20 animate-bounce" />
      <div>
        <h1 className="text-6xl font-black tracking-tighter mb-4">404</h1>
        <p className="text-xl text-zinc-500 dark:text-zinc-400">
          {language === 'en' ? 'Page not found' : 'الصفحة غير موجودة'}
        </p>
      </div>
      <Link 
        to="/" 
        className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest hover:opacity-70 transition-opacity"
      >
        <ArrowLeft size={18} />
        {language === 'en' ? 'Back to safety' : 'العودة للأمان'}
      </Link>
    </div>
  );
}
