import { Language } from '@/locales/translations';

/**
 * تنسيق التاريخ بصيغة DD/MM/YYYY لجميع اللغات
 * @param date - التاريخ المراد تنسيقه
 * @returns التاريخ بصيغة DD/MM/YYYY
 */
export function formatDateNumeric(date: Date | string): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  
  const day = String(dateObj.getDate()).padStart(2, '0');
  const month = String(dateObj.getMonth() + 1).padStart(2, '0');
  const year = dateObj.getFullYear();
  
  return `${day}/${month}/${year}`;
}

/**
 * تنسيق التاريخ بصيغة نصية حسب اللغة
 * @param date - التاريخ المراد تنسيقه
 * @param language - اللغة المختارة
 * @returns التاريخ بصيغة نصية
 */
export function formatDateText(date: Date | string, language: Language = 'ar'): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  
  const options: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  };
  
  const localeMap: Record<Language, string> = {
    ar: 'ar-SA',
    en: 'en-US',
    de: 'de-DE',
  };
  
  return dateObj.toLocaleDateString(localeMap[language], options);
}

/**
 * تنسيق التاريخ والوقت معاً
 * @param date - التاريخ المراد تنسيقه
 * @param language - اللغة المختارة
 * @returns التاريخ والوقت بصيغة نصية
 */
export function formatDateTime(date: Date | string, language: Language = 'ar'): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  
  const options: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  };
  
  const localeMap: Record<Language, string> = {
    ar: 'ar-SA',
    en: 'en-US',
    de: 'de-DE',
  };
  
  return dateObj.toLocaleDateString(localeMap[language], options);
}

/**
 * تنسيق الوقت فقط
 * @param time - الوقت بصيغة HH:mm
 * @returns الوقت المنسق
 */
export function formatTime(time: string): string {
  return time; // الوقت نفسه لجميع اللغات
}

/**
 * تنسيق المبلغ المالي حسب اللغة
 * @param amount - المبلغ بالفلوس (cents)
 * @param currency - العملة
 * @param language - اللغة المختارة
 * @returns المبلغ المنسق
 */
export function formatCurrency(amount: number, currency: string = 'USD', language: Language = 'ar'): string {
  const amountInDollars = amount / 100;
  
  const localeMap: Record<Language, string> = {
    ar: 'ar-SA',
    en: 'en-US',
    de: 'de-DE',
  };
  
  const currencyMap: Record<string, string> = {
    USD: 'USD',
    EUR: 'EUR',
    SAR: 'SAR',
  };
  
  try {
    return new Intl.NumberFormat(localeMap[language], {
      style: 'currency',
      currency: currencyMap[currency] || 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amountInDollars);
  } catch {
    // Fallback if currency is not supported
    return `${amountInDollars.toFixed(2)} ${currency}`;
  }
}

/**
 * تنسيق الرقم حسب اللغة
 * @param number - الرقم المراد تنسيقه
 * @param language - اللغة المختارة
 * @returns الرقم المنسق
 */
export function formatNumber(number: number, language: Language = 'ar'): string {
  const localeMap: Record<Language, string> = {
    ar: 'ar-SA',
    en: 'en-US',
    de: 'de-DE',
  };
  
  return new Intl.NumberFormat(localeMap[language]).format(number);
}

/**
 * الحصول على اتجاه النص (RTL أو LTR) حسب اللغة
 * @param language - اللغة المختارة
 * @returns اتجاه النص
 */
export function getTextDirection(language: Language): 'rtl' | 'ltr' {
  return language === 'ar' ? 'rtl' : 'ltr';
}

/**
 * الحصول على محاذاة النص (right أو left) حسب اللغة
 * @param language - اللغة المختارة
 * @returns محاذاة النص
 */
export function getTextAlign(language: Language): 'right' | 'left' {
  return language === 'ar' ? 'right' : 'left';
}


/**
 * تنسيق التاريخ بالأرقام الإنجليزية الثابتة (DD/MM/YYYY)
 */
export function formatDateEnglishNumeric(date: Date | string): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  
  const day = String(dateObj.getDate()).padStart(2, '0');
  const month = String(dateObj.getMonth() + 1).padStart(2, '0');
  const year = dateObj.getFullYear();
  
  return `${day}/${month}/${year}`;
}


/**
 * تحويل الأرقام إلى الإنجليزية (بغض النظر عن اللغة المختارة)
 * @param number - الرقم المراد تحويله
 * @returns الرقم بصيغة إنجليزية
 */
export function formatNumberEnglish(number: number): string {
  return new Intl.NumberFormat('en-US').format(number);
}

/**
 * تحويل أي نص يحتوي على أرقام عربية إلى إنجليزية
 * @param text - النص المراد تحويله
 * @returns النص مع أرقام إنجليزية
 */
export function convertArabicNumbersToEnglish(text: string): string {
  const arabicNumbers = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  const englishNumbers = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
  
  let result = text;
  arabicNumbers.forEach((arabic, index) => {
    result = result.replace(new RegExp(arabic, 'g'), englishNumbers[index]);
  });
  
  return result;
}
