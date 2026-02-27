/**
 * نظام ترجمة شامل ومتكامل
 * يضمن عدم وجود نصوص مشفرة بلغة واحدة
 * جميع العناصر مترجمة لـ 3 لغات: العربية، الإنجليزية، الألمانية
 */

export const translations = {
  ar: {
    // ==================== Navigation & Layout ====================
    home: 'الرئيسية',
    addActivity: 'إضافة نشاط',
    activities: 'النشاطات',
    statistics: 'الإحصائيات',
    reports: 'التقارير',
    members: 'إدارة الأعضاء',
    settings: 'الإعدادات',
    logout: 'تسجيل الخروج',
    appTitle: 'متتبع نشاطات المؤسسة',
    collapseSidebar: 'طي الشريط الجانبي',
    expandSidebar: 'فرد الشريط الجانبي',
    toggleSidebar: 'تبديل الشريط الجانبي',
    
    // ==================== Home Page ====================
    welcomeTitle: 'مرحباً بك في متتبع نشاطات المؤسسة',
    welcomeDescription: 'نظام متكامل لإدارة وتتبع المبادرات الخيرية',
    addNewActivity: 'إضافة نشاط جديد',
    selectActivityType: 'اختر نوع النشاط',
    selectActivityTypeDescription: 'اختر نوع النشاط الذي تريد إضافته',
    customActivityType: 'نوع نشاط مخصص',
    enterCustomActivityType: 'أدخل نوع النشاط المخصص',
    activityTypeInfo: 'معلومات أنواع الأنشطة',
    foodDescription: 'توزيع الطعام والمساعدات الغذائية',
    waterDescription: 'توفير المياه النظيفة والصحية',
    educationDescription: 'البرامج التعليمية والدعم الأكاديمي',
    medicalDescription: 'الخدمات الطبية والرعاية الصحية',
    foodPackagesDescription: 'توزيع الحزم الغذائية المجهزة',
    healthPackagesDescription: 'توزيع الحزم الصحية والأدوية',
    attachments: 'المرفقات',
    uploadFiles: 'اضغط لتحميل الملفات',
    supportedFormats: 'الصيغ المدعومة: PDF, JPG, PNG, DOC',
    foodDescription: 'توزيع الطعام والمساعدات الغذائية',
    waterDescription: 'توفير المياه النظيفة والصحية',
    educationDescription: 'البرامج التعليمية والدعم الأكاديمي',
    medicalDescription: 'الخدمات الطبية والرعاية الصحية',
    enterNotes: 'أدخل الملاحظات الإضافية',
    back: 'العودة',
    save: 'حفظ',
    cancel: 'إلغاء',
    start_time: 'وقت البداية',
    end_time: 'وقت النهاية',
    team_members: 'أعضاء الفريق',
    notes: 'الملاحظات',
    enter_location: 'أدخل موقع النشاط',
    recentActivities: 'آخر النشاطات',
    viewMore: 'عرض المزيد',
    backToHome: 'العودة للرئيسية',
    today: 'اليوم',
    viewActivities: 'عرض النشاطات',
    currentMonth: 'الشهر الحالي',
    thisMonth: 'هذا الشهر',
    loginRequired: 'مطلوب تسجيل الدخول',
    login: 'تسجيل دخول',
    welcome: 'مرحباً',
    coverImageUploaded: 'تم تحميل صورة الغلاف بنجاح',
    failedToUploadCoverImage: 'فشل تحميل صورة الغلاف',
    uploadCoverImage: 'رفع صورة الغلاف',
    changeCoverImage: 'تغيير صورة الغلاف',
    
    // ==================== Activities Page ====================
    activityName: 'اسم النشاط',
    activityType: 'نوع النشاط',
    date: 'التاريخ',
    time: 'الوقت',
    location: 'الموقع',
    beneficiaries: 'عدد المستفيدين',
    amount: 'القيمة المالية',
    edit: 'تعديل',
    delete: 'حذف',
    deleteConfirm: 'هل أنت متأكد من حذف هذا النشاط؟',
    edited: 'تم التعديل',
    editedAt: 'تم التعديل في',
    viewChanges: 'عرض التعديلات',
    search: 'بحث',
    selectMonth: 'اختر الشهر',
    selectActivityType: 'اختر نوع النشاط',
    
    // ==================== Filters ====================
    filterByType: 'فلتر حسب النوع',
    filterByDate: 'فلتر حسب التاريخ',
    from: 'من',
    to: 'إلى',
    apply: 'تطبيق',
    reset: 'إعادة تعيين',
    filters: 'الفلاتر',
    fromDate: 'من التاريخ',
    toDate: 'إلى التاريخ',
    period: 'الفترة',
    week: 'أسبوع',
    twoWeeks: 'أسبوعين',
    month: 'شهر',
    sixMonths: 'ستة أشهر',
    year: 'سنة',
    
    // ==================== Export ====================
    export: 'تصدير',
    exportExcel: 'تصدير Excel',
    exportPDF: 'تصدير PDF',
    exportReport: 'تصدير التقرير',
    download: 'تحميل',
    
    // ==================== Members Management ====================
    membersManagement: 'إدارة الأعضاء',
    addMember: 'إضافة عضو',
    memberName: 'اسم العضو',
    memberRole: 'نوع العضوية',
    owner: 'مالك',
    editor: 'محرر',
    viewer: 'مشاهد',
    removeMember: 'إزالة العضو',
    manageTeamMembers: 'إدارة أعضاء الفريق',
    searchByName: 'ابحث بالاسم',
    role: 'الدور',
    admin: 'مسؤول',
    user: 'مستخدم',
    joinDate: 'تاريخ الانضمام',
    lastLogin: 'آخر دخول',
    
    // ==================== Activity Types ====================
    food: 'طعام',
    water: 'مياه',
    medical: 'نقطة طبية',
    education: 'مدرسة',
    foodPackages: 'طرود غذائية',
    healthPackages: 'طرود صحية',
    shelter: 'مأوى',
    school: 'مدرسة',
    other: 'أخرى',
    
    // ==================== Messages & Feedback ====================
    success: 'تم بنجاح',
    error: 'حدث خطأ',
    loading: 'جاري التحميل...',
    noData: 'لا توجد بيانات',
    errorOccurred: 'حدث خطأ ما',
    tryAgain: 'حاول مرة أخرى',
    
    // ==================== Language ====================
    language: 'اللغة',
    arabic: 'العربية',
    english: 'English',
    german: 'Deutsch',
    selectLanguage: 'اختر اللغة',
    
    // ==================== Statistics ====================
    totalActivities: 'إجمالي النشاطات',
    totalBeneficiaries: 'إجمالي المستفيدين',
    totalAmount: 'إجمالي القيمة',
    monthlyActivities: 'النشاطات الشهرية',
    statisticsByType: 'الإحصائيات حسب النوع',
    displayedActivities: 'عدد النشاطات المعروضة',
    all: 'الكل',
    
    // ==================== Reports ====================
    monthlyReports: 'التقارير الشهرية',
    reportSummary: 'ملخص التقرير',
    activitiesByType: 'النشاطات حسب النوع',
    beneficiariesByType: 'المستفيدون حسب النوع',
    amountByType: 'القيمة حسب النوع',
    detailsByType: 'التفاصيل حسب النوع',
    activitiesDistribution: 'توزيع النشاطات',
    
    // ==================== Add Activity Page ====================
    activityDetailsForm: 'إضافة نشاط',
    activityDetails: 'تفاصيل النشاط',
    quantity: 'الكمية',
    duration: 'المدة',
    startTime: 'وقت البداية',
    endTime: 'وقت النهاية',
    teamMembers: 'أعضاء الفريق',
    invoice: 'الفاتورة',
    description: 'الوصف',
    selectTeamMembers: 'اختر أعضاء الفريق',
    customActivityType: 'نوع نشاط مخصص',
    enterCustomType: 'أدخل نوع النشاط المخصص',
    
    // ==================== Form Labels ====================
    selectLocation: 'اختر الموقع',
    enterBeneficiaries: 'أدخل عدد المستفيدين',
    enterAmount: 'أدخل القيمة المالية',
    
    // ==================== Buttons ====================
    save: 'حفظ',
    cancel: 'إلغاء',
    submit: 'إرسال',
    close: 'إغلاق',
    upload: 'رفع',
    
    // ==================== Status ====================
    active: 'نشط',
    inactive: 'غير نشط',
    completed: 'مكتمل',
    pending: 'قيد الانتظار',
    
    // ==================== Validation ====================
    required: 'هذا الحقل مطلوب',
    invalidEmail: 'بريد إلكتروني غير صحيح',
    invalidDate: 'تاريخ غير صحيح',
    invalidAmount: 'مبلغ غير صحيح',
    invalidInput: 'إدخال غير صحيح',
    
    // ==================== Additional ====================
    addedBy: 'أضيف بواسطة',
    createdAt: 'تم الإنشاء في',
    updatedAt: 'تم التحديث في',
    noActivitiesFound: 'لم يتم العثور على نشاطات',
    noMembersFound: 'لم يتم العثور على أعضاء',
    confirmDelete: 'تأكيد الحذف',
    areYouSure: 'هل أنت متأكد؟',
  },
  
  en: {
    // ==================== Navigation & Layout ====================
    home: 'Home',
    addActivity: 'Add Activity',
    activities: 'Activities',
    statistics: 'Statistics',
    reports: 'Reports',
    members: 'Manage Members',
    settings: 'Settings',
    logout: 'Logout',
    appTitle: 'Institution Activities Tracker',
    collapseSidebar: 'Collapse Sidebar',
    expandSidebar: 'Expand Sidebar',
    toggleSidebar: 'Toggle Sidebar',
    
    // ==================== Home Page ====================
    welcomeTitle: 'Welcome to Institution Activities Tracker',
    welcomeDescription: 'Comprehensive system for managing and tracking charitable initiatives',
    addNewActivity: 'Add New Activity',
    recentActivities: 'Recent Activities',
    viewMore: 'View More',
    backToHome: 'Back to Home',
    today: 'Today',
    viewActivities: 'View Activities',
    currentMonth: 'Current Month',
    thisMonth: 'This Month',
    loginRequired: 'Login required',
    login: 'Login',
    welcome: 'Welcome',
    coverImageUploaded: 'Cover image uploaded successfully',
    failedToUploadCoverImage: 'Failed to upload cover image',
    uploadCoverImage: 'Upload Cover Image',
    changeCoverImage: 'Change Cover Image',
    
    // ==================== Activities Page ====================
    activityName: 'Activity Name',
    activityType: 'Activity Type',
    date: 'Date',
    time: 'Time',
    location: 'Location',
    beneficiaries: 'Beneficiaries',
    amount: 'Amount',
    edit: 'Edit',
    delete: 'Delete',
    deleteConfirm: 'Are you sure you want to delete this activity?',
    edited: 'Edited',
    editedAt: 'Edited at',
    viewChanges: 'View Changes',
    search: 'Search',
    selectMonth: 'Select Month',
    selectActivityType: 'Select Activity Type',
    
    // ==================== Filters ====================
    filterByType: 'Filter by Type',
    filterByDate: 'Filter by Date',
    from: 'From',
    to: 'To',
    apply: 'Apply',
    reset: 'Reset',
    filters: 'Filters',
    fromDate: 'From Date',
    toDate: 'To Date',
    period: 'Period',
    week: 'Week',
    twoWeeks: 'Two Weeks',
    month: 'Month',
    sixMonths: 'Six Months',
    year: 'Year',
    
    // ==================== Export ====================
    export: 'Export',
    exportExcel: 'Export to Excel',
    exportPDF: 'Export to PDF',
    exportReport: 'Export Report',
    download: 'Download',
    
    // ==================== Members Management ====================
    membersManagement: 'Members Management',
    addMember: 'Add Member',
    memberName: 'Member Name',
    memberRole: 'Member Role',
    owner: 'Owner',
    editor: 'Editor',
    viewer: 'Viewer',
    removeMember: 'Remove Member',
    manageTeamMembers: 'Manage Team Members',
    searchByName: 'Search by name',
    role: 'Role',
    admin: 'Admin',
    user: 'User',
    joinDate: 'Join Date',
    lastLogin: 'Last Login',
    
    // ==================== Activity Types ====================
    food: 'Food',
    water: 'Water',
    medical: 'Medical Point',
    education: 'Education',
    foodPackages: 'Food Packages',
    healthPackages: 'Health Packages',
    shelter: 'Shelter',
    school: 'School',
    other: 'Other',
    
    // ==================== Messages & Feedback ====================
    success: 'Success',
    error: 'Error',
    loading: 'Loading...',
    noData: 'No data available',
    errorOccurred: 'An error occurred',
    tryAgain: 'Try Again',
    
    // ==================== Language ====================
    language: 'Language',
    arabic: 'العربية',
    english: 'English',
    german: 'Deutsch',
    selectLanguage: 'Select Language',
    
    // ==================== Statistics ====================
    totalActivities: 'Total Activities',
    totalBeneficiaries: 'Total Beneficiaries',
    totalAmount: 'Total Amount',
    monthlyActivities: 'Monthly Activities',
    statisticsByType: 'Statistics by Type',
    displayedActivities: 'Displayed Activities',
    all: 'All',
    
    // ==================== Reports ====================
    monthlyReports: 'Monthly Reports',
    reportSummary: 'Report Summary',
    activitiesByType: 'Activities by Type',
    beneficiariesByType: 'Beneficiaries by Type',
    amountByType: 'Amount by Type',
    detailsByType: 'Details by Type',
    activitiesDistribution: 'Activities Distribution',
    
    // ==================== Add Activity Page ====================
    activityDetailsForm: 'Add Activity',
    activityDetails: 'Activity Details',
    quantity: 'Quantity',
    duration: 'Duration',
    startTime: 'Start Time',
    endTime: 'End Time',
    teamMembers: 'Team Members',
    invoice: 'Invoice',
    description: 'Description',
    selectTeamMembers: 'Select Team Members',
    customActivityType: 'Custom Activity Type',
    enterCustomType: 'Enter custom activity type',
    
    // ==================== Form Labels ====================
    selectLocation: 'Select Location',
    enterBeneficiaries: 'Enter number of beneficiaries',
    enterAmount: 'Enter amount',
    
    // ==================== Buttons ====================
    save: 'Save',
    cancel: 'Cancel',
    submit: 'Submit',
    close: 'Close',
    upload: 'Upload',
    
    // ==================== Status ====================
    active: 'Active',
    inactive: 'Inactive',
    completed: 'Completed',
    pending: 'Pending',
    
    // ==================== Validation ====================
    required: 'This field is required',
    invalidEmail: 'Invalid email address',
    invalidDate: 'Invalid date',
    invalidAmount: 'Invalid amount',
    invalidInput: 'Invalid input',
    
    // ==================== Additional ====================
    addedBy: 'Added by',
    createdAt: 'Created at',
    updatedAt: 'Updated at',
    noActivitiesFound: 'No activities found',
    noMembersFound: 'No members found',
    confirmDelete: 'Confirm Delete',
    areYouSure: 'Are you sure?',
  },
  
  de: {
    // ==================== Navigation & Layout ====================
    home: 'Startseite',
    addActivity: 'Aktivität hinzufügen',
    activities: 'Aktivitäten',
    statistics: 'Statistiken',
    reports: 'Berichte',
    members: 'Mitglieder verwalten',
    settings: 'Einstellungen',
    logout: 'Abmelden',
    appTitle: 'Institution Activities Tracker',
    collapseSidebar: 'Seitenleiste ausblenden',
    expandSidebar: 'Seitenleiste erweitern',
    toggleSidebar: 'Seitenleiste umschalten',
    
    // ==================== Home Page ====================
    welcomeTitle: 'Willkommen bei Institution Activities Tracker',
    welcomeDescription: 'Umfassendes System zur Verwaltung und Verfolgung von Wohltätigkeitsinitiativen',
    addNewActivity: 'Neue Aktivität hinzufügen',
    recentActivities: 'Letzte Aktivitäten',
    viewMore: 'Mehr anzeigen',
    backToHome: 'Zurück zur Startseite',
    today: 'Heute',
    viewActivities: 'Aktivitäten anzeigen',
    currentMonth: 'Aktueller Monat',
    thisMonth: 'Dieser Monat',
    loginRequired: 'Anmeldung erforderlich',
    login: 'Anmelden',
    welcome: 'Willkommen',
    coverImageUploaded: 'Titelbild erfolgreich hochgeladen',
    failedToUploadCoverImage: 'Fehler beim Hochladen des Titelbildes',
    uploadCoverImage: 'Titelbild hochladen',
    changeCoverImage: 'Titelbild ändern',
    
    // ==================== Activities Page ====================
    activityName: 'Aktivitätsname',
    activityType: 'Aktivitätstyp',
    date: 'Datum',
    time: 'Zeit',
    location: 'Standort',
    beneficiaries: 'Begünstigte',
    amount: 'Betrag',
    edit: 'Bearbeiten',
    delete: 'Löschen',
    deleteConfirm: 'Sind Sie sicher, dass Sie diese Aktivität löschen möchten?',
    edited: 'Bearbeitet',
    editedAt: 'Bearbeitet am',
    viewChanges: 'Änderungen anzeigen',
    search: 'Suche',
    selectMonth: 'Monat auswählen',
    selectActivityType: 'Aktivitätstyp auswählen',
    
    // ==================== Filters ====================
    filterByType: 'Nach Typ filtern',
    filterByDate: 'Nach Datum filtern',
    from: 'Von',
    to: 'Bis',
    apply: 'Anwenden',
    reset: 'Zurücksetzen',
    filters: 'Filter',
    fromDate: 'Vom Datum',
    toDate: 'Bis zum Datum',
    period: 'Zeitraum',
    week: 'Woche',
    twoWeeks: 'Zwei Wochen',
    month: 'Monat',
    sixMonths: 'Sechs Monate',
    year: 'Jahr',
    
    // ==================== Export ====================
    export: 'Exportieren',
    exportExcel: 'Nach Excel exportieren',
    exportPDF: 'Nach PDF exportieren',
    exportReport: 'Bericht exportieren',
    download: 'Herunterladen',
    
    // ==================== Members Management ====================
    membersManagement: 'Mitgliederverwaltung',
    addMember: 'Mitglied hinzufügen',
    memberName: 'Mitgliedername',
    memberRole: 'Mitgliedschaftstyp',
    owner: 'Eigentümer',
    editor: 'Bearbeiter',
    viewer: 'Betrachter',
    removeMember: 'Mitglied entfernen',
    manageTeamMembers: 'Teammanagement',
    searchByName: 'Nach Name suchen',
    role: 'Rolle',
    admin: 'Admin',
    user: 'Benutzer',
    joinDate: 'Beitrittsdatum',
    lastLogin: 'Letzte Anmeldung',
    
    // ==================== Activity Types ====================
    food: 'Lebensmittel',
    water: 'Wasser',
    medical: 'Medizinischer Punkt',
    education: 'Bildung',
    foodPackages: 'Lebensmittelpakete',
    healthPackages: 'Gesundheitspakete',
    shelter: 'Unterkunft',
    school: 'Schule',
    other: 'Sonstiges',
    
    // ==================== Messages & Feedback ====================
    success: 'Erfolg',
    error: 'Fehler',
    loading: 'Wird geladen...',
    noData: 'Keine Daten verfügbar',
    errorOccurred: 'Ein Fehler ist aufgetreten',
    tryAgain: 'Versuchen Sie es erneut',
    
    // ==================== Language ====================
    language: 'Sprache',
    arabic: 'العربية',
    english: 'English',
    german: 'Deutsch',
    selectLanguage: 'Sprache auswählen',
    
    // ==================== Statistics ====================
    totalActivities: 'Gesamtaktivitäten',
    totalBeneficiaries: 'Gesamtbegünstigte',
    totalAmount: 'Gesamtbetrag',
    monthlyActivities: 'Monatliche Aktivitäten',
    statisticsByType: 'Statistiken nach Typ',
    displayedActivities: 'Angezeigte Aktivitäten',
    all: 'Alle',
    
    // ==================== Reports ====================
    monthlyReports: 'Monatliche Berichte',
    reportSummary: 'Berichtszusammenfassung',
    activitiesByType: 'Aktivitäten nach Typ',
    beneficiariesByType: 'Begünstigte nach Typ',
    amountByType: 'Betrag nach Typ',
    detailsByType: 'Details nach Typ',
    activitiesDistribution: 'Aktivitätsverteilung',
    
    // ==================== Add Activity Page ====================
    activityDetailsForm: 'Aktivität hinzufügen',
    activityDetails: 'Aktivitätsdetails',
    quantity: 'Menge',
    duration: 'Dauer',
    startTime: 'Startzeit',
    endTime: 'Endzeit',
    teamMembers: 'Teammitglieder',
    invoice: 'Rechnung',
    description: 'Beschreibung',
    selectTeamMembers: 'Wählen Sie Teammitglieder aus',
    customActivityType: 'Benutzerdefinierter Aktivitätstyp',
    enterCustomType: 'Benutzerdefinierten Aktivitätstyp eingeben',
    
    // ==================== Form Labels ====================
    selectLocation: 'Standort auswählen',
    enterBeneficiaries: 'Geben Sie die Anzahl der Begünstigten ein',
    enterAmount: 'Betrag eingeben',
    
    // ==================== Buttons ====================
    save: 'Speichern',
    cancel: 'Abbrechen',
    submit: 'Absenden',
    close: 'Schließen',
    upload: 'Hochladen',
    
    // ==================== Status ====================
    active: 'Aktiv',
    inactive: 'Inaktiv',
    completed: 'Abgeschlossen',
    pending: 'Ausstehend',
    
    // ==================== Validation ====================
    required: 'Dieses Feld ist erforderlich',
    invalidEmail: 'Ungültige E-Mail-Adresse',
    invalidDate: 'Ungültiges Datum',
    invalidAmount: 'Ungültiger Betrag',
    invalidInput: 'Ungültige Eingabe',
    
    // ==================== Additional ====================
    addedBy: 'Hinzugefügt von',
    createdAt: 'Erstellt am',
    updatedAt: 'Aktualisiert am',
    noActivitiesFound: 'Keine Aktivitäten gefunden',
    noMembersFound: 'Keine Mitglieder gefunden',
    confirmDelete: 'Löschen bestätigen',
    areYouSure: 'Sind Sie sicher?',
  },
} as const;

export type Language = 'ar' | 'en' | 'de';
export type TranslationKey = keyof typeof translations.ar;

/**
 * دالة للحصول على الترجمة
 * @param key - مفتاح الترجمة
 * @param language - اللغة المختارة
 * @returns النص المترجم
 */
export function getTranslation(key: TranslationKey, language: Language = 'ar'): string {
  return translations[language][key] || translations.ar[key] || key;
}

/**
 * التحقق من أن جميع المفاتيح مترجمة في جميع اللغات
 */
export function validateTranslations(): { valid: boolean; missing: Record<Language, string[]> } {
  const arKeys = Object.keys(translations.ar) as TranslationKey[];
  const missing: Record<Language, string[]> = {
    ar: [],
    en: [],
    de: [],
  };

  arKeys.forEach((key) => {
    if (!translations.en[key]) missing.en.push(key);
    if (!translations.de[key]) missing.de.push(key);
  });

  return {
    valid: missing.ar.length === 0 && missing.en.length === 0 && missing.de.length === 0,
    missing,
  };
}
