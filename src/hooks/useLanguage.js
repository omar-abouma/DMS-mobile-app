// src/hooks/useLanguage.js

import { useLanguage as useLanguageContext } from '../context/LanguageContext';

export const useLanguage = () => {
  return useLanguageContext();
};