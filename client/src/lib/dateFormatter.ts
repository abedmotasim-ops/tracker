type Language = 'ar' | 'en' | 'de';

/**
 * تنسيق التاريخ بصيغة DD/MM/YYYY لجميع اللغات
 * مع فرض الأرقام الإنجليزية دائماً (STRICT en-GB)
 * @param date - التاريخ المراد تنسيقه
 * @returns التاريخ بصيغة DD/MM/YYYY بأرقام إنجليزية فقط
 */
export function formatDateNumeric(date: Date | string): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  
  // استخدام en-GB بشكل صارم لفرض الأرقام الإنجليزية
  return new Date(dateObj).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
}

/**
 * تنسيق التاريخ بصيغة DD/MM/YYYY - نسخة محسّنة
 * @param date - التاريخ المراد تنسيقه
 * @returns التاريخ بصيغة DD/MM/YYYY بأرقام إنجليزية فقط
 */
export function formatDateEnglishNumeric(date: Date | string): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  
  const day = String(dateObj.getDate()).padStart(2, '0');
  const month = String(dateObj.getMonth() + 1).padStart(2, '0');
  const year = dateObj.getFullYear();
  
  // التأكد من أن جميع الأرقام إنجليزية
  return ensureEnglishNumbers(`${day}/${month}/${year}`);
}

/**
 * تحويل ISO date إلى صيغة DD/MM/YYYY
 * @param isoDate - التاريخ بصيغة ISO
 * @returns التاريخ بصيغة DD/MM/YYYY بأرقام إنجليزية
 */
export function convertISOToDateNumeric(isoDate: string): string {
  return formatDateEnglishNumeric(new Date(isoDate));
}

/**
 * تنسيق التاريخ بصيغة نصية حسب اللغة
 * لكن الأرقام دائماً إنجليزية
 * @param date - التاريخ المراد تنسيقه
 * @param language - اللغة المختارة
 * @returns التاريخ بصيغة نصية مع أرقام إنجليزية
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
  
  const formatted = dateObj.toLocaleDateString(localeMap[language], options);
  // التأكد من أن جميع الأرقام إنجليزية
  return ensureEnglishNumbers(formatted);
}

/**
 * تنسيق التاريخ والوقت معاً
 * مع فرض الأرقام الإنجليزية
 * @param date - التاريخ المراد تنسيقه
 * @param language - اللغة المختارة
 * @returns التاريخ والوقت بصيغة نصية مع أرقام إنجليزية
 */
export function formatDateTime(date: Date | string, language: Language = 'ar'): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  
  // استخدام en-GB لفرض الأرقام الإنجليزية
  const dateFormatted = dateObj.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
  
  const timeFormatted = dateObj.toLocaleTimeString('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
  
  return ensureEnglishNumbers(`${dateFormatted} ${timeFormatted}`);
}

/**
 * تنسيق الوقت فقط بأرقام إنجليزية (HH:MM)
 * @param hours - الساعات
 * @param minutes - الدقائق
 * @returns الوقت بصيغة HH:MM بأرقام إنجليزية
 */
export function formatTimeHHMM(hours: number, minutes: number): string {
  const h = String(hours).padStart(2, '0');
  const m = String(minutes).padStart(2, '0');
  return ensureEnglishNumbers(`${h}:${m}`);
}

/**
 * تنسيق الوقت فقط بأرقام إنجليزية
 * @param time - الوقت بصيغة HH:mm
 * @returns الوقت المنسق بأرقام إنجليزية
 */
export function formatTime(time: string): string {
  // تحويل أي أرقام عربية إلى إنجليزية
  return ensureEnglishNumbers(time);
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
    return ensureEnglishNumbers(formatted);
  } catch (error) {
    // fallback
    return ensureEnglishNumbers(`${currency} ${amountInDollars.toFixed(2)}`);
  }
}

/**
 * تنسيق الرقم بأرقام إنجليزية مع فواصل
 * @param number - الرقم المراد تنسيقه
 * @returns الرقم المنسق بأرقام إنجليزية مع فواصل
 */
export function formatNumberEnglish(number: number): string {
  // استخدام en-US لفرض الأرقام الإنجليزية
  const formatted = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(number);
  
  return ensureEnglishNumbers(formatted);
}

/**
 * تنسيق الرقم مع فواصل
 * @param number - الرقم المراد تنسيقه
 * @returns الرقم المنسق مع فواصل
 */
export function formatNumberWithCommas(number: number): string {
  return formatNumberEnglish(number);
}

/**
 * تحويل الأرقام العربية إلى إنجليزية
 * @param text - النص الذي يحتوي على أرقام عربية
 * @returns النص مع تحويل الأرقام إلى إنجليزية
 */
export function convertArabicNumbersToEnglish(text: string | null | undefined): string {
  if (!text) return String(text || '');
  
  const arabicNumbers = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  const englishNumbers = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
  
  let result = String(text);
  arabicNumbers.forEach((arabic, index) => {
    result = result.replace(new RegExp(arabic, 'g'), englishNumbers[index]);
  });
  
  return result;
}

/**
 * التأكد من أن جميع الأرقام إنجليزية
 * تحويل أي أرقام عربية إلى إنجليزية
 * @param text - النص المراد التحقق منه
 * @returns النص مع جميع الأرقام إنجليزية
 */
export function ensureEnglishNumbers(text: string | null | undefined): string {
  return convertArabicNumbersToEnglish(text);
}

/**
 * التحقق من وجود أرقام عربية
 * @param text - النص المراد التحقق منه
 * @returns true إذا كان يحتوي على أرقام عربية
 */
export function containsArabicNumbers(text: string): boolean {
  const arabicNumberRegex = /[٠-٩]/;
  return arabicNumberRegex.test(text);
}

/**
 * الحصول على اتجاه النص (RTL/LTR)
 * @param language - اللغة المختارة
 * @returns اتجاه النص
 */
export function getTextDirection(language: Language): 'rtl' | 'ltr' {
  return language === 'ar' ? 'rtl' : 'ltr';
}

/**
 * الحصول على محاذاة النص
 * @param language - اللغة المختارة
 * @returns محاذاة النص
 */
export function getTextAlign(language: Language): 'right' | 'left' {
  return language === 'ar' ? 'right' : 'left';
}

/**
 * الحصول على محاذاة العناصر
 * @param language - اللغة المختارة
 * @returns محاذاة العناصر
 */
export function getJustifyAlign(language: Language): 'flex-start' | 'flex-end' {
  return language === 'ar' ? 'flex-end' : 'flex-start';
}

/**
 * الحصول على هامش البداية
 * @param language - اللغة المختارة
 * @returns اسم خاصية الهامش
 */
export function getMarginStart(language: Language): 'marginRight' | 'marginLeft' {
  return language === 'ar' ? 'marginRight' : 'marginLeft';
}

/**
 * الحصول على هامش النهاية
 * @param language - اللغة المختارة
 * @returns اسم خاصية الهامش
 */
export function getMarginEnd(language: Language): 'marginLeft' | 'marginRight' {
  return language === 'ar' ? 'marginLeft' : 'marginRight';
}

/**
 * الحصول على padding البداية
 * @param language - اللغة المختارة
 * @returns اسم خاصية padding
 */
export function getPaddingStart(language: Language): 'paddingRight' | 'paddingLeft' {
  return language === 'ar' ? 'paddingRight' : 'paddingLeft';
}

/**
 * الحصول على padding النهاية
 * @param language - اللغة المختارة
 * @returns اسم خاصية padding
 */
export function getPaddingEnd(language: Language): 'paddingLeft' | 'paddingRight' {
  return language === 'ar' ? 'paddingLeft' : 'paddingRight';
}
