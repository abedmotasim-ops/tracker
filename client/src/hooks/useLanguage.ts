import { useState, useEffect } from 'react';
import { translations, Language, TranslationKey } from '@/locales/translations';
import { convertArabicNumbersToEnglish, ensureEnglishNumbers } from '@/lib/dateFormatter';

const LANGUAGE_STORAGE_KEY = 'app-language';

/**
 * Hook لإدارة اللغة والترجمات
 * يضمن:
 * - تطبيق الترجمات الشاملة على جميع العناصر
 * - عدم وجود نصوص مشفرة بلغة واحدة
 * - جميع الأرقام بصيغة إنجليزية (1234567890)
 * - تغيير اتجاه النص (RTL/LTR) تلقائياً
 */
export function useLanguage() {
  const [language, setLanguageState] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem(LANGUAGE_STORAGE_KEY);
      return (stored as Language) || 'ar';
    }
    return 'ar';
  });

  useEffect(() => {
    // حفظ اللغة المختارة
    localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    
    // تطبيق اتجاه النص (RTL/LTR)
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
    
    // تطبيق اتجاه النص على الـ body أيضاً
    document.body.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.body.lang = language;
    
    // إضافة فئة CSS للغة الحالية
    document.documentElement.classList.remove('lang-ar', 'lang-en', 'lang-de');
    document.documentElement.classList.add(`lang-${language}`);
  }, [language]);

  /**
   * دالة الترجمة الشاملة
   * تضمن:
   * - الحصول على الترجمة الصحيحة
   * - تحويل أي أرقام عربية إلى إنجليزية
   * - عدم ترك أي نصوص مشفرة
   */
  const t = (key: TranslationKey): string => {
    const translated = translations[language][key] || translations.ar[key] || key;
    
    // التأكد من عدم وجود أرقام عربية
    return ensureEnglishNumbers(translated);
  };

  /**
   * دالة للحصول على ترجمة مع معاملات
   * @param key - مفتاح الترجمة
   * @param params - معاملات للاستبدال
   * @returns النص المترجم مع المعاملات
   */
  const tWithParams = (key: TranslationKey, params: Record<string, string | number>): string => {
    let text = t(key);
    
    Object.entries(params).forEach(([paramKey, paramValue]) => {
      const value = ensureEnglishNumbers(String(paramValue));
      text = text.replace(`{{${paramKey}}}`, value);
    });
    
    return text;
  };

  /**
   * دالة للتحقق من صحة الترجمات
   * تتأكد من أن جميع المفاتيح مترجمة في جميع اللغات
   */
  const validateTranslations = (): boolean => {
    const arKeys = Object.keys(translations.ar) as TranslationKey[];
    
    for (const key of arKeys) {
      if (!translations.en[key]) {
        console.warn(`Missing English translation for key: ${key}`);
        return false;
      }
      if (!translations.de[key]) {
        console.warn(`Missing German translation for key: ${key}`);
        return false;
      }
    }
    
    return true;
  };

  /**
   * دالة لتطبيق الترجمات على عنصر DOM
   * تحدث جميع النصوص في العنصر وأطفاله
   */
  const applyTranslationsToElement = (element: HTMLElement): void => {
    // تحديث جميع العناصر التي لها data-i18n
    const elements = element.querySelectorAll('[data-i18n]');
    elements.forEach((el) => {
      const key = el.getAttribute('data-i18n') as TranslationKey;
      if (key) {
        el.textContent = t(key);
      }
    });
  };

  return {
    language,
    setLanguage: setLanguageState,
    t,
    tWithParams,
    validateTranslations,
    applyTranslationsToElement,
    isArabic: language === 'ar',
    isEnglish: language === 'en',
    isGerman: language === 'de',
    // دوال مساعدة للأرقام
    ensureEnglishNumbers,
    convertArabicNumbersToEnglish,
  };
}

/**
 * دالة عامة للترجمة خارج React components
 * استخدمها عندما لا تكون داخل component
 */
export function getTranslation(key: TranslationKey, language: Language = 'ar'): string {
  const translated = translations[language][key] || translations.ar[key] || key;
  return ensureEnglishNumbers(translated);
}

/**
 * دالة للتحقق من اللغة الحالية
 */
export function getCurrentLanguage(): Language {
  if (typeof window !== 'undefined') {
    const stored = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    return (stored as Language) || 'ar';
  }
  return 'ar';
}

/**
 * دالة لتعيين اللغة الحالية
 */
export function setCurrentLanguage(lang: Language): void {
  localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.documentElement.lang = lang;
  document.body.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.body.lang = lang;
}
