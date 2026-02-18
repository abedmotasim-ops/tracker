import { useState, useEffect } from 'react';
import { translations, Language, TranslationKey } from '@/locales/translations';

const LANGUAGE_STORAGE_KEY = 'app-language';

export function useLanguage() {
  const [language, setLanguageState] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem(LANGUAGE_STORAGE_KEY);
      return (stored as Language) || 'ar';
    }
    return 'ar';
  });

  useEffect(() => {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  const t = (key: TranslationKey): string => {
    return translations[language][key] || key;
  };

  return {
    language,
    setLanguage,
    t,
    isArabic: language === 'ar',
    isEnglish: language === 'en',
    isGerman: language === 'de',
  };
}
