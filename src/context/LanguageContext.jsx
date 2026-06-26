import React, { createContext, useState, useContext, useEffect } from 'react';
import { t } from '../config/locales';
import { storage } from '../services/storage';
import { STORAGE_KEYS } from '../config/constants';

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('en');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadLanguage();
  }, []);

  const loadLanguage = async () => {
    try {
      const savedLang = await storage.get(STORAGE_KEYS.LANGUAGE);
      if (savedLang && (savedLang === 'en' || savedLang === 'sw')) {
        setLanguage(savedLang);
      }
    } catch (error) {
      console.error('Load language error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const changeLanguage = async (newLang) => {
    if (newLang === 'en' || newLang === 'sw') {
      setLanguage(newLang);
      await storage.set(STORAGE_KEYS.LANGUAGE, newLang);
    }
  };

  const toggleLanguage = () => {
    const newLang = language === 'en' ? 'sw' : 'en';
    changeLanguage(newLang);
  };

  const translate = (key, params = {}) => {
    return t(key, language, params);
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        isLoading,
        changeLanguage,
        toggleLanguage,
        t: translate,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};