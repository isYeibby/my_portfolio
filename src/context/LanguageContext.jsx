import React, { useState, useEffect } from 'react';
import { translations } from '../i18n/translations';
import { LanguageContext } from './useLanguage';

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState('es');

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'es' ? 'en' : 'es'));
  };

  const content = translations[language];

  const t = (section, key) => {
    return content?.[section]?.[key] ?? key;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, content, t }}>
      {children}
    </LanguageContext.Provider>
  );
}
