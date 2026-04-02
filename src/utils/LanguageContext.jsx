import React, { createContext, useContext, useState, useEffect } from 'react';
import translations from './translations';

export const LANGUAGES = [
  { code: "EN", name: "English" },
  { code: "HI", name: "हिन्दी" },
  { code: "TE", name: "తెలుగు" },
  { code: "KN", name: "ಕನ್ನಡ" },
];

const LanguageContext = createContext();

export const useLanguage = () => useContext(LanguageContext);

export const LanguageProvider = ({ children }) => {
  const [currentLang, setCurrentLang] = useState('EN');

  useEffect(() => {
    const savedLang = localStorage.getItem('app_language');
    if (savedLang) {
      setCurrentLang(savedLang);
    }
  }, []);

  const changeLanguage = (langCode) => {
    setCurrentLang(langCode);
    localStorage.setItem('app_language', langCode);
  };

  const t = (key) => {
    if (translations[currentLang] && translations[currentLang][key]) {
      return translations[currentLang][key];
    }
    if (translations['EN'] && translations['EN'][key]) {
      return translations['EN'][key];
    }
    return key;
  };

  return (
    <LanguageContext.Provider value={{ currentLang, changeLanguage, t, LANGUAGES }}>
      {children}
    </LanguageContext.Provider>
  );
};
