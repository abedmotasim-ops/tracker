import { Language } from '@/locales/translations';

/**
 * تنسيق التاريخ بصيغة DD/MM/YYYY لجميع اللغات
 * مع فرض الأرقام الإنجليزية دائماً
 * @param date - التاريخ المراد تنسيقه
 * @returns التاريخ بصيغة DD/MM/YYYY بأرقام إنجليزية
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
 * تنسيق الوقت فقط بأرقام إنجليزية
 * @param time - الوقت بصيغة HH:mm
 * @returns الوقت المنسق بأرقام إنجليزية
 */
export function formatTime(time: string): string {
  // تحويل أي أرقام عربية إلى إنجليزية
  return convertArabicNumbersToEnglish(time);
}

/**
 * تنسيق المبلغ المالي حسب اللغة
 * مع فرض الأرقام الإنجليزية دائماً
 * @param amount - المبلغ بالفلوس (cents)
 * @param currency - العملة
 * @param language - اللغة المختارة
 * @returns المبلغ المنسق بأرقام إنجليزية
 */
export function formatCurrency(amount: number, currency: string = 'USD', language: Language = 'ar'): string {
  const amountInDollars = amount / 100;
  
  // استخدام en-US دائماً لفرض الأرقام الإنجليزية
  try {
    const formatted = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency || 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amountInDollars);
    
    // التأكد من عدم وجود أرقام عربية
    return convertArabicNumbersToEnglish(formatted);
  } catch {
    // Fallback if currency is not supported
    return `${amountInDollars.toFixed(2)} ${currency}`;
  }
}

/**
 * تنسيق الرقم حسب اللغة
 * مع فرض الأرقام الإنجليزية دائماً
 * @param number - الرقم المراد تنسيقه
 * @param language - اللغة المختارة
 * @returns الرقم المنسق بأرقام إنجليزية
 */
export function formatNumber(number: number, language: Language = 'ar'): string {
  // استخدام en-US دائماً لفرض الأرقام الإنجليزية
  const formatted = new Intl.NumberFormat('en-US').format(number);
  
  // التأكد من عدم وجود أرقام عربية
  return convertArabicNumbersToEnglish(formatted);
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
 * هذه الدالة تضمن أن جميع الأرقام إنجليزية دائماً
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
 * هذه الدالة تضمن أن جميع الأرقام إنجليزية دائماً
 * @param number - الرقم المراد تحويله
 * @returns الرقم بصيغة إنجليزية
 */
export function formatNumberEnglish(number: number): string {
  // استخدام en-US لفرض الأرقام الإنجليزية
  const formatted = new Intl.NumberFormat('en-US').format(number);
  
  // التأكد من عدم وجود أرقام عربية
  return convertArabicNumbersToEnglish(formatted);
}

/**
 * تحويل أي نص يحتوي على أرقام عربية إلى إنجليزية
 * هذه الدالة حرجة لضمان عدم ظهور أرقام عربية أبداً
 * @param text - النص المراد تحويله
 * @returns النص مع أرقام إنجليزية فقط
 */
export function convertArabicNumbersToEnglish(text: string): string {
  if (!text) return text;
  
  const arabicNumbers = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  const englishNumbers = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
  
  let result = text.toString();
  arabicNumbers.forEach((arabic, index) => {
    result = result.replace(new RegExp(arabic, 'g'), englishNumbers[index]);
  });
  
  return result;
}

/**
 * تنسيق الرقم للعرض مع فاصل الآلاف
 * مع فرض الأرقام الإنجليزية دائماً
 * @param number - الرقم المراد تنسيقه
 * @returns الرقم المنسق بأرقام إنجليزية
 */
export function formatNumberWithCommas(number: number): string {
  const formatted = new Intl.NumberFormat('en-US').format(number);
  return convertArabicNumbersToEnglish(formatted);
}

/**
 * تنسيق الوقت بصيغة HH:MM مع أرقام إنجليزية
 * @param hours - الساعات
 * @param minutes - الدقائق
 * @returns الوقت بصيغة HH:MM
 */
export function formatTimeHHMM(hours: number, minutes: number): string {
  const h = String(hours).padStart(2, '0');
  const m = String(minutes).padStart(2, '0');
  return `${h}:${m}`;
}

/**
 * تحويل تاريخ ISO إلى صيغة DD/MM/YYYY
 * @param isoDate - التاريخ بصيغة ISO
 * @returns التاريخ بصيغة DD/MM/YYYY
 */
export function convertISOToDateNumeric(isoDate: string): string {
  try {
    const date = new Date(isoDate);
    return formatDateEnglishNumeric(date);
  } catch {
    return isoDate;
  }
}

/**
 * التحقق من أن النص يحتوي على أرقام عربية
 * @param text - النص المراد التحقق منه
 * @returns true إذا كان يحتوي على أرقام عربية
 */
export function containsArabicNumbers(text: string): boolean {
  const arabicNumbers = /[٠-٩]/;
  return arabicNumbers.test(text);
}

/**
 * تنسيق شامل للنص يضمن عدم وجود أرقام عربية
 * @param text - النص المراد تنسيقه
 * @returns النص مع أرقام إنجليزية فقط
 */
export function ensureEnglishNumbers(text: string): string {
  return convertArabicNumbersToEnglish(text);
}
