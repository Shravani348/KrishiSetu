import React from 'react';
import { Languages } from 'lucide-react';

export default function LanguageToggle({ language, setLanguage }) {
  
  const handleLanguageChange = (langCode) => {
    // 1. Update your React state
    setLanguage(langCode);
    
    // 2. Secretly trigger the hidden Google Translate dropdown
    const selectField = document.querySelector(".goog-te-combo");
    if (selectField) {
      selectField.value = langCode;
      selectField.dispatchEvent(new Event("change"));
    }
  };

  return (
    <div className="flex items-center space-x-2 bg-white/5 backdrop-blur-md border border-white/10 rounded-full px-3 py-1.5 shadow-sm w-max">
      <Languages size={16} className="text-husk-cream/80" />
      <button 
        onClick={() => handleLanguageChange('en')}
        className={`text-xs font-bold font-sans transition-colors ${language === 'en' ? 'text-husk-cream' : 'text-husk-cream/40 hover:text-husk-cream/80'}`}
      >
        ENG
      </button>
      <span className="text-husk-cream/20 text-xs">|</span>
      <button 
        onClick={() => handleLanguageChange('hi')}
        className={`text-xs font-bold font-sans transition-colors ${language === 'hi' ? 'text-husk-cream' : 'text-husk-cream/40 hover:text-husk-cream/80'}`}
      >
        HIN
      </button>
    </div>
  );
}