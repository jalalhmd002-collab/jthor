// Tailwind Play CDN Configuration & Initial Theme State
tailwind.config = {
  theme: {
    extend: {
      fontFamily: {
        sans: ['Cairo', 'sans-serif'],
        serif: ['Cairo', 'sans-serif'],
      },
      colors: {
        paper: '#FAF8F5',
        ink: '#1A1918',
        editorial: '#8B1E24',
        gold: '#B48A3E',
      }
    }
  }
}

try {
  if (localStorage.getItem('jothoor_dark_mode_v1') === '1') {
    document.documentElement.classList.add('dark-theme');
  }
} catch (e) {}

// =========================================================
// CORE APPLICATION LOGIC (Posts, Comments, i18n, Theme, Modals)
// =========================================================
const DEFAULT_ARTICLES = [
  {
    id: 'art-1',
    title: 'انطلاق سلسلة دروس التأسيس في الرياضيات والعلوم لطلاب مركز جذور التعليمي',
    category: 'دروس وشروحات',
    date: '2026-11-28',
    author: 'أ. سامر الحسن',
    location: 'قاعة المركز الرئيسية',
    image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=1000&q=80',
    content: 'بدأت اليوم سلسلة الدروس التفاعلية لتقوية المهارات الأساسية في الرياضيات والعلوم لجميع المراحل الدراسية.\n\nتتضمن الجلسات شروحات مبسطة، أوراق عمل تطبيقية، وحلقات نقاش مباشرة مع المعلمين للإجابة عن استفسارات الطلبة.',
    featured: true,
    likes: 48,
    comments: [
      { author: 'الطالب خالد', text: 'شرح واضح وممتاز، جزاكم الله خيراً على هذه المبادرة.', time: 'منذ يومين' }
    ]
  },
  {
    id: 'art-2',
    title: 'تكريم أوائل مركز جذور التعليمي المتفوقين في المسابقة العلمية السنوية',
    category: 'إنجازات',
    date: '2026-10-15',
    author: 'إدارة مركز جذور التعليمي',
    location: 'مركز الأنشطة',
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=900&q=80',
    content: 'بكل فخر واعتزاز، احتفت مركز جذور التعليمي بتكريم الطلبة الأوائل الذين حققوا مراكز متقدمة في المسابقة العلمية لهذا العام وسط حضور أولياء الأمور والمعلمين.',
    featured: false,
    likes: 62,
    comments: []
  },
  {
    id: 'art-3',
    title: 'إعلان جدول حصص المراجعة النهائية للفصل الدراسي الأول',
    category: 'أخبار وإعلانات تعليمية',
    date: '2026-09-20',
    author: 'المنسق الأكاديمي',
    location: 'مركز جذور التعليمي',
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=80',
    content: 'نعلن لطلبتنا الأعزاء عن جدول حصص المراجعة المكثفة استعداداً للاختبارات، مع توفير ملخصات شاملة ونماذج تدريبية محلولة.',
    featured: false,
    likes: 39,
    comments: []
  },
  {
    id: 'art-4',
    title: 'إضافة 50 مرجعاً وكتاباً إلكترونياً جديداً إلى مكتبة المركز',
    category: 'مكتبة ومراجع',
    date: '2026-08-12',
    author: 'أمين المكتبة',
    location: 'المكتبة الرقمية',
    image: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=900&q=80',
    content: 'تم تزويد المكتبة بمجموعة قيمة من الكتب المنهجية والمراجع الإثرائية في اللغة العربية والعلوم والتقنية لتكون متاحة لجميع الطلاب.',
    featured: false,
    likes: 54,
    comments: []
  },
  {
    id: 'art-5',
    title: 'مبادرة طلاب جذور: يوم القراءة والمطالعة الجماعية',
    category: 'طلاب جذور',
    date: '2026-07-05',
    author: 'نادي طلاب جذور',
    location: 'ساحة المركز',
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80',
    content: 'نظم طلاب جذور يوماً مفتوحاً للقراءة والمطالعة وتلخيص الكتب في أجواء تعاونية محفزة على الإبداع والتعلم.',
    featured: false,
    likes: 71,
    comments: []
  }
];

const DEFAULT_ATTACHMENTS = [
  {
    id: 'att-1',
    type: 'lesson',
    grade: 'الصف العاشر',
    teacher: 'أ. منى - عربي',
    description: 'ملخص الوحدة الأولى - النحو والصرف',
    driveUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    fallbackNote: 'ملخص شامل لقواعد النحو والصرف والمشتقات مع تدريبات محلولة لطلاب الصف العاشر.',
    date: '2026-11-20'
  },
  {
    id: 'att-2',
    type: 'exam',
    grade: 'الصف العاشر',
    teacher: 'أ. منى - عربي',
    description: 'اختبار إلكتروني - القواعد والبلاغة',
    driveUrl: 'https://docs.google.com/forms',
    fallbackNote: 'اختبار إلكتروني تقييمي في مهارات القواعد اللغوية وأساليب البلاغة للصف العاشر.',
    date: '2026-11-18'
  },
  {
    id: 'att-3',
    type: 'lesson',
    grade: 'الصف العاشر',
    teacher: 'أ. سامر الحسن - رياضيات',
    description: 'ملخص الوحدة الأولى - أساسيات الجبر',
    driveUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    fallbackNote: 'شرح مبسط للمعادلات الخطية والتربيعية وتطبيقات الجبر الأساسية.',
    date: '2026-11-15'
  },
  {
    id: 'att-4',
    type: 'exam',
    grade: 'الصف الحادي عشر',
    teacher: 'أ. ليلى محمود - فيزياء',
    description: 'اختبار إلكتروني - الفيزياء الحديثة',
    driveUrl: 'https://docs.google.com/forms',
    fallbackNote: 'اختبار إلكتروني قصير حول مبادئ الفيزياء الحديثة والطيف الذري.',
    date: '2026-11-12'
  },
  {
    id: 'att-5',
    type: 'lesson',
    grade: 'الصف الثاني عشر',
    teacher: 'أ. خالد العلي - كيمياء',
    description: 'أوراق عمل ومراجعة نهائية شاملة',
    driveUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    fallbackNote: 'أوراق عمل تدريبية شاملة في التفاعلات الكيميائية والحسابات المولية.',
    date: '2026-10-28'
  }
];

const DEFAULT_MILESTONES = [
  { id: 'ms-1', title: 'ورشة مهارات التفكير والرياضيات', date: '22/01/2027' },
  { id: 'ms-2', title: 'المسابقة الثقافية لطلاب جذور', date: '15/03/2027' },
  { id: 'ms-3', title: 'حفل تكريم المتفوقين السنوي', date: '10/07/2027' }
];

// State Variables
let articles = [];
let milestones = [];
let attachments = [];
let registeredStudents = [];
let registeredTeachers = [];
let examAttendanceLogs = [];
let verifiedStudent = null;
let verifiedTeacher = null;
let selectedAttachmentTeacher = null;
let activeAttendanceExamId = null;
let examAttendanceFilter = 'all';
let visitorCount = 0;

function trackVisitorSession() {
  try {
    const stored = parseInt(localStorage.getItem('jothoor_visitor_count_v1') || '0', 10);
    visitorCount = isNaN(stored) ? 0 : stored;
    if (!sessionStorage.getItem('jothoor_visited_session_v1')) {
      visitorCount += 1;
      localStorage.setItem('jothoor_visitor_count_v1', String(visitorCount));
      sessionStorage.setItem('jothoor_visited_session_v1', '1');
    }
  } catch (e) {
    visitorCount = visitorCount || 1;
  }
}
let currentCategory = 'الكل';
let searchQuery = '';
let activeArticleId = null;
const NEWS_PAGE_SIZE = 6;
let visibleCount = NEWS_PAGE_SIZE;
let isAdminMode = false;
let adminPassword = localStorage.getItem('jothoor_admin_pass_v1') || '123456';
let editingArticleId = null;
let confirmDeleteArticleId = null;
let editingMilestoneId = null;
let confirmDeleteMilestoneId = null;
let spotlightArticleId = null;
let spotlightTimer = null;
let pubUploadedImages = [];
let pubVideoCoverDataUrl = '';
let editVideoCoverMap = {};
let editArticleImagesMap = {};
let currentLang = 'ar';
let isDarkMode = document.documentElement.classList.contains('dark-theme');
let translationCache = {};
const pendingTranslations = new Set();
let translateRenderTimer = null;

function updateDarkModeButtonUI() {
  const iconEl = document.getElementById('darkModeIcon');
  const btnEl = document.getElementById('darkModeToggleBtn');
  if (iconEl) {
    iconEl.innerHTML = isDarkMode
      ? `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="inline-block shrink-0 w-3.5 h-3.5 text-gold" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`
      : `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="inline-block shrink-0 w-3.5 h-3.5 text-gold" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`;
  }
  if (btnEl) {
    const label = currentLang === 'en'
      ? (isDarkMode ? 'Light Mode' : 'Dark Mode')
      : (isDarkMode ? 'الوضع النهاري' : 'الوضع الليلي');
    btnEl.setAttribute('title', label);
    btnEl.setAttribute('aria-label', label);
    btnEl.setAttribute('aria-pressed', isDarkMode ? 'true' : 'false');
  }
}

function toggleDarkMode() {
  isDarkMode = !isDarkMode;
  document.documentElement.classList.toggle('dark-theme', isDarkMode);
  try {
    localStorage.setItem('jothoor_dark_mode_v1', isDarkMode ? '1' : '0');
  } catch (e) {}
  updateDarkModeButtonUI();
}

const UI_TEXT = {
  ar: {
    pageTitle: 'مركز جذور التعليمي | أرشيف الدروس والإنجازات',
    archiveTagline: 'العدد الأرشيفي الشامل • ذاكرة مركز جذور التعليمي',
    resetDemo: 'استعادة البيانات التجريبية',
    logoutBtn: 'تسجيل خروج',
    menuBtn: 'القائمة',
    installAppBtn: 'تثبيت التطبيق',
    adminLoginLink: 'دخول الإدارة',
    adminLoginTitle: 'دخول الإدارة',
    adminPassLabel: 'كلمة المرور',
    adminLoginSubmit: 'دخول',
    adminSecurityTabLabel: 'إعدادات الإدارة',
    changeAdminPassHeading: 'تغيير كلمة مرور الإدارة',
    changeAdminPassSub: 'كلمة المرور الافتراضية هي 123456',
    newAdminPassLabel: 'كلمة المرور الجديدة *',
    confirmAdminPassLabel: 'تأكيد كلمة المرور الجديدة *',
    saveNewPassBtn: 'حفظ كلمة المرور',
    officialPlatform: 'منصة المعرفة والتفوق',
    platformSubLine1: 'يجمعنا العلم',
    platformSubLine2: 'وتخلّده الكلمة والصورة',
    foundedLegacy: 'تأسس لحفظ مسيرة مركز جذور التعليمي',
    familyTitle: 'مركز جذور التعليمي',
    mastheadSub: 'أرشيف الدروس • الإنجازات • المكتبة • وأنشطة طلاب جذور',
    publishBtn: 'انشر خبر أو مناسبة',
    studyAttachmentsBtn: 'المرفقات الدراسية',
    portalWidgetTitle: 'بوابة الدروس والاختبارات',
    portalWidgetSubtext: 'أدخل رقم هويتك للوصول إلى دروسك واختباراتك',
    portalInlineIdPlaceholder: 'أدخل رقم الهوية...',
    portalEnterBtn: 'دخول البوابة',
    portalAdminOpenBtn: 'إدارة سجل الطلاب والمدرسين',
    studyAttachmentsHeroDesc: 'تصفح الدروس والملخصات وأوراق العمل والاختبارات الإلكترونية مصنفة حسب الصف واسم المدرس.',
    studyAttachmentsHeroBtn: 'تصفح المرفقات الدراسية',
    studyAttachmentsTitle: 'المرفقات الدراسية',
    addAttachmentHeading: 'إضافة مرفق دراسي جديد (Google Drive)',
    attTypeLabel: 'النوع *',
    attTypeLesson: 'درس / ملخص',
    attTypeExam: 'اختبار إلكتروني',
    attStartExamBtn: 'بدء الاختبار',
    attGradeLabel: 'اسم الصف *',
    attTeacherLabel: 'اسم المدرس والمادة *',
    attDescLabel: 'وصف المرفق *',
    attDescPlaceholder: 'مثال: ملخص الوحدة الأولى',
    attDriveUrlLabel: 'رابط Google Drive أو Forms *',
    attAddBtn: 'إضافة',
    attEditHeading: 'تعديل المرفق الدراسي',
    attSaveBtn: 'حفظ التعديلات',
    attCancelBtn: 'إلغاء التعديل',
    attHiddenBadge: 'مخفي',
    attAllGrades: 'كل الصفوف',
    attAllTeachers: 'كل المدرسين',
    attPreviewBtn: 'معاينة الملف',
    attPreviewShort: 'معاينة',
    attOpenExternal: 'فتح في نافذة جديدة',
    attClosePreview: 'إغلاق المعاينة',
    closeBtn: 'إغلاق',
    unpinBtn: 'إلغاء التثبيت',
    editBtn: 'تعديل',
    attEmpty: 'لا توجد مرفقات مطابقة للتصفية الحالية',
    attSingular: 'مرفق',
    attPlural: 'مرفقات',
    teacherSingular: 'مدرس',
    teacherPlural: 'مدرسين',
    backToTeachersBtn: 'العودة للمدرسين',
    switchStudentBtn: 'تغيير رقم الهوية',
    attGateCardTitle: 'بوابة الدروس والاختبارات الإلكترونية',
    attGateCardSub: 'عرض المواد والمدرسين المخصصين لصفك الدراسي',
    noTeachersForGrade: 'لا يوجد مدرسون أو مرفقات مضافة لهذا الصف حالياً',
    manageStudentsBtn: 'إدارة الطلاب المسجلين',
    manageRegistryBtn: 'سجل الطلاب والمدرسين',
    manageRegistryTitle: 'إدارة سجل الطلاب والمدرسين',
    registrySidebarHeading: 'سجل الطلاب والمدرسين',
    registrySidebarDesc: 'إدارة أرقام هوية الطلاب والمدرسين وصلاحيات الصفوف، واستيراد القوائم من Excel أو CSV.',
    studentsTabLabel: 'الطلاب المسجلون',
    teachersTabLabel: 'المدرسون المسجلون',
    manualAddStudentHeading: 'إضافة طالب يدوياً',
    editStudentHeading: 'تعديل بيانات الطالب',
    studentIdFieldLabel: 'رقم هوية الطالب *',
    studentNameLabel: 'اسم الطالب الكامل *',
    studentGradeLabel: 'الصف *',
    manualAddTeacherHeading: 'إضافة مدرس إلى السجل',
    editTeacherHeading: 'تعديل بيانات المدرس',
    teacherIdFieldLabel: 'رقم هوية المدرس *',
    teacherNameFieldLabel: 'اسم المدرس *',
    teacherSubjectFieldLabel: 'المادة الدراسية *',
    teacherGradesFieldLabel: 'الصفوف المسندة *',
    importStudentsHeading: 'استيراد جماعي من Excel أو CSV',
    importStudentsHelp: 'ارفع ملف (.xlsx, .xls, .csv) يحتوي على الأعمدة: رقم الهوية (idNumber)، الاسم (name)، والصف (grade).',
    uploadExcelCsvBtn: 'استيراد ملف Excel / CSV',
    downloadTemplateBtn: 'نموذج CSV',
    smartGateTitle: 'بوابة الدخول الذكية (طالب / مدرس)',
    smartGateCardSub: 'أدخل رقم هويتك للدخول التلقائي كطالب أو كمدرس',
    smartGatePrompt: 'أدخل رقم الهوية المسجل في مركز جذور التعليمي: يتم توجيه الطالب إلى دروس واختبارات صفه، وتوجيه المدرس إلى لوحة إدارة مرفقاته ومتابعة الحضور.',
    idNumberFieldLabel: 'رقم الهوية (طالب أو مدرس) *',
    examVerifyTitle: 'التحقق من رقم هوية الطالب',
    examVerifyPrompt: 'يرجى إدخال رقم هوية الطالب المسجل في مركز جذور التعليمي لعرض المدرسين والدروس والاختبارات الخاصة بصفك.',
    examVerifySubmitBtn: 'تحقق وافتح المرفقات',
    attendanceBtnShort: 'الحضور',
    attendanceModalTitle: 'متابعة حضور الاختبار الإلكتروني',
    attTotalEligible: 'إجمالي طلاب الصف',
    attTakenLabel: 'تقدموا للاختبار',
    attMissedLabel: 'لم يتقدموا بعد',
    attFilterAll: 'الكل',
    latestEventsBadge: 'أحدث المناسبات',
    searchPlaceholder: 'ابحث بالاسم أو الحدث...',
    allYears: 'كل السنوات',
    yearPrefix: 'سنة',
    feedHeadingDefault: 'أحدث الدروس والأخبار التعليمية',
    sectionPrefix: 'قسم:',
    loadMore: 'عرض المزيد',
    emptyTitle: 'لا توجد نتائج مطابقة لبحثك',
    emptySub: 'جرب تغيير كلمات البحث أو اختيار تصنيف آخر، أو أضف محتوى جديداً للأرشيف.',
    showAllNews: 'عرض جميع المنشورات',
    statsHeading: 'إحصائيات مركز جذور التعليمي',
    statEvents: 'مادة منشورة',
    statJoy: 'دروس ومراجع',
    statLikes: 'إعجاب وتقدير',
    statComments: 'تعليق ومشاركة',
    statVisitors: 'عدد الزوار',
    statAttachments: 'عدد المرفقات',
    upcomingHeading: 'مناسبات قادمة',
    addReminder: '+ أضف تذكير',
    noMilestones: 'لا توجد فعاليات مجدولة حالياً',
    promoTitle: 'هل لديك درس أو إنجاز تعليمي؟',
    promoDesc: 'شارك الدروس والشروحات، قصص التفوق، المراجع المفيدة، أو أخبار طلاب جذور لتبقى مرجعاً للجميع.',
    promoBtn: '+ إضافة محتوى تعليمي الآن',
    footerDesc: 'أرشيف رقمي يحفظ الدروس والإنجازات والمعرفة للأجيال القادمة.',
    footerPublish: 'نشر محتوى',
    backToTop: 'العودة للأعلى ↑',
    copyright: 'جميع الحقوق محفوظة لطلاب ومعلمي مركز جذور التعليمي © 2026',
    pubModalTitle: 'نشر درس أو خبر تعليمي جديد',
    likeBtn: 'أعجبني / تقدير',
    copyBtn: 'نسخ للمشاركة',
    featuredBadge: 'الموضوع الرئيسي',
    readMore: 'اقرأ التفاصيل',
    detailsLink: 'التفاصيل',
    byAuthor: 'بقلم:',
    congratsWord: 'تعليق',
    spotlightTitle: 'مختارات من جذور',
    spotlightEmptyTitle: 'لا توجد منشورات حالياً',
    spotlightAutoLabel: 'يتجدد تلقائياً',
    photoSingular: 'صورة',
    photoPlural: 'صور',
    newsSingular: 'منشور',
    newsPlural: 'منشورات',
    cats: {
      'الكل': 'الكل',
      'دروس وشروحات': 'دروس وشروحات',
      'إنجازات': 'إنجازات',
      'أخبار وإعلانات تعليمية': 'أخبار وإعلانات تعليمية',
      'مكتبة ومراجع': 'مكتبة ومراجع',
      'طلاب جذور': 'طلاب جذور'
    }
  },
  en: {
    pageTitle: 'Jothoor Educational Center | Lessons & Achievements Archive',
    archiveTagline: 'Comprehensive Archive Edition • Educational Memory',
    resetDemo: 'Restore Demo Data',
    logoutBtn: 'Sign Out',
    menuBtn: 'Menu',
    installAppBtn: 'Install App',
    adminLoginLink: 'Admin Login',
    adminLoginTitle: 'Admin Login',
    adminPassLabel: 'Password',
    adminLoginSubmit: 'Sign In',
    adminSecurityTabLabel: 'Admin Settings',
    changeAdminPassHeading: 'Change Admin Password',
    changeAdminPassSub: 'Default password is 123456',
    newAdminPassLabel: 'New Password *',
    confirmAdminPassLabel: 'Confirm New Password *',
    saveNewPassBtn: 'Save Password',
    officialPlatform: 'Knowledge & Excellence Platform',
    platformSubLine1: 'United by Knowledge',
    platformSubLine2: 'Immortalized in Word & Photo',
    foundedLegacy: 'Established to Preserve Educational Legacy',
    familyTitle: 'Jothoor Educational Center',
    mastheadSub: 'Archive of Lessons • Achievements • Library • Student Activities',
    publishBtn: 'Publish Lesson or News',
    studyAttachmentsBtn: 'Study Attachments',
    portalWidgetTitle: 'Lessons & Exams Portal',
    portalWidgetSubtext: 'Enter your ID to access your lessons and exams',
    portalInlineIdPlaceholder: 'Enter ID number...',
    portalEnterBtn: 'Enter Portal',
    portalAdminOpenBtn: 'Manage Students & Teachers',
    studyAttachmentsHeroDesc: 'Browse lessons, summaries, worksheets, and electronic exams organized by grade and teacher.',
    studyAttachmentsHeroBtn: 'Browse Study Attachments',
    studyAttachmentsTitle: 'Study Attachments',
    addAttachmentHeading: 'Add New Study Attachment (Google Drive)',
    attTypeLabel: 'Type *',
    attTypeLesson: 'Lesson / Summary',
    attTypeExam: 'Electronic Exam',
    attStartExamBtn: 'Start Exam',
    attGradeLabel: 'Grade *',
    attTeacherLabel: 'Teacher & Subject *',
    attDescLabel: 'Attachment Description *',
    attDescPlaceholder: 'e.g. Unit 1 Summary',
    attDriveUrlLabel: 'Google Drive or Forms URL *',
    attAddBtn: 'Add',
    attEditHeading: 'Edit Study Attachment',
    attSaveBtn: 'Save',
    attCancelBtn: 'Cancel Edit',
    attHiddenBadge: 'Hidden',
    attAllGrades: 'All Grades',
    attAllTeachers: 'All Teachers',
    attPreviewBtn: 'Preview File',
    attPreviewShort: 'Preview',
    attOpenExternal: 'Open in New Tab',
    attClosePreview: 'Close Preview',
    closeBtn: 'Close',
    unpinBtn: 'Unpin',
    editBtn: 'Edit',
    attEmpty: 'No study attachments match the current filter',
    attSingular: 'attachment',
    attPlural: 'attachments',
    teacherSingular: 'teacher',
    teacherPlural: 'teachers',
    backToTeachersBtn: 'Back to Teachers',
    switchStudentBtn: 'Change ID',
    attGateCardTitle: 'Lessons & Electronic Exams Portal',
    attGateCardSub: 'View teachers and materials assigned to your grade',
    noTeachersForGrade: 'No teachers or study materials found for this grade yet',
    manageStudentsBtn: 'Manage Registered Students',
    manageRegistryBtn: 'Students & Teachers Registry',
    manageRegistryTitle: 'Manage Students & Teachers Registry',
    registrySidebarHeading: 'Students & Teachers',
    registrySidebarDesc: 'Manage student and teacher IDs, assigned grades, and bulk import rosters via Excel or CSV.',
    studentsTabLabel: 'Registered Students',
    teachersTabLabel: 'Registered Teachers',
    manualAddStudentHeading: 'Add Student Manually',
    editStudentHeading: 'Edit Student Details',
    studentIdFieldLabel: 'Student ID Number *',
    studentNameLabel: 'Full Name *',
    studentGradeLabel: 'Grade *',
    manualAddTeacherHeading: 'Add Teacher to Registry',
    editTeacherHeading: 'Edit Teacher Details',
    teacherIdFieldLabel: 'Teacher ID Number *',
    teacherNameFieldLabel: 'Teacher Name *',
    teacherSubjectFieldLabel: 'Subject *',
    teacherGradesFieldLabel: 'Assigned Grades *',
    importStudentsHeading: 'Bulk Import via Excel or CSV',
    importStudentsHelp: 'Upload (.xlsx, .xls, .csv) with columns: idNumber, name, and grade.',
    uploadExcelCsvBtn: 'Import Excel / CSV',
    downloadTemplateBtn: 'CSV Template',
    smartGateTitle: 'Smart ID Gate (Student / Teacher)',
    smartGateCardSub: 'Enter your ID to route automatically as a Student or Teacher',
    smartGatePrompt: 'Enter your registered ID at Jothoor Educational Center: Students access their grade lessons & exams, while Teachers access their private dashboard & attendance tracker.',
    idNumberFieldLabel: 'ID Number (Student or Teacher) *',
    examVerifyTitle: 'Student ID Verification',
    examVerifyPrompt: 'Please enter your registered student ID number at Jothoor Educational Center to view teachers, lessons, and exams for your grade.',
    examVerifySubmitBtn: 'Verify & Open Attachments',
    attendanceBtnShort: 'Attendance',
    attendanceModalTitle: 'Exam Attendance Tracker',
    attTotalEligible: 'Total Grade Students',
    attTakenLabel: 'Took Exam',
    attMissedLabel: 'Missed / Pending',
    attFilterAll: 'All',
    latestEventsBadge: 'Latest Updates',
    searchPlaceholder: 'Search by title or topic...',
    allYears: 'All Years',
    yearPrefix: 'Year',
    feedHeadingDefault: 'Latest Lessons & Educational News',
    sectionPrefix: 'Section:',
    loadMore: 'Load More',
    emptyTitle: 'No matching posts found',
    emptySub: 'Try changing your search keywords, picking another category, or adding a new post.',
    showAllNews: 'Show All Posts',
    statsHeading: 'Jothoor Educational Center Stats',
    statEvents: 'Published Items',
    statJoy: 'Lessons & References',
    statLikes: 'Likes & Appreciation',
    statComments: 'Comments & Feedback',
    statVisitors: 'Visitor Count',
    statAttachments: 'Total Attachments',
    upcomingHeading: 'Upcoming Events',
    addReminder: '+ Add Reminder',
    noMilestones: 'No upcoming events scheduled',
    promoTitle: 'Have a Lesson or Achievement?',
    promoDesc: 'Share lessons, success stories, useful references, or student updates as a lasting resource for everyone.',
    promoBtn: '+ Add Educational Post Now',
    footerDesc: 'A digital archive preserving lessons, achievements, and knowledge for future generations.',
    footerPublish: 'Publish Post',
    backToTop: 'Back to Top ↑',
    copyright: 'All rights reserved to Jothoor Educational Center Students & Teachers © 2026',
    pubModalTitle: 'Publish New Lesson or Educational News',
    likeBtn: 'Like / Appreciate',
    copyBtn: 'Copy to Share',
    featuredBadge: 'Featured Post',
    readMore: 'Read Details',
    detailsLink: 'Details',
    byAuthor: 'By:',
    congratsWord: 'comments',
    spotlightTitle: 'Jothoor Spotlight',
    spotlightEmptyTitle: 'No Posts Currently',
    spotlightAutoLabel: 'Auto-rotating',
    photoSingular: 'photo',
    photoPlural: 'photos',
    newsSingular: 'post',
    newsPlural: 'posts',
    cats: {
      'الكل': 'All',
      'دروس وشروحات': 'Lessons & Tutorials',
      'إنجازات': 'Achievements',
      'أخبار وإعلانات تعليمية': 'Educational News & Announcements',
      'مكتبة ومراجع': 'Library & References',
      'طلاب جذور': 'Jothoor Students'
    }
  }
};

function t(key) {
  return (UI_TEXT[currentLang] && UI_TEXT[currentLang][key]) || UI_TEXT.ar[key] || key;
}

function tCat(cat) {
  return (UI_TEXT[currentLang] && UI_TEXT[currentLang].cats && UI_TEXT[currentLang].cats[cat]) || cat;
}

function containsArabic(str) {
  return /[\u0600-\u06FF]/.test(str || '');
}

function trText(text) {
  if (!text || currentLang === 'ar') return text;
  if (!containsArabic(text)) return text;
  if (translationCache[text]) return translationCache[text];
  queueTranslation(text);
  return text;
}

async function queueTranslation(text) {
  if (!text || pendingTranslations.has(text) || translationCache[text]) return;
  pendingTranslations.add(text);
  const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=ar&tl=en&dt=t&q=${encodeURIComponent(text)}`;
  try {
    const res = await fetch(url);
    const data = await res.json();
    if (Array.isArray(data) && Array.isArray(data[0])) {
      const translated = data[0].map(part => (part && part[0]) ? part[0] : '').join('');
      if (translated) {
        translationCache[text] = translated;
        try {
          localStorage.setItem('family_news_tr_cache_v1', JSON.stringify(translationCache));
        } catch (e) {}
        clearTimeout(translateRenderTimer);
        translateRenderTimer = setTimeout(() => {
          renderAll();
          if (activeArticleId) {
            const modal = document.getElementById('articleModal');
            if (modal && !modal.classList.contains('hidden')) {
              const art = articles.find(a => a.id === activeArticleId);
              if (art) {
                document.getElementById('modalCategory').textContent = tCat(art.category);
                document.getElementById('modalTitle').textContent = trText(art.title);
                document.getElementById('modalAuthor').textContent = trText(art.author);
                document.getElementById('modalLocation').textContent = trText(art.location || (currentLang === 'en' ? 'Unspecified' : 'غير محدد'));
                document.getElementById('modalContent').textContent = trText(art.content);
                renderModalComments(art);
              }
            }
          }
        }, 150);
      }
    }
  } catch (e) {
    // Fallback silently to original Arabic text if offline or blocked
  } finally {
    pendingTranslations.delete(text);
  }
}

function toggleHeaderMenu(e) {
  if (e) e.stopPropagation();
  const menu = document.getElementById('headerDropdownMenu');
  const btn = document.getElementById('headerMenuBtn');
  if (!menu) return;
  const isHidden = menu.classList.contains('hidden');
  if (isHidden) {
    if (currentLang === 'en') {
      menu.classList.remove('left-0');
      menu.classList.add('right-0');
    } else {
      menu.classList.remove('right-0');
      menu.classList.add('left-0');
    }
    menu.classList.remove('hidden');
    if (btn) btn.setAttribute('aria-expanded', 'true');
  } else {
    closeHeaderMenu();
  }
}

function closeHeaderMenu() {
  const menu = document.getElementById('headerDropdownMenu');
  const btn = document.getElementById('headerMenuBtn');
  if (menu) menu.classList.add('hidden');
  if (btn) btn.setAttribute('aria-expanded', 'false');
}

document.addEventListener('click', (e) => {
  const container = document.getElementById('headerMenuContainer');
  if (container && !container.contains(e.target)) {
    closeHeaderMenu();
  }
});

function toggleLanguage() {
  currentLang = currentLang === 'ar' ? 'en' : 'ar';
  try {
    localStorage.setItem('family_news_lang_v1', currentLang);
  } catch (e) {}
  syncAdminVisibility();
  applyStaticTranslations();
  initFirebaseSync();
  renderAll();
  showToast(currentLang === 'en' ? 'Switched to English' : 'تم التبديل إلى العربية');
}

function applyStaticTranslations() {
  const htmlEl = document.documentElement;
  htmlEl.lang = currentLang;
  htmlEl.dir = currentLang === 'en' ? 'ltr' : 'rtl';
  document.title = t('pageTitle');
  const langLbl = document.getElementById('langToggleLabel');
  if (langLbl) langLbl.textContent = currentLang === 'en' ? 'عربي' : 'English';
  updateDarkModeButtonUI();

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (key) el.textContent = t(key);
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (key) el.placeholder = t(key);
  });

  // Translate mobile category <select> options while keeping values canonical
  const mobileCatSel = document.getElementById('mobileCategorySelect');
  if (mobileCatSel) {
    Array.from(mobileCatSel.options).forEach(opt => {
      opt.textContent = tCat(opt.value);
    });
  }

  // Translate category pill labels while keeping data-cat canonical
  document.querySelectorAll('.cat-btn').forEach(btn => {
    const cat = btn.getAttribute('data-cat');
    const spans = btn.querySelectorAll('span');
    const labelSpan = spans.length > 0 ? spans[spans.length - 1] : null;
    if (labelSpan && cat) {
      labelSpan.textContent = tCat(cat);
    }
  });

  // Update search icon alignment for RTL/LTR
  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    const iconSvg = searchInput.parentElement.querySelector('svg');
    if (currentLang === 'en') {
      searchInput.classList.remove('pr-9', 'pl-3');
      searchInput.classList.add('pl-9', 'pr-3');
      if (iconSvg) {
        iconSvg.classList.remove('right-3.5');
        iconSvg.classList.add('left-3.5');
      }
    } else {
      searchInput.classList.remove('pl-9', 'pr-3');
      searchInput.classList.add('pr-9', 'pl-3');
      if (iconSvg) {
        iconSvg.classList.remove('left-3.5');
        iconSvg.classList.add('right-3.5');
      }
    }
  }
}

function getArticleImages(art) {
  if (art && Array.isArray(art.images) && art.images.length > 0) return art.images;
  if (art && art.image) return [art.image];
  return [];
}

function getVideoInfo(rawUrl) {
  if (!rawUrl || typeof rawUrl !== 'string') return null;
  const url = rawUrl.trim();
  if (!url) return null;

  const isVertical = /youtube\.com\/shorts\/|facebook\.com\/reels?\/|facebook\.com\/share\/r\//i.test(url);

  // YouTube
  const ytMatch = url.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{6,15})/);
  if (ytMatch && ytMatch[1]) {
    const id = ytMatch[1];
    return {
      type: 'youtube',
      id,
      isVertical,
      thumbnailUrl: `https://img.youtube.com/vi/${id}/hqdefault.jpg`,
      label: currentLang === 'en' ? 'YouTube Video' : 'فيديو يوتيوب'
    };
  }

  // Google Drive
  if (/drive\.google\.com|docs\.google\.com\/file/i.test(url)) {
    let driveId = '';
    const pathMatch = url.match(/\/file\/(?:u\/\d+\/)?d\/([A-Za-z0-9_-]+)/i);
    if (pathMatch && pathMatch[1]) {
      driveId = pathMatch[1];
    } else {
      try {
        const parsed = new URL(url.startsWith('http') ? url : 'https://' + url);
        driveId = parsed.searchParams.get('id') || '';
      } catch (e) {
        const qMatch = url.match(/[?&]id=([A-Za-z0-9_-]+)/i);
        if (qMatch && qMatch[1]) driveId = qMatch[1];
      }
    }
    if (driveId) {
      return {
        type: 'gdrive',
        id: driveId,
        isVertical,
        thumbnailUrl: '',
        label: currentLang === 'en' ? 'Google Drive' : 'فيديو Google Drive'
      };
    }
  }

  // Facebook
  if (/^(https?:\/\/)?(www\.|m\.|web\.)?(facebook\.com|fb\.watch)\//i.test(url)) {
    return {
      type: 'facebook',
      id: '',
      isVertical,
      thumbnailUrl: '',
      label: currentLang === 'en' ? 'Facebook Video' : 'فيديو فيسبوك'
    };
  }

  return null;
}

function renderCardMediaHtml(art, isFeatured = false) {
  const imgs = getArticleImages(art);
  const videoInfo = getVideoInfo(art.videoUrl);
  const fallbackUrl = isFeatured
    ? 'https://placehold.co/900x500/8B1E24/FFFFFF?text=مركز+جذور+التعليمي'
    : 'https://placehold.co/600x360/1A1918/FFFFFF?text=مركز+جذور+التعليمي';

  if (videoInfo && art.videoCover) {
    const photoBadge = imgs.length > 0
      ? `<span class="media-glass-badge absolute bottom-${isFeatured ? '3' : '2.5'} left-${isFeatured ? '3' : '2.5'} text-[11px] font-bold px-2.5 py-0.5 rounded-full inline-flex items-center gap-1"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="inline-block shrink-0 w-3.5 h-3.5" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg><span>${imgs.length} ${imgs.length === 1 ? t('photoSingular') : t('photoPlural')}</span></span>`
      : '';
    return `
      <img 
        src="${art.videoCover}" 
        alt="${escapeHtml(trText(art.title))}" 
        class="w-full h-full object-cover group-hover:scale-105 transition duration-500"
      />
      <div class="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div class="w-9 h-9 rounded-full bg-black/35 backdrop-blur-sm border border-white/30 text-white shadow-sm flex items-center justify-center group-hover:scale-105 transition">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4 translate-x-[-1px]" aria-hidden="true"><polygon points="6 3 20 12 6 21 6 3"/></svg>
        </div>
      </div>
      <span class="media-glass-badge absolute bottom-${isFeatured ? '3' : '2.5'} right-${isFeatured ? '3' : '2.5'} text-${isFeatured ? 'xs' : '[11px]'} font-bold px-2.5 py-${isFeatured ? '1' : '0.5'} rounded-full inline-flex items-center gap-1">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="inline-block shrink-0 w-3.5 h-3.5" aria-hidden="true"><path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"/><rect x="2" y="6" width="14" height="12" rx="2"/></svg>
        <span>${videoInfo.label}</span>
      </span>
      ${photoBadge}
    `;
  }

  if (imgs.length > 0) {
    const videoBadge = videoInfo
      ? `<span class="media-glass-badge absolute bottom-${isFeatured ? '3' : '2.5'} left-${isFeatured ? '3' : '2.5'} text-[11px] font-bold px-2.5 py-0.5 rounded-full inline-flex items-center gap-1"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="inline-block shrink-0 w-3.5 h-3.5" aria-hidden="true"><path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"/><rect x="2" y="6" width="14" height="12" rx="2"/></svg><span>${currentLang === 'en' ? 'Video' : 'فيديو'}</span></span>`
      : '';
    return `
      <img 
        src="${imgs[0]}" 
        alt="${escapeHtml(trText(art.title))}" 
        onerror="this.src='${fallbackUrl}'"
        class="w-full h-full object-cover group-hover:scale-105 transition duration-500"
      />
      <span class="media-glass-badge absolute bottom-${isFeatured ? '3' : '2.5'} right-${isFeatured ? '3' : '2.5'} text-${isFeatured ? 'xs' : '[11px]'} font-bold px-2.5 py-${isFeatured ? '1' : '0.5'} rounded-full inline-flex items-center gap-1">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="inline-block shrink-0 w-3.5 h-3.5" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>
        <span>${imgs.length} ${imgs.length === 1 ? t('photoSingular') : t('photoPlural')}</span>
      </span>
      ${videoBadge}
    `;
  }

  if (videoInfo) {
    if (videoInfo.thumbnailUrl) {
      return `
        <img 
          src="${videoInfo.thumbnailUrl}" 
          alt="${escapeHtml(trText(art.title))}" 
          class="w-full h-full object-cover group-hover:scale-105 transition duration-500"
        />
        <div class="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div class="w-9 h-9 rounded-full bg-black/35 backdrop-blur-sm border border-white/30 text-white shadow-sm flex items-center justify-center group-hover:scale-105 transition">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4 translate-x-[-1px]" aria-hidden="true"><polygon points="6 3 20 12 6 21 6 3"/></svg>
          </div>
        </div>
        <span class="media-glass-badge absolute bottom-${isFeatured ? '3' : '2.5'} right-${isFeatured ? '3' : '2.5'} text-${isFeatured ? 'xs' : '[11px]'} font-bold px-2.5 py-${isFeatured ? '1' : '0.5'} rounded-full inline-flex items-center gap-1">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="inline-block shrink-0 w-3.5 h-3.5" aria-hidden="true"><path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"/><rect x="2" y="6" width="14" height="12" rx="2"/></svg>
          <span>${videoInfo.label}</span>
        </span>
      `;
    }
    return `
      <div class="w-full h-full bg-gradient-to-br from-stone-900 via-ink to-stone-800 flex flex-col items-center justify-center gap-2.5 text-white">
        <div class="w-9 h-9 rounded-full bg-black/35 backdrop-blur-sm border border-white/30 text-white shadow-sm flex items-center justify-center group-hover:scale-105 transition">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4 translate-x-[-1px]" aria-hidden="true"><polygon points="6 3 20 12 6 21 6 3"/></svg>
        </div>
        <span class="text-xs font-bold text-stone-200 inline-flex items-center gap-1.5">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="inline-block shrink-0 w-3.5 h-3.5" aria-hidden="true"><path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"/><rect x="2" y="6" width="14" height="12" rx="2"/></svg>
          <span>${videoInfo.label}</span>
        </span>
      </div>
    `;
  }

  return `
    <img 
      src="${fallbackUrl}" 
      alt="${escapeHtml(trText(art.title))}" 
      class="w-full h-full object-cover group-hover:scale-105 transition duration-500"
    />
  `;
}

function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

let logoClickCount = 0;
let logoClickTimer = null;

function handleLogoSecretClick() {
  if (isAdminMode) return;
  logoClickCount += 1;
  clearTimeout(logoClickTimer);
  logoClickTimer = setTimeout(() => { logoClickCount = 0; }, 2500);
  if (logoClickCount >= 5) {
    logoClickCount = 0;
    clearTimeout(logoClickTimer);
    openAdminLoginModal();
  }
}

function openAdminLoginModal() {
  const modal = document.getElementById('adminLoginModal');
  if (!modal) return;
  const errEl = document.getElementById('adminLoginError');
  const passEl = document.getElementById('adminPasswordInput');
  if (errEl) {
    errEl.textContent = '';
    errEl.classList.add('hidden');
  }
  if (passEl) passEl.value = '';
  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  setTimeout(() => {
    if (passEl) passEl.focus();
  }, 50);
}

function closeAdminLoginModal() {
  const modal = document.getElementById('adminLoginModal');
  if (modal) modal.classList.add('hidden');
  document.body.style.overflow = '';
}

function handleAdminLoginSubmit(e) {
  e.preventDefault();
  const passInput = document.getElementById('adminPasswordInput');
  const entered = normalizeStudentId(passInput ? passInput.value : '');
  const expected = normalizeStudentId(adminPassword || '123456');
  const errEl = document.getElementById('adminLoginError');

  if (!entered || entered !== expected) {
    if (errEl) {
      errEl.textContent = currentLang === 'en' ? 'Incorrect admin password.' : 'كلمة المرور غير صحيحة.';
      errEl.classList.remove('hidden');
    }
    if (passInput) {
      passInput.focus();
      passInput.select();
    }
    return;
  }

  isAdminMode = true;
  try {
    sessionStorage.setItem('jothoor_admin_authed_v1', '1');
  } catch (err) {}

  e.target.reset();
  closeAdminLoginModal();

  const gateModal = document.getElementById('examVerifyModal');
  if (gateModal && !gateModal.classList.contains('hidden')) {
    closeExamVerifyModal();
    openVerifiedAttachmentsModal();
  }

  syncAdminVisibility();
  renderAll();
  showToast(currentLang === 'en' ? 'Signed in as Admin' : 'تم تسجيل دخول الإدارة بنجاح');
}

async function handleAdminLogout() {
  const fb = window.JothoorFirebase;
  try {
    if (fb && fb.ready) {
      await fb.signOut(fb.auth);
    }
  } catch (e) {}
  try {
    sessionStorage.removeItem('jothoor_admin_authed_v1');
  } catch (e) {}
  isAdminMode = false;
  editingArticleId = null;
  confirmDeleteArticleId = null;
  editingMilestoneId = null;
  confirmDeleteMilestoneId = null;
  syncAdminVisibility();
  renderAll();
  showToast(currentLang === 'en' ? 'Signed out' : 'تم تسجيل الخروج');
}

async function handleChangeAdminPasswordSubmit(e) {
  e.preventDefault();
  if (!isAdminMode) return;
  const newPass = normalizeStudentId(document.getElementById('newAdminPassInput').value);
  const confirmPass = normalizeStudentId(document.getElementById('confirmAdminPassInput').value);

  if (!newPass || newPass.length < 4) {
    showToast(currentLang === 'en' ? 'Password must be at least 4 characters' : 'يجب أن تتكون كلمة المرور من 4 أحرف أو أرقام على الأقل');
    return;
  }
  if (newPass !== confirmPass) {
    showToast(currentLang === 'en' ? 'Passwords do not match' : 'كلمة المرور وتأكيدها غير متطابقتين');
    return;
  }

  adminPassword = newPass;
  try {
    localStorage.setItem('jothoor_admin_pass_v1', adminPassword);
  } catch (err) {}
  await fsSaveDoc('settings', 'admin_auth', { password: adminPassword });
  e.target.reset();
  showToast(currentLang === 'en' ? 'Admin password updated' : 'تم تحديث كلمة مرور الإدارة بنجاح');
}

function syncAdminVisibility() {
  const logoutBtn = document.getElementById('adminLogoutBtn');
  const headerPub = document.getElementById('headerPublishBtn');
  const headerStudents = document.getElementById('headerStudentsBtn');
  const addMsBtn = document.getElementById('sidebarAddMilestoneBtn');
  const promoCard = document.getElementById('sidebarPromoCard');
  const footerPub = document.getElementById('footerPublishBtn');
  const footerStudents = document.getElementById('footerStudentsBtn');
  const attModalRegistryBtn = document.getElementById('attModalRegistryBtn');
  const attAdminWrap = document.getElementById('attAdminFormWrap');
  const resetDemoBtn = document.getElementById('resetDemoBtn');
  const modalEditBtn = document.getElementById('modalEditBtn');
  const modalPinBtn = document.getElementById('modalPinBtn');
  const modalDeleteBtn = document.getElementById('modalDeleteBtn');

  if (logoutBtn) {
    logoutBtn.classList.toggle('hidden', !isAdminMode);
    logoutBtn.classList.toggle('inline-flex', isAdminMode);
  }
  if (headerPub) {
    headerPub.classList.toggle('hidden', !isAdminMode);
    headerPub.classList.toggle('inline-flex', isAdminMode);
  }
  if (headerStudents) {
    headerStudents.classList.toggle('hidden', !isAdminMode);
    headerStudents.classList.toggle('inline-flex', isAdminMode);
  }
  if (addMsBtn) addMsBtn.classList.toggle('hidden', !isAdminMode);
  if (promoCard) promoCard.classList.toggle('hidden', !isAdminMode);
  if (footerPub) footerPub.classList.toggle('hidden', !isAdminMode);
  if (footerStudents) footerStudents.classList.toggle('hidden', !isAdminMode);
  if (attModalRegistryBtn) {
    attModalRegistryBtn.classList.toggle('hidden', !isAdminMode);
    attModalRegistryBtn.classList.toggle('inline-flex', isAdminMode);
  }
  if (attAdminWrap) attAdminWrap.classList.toggle('hidden', !(verifiedTeacher && !isAdminMode));
  if (resetDemoBtn) {
    resetDemoBtn.classList.toggle('hidden', !isAdminMode);
    resetDemoBtn.classList.toggle('inline-flex', isAdminMode);
  }
  if (modalEditBtn) {
    modalEditBtn.classList.toggle('hidden', !isAdminMode);
    modalEditBtn.classList.toggle('inline-flex', isAdminMode);
  }
  if (modalPinBtn) {
    modalPinBtn.classList.toggle('hidden', !isAdminMode);
    modalPinBtn.classList.toggle('flex', isAdminMode);
  }
  if (modalDeleteBtn) modalDeleteBtn.classList.toggle('hidden', !isAdminMode);
}

// PWA Install Prompt & Service Worker Registration
let deferredInstallPrompt = null;

function isRunningStandalone() {
  return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;
}

function updateInstallBtnVisibility() {
  const btn = document.getElementById('pwaInstallBtn');
  if (!btn) return;
  const shouldShow = !!deferredInstallPrompt && !isRunningStandalone();
  btn.classList.toggle('hidden', !shouldShow);
  btn.classList.toggle('inline-flex', shouldShow);
}

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredInstallPrompt = e;
  updateInstallBtnVisibility();
});

window.addEventListener('appinstalled', () => {
  deferredInstallPrompt = null;
  updateInstallBtnVisibility();
  showToast(currentLang === 'en' ? 'App installed successfully' : 'تم تثبيت التطبيق بنجاح');
});

async function triggerPwaInstall() {
  if (!deferredInstallPrompt) return;
  try {
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
  } catch (e) {}
  deferredInstallPrompt = null;
  updateInstallBtnVisibility();
}

(() => {
  const badge = document.getElementById('headerLogoBadge');
  if (badge) {
    badge.onload = () => badge.classList.remove('hidden');
    badge.onerror = () => badge.classList.add('hidden');
    badge.src = 'icon.png';
  }
})();

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  });
}

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
  loadData();
  try {
    if (sessionStorage.getItem('jothoor_admin_authed_v1') === '1') {
      isAdminMode = true;
    }
  } catch (e) {}
  trackVisitorSession();
  syncAdminVisibility();
  applyStaticTranslations();
  updateHeaderDate();
  updateStudentsCountBadge();
  renderAll();
});

// Load from LocalStorage or Fallback to Demo Data
function loadData() {
  try {
    const savedArticles = localStorage.getItem('family_news_articles_v1');
    const savedMilestones = localStorage.getItem('family_news_milestones_v1');
    const savedStudents = localStorage.getItem('jothoor_registered_students_v1');
    const savedTeachers = localStorage.getItem('jothoor_registered_teachers_v1');
    const savedAttendance = localStorage.getItem('jothoor_exam_attendance_v1');
    const savedTrCache = localStorage.getItem('family_news_tr_cache_v1');
    const savedLang = localStorage.getItem('family_news_lang_v1');
    translationCache = savedTrCache ? JSON.parse(savedTrCache) : {};
    currentLang = savedLang === 'en' ? 'en' : 'ar';
    articles = savedArticles ? JSON.parse(savedArticles) : JSON.parse(JSON.stringify(DEFAULT_ARTICLES));
    const savedAttachments = localStorage.getItem('khaima_study_attachments_v1');
    milestones = savedMilestones ? JSON.parse(savedMilestones) : JSON.parse(JSON.stringify(DEFAULT_MILESTONES));
    attachments = savedAttachments ? JSON.parse(savedAttachments) : JSON.parse(JSON.stringify(DEFAULT_ATTACHMENTS));
    registeredStudents = savedStudents ? JSON.parse(savedStudents) : [];
    registeredTeachers = savedTeachers ? JSON.parse(savedTeachers) : [];
    examAttendanceLogs = savedAttendance ? JSON.parse(savedAttendance) : [];
  } catch (e) {
    articles = JSON.parse(JSON.stringify(DEFAULT_ARTICLES));
    milestones = JSON.parse(JSON.stringify(DEFAULT_MILESTONES));
    attachments = JSON.parse(JSON.stringify(DEFAULT_ATTACHMENTS));
    registeredStudents = [];
    registeredTeachers = [];
    examAttendanceLogs = [];
  }
}

function saveData() {
  try {
    localStorage.setItem('family_news_articles_v1', JSON.stringify(articles));
    localStorage.setItem('family_news_milestones_v1', JSON.stringify(milestones));
    localStorage.setItem('khaima_study_attachments_v1', JSON.stringify(attachments));
    localStorage.setItem('jothoor_registered_students_v1', JSON.stringify(registeredStudents));
    localStorage.setItem('jothoor_registered_teachers_v1', JSON.stringify(registeredTeachers));
    localStorage.setItem('jothoor_exam_attendance_v1', JSON.stringify(examAttendanceLogs));
  } catch (e) {
    showToast('تعذر الحفظ في ذاكرة المتصفح', 'error');
  }
}

function resetDemoData() {
  visibleCount = NEWS_PAGE_SIZE;
  articles = JSON.parse(JSON.stringify(DEFAULT_ARTICLES));
  milestones = JSON.parse(JSON.stringify(DEFAULT_MILESTONES));
  saveData();
  articles.forEach(a => fsSaveDoc('posts', a.id, a));
  attachments.forEach(a => fsSaveDoc('attachments', a.id, a));
  milestones.forEach(m => fsSaveDoc('events', m.id, m));
  renderAll();
  showToast('تمت استعادة البيانات التجريبية بنجاح');
}

function formatNumericDDMMYYYY(d) {
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const yyyy = d.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

function updateHeaderDate() {
  const todayStr = formatNumericDDMMYYYY(new Date());
  document.getElementById('currentDateDisplay').innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="inline-block shrink-0 w-4 h-4 text-gold" aria-hidden="true"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg> <span dir="ltr">${todayStr}</span>`;
}

// Format Date as DD/MM/YYYY
function formatArabicDate(dateStr) {
  if (!dateStr) return '';
  const isoMatch = String(dateStr).trim().match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (isoMatch) {
    return `${isoMatch[3]}/${isoMatch[2]}/${isoMatch[1]}`;
  }
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return dateStr;
  return formatNumericDDMMYYYY(d);
}

// Render Everything
function renderAll() {
  renderTicker();
  renderFeatured();
  renderNews();
  renderSpotlight();
  renderStats();
  renderMilestones();
}

// 1. Render Breaking News Ticker
function renderTicker() {
  const ticker = document.getElementById('newsTicker');
  if (!ticker) return;
  if (!articles || articles.length === 0) {
    ticker.innerHTML = '<span>مرحباً بكم في مركز جذور التعليمي — شاركونا أخباركم ومناسباتكم السعيدة!</span>';
    return;
  }
  const latest = [...articles].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5);
  const itemsHtml = latest.map(art => `
    <span onclick="openArticleModal('${art.id}')" class="cursor-pointer hover:text-editorial transition mx-4 inline-flex items-center gap-2">
      <strong class="text-editorial">[${tCat(art.category)}]</strong>
      <span>${escapeHtml(trText(art.title))}</span>
      <span class="text-stone-400">♦</span>
    </span>
  `).join('');
  ticker.innerHTML = `<div class="ticker-move"><span class="ticker-track">${itemsHtml}</span><span class="ticker-track" aria-hidden="true">${itemsHtml}</span></div>`;
}

// 2. Render Two-Column Hero Section (Featured Post ~65% + Lessons & Exams Portal Card ~35%)
function renderFeatured() {
  const container = document.getElementById('featuredSection');
  const showFeaturedPost = (currentCategory === 'الكل' && searchQuery.trim() === '');
  const featured = showFeaturedPost ? (articles.find(a => a.featured) || articles[0]) : null;

  const attachmentsHeroCard = `
    <div id="heroPortalCard" class="flex order-1 lg:order-2 lg:col-span-4 lg:col-start-9 bg-white border border-editorial/25 rounded-2xl p-4 sm:p-6 shadow-md hover:shadow-lg transition flex-col justify-between relative overflow-hidden">
      <div class="relative z-10 flex-1 flex flex-col items-center justify-center text-center">
        <div class="portal-icon-box w-12 h-12 rounded-2xl bg-editorial/10 border border-editorial/25 text-editorial flex items-center justify-center mb-3.5 shadow-xs">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" class="inline-block shrink-0 w-6 h-6" aria-hidden="true"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
        </div>
        <h2 class="portal-title font-sans text-xl sm:text-2xl font-extrabold text-ink mb-2">${t('portalWidgetTitle')}</h2>
        <p class="portal-subtext text-stone-600 text-xs sm:text-sm font-medium leading-relaxed mb-4">
          ${t('portalWidgetSubtext')}
        </p>
      </div>
      ${isAdminMode ? `
        <button type="button" onclick="openStudentsModal()" class="relative z-10 w-full bg-editorial hover:bg-red-900 text-white font-bold py-3 px-4 rounded-xl shadow transition inline-flex items-center justify-center gap-2 text-sm cursor-pointer">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="inline-block shrink-0 w-4 h-4" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
          <span>${t('portalAdminOpenBtn')}</span>
        </button>
      ` : `
        <form onsubmit="handleInlinePortalSubmit(event)" class="relative z-10 w-full space-y-2.5">
          <input
            type="text"
            id="heroPortalIdInput"
            inputmode="numeric"
            dir="ltr"
            required
            placeholder="${t('portalInlineIdPlaceholder')}"
            class="w-full bg-paper border border-stone-300 rounded-xl px-3.5 py-2.5 text-sm font-mono font-bold text-center text-ink placeholder:font-sans placeholder:font-normal focus:outline-none focus:ring-2 focus:ring-editorial transition"
          />
          <button type="submit" id="heroPortalSubmitBtn" class="w-full bg-editorial hover:bg-red-900 text-white font-bold py-2.5 px-4 rounded-xl shadow transition inline-flex items-center justify-center gap-2 text-sm cursor-pointer">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="inline-block shrink-0 w-4 h-4" aria-hidden="true"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" x2="3" y1="12" y2="12"/></svg>
            <span>${t('portalEnterBtn')}</span>
          </button>
        </form>
      `}
    </div>
  `;

  if (!featured) {
    container.classList.remove('hidden', 'md:block');
    container.innerHTML = `<div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">${attachmentsHeroCard}</div>`;
    return;
  }
  container.classList.remove('hidden', 'md:block');

  container.innerHTML = `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      <article onclick="openArticleModal('${featured.id}')" class="order-2 lg:order-1 lg:col-span-8 group cursor-pointer bg-white rounded-2xl border border-stone-200 shadow-md hover:shadow-xl transition overflow-hidden flex flex-col justify-between">
        <div class="grid grid-cols-1 md:grid-cols-12 flex-1">
          <div class="md:col-span-5 relative overflow-hidden bg-stone-200 h-52 md:h-auto md:min-h-[260px]">
            ${renderCardMediaHtml(featured, true)}
            <div class="absolute top-3 right-3 flex flex-wrap items-center gap-1.5">
              <span class="bg-editorial text-white text-[11px] font-bold px-2.5 py-1 rounded-full shadow">
                <span class="inline-flex items-center gap-1"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="inline-block shrink-0 w-3 h-3" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg><span>${t('featuredBadge')}</span></span>
              </span>
              <span class="bg-ink/85 backdrop-blur-sm text-white text-[11px] font-semibold px-2.5 py-1 rounded-full">
                ${tCat(featured.category)}
              </span>
            </div>
          </div>
          <div class="md:col-span-7 p-5 flex flex-col justify-between text-start">
            <div>
              <div class="flex flex-wrap items-center gap-2.5 text-xs text-stone-500 mb-2">
                <span><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="inline-block shrink-0 w-3.5 h-3.5 text-editorial ml-1" aria-hidden="true"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>${formatArabicDate(featured.date)}</span>
                ${featured.location ? `<span>• <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="inline-block shrink-0 w-3.5 h-3.5 text-gold ml-1" aria-hidden="true"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/></svg>${escapeHtml(trText(featured.location))}</span>` : ''}
              </div>
              <h2 class="font-sans text-2xl sm:text-[1.65rem] font-bold text-ink group-hover:text-editorial transition leading-snug mb-3 line-clamp-3">
                ${escapeHtml(trText(featured.title))}
              </h2>
              <p class="text-stone-600 text-base sm:text-[1.05rem] leading-relaxed line-clamp-4 mb-4">
                ${escapeHtml(trText(featured.content))}
              </p>
            </div>
            <div class="pt-3 border-t border-stone-100 flex items-center justify-between">
              <div class="flex items-center gap-3.5 text-xs font-bold text-stone-600">
                <span class="flex items-center gap-1 text-editorial"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="inline-block shrink-0 w-4 h-4" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg> ${featured.likes}</span>
                <span class="flex items-center gap-1"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="inline-block shrink-0 w-4 h-4" aria-hidden="true"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg> ${featured.comments.length} ${t('congratsWord')}</span>
              </div>
              <span class="text-xs sm:text-sm font-bold text-editorial group-hover:translate-x-[-4px] transition inline-flex items-center gap-1.5">
                <span>${t('readMore')}</span>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="inline-block shrink-0 w-4 h-4" aria-hidden="true"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>
              </span>
            </div>
          </div>
        </div>
      </article>
      ${attachmentsHeroCard}
    </div>
  `;
}

// 3. Render Main News Feed
function renderNews() {
  const grid = document.getElementById('newsGrid');
  const emptyState = document.getElementById('emptyState');
  const countBadge = document.getElementById('articlesCount');
  const heading = document.getElementById('feedHeading');

  // Filter logic
  let filtered = [...articles].sort((a, b) => new Date(b.date) - new Date(a.date));

  if (currentCategory !== 'الكل') {
    filtered = filtered.filter(a => a.category === currentCategory);
    heading.textContent = `${t('sectionPrefix')} ${tCat(currentCategory)}`;
  } else {
    heading.textContent = t('feedHeadingDefault');
  }

  if (searchQuery.trim() !== '') {
    const q = searchQuery.trim().toLowerCase();
    filtered = filtered.filter(a => 
      a.title.toLowerCase().includes(q) || 
      a.content.toLowerCase().includes(q) || 
      a.author.toLowerCase().includes(q) ||
      (a.location && a.location.toLowerCase().includes(q))
    );
  }

  countBadge.textContent = `${filtered.length} ${filtered.length === 1 ? t('newsSingular') : t('newsPlural')}`;

  const loadMoreContainer = document.getElementById('loadMoreContainer');

  if (filtered.length === 0) {
    grid.innerHTML = '';
    emptyState.classList.remove('hidden');
    loadMoreContainer.classList.add('hidden');
    return;
  }

  emptyState.classList.add('hidden');
  const visibleArticles = filtered.slice(0, visibleCount);
  if (filtered.length > visibleCount) {
    loadMoreContainer.classList.remove('hidden');
  } else {
    loadMoreContainer.classList.add('hidden');
  }

  grid.innerHTML = visibleArticles.map(art => {
    return `
    <article onclick="openArticleModal('${art.id}')" class="group cursor-pointer bg-white rounded-2xl border border-stone-200 shadow-sm hover:shadow-lg transition flex flex-col overflow-hidden">
      <div class="relative h-48 bg-stone-200 overflow-hidden">
        ${renderCardMediaHtml(art, false)}
      </div>
      <div class="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div class="flex items-center justify-between text-xs text-stone-500 mb-2">
            <span><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="inline-block shrink-0 w-3.5 h-3.5 ml-1 text-editorial" aria-hidden="true"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>${formatArabicDate(art.date)}</span>
            <span>${t('byAuthor')} ${escapeHtml(trText(art.author))}</span>
          </div>
          <h3 class="font-sans text-xl font-bold text-ink group-hover:text-editorial transition leading-snug mb-2.5 line-clamp-2">
            ${escapeHtml(trText(art.title))}
          </h3>
          <p class="text-stone-600 text-sm leading-relaxed line-clamp-3 mb-4">
            ${escapeHtml(trText(art.content))}
          </p>
        </div>
        <div class="pt-3 border-t border-stone-100 flex items-center justify-between text-xs">
          <div class="flex items-center gap-3 font-bold text-stone-500">
            <span class="text-editorial"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="inline-block shrink-0 w-3.5 h-3.5 ml-1" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>${art.likes}</span>
            <span><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="inline-block shrink-0 w-3.5 h-3.5 ml-1" aria-hidden="true"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>${art.comments.length}</span>
          </div>
          <span class="font-bold text-ink group-hover:text-editorial transition">${t('detailsLink')} ${currentLang === 'en' ? '→' : '←'}</span>
        </div>
      </div>
    </article>
  `;
  }).join('');
}

// Dynamic Spotlight Card ("مختارات من جذور") - rotates every 15 seconds with fade transition
function pickRandomSpotlightArticle(excludeId) {
  if (!articles || articles.length === 0) return null;
  if (articles.length === 1) return articles[0];
  const pool = articles.filter(a => a.id !== excludeId);
  return pool[Math.floor(Math.random() * pool.length)];
}

function renderSpotlight(withFade = false) {
  const container = document.getElementById('spotlightWidget');
  if (!container) return;

  let art = spotlightArticleId ? articles.find(a => a.id === spotlightArticleId) : null;
  if (!art) {
    art = pickRandomSpotlightArticle(null);
    spotlightArticleId = art ? art.id : null;
  }

  if (!art) {
    container.innerHTML = `
      <div class="flex-1 flex flex-col items-center justify-center text-center p-6 bg-paper/60">
        <h3 class="font-sans text-lg font-bold text-ink mb-1">${t('spotlightEmptyTitle')}</h3>
      </div>
    `;
    return;
  }

  const renderInner = (item) => {
    return `
      <div id="spotlightInner" onclick="openArticleModal('${item.id}')" class="group cursor-pointer flex-1 flex flex-col justify-between transition-opacity duration-500 opacity-100">
        <div>
          <div class="px-4 py-3 bg-stone-50 border-b border-stone-200 flex items-center justify-between gap-2">
            <span class="inline-flex items-center gap-1.5 text-xs font-bold text-editorial">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="inline-block shrink-0 w-4 h-4 text-gold" aria-hidden="true"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/><path d="M4 17v2"/><path d="M5 18H3"/></svg>
              <span>${t('spotlightTitle')}</span>
            </span>
            <span class="text-[11px] font-semibold bg-stone-100 text-stone-600 px-2.5 py-0.5 rounded-full">
              ${t('spotlightAutoLabel')}
            </span>
          </div>
          <div class="relative h-44 bg-stone-200 overflow-hidden">
            ${renderCardMediaHtml(item, false)}
          </div>
          <div class="p-4">
            <div class="text-xs text-stone-500 mb-1.5">${formatArabicDate(item.date)}</div>
            <h3 class="font-sans text-lg font-bold text-ink group-hover:text-editorial transition leading-snug mb-2 line-clamp-2">${escapeHtml(trText(item.title))}</h3>
            <p class="text-stone-600 text-xs leading-relaxed line-clamp-3">${escapeHtml(trText(item.content))}</p>
          </div>
        </div>
        <div class="px-4 pb-4 pt-2 border-t border-stone-100 flex items-center justify-between text-xs">
          <span class="font-bold text-stone-500">${t('byAuthor')} ${escapeHtml(trText(item.author))}</span>
          <span class="font-bold text-editorial">${t('readMore')} ${currentLang === 'en' ? '→' : '←'}</span>
        </div>
      </div>
    `;
  };

  if (withFade) {
    const inner = document.getElementById('spotlightInner');
    if (inner) {
      inner.classList.remove('opacity-100');
      inner.classList.add('opacity-0');
      setTimeout(() => {
        container.innerHTML = renderInner(art);
      }, 280);
      return;
    }
  }

  container.innerHTML = renderInner(art);
}

if (spotlightTimer) clearInterval(spotlightTimer);
spotlightTimer = setInterval(() => {
  if (articles.length > 1) {
    const next = pickRandomSpotlightArticle(spotlightArticleId);
    if (next) {
      spotlightArticleId = next.id;
      renderSpotlight(true);
    }
  }
}, 15000);

// 4. Render Archive Statistics Sidebar
function renderStats() {
  const widget = document.getElementById('statsWidget');
  if (!widget) return;
  const totalEvents = articles.length;
  const totalLikes = articles.reduce((sum, a) => sum + (a.likes || 0), 0);
  const totalComments = articles.reduce((sum, a) => sum + (a.comments ? a.comments.length : 0), 0);
  const weddingsCount = articles.filter(a => a.category === 'دروس وشروحات' || a.category === 'مكتبة ومراجع').length;

  widget.innerHTML = `
    <div class="bg-paper rounded-xl p-3 text-center border border-stone-100">
      <div class="text-2xl font-extrabold text-editorial">${totalEvents}</div>
      <div class="text-xs text-stone-600 font-semibold mt-0.5">${t('statEvents')}</div>
    </div>
    <div class="bg-paper rounded-xl p-3 text-center border border-stone-100">
      <div class="text-2xl font-extrabold text-gold">${weddingsCount}</div>
      <div class="text-xs text-stone-600 font-semibold mt-0.5">${t('statJoy')}</div>
    </div>
    <div class="bg-paper rounded-xl p-3 text-center border border-stone-100">
      <div class="text-2xl font-extrabold text-ink">${totalLikes}</div>
      <div class="text-xs text-stone-600 font-semibold mt-0.5">${t('statLikes')}</div>
    </div>
    <div class="bg-paper rounded-xl p-3 text-center border border-stone-100">
      <div class="text-2xl font-extrabold text-ink">${totalComments}</div>
      <div class="text-xs text-stone-600 font-semibold mt-0.5">${t('statComments')}</div>
    </div>
    <div class="${isAdminMode ? '' : 'col-span-2'} bg-paper rounded-xl p-3 text-center border border-stone-100">
      <div class="text-2xl font-extrabold text-ink">${attachments.length}</div>
      <div class="text-xs text-stone-600 font-semibold mt-0.5">${t('statAttachments')}</div>
    </div>
    ${isAdminMode ? `
      <div class="bg-editorial/5 rounded-xl p-3 text-center border border-editorial/20">
        <div class="text-2xl font-extrabold text-editorial">${visitorCount}</div>
        <div class="text-xs text-editorial font-bold mt-0.5">${t('statVisitors')}</div>
      </div>
    ` : ''}
  `;
}

// 5. Render Upcoming Milestones
function renderMilestones() {
  const list = document.getElementById('milestonesList');
  if (!list) return;
  if (milestones.length === 0) {
    list.innerHTML = `<li class="text-xs text-stone-400 text-center py-2">${t('noMilestones')}</li>`;
    return;
  }
  list.innerHTML = milestones.map(ms => {
    if (isAdminMode && editingMilestoneId === ms.id) {
      return `
        <li class="bg-paper p-3 rounded-xl border border-editorial/40 space-y-2">
          <form onsubmit="saveInlineMilestone(event, '${ms.id}')" class="space-y-2">
            <input type="text" id="edit-ms-title-${ms.id}" value="${escapeHtml(trText(ms.title))}" required class="w-full bg-white border border-stone-300 rounded-lg px-2.5 py-1.5 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-editorial" placeholder="اسم المناسبة">
            <input type="text" id="edit-ms-date-${ms.id}" value="${escapeHtml(ms.date)}" required class="w-full bg-white border border-stone-300 rounded-lg px-2.5 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-editorial" placeholder="التاريخ المتوقع">
            <div class="flex items-center justify-end gap-1.5">
              <button type="button" onclick="cancelEditMilestone()" class="px-2.5 py-1 rounded-lg border border-stone-300 bg-white text-stone-700 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"><span>${t('unpinBtn')}</span></button>
              <button type="submit" class="px-2.5 py-1 rounded-lg bg-editorial text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer"><span>حفظ</span></button>
            </div>
          </form>
        </li>
      `;
    }

    const adminMsButtons = isAdminMode ? `
      <div class="flex items-center gap-1 shrink-0">
        <button type="button" onclick="startEditMilestone('${ms.id}')" class="text-stone-500 hover:text-editorial p-1.5 rounded-lg hover:bg-stone-100 transition cursor-pointer" title="تعديل التذكير">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="inline-block shrink-0 w-4 h-4" aria-hidden="true"><path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/><path d="m15 5 4 4"/></svg>
        </button>
        <button type="button" onclick="requestInlineDeleteMilestone('${ms.id}')" class="text-stone-400 hover:text-red-600 p-1.5 rounded-lg hover:bg-red-50 transition cursor-pointer" title="حذف التذكير">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="inline-block shrink-0 w-4 h-4" aria-hidden="true"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></svg>
        </button>
      </div>
    ` : '';

    return `
      <li class="flex items-center justify-between gap-2 bg-paper p-3 rounded-xl border border-stone-100">
        <div class="min-w-0">
          <div class="text-sm font-bold text-ink truncate">${escapeHtml(trText(ms.title))}</div>
          <div class="text-xs text-editorial font-semibold mt-0.5"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="inline-block shrink-0 w-3.5 h-3.5 ml-1" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>${escapeHtml(ms.date)}</div>
        </div>
        ${adminMsButtons}
      </li>
    `;
  }).join('');
}

// Unified Custom Confirmation Modal Logic
let pendingCustomConfirmCallback = null;

function openCustomConfirmModal({ mode = 'delete', title = 'تأكيد الإجراء', message = '', subMessage = '', onConfirm = null }) {
  const modal = document.getElementById('customConfirmModal');
  if (!modal) return;
  const titleEl = document.getElementById('customConfirmTitleText');
  const msgEl = document.getElementById('customConfirmMessage');
  const subEl = document.getElementById('customConfirmSubMessage');
  const actionBtn = document.getElementById('customConfirmActionBtn');
  const actionText = document.getElementById('customConfirmActionText');
  const headerIcon = document.getElementById('customConfirmHeaderIcon');
  const bodyIcon = document.getElementById('customConfirmBodyIcon');

  pendingCustomConfirmCallback = typeof onConfirm === 'function' ? onConfirm : null;

  if (titleEl) titleEl.textContent = title;
  if (msgEl) msgEl.textContent = message;
  if (subEl) {
    subEl.textContent = subMessage || '';
    subEl.classList.toggle('hidden', !subMessage);
  }

  if (mode === 'edit') {
    if (actionText) actionText.textContent = 'تأكيد التعديل';
    if (actionBtn) actionBtn.className = 'px-5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs sm:text-sm font-bold shadow-sm transition inline-flex items-center gap-1.5 cursor-pointer';
    const editSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><path d="M20 6 9 17l-5-5"/></svg>`;
    if (headerIcon) headerIcon.innerHTML = editSvg;
    if (bodyIcon) {
      bodyIcon.className = 'w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5';
      bodyIcon.innerHTML = editSvg;
    }
  } else {
    if (actionText) actionText.textContent = 'تأكيد الحذف';
    if (actionBtn) actionBtn.className = 'px-5 py-2 rounded-xl bg-editorial hover:bg-red-900 text-white text-xs sm:text-sm font-bold shadow-sm transition inline-flex items-center gap-1.5 cursor-pointer';
    const delSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>`;
    if (headerIcon) headerIcon.innerHTML = delSvg;
    if (bodyIcon) {
      bodyIcon.className = 'w-10 h-10 rounded-xl bg-editorial/10 text-editorial flex items-center justify-center shrink-0 mt-0.5';
      bodyIcon.innerHTML = delSvg;
    }
  }

  modal.classList.remove('hidden');
}

function closeCustomConfirmModal() {
  pendingCustomConfirmCallback = null;
  const modal = document.getElementById('customConfirmModal');
  if (modal) modal.classList.add('hidden');
}

async function executeCustomConfirmAction() {
  const cb = pendingCustomConfirmCallback;
  closeCustomConfirmModal();
  if (typeof cb === 'function') {
    await cb();
  }
}

function startEditMilestone(id) {
  editingMilestoneId = id;
  renderMilestones();
}

function cancelEditMilestone() {
  editingMilestoneId = null;
  renderMilestones();
}

function saveInlineMilestone(e, id) {
  e.preventDefault();
  const ms = milestones.find(m => m.id === id);
  if (!ms) return;
  const title = document.getElementById(`edit-ms-title-${id}`).value.trim();
  const date = document.getElementById(`edit-ms-date-${id}`).value.trim();
  if (!title || !date) return;

  openCustomConfirmModal({
    mode: 'edit',
    title: 'تأكيد تعديل المناسبة',
    message: `هل تريد حفظ التعديلات على "${title}"؟`,
    subMessage: `التاريخ المتوقع: ${date}`,
    onConfirm: async () => {
      ms.title = title;
      ms.date = date;
      editingMilestoneId = null;
      saveData();
      renderMilestones();
      showToast('تم تحديث المناسبة القادمة');
      await fsSaveDoc('events', ms.id, ms);
    }
  });
}

function requestInlineDeleteMilestone(id) {
  const ms = milestones.find(m => m.id === id);
  openCustomConfirmModal({
    mode: 'delete',
    title: 'تأكيد حذف المناسبة',
    message: `هل أنت متأكد من حذف "${ms ? ms.title : 'هذا التذكير'}"؟`,
    subMessage: 'سيتم حذف التذكير نهائياً من قائمة المناسبات القادمة.',
    onConfirm: async () => {
      milestones = milestones.filter(m => m.id !== id);
      saveData();
      renderMilestones();
      showToast('تم حذف التذكير');
      await fsDeleteDoc('events', id);
    }
  });
}

function renderInlineArticleEditForm(art) {
  const categories = ['دروس وشروحات', 'إنجازات', 'أخبار وإعلانات تعليمية', 'مكتبة ومراجع', 'طلاب جذور'];
  const optionsHtml = categories.map(c =>
    `<option value="${c}" ${art.category === c ? 'selected' : ''}>${c}</option>`
  ).join('');

  return `
    <div onclick="event.stopPropagation()" class="bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden flex flex-col">
      <div class="sticky top-0 z-10 bg-[#1a1a1a] text-white px-4 py-3 flex items-center justify-between border-b border-stone-800">
        <span class="text-xs sm:text-sm font-bold inline-flex items-center gap-1.5"><span>تعديل الخبر</span></span>
        <button type="button" onclick="cancelEditArticle()" class="px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-bold inline-flex items-center gap-1.5 transition cursor-pointer">
          <span>${t('closeBtn')}</span>
        </button>
      </div>
      <form onsubmit="saveInlineArticle(event, '${art.id}')" class="p-4 space-y-2.5">
        <div class="grid grid-cols-2 gap-2">
          <div>
            <label class="block text-[11px] font-bold text-stone-600 mb-1">العنوان *</label>
            <input type="text" id="edit-art-title-${art.id}" value="${escapeHtml(art.title)}" required class="w-full bg-white border border-stone-300 rounded-lg px-2.5 py-1.5 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-editorial">
          </div>
          <div>
            <label class="block text-[11px] font-bold text-stone-600 mb-1">التصنيف *</label>
            <select id="edit-art-cat-${art.id}" class="w-full bg-white border border-stone-300 rounded-lg px-2.5 py-1.5 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-editorial">${optionsHtml}</select>
          </div>
        </div>
        <div class="grid grid-cols-2 gap-2">
          <div>
            <label class="block text-[11px] font-bold text-stone-600 mb-1">التاريخ *</label>
            <input type="date" id="edit-art-date-${art.id}" lang="en" dir="ltr" value="${escapeHtml(art.date)}" required class="w-full bg-white border border-stone-300 rounded-lg px-2.5 py-1.5 text-xs font-mono tabular-nums focus:outline-none focus:ring-2 focus:ring-editorial">
          </div>
          <div>
            <label class="block text-[11px] font-bold text-stone-600 mb-1">الكاتب *</label>
            <input type="text" id="edit-art-author-${art.id}" value="${escapeHtml(art.author)}" required class="w-full bg-white border border-stone-300 rounded-lg px-2.5 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-editorial">
          </div>
        </div>
        <div class="grid grid-cols-2 gap-2 items-start">
          <div>
            <label class="block text-[11px] font-bold text-stone-600 mb-1">المكان</label>
            <input type="text" id="edit-art-loc-${art.id}" value="${escapeHtml(art.location || '')}" class="w-full bg-white border border-stone-300 rounded-lg px-2.5 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-editorial">
          </div>
          <div>
            <div class="flex items-center justify-between mb-1">
              <label class="block text-[11px] font-bold text-stone-600">صور الخبر (حتى 6 صور)</label>
              <span id="edit-art-count-${art.id}" class="text-[10px] font-bold text-editorial">${getArticleImages(art).length} / 6 صور</span>
            </div>
            <input type="file" id="edit-art-file-${art.id}" accept="image/*" multiple onchange="handleEditImageUpload(event, '${art.id}')" class="hidden">
            <button type="button" onclick="document.getElementById('edit-art-file-${art.id}').click()" class="w-full bg-stone-50 hover:bg-stone-100 text-ink border border-stone-300 font-bold px-2.5 py-1.5 rounded-lg text-xs inline-flex items-center justify-center gap-1.5 cursor-pointer">
              <span>إضافة صور (حتى 6)</span>
            </button>
          </div>
        </div>
        <div id="edit-art-previews-${art.id}" class="grid grid-cols-3 sm:grid-cols-6 gap-2">
          ${getArticleImages(art).map((src, idx) => `
            <div class="relative rounded-lg overflow-hidden border border-stone-200 h-14 bg-stone-100">
              <img src="${src}" alt="" class="w-full h-full object-cover" />
              <button type="button" onclick="removeEditArticlePhoto('${art.id}', ${idx})" class="absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-ink/80 hover:bg-red-600 text-white flex items-center justify-center cursor-pointer">×</button>
            </div>
          `).join('')}
        </div>
        <div class="grid grid-cols-2 gap-2 items-start">
          <div>
            <label class="block text-[11px] font-bold text-stone-600 mb-1">رابط فيديو أو ملف</label>
            <input type="url" id="edit-art-video-${art.id}" value="${escapeHtml(art.videoUrl || '')}" placeholder="YouTube / Facebook / Google Drive" class="w-full bg-white border border-stone-300 rounded-lg px-2.5 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-editorial">
          </div>
          <div>
            <label class="block text-[11px] font-bold text-stone-600 mb-1">صورة غلاف للفيديو (اختياري)</label>
            <input type="file" id="edit-art-videocover-file-${art.id}" accept="image/*" onchange="handleEditVideoCoverUpload(event, '${art.id}')" class="hidden">
            <div class="flex items-center gap-2">
              <button type="button" onclick="document.getElementById('edit-art-videocover-file-${art.id}').click()" class="flex-1 bg-stone-50 hover:bg-stone-100 text-ink border border-stone-300 font-bold px-2.5 py-1.5 rounded-lg text-xs inline-flex items-center justify-center gap-1.5 cursor-pointer">
                <span>رفع غلاف</span>
              </button>
              <div id="edit-art-videocover-box-${art.id}" class="${art.videoCover ? '' : 'hidden'} relative rounded-lg overflow-hidden border border-stone-200 w-12 h-8 bg-stone-100 shrink-0">
                <img id="edit-art-videocover-prev-${art.id}" src="${escapeHtml(art.videoCover || '')}" alt="" class="w-full h-full object-cover" />
                <button type="button" onclick="removeEditVideoCover('${art.id}')" class="absolute top-0.5 left-0.5 w-3.5 h-3.5 rounded-full bg-ink/80 hover:bg-red-600 text-white flex items-center justify-center cursor-pointer">×</button>
              </div>
            </div>
          </div>
        </div>
        <div>
          <label class="block text-[11px] font-bold text-stone-600 mb-1">التفاصيل *</label>
          <textarea id="edit-art-content-${art.id}" rows="3" required class="w-full bg-white border border-stone-300 rounded-lg px-2.5 py-1.5 text-xs leading-relaxed focus:outline-none focus:ring-2 focus:ring-editorial">${escapeHtml(art.content)}</textarea>
        </div>
        <div class="flex items-center justify-end gap-2 pt-2 border-t border-stone-100">
          <button type="button" onclick="cancelEditArticle()" class="px-3.5 py-1.5 rounded-lg border border-stone-300 text-stone-700 text-xs font-bold hover:bg-stone-100 cursor-pointer">${t('unpinBtn')}</button>
          <button type="submit" class="px-4 py-1.5 rounded-lg bg-editorial hover:bg-red-900 text-white text-xs font-bold cursor-pointer">حفظ التعديلات</button>
        </div>
      </form>
    </div>
  `;
}

function removeEditArticlePhoto(id, idx) {
  if (!editArticleImagesMap[id]) return;
  editArticleImagesMap[id].splice(idx, 1);
  renderEditArticlePreviews(id);
}

function renderEditArticlePreviews(id) {
  const list = editArticleImagesMap[id] || [];
  const countEl = document.getElementById(`edit-art-count-${id}`);
  const grid = document.getElementById(`edit-art-previews-${id}`);
  if (countEl) countEl.textContent = `${list.length} / 6 صور`;
  if (!grid) return;
  grid.innerHTML = list.map((src, idx) => `
    <div class="relative rounded-lg overflow-hidden border border-stone-200 h-14 bg-stone-100">
      <img src="${src}" alt="" class="w-full h-full object-cover" />
      <button type="button" onclick="removeEditArticlePhoto('${id}', ${idx})" class="absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-ink/80 hover:bg-red-600 text-white flex items-center justify-center cursor-pointer">×</button>
    </div>
  `).join('');
}

function openModalArticleEdit() {
  if (!activeArticleId || !isAdminMode) return;
  const art = articles.find(a => a.id === activeArticleId);
  if (!art) return;
  editArticleImagesMap[art.id] = [...getArticleImages(art)];
  editVideoCoverMap[art.id] = art.videoCover || '';
  const topBar = document.getElementById('articleModalTopBar');
  if (topBar) topBar.classList.add('hidden');
  const editBody = document.getElementById('modalEditBody');
  editBody.innerHTML = renderInlineArticleEditForm(art);
  editBody.classList.remove('hidden');
  document.getElementById('modalViewBody').classList.add('hidden');
}

function cancelEditArticle() {
  editingArticleId = null;
  const topBar = document.getElementById('articleModalTopBar');
  if (topBar) topBar.classList.remove('hidden');
  const editBody = document.getElementById('modalEditBody');
  const viewBody = document.getElementById('modalViewBody');
  if (editBody) {
    editBody.classList.add('hidden');
    editBody.innerHTML = '';
  }
  if (viewBody) viewBody.classList.remove('hidden');
}

function saveInlineArticle(e, id) {
  e.preventDefault();
  const art = articles.find(a => a.id === id);
  if (!art) return;

  const updatedTitle = document.getElementById(`edit-art-title-${id}`).value.trim();
  const updatedCategory = document.getElementById(`edit-art-cat-${id}`).value;
  const updatedDate = document.getElementById(`edit-art-date-${id}`).value;
  const updatedAuthor = document.getElementById(`edit-art-author-${id}`).value.trim();
  const updatedLoc = document.getElementById(`edit-art-loc-${id}`).value.trim();
  const updatedContent = document.getElementById(`edit-art-content-${id}`).value.trim();
  const updatedVideoUrl = document.getElementById(`edit-art-video-${id}`).value.trim();

  openCustomConfirmModal({
    mode: 'edit',
    title: 'تأكيد تعديل المنشور',
    message: `هل تريد حفظ التعديلات على "${updatedTitle}"؟`,
    subMessage: `التصنيف: ${updatedCategory} • التاريخ: ${formatArabicDate(updatedDate)}`,
    onConfirm: async () => {
      art.title = updatedTitle;
      art.category = updatedCategory;
      art.date = updatedDate;
      art.author = updatedAuthor;
      art.location = updatedLoc;
      art.content = updatedContent;
      art.videoUrl = updatedVideoUrl;
      art.videoCover = art.videoUrl ? (editVideoCoverMap[id] || '') : '';
      const editedList = editArticleImagesMap[id] || [];
      if (editedList.length > 0) {
        art.images = [...editedList];
        art.image = editedList[0];
      } else if (art.videoUrl) {
        art.images = [];
        art.image = '';
      }

      editingArticleId = null;
      saveData();
      renderAll();
      if (activeArticleId === id) {
        openArticleModal(id);
      }
      showToast('تم حفظ تعديلات الخبر بنجاح');
      await fsSaveDoc('posts', id, art);
    }
  });
}

function requestDeleteCurrent() {
  if (!activeArticleId || !isAdminMode) return;
  const art = articles.find(a => a.id === activeArticleId);
  const delId = activeArticleId;
  openCustomConfirmModal({
    mode: 'delete',
    title: 'تأكيد حذف المنشور',
    message: `هل أنت متأكد من حذف "${art ? art.title : 'هذا المنشور'}"؟`,
    subMessage: 'سيتم حذف المنشور وجميع تعليقاته نهائياً من الأرشيف.',
    onConfirm: async () => {
      articles = articles.filter(a => a.id !== delId);
      saveData();
      closeArticleModal();
      renderAll();
      showToast('تم حذف الخبر من الأرشيف');
      await fsDeleteDoc('posts', delId);
    }
  });
}

function openArticleModal(id) {
  const art = articles.find(a => a.id === id);
  if (!art) return;

  activeArticleId = id;
  const topBar = document.getElementById('articleModalTopBar');
  if (topBar) topBar.classList.remove('hidden');
  document.getElementById('modalEditBody').classList.add('hidden');
  document.getElementById('modalEditBody').innerHTML = '';
  document.getElementById('modalViewBody').classList.remove('hidden');
  syncAdminVisibility();

  document.getElementById('modalCategory').textContent = tCat(art.category);
  document.getElementById('modalDate').textContent = formatArabicDate(art.date);
  document.getElementById('modalTitle').textContent = trText(art.title);
  document.getElementById('modalAuthor').textContent = trText(art.author);
  document.getElementById('modalLocation').textContent = trText(art.location || (currentLang === 'en' ? 'Unspecified' : 'غير محدد'));

  const imgs = getArticleImages(art);
  const embedHtml = buildVideoEmbedHtml(art.videoUrl);
  const imgWrapper = document.getElementById('modalImageWrapper');
  const modalImg = document.getElementById('modalImage');
  const galleryGrid = document.getElementById('modalGalleryGrid');

  if (imgs.length === 0 && embedHtml) {
    imgWrapper.classList.add('hidden');
    modalImg.src = '';
    galleryGrid.classList.add('hidden');
    galleryGrid.innerHTML = '';
  } else {
    imgWrapper.classList.remove('hidden');
    modalImg.src = imgs[0] || 'https://placehold.co/800x450/8B1E24/FFFFFF?text=مركز+جذور+التعليمي';
    if (imgs.length > 1) {
      galleryGrid.classList.remove('hidden');
      galleryGrid.innerHTML = imgs.map((src, idx) => `
        <button type="button" onclick="selectArticleGalleryPhoto('${src}', this)" class="art-gallery-thumb rounded-xl overflow-hidden border-2 ${idx === 0 ? 'border-editorial ring-2 ring-editorial/20' : 'border-stone-200 hover:border-stone-400'} h-16 sm:h-20 bg-stone-100 transition cursor-pointer">
          <img src="${src}" alt="صورة ${idx + 1}" class="w-full h-full object-cover" />
        </button>
      `).join('');
    } else {
      galleryGrid.classList.add('hidden');
      galleryGrid.innerHTML = '';
    }
  }

  document.getElementById('modalContent').textContent = trText(art.content);
  document.getElementById('modalLikesCount').textContent = art.likes || 0;

  const pinBtn = document.getElementById('modalPinBtn');
  if (pinBtn) {
    pinBtn.innerHTML = art.featured
      ? '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="inline-block shrink-0 w-3.5 h-3.5 text-gold" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg> <span>مثبّت</span>'
      : '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="inline-block shrink-0 w-3.5 h-3.5 text-stone-300" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg> <span>تثبيت</span>';
  }

  const videoContainer = document.getElementById('modalVideoContainer');
  if (embedHtml) {
    videoContainer.innerHTML = embedHtml;
    videoContainer.classList.remove('hidden');
  } else {
    videoContainer.innerHTML = '';
    videoContainer.classList.add('hidden');
  }

  renderModalComments(art);

  document.getElementById('articleModal').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeArticleModal() {
  const videoContainer = document.getElementById('modalVideoContainer');
  if (videoContainer) {
    videoContainer.innerHTML = '';
    videoContainer.classList.add('hidden');
  }
  document.getElementById('articleModal').classList.add('hidden');
  document.body.style.overflow = '';
  activeArticleId = null;
}

function selectArticleGalleryPhoto(src, btnEl) {
  const modalImg = document.getElementById('modalImage');
  if (modalImg) modalImg.src = src;
  document.querySelectorAll('.art-gallery-thumb').forEach(el => {
    el.className = 'art-gallery-thumb rounded-xl overflow-hidden border-2 border-stone-200 hover:border-stone-400 h-16 sm:h-20 bg-stone-100 transition cursor-pointer';
  });
  if (btnEl) {
    btnEl.className = 'art-gallery-thumb rounded-xl overflow-hidden border-2 border-editorial ring-2 ring-editorial/20 h-16 sm:h-20 bg-stone-100 transition cursor-pointer';
  }
}

function buildVideoEmbedHtml(rawUrl) {
  if (!rawUrl || typeof rawUrl !== 'string') return '';
  const url = rawUrl.trim();
  if (!url) return '';

  const isVertical = /youtube\.com\/shorts\/|facebook\.com\/reels?\/|facebook\.com\/share\/r\//i.test(url);
  const containerCls = isVertical
    ? 'relative mx-auto w-full max-w-[360px] aspect-[9/16] max-h-[75vh] rounded-2xl overflow-hidden bg-black border border-stone-200 shadow-sm'
    : 'relative w-full aspect-video rounded-2xl overflow-hidden bg-black border border-stone-200 shadow-sm';

  const ytMatch = url.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{6,15})/);
  if (ytMatch && ytMatch[1]) {
    const embedSrc = `https://www.youtube.com/embed/${ytMatch[1]}`;
    return `
      <div class="${containerCls}">
        <iframe src="${embedSrc}" title="مشغل فيديو يوتيوب" class="w-full h-full" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
      </div>
    `;
  }

  if (/drive\.google\.com|docs\.google\.com\/file/i.test(url)) {
    let driveId = '';
    const pathMatch = url.match(/\/file\/(?:u\/\d+\/)?d\/([A-Za-z0-9_-]+)/i);
    if (pathMatch && pathMatch[1]) {
      driveId = pathMatch[1];
    } else {
      try {
        const parsed = new URL(url.startsWith('http') ? url : 'https://' + url);
        driveId = parsed.searchParams.get('id') || '';
      } catch (e) {
        const qMatch = url.match(/[?&]id=([A-Za-z0-9_-]+)/i);
        if (qMatch && qMatch[1]) driveId = qMatch[1];
      }
    }
    if (driveId) {
      const embedSrc = `https://drive.google.com/file/d/${driveId}/preview`;
      return `
        <div class="relative w-full aspect-video rounded-2xl overflow-hidden bg-black border border-stone-200 shadow-sm">
          <iframe src="${embedSrc}" title="مشغل Google Drive" class="w-full h-full" frameborder="0" allow="autoplay; fullscreen" allowfullscreen></iframe>
          <div style="position: absolute; top: 0; right: 0; width: 52px; height: 52px; z-index: 20; background: transparent;" aria-hidden="true"></div>
        </div>
      `;
    }
  }

  if (/^(https?:\/\/)?(www\.|m\.|web\.)?(facebook\.com|fb\.watch)\//i.test(url)) {
    const embedSrc = url.includes('facebook.com/plugins/video.php')
      ? url
      : `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(url)}&show_text=false&width=${isVertical ? 360 : 560}`;
    return `
      <div class="${containerCls}">
        <iframe src="${embedSrc}" title="مشغل فيديو فيسبوك" class="w-full h-full" style="border:none;overflow:hidden" scrolling="no" frameborder="0" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share" allowfullscreen></iframe>
      </div>
    `;
  }

  return '';
}

function loadMoreNews() {
  visibleCount += NEWS_PAGE_SIZE;
  renderNews();
}

function setCategory(cat) {
  currentCategory = cat;
  visibleCount = NEWS_PAGE_SIZE;
  const mobileSel = document.getElementById('mobileCategorySelect');
  if (mobileSel) mobileSel.value = cat;
  document.querySelectorAll('.cat-btn').forEach(btn => {
    if (btn.dataset.cat === cat) {
      btn.className = 'cat-btn active px-2.5 xl:px-3 py-1.5 rounded-xl text-xs xl:text-[13px] font-bold transition whitespace-nowrap bg-ink text-white';
    } else {
      btn.className = 'cat-btn px-2.5 xl:px-3 py-1.5 rounded-xl text-xs xl:text-[13px] font-semibold transition whitespace-nowrap bg-stone-100 text-stone-700 hover:bg-stone-200';
    }
  });
  renderFeatured();
  renderNews();
}

function handleSearch() {
  const searchEl = document.getElementById('searchInput');
  searchQuery = searchEl ? searchEl.value : '';
  const mobSearch = document.getElementById('mobileSearchInput');
  if (mobSearch && mobSearch.value !== searchQuery) mobSearch.value = searchQuery;
  visibleCount = NEWS_PAGE_SIZE;
  renderFeatured();
  renderNews();
}

function handleMobileSearch(val) {
  searchQuery = val;
  const deskSearch = document.getElementById('searchInput');
  if (deskSearch && deskSearch.value !== val) deskSearch.value = val;
  visibleCount = NEWS_PAGE_SIZE;
  renderFeatured();
  renderNews();
}

function resetFilters() {
  currentCategory = 'الكل';
  searchQuery = '';
  visibleCount = NEWS_PAGE_SIZE;
  const deskSearch = document.getElementById('searchInput');
  if (deskSearch) deskSearch.value = '';
  const mobSearch = document.getElementById('mobileSearchInput');
  if (mobSearch) mobSearch.value = '';
  setCategory('الكل');
}

function submitComment(e) {
  e.preventDefault();
  if (!activeArticleId) return;

  const authorInput = document.getElementById('commentAuthorInput');
  const textInput = document.getElementById('commentTextInput');
  const author = authorInput.value.trim();
  const text = textInput.value.trim();
  if (!author || !text) return;

  const art = articles.find(a => a.id === activeArticleId);
  if (!art) return;

  art.comments.unshift({ author, text, time: 'الآن' });
  saveData();
  fsSaveDoc('posts', art.id, art);
  renderModalComments(art);
  renderAll();

  textInput.value = '';
  showToast('تمت إضافة تهنئتك بنجاح!');
}

function likeCurrentArticle() {
  if (!activeArticleId) return;
  const art = articles.find(a => a.id === activeArticleId);
  if (!art) return;

  art.likes = (art.likes || 0) + 1;
  document.getElementById('modalLikesCount').textContent = art.likes;
  saveData();
  fsSaveDoc('posts', art.id, art);
  renderAll();
  showToast('تم تسجيل مباركتك وإعجابك ❤️');
}

function toggleFeaturedCurrent() {
  if (!activeArticleId) return;
  articles.forEach(a => {
    a.featured = (a.id === activeArticleId) ? !a.featured : false;
    fsSaveDoc('posts', a.id, a);
  });
  saveData();
  openArticleModal(activeArticleId);
  renderAll();
  showToast('تم تحديث حالة الخبر الرئيسي');
}

function copyArticleText() {
  if (!activeArticleId) return;
  const art = articles.find(a => a.id === activeArticleId);
  if (!art) return;

  const shareText = `📰 *مركز جذور التعليمي - ${art.category}*\n*${art.title}*\n📅 التاريخ: ${formatArabicDate(art.date)}\n\n${art.content}`;
  const tempInput = document.createElement('textarea');
  tempInput.value = shareText;
  document.body.appendChild(tempInput);
  tempInput.select();
  try {
    document.execCommand('copy');
    showToast('تم نسخ نص الخبر لمشاركته في مجموعات المركز!');
  } catch (err) {
    showToast('تعذر النسخ التلقائي');
  }
  document.body.removeChild(tempInput);
}

function compressImageToDataUrl(file, maxDim = 900, quality = 0.72) {
  const MAX_BYTES = 120 * 1024;
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('read_error'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => resolve(reader.result);
      img.onload = () => {
        let curMaxDim = maxDim;
        let result = '';
        for (let attempt = 0; attempt < 4; attempt++) {
          let { width, height } = img;
          if (width > curMaxDim || height > curMaxDim) {
            if (width >= height) {
              height = Math.round((height * curMaxDim) / width);
              width = curMaxDim;
            } else {
              width = Math.round((width * curMaxDim) / height);
              height = curMaxDim;
            }
          }
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);

          let q = quality;
          while (q >= 0.3) {
            try {
              result = canvas.toDataURL('image/jpeg', q);
            } catch (e) {
              result = reader.result;
              break;
            }
            if (result.length <= MAX_BYTES) {
              resolve(result);
              return;
            }
            q -= 0.12;
          }
          curMaxDim = Math.round(curMaxDim * 0.72);
        }
        resolve(result || reader.result);
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

async function handlePublishImageUpload(e) {
  const files = Array.from(e.target.files || []);
  if (!files.length) return;
  const remaining = 6 - pubUploadedImages.length;
  if (remaining <= 0) {
    showToast('الحد الأقصى 6 صور لكل خبر');
    e.target.value = '';
    return;
  }
  for (const file of files.slice(0, remaining)) {
    try {
      const dataUrl = await compressImageToDataUrl(file, 900, 0.74);
      pubUploadedImages.push(dataUrl);
    } catch (err) {}
  }
  e.target.value = '';
  renderPublishImagesPreview();
  showToast('تم تجهيز الصور ومعاينتها');
}

function removePublishImage(idx) {
  pubUploadedImages.splice(idx, 1);
  renderPublishImagesPreview();
}

function renderPublishImagesPreview() {
  const counter = document.getElementById('pubPhotosCounter');
  const grid = document.getElementById('pubImagesPreviewGrid');
  if (counter) counter.textContent = `${pubUploadedImages.length} / 6 صور`;
  if (!grid) return;
  if (pubUploadedImages.length === 0) {
    grid.classList.add('hidden');
    grid.innerHTML = '';
    return;
  }
  grid.classList.remove('hidden');
  grid.innerHTML = pubUploadedImages.map((src, idx) => `
    <div class="relative rounded-xl overflow-hidden border border-stone-200 h-20 bg-stone-100">
      <img src="${src}" alt="معاينة ${idx + 1}" class="w-full h-full object-cover" />
      <button type="button" onclick="removePublishImage(${idx})" class="absolute top-1 left-1 w-5 h-5 rounded-full bg-ink/80 hover:bg-red-600 text-white flex items-center justify-center cursor-pointer" title="إزالة">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="inline-block shrink-0 w-3.5 h-3.5" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
      </button>
    </div>
  `).join('');
}

async function handleEditImageUpload(e, id) {
  const files = Array.from(e.target.files || []);
  if (!files.length) return;
  if (!editArticleImagesMap[id]) editArticleImagesMap[id] = [];
  const remaining = 6 - editArticleImagesMap[id].length;
  if (remaining <= 0) {
    showToast('الحد الأقصى 6 صور لكل خبر');
    e.target.value = '';
    return;
  }
  for (const file of files.slice(0, remaining)) {
    try {
      const dataUrl = await compressImageToDataUrl(file, 900, 0.74);
      editArticleImagesMap[id].push(dataUrl);
    } catch (err) {}
  }
  e.target.value = '';
  renderEditArticlePreviews(id);
  showToast('تم تحديث صور الخبر');
}

function clearPublishImage() {
  pubUploadedImages = [];
  const f = document.getElementById('pubImageFile');
  if (f) f.value = '';
  renderPublishImagesPreview();
}

async function handlePublishVideoCoverUpload(e) {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  try {
    const dataUrl = await compressImageToDataUrl(file, 900, 0.76);
    pubVideoCoverDataUrl = dataUrl;
    document.getElementById('pubVideoCoverPreview').src = dataUrl;
    document.getElementById('pubVideoCoverPreviewBox').classList.remove('hidden');
    showToast('تم تجهيز صورة غلاف الفيديو');
  } catch (err) {}
  e.target.value = '';
}

function clearPublishVideoCover() {
  pubVideoCoverDataUrl = '';
  const f = document.getElementById('pubVideoCoverFile');
  if (f) f.value = '';
  const img = document.getElementById('pubVideoCoverPreview');
  if (img) img.src = '';
  const box = document.getElementById('pubVideoCoverPreviewBox');
  if (box) box.classList.add('hidden');
}

async function handleEditVideoCoverUpload(e, id) {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  try {
    const dataUrl = await compressImageToDataUrl(file, 900, 0.76);
    editVideoCoverMap[id] = dataUrl;
    const prev = document.getElementById(`edit-art-videocover-prev-${id}`);
    const box = document.getElementById(`edit-art-videocover-box-${id}`);
    if (prev) prev.src = dataUrl;
    if (box) box.classList.remove('hidden');
    showToast('تم تحديث صورة غلاف الفيديو');
  } catch (err) {}
  e.target.value = '';
}

function removeEditVideoCover(id) {
  editVideoCoverMap[id] = '';
  const prev = document.getElementById(`edit-art-videocover-prev-${id}`);
  const box = document.getElementById(`edit-art-videocover-box-${id}`);
  if (prev) prev.src = '';
  if (box) box.classList.add('hidden');
}

function openPublishModal() {
  closeArticleModal();
  document.getElementById('pubDate').value = new Date().toISOString().split('T')[0];
  clearPublishImage();
  clearPublishVideoCover();
  document.getElementById('pubVideoUrl').value = '';
  document.getElementById('publishModal').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closePublishModal() {
  document.getElementById('publishModal').classList.add('hidden');
  document.body.style.overflow = '';
}

function handlePublishSubmit(e) {
  e.preventDefault();

  const title = document.getElementById('pubTitle').value.trim();
  const category = document.getElementById('pubCategory').value;
  const date = document.getElementById('pubDate').value;
  const author = document.getElementById('pubAuthor').value.trim();
  const location = document.getElementById('pubLocation').value.trim();
  let finalImages = [...pubUploadedImages];
  const videoUrl = document.getElementById('pubVideoUrl').value.trim();
  const content = document.getElementById('pubContent').value.trim();
  const isFeatured = document.getElementById('pubFeatured').checked;

  if (finalImages.length === 0 && !videoUrl) {
    const categoryDefaults = {
      'دروس وشروحات': 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=900&q=80',
      'إنجازات': 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=900&q=80',
      'أخبار وإعلانات تعليمية': 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=80',
      'مكتبة ومراجع': 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=900&q=80',
      'طلاب جذور': 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80'
    };
    finalImages = [categoryDefaults[category] || 'https://placehold.co/800x450/8B1E24/FFFFFF?text=مركز+جذور+التعليمي'];
  }

  if (isFeatured) {
    articles.forEach(a => a.featured = false);
  }

  const newArticle = {
    id: 'art-' + Date.now(),
    title,
    category,
    date,
    author,
    location,
    image: finalImages[0] || '',
    images: finalImages,
    videoUrl,
    videoCover: videoUrl ? pubVideoCoverDataUrl : '',
    content,
    featured: isFeatured,
    likes: 1,
    comments: []
  };

  articles.unshift(newArticle);
  saveData();
  fsSaveDoc('posts', newArticle.id, newArticle);

  e.target.reset();
  clearPublishImage();
  clearPublishVideoCover();
  closePublishModal();
  resetFilters();
  renderAll();
  showToast('تم نشر الخبر في مركز جذور التعليمي بنجاح! 🎉');
}

function openMilestoneModal() {
  document.getElementById('milestoneModal').classList.remove('hidden');
}

function closeMilestoneModal() {
  document.getElementById('milestoneModal').classList.add('hidden');
}

function handleMilestoneSubmit(e) {
  e.preventDefault();
  const title = document.getElementById('msTitle').value.trim();
  const date = document.getElementById('msDate').value.trim();
  if (!title || !date) return;

  const newMs = { id: 'ms-' + Date.now(), title, date };
  milestones.push(newMs);
  saveData();
  fsSaveDoc('events', newMs.id, newMs);
  renderMilestones();
  e.target.reset();
  closeMilestoneModal();
  showToast('تمت إضافة المناسبة القادمة');
}

function renderModalComments(art) {
  const list = document.getElementById('modalCommentsList');
  const countEl = document.getElementById('modalCommentsCount');
  const comments = art.comments || [];
  countEl.textContent = comments.length;

  if (comments.length === 0) {
    list.innerHTML = '<p class="text-sm text-stone-400 text-center py-4">كن أول من يكتب تهنئة أو تعليقاً على هذا الخبر!</p>';
    return;
  }

  list.innerHTML = comments.map((c, idx) => `
    <div class="bg-paper border border-stone-200 rounded-xl p-3.5">
      <div class="flex items-center justify-between gap-2 mb-1">
        <span class="font-bold text-sm text-ink flex items-center gap-1.5">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="inline-block shrink-0 w-4 h-4 text-editorial" aria-hidden="true"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="10" r="3"/><path d="M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662"/></svg>
          ${escapeHtml(trText(c.author))}
        </span>
        <div class="flex items-center gap-2">
          <span class="text-xs text-stone-400">${escapeHtml(c.time)}</span>
          ${isAdminMode ? `
            <button type="button" onclick="deleteArticleComment(${idx})" class="text-stone-400 hover:text-red-600 p-1 rounded-lg hover:bg-red-50 transition cursor-pointer" title="حذف التعليق" aria-label="حذف التعليق">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="w-3.5 h-3.5" aria-hidden="true"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
            </button>
          ` : ''}
        </div>
      </div>
      <p class="text-sm text-stone-700 leading-relaxed">${escapeHtml(trText(c.text))}</p>
    </div>
  `).join('');
}

function deleteArticleComment(commentIndex) {
  if (!isAdminMode || !activeArticleId) return;
  const art = articles.find(a => a.id === activeArticleId);
  if (!art || !Array.isArray(art.comments) || !art.comments[commentIndex]) return;
  const targetComment = art.comments[commentIndex];

  openCustomConfirmModal({
    mode: 'delete',
    title: 'تأكيد حذف التعليق',
    message: `هل أنت متأكد من حذف تعليق "${targetComment.author}"؟`,
    subMessage: 'سيتم حذف هذا التعليق نهائياً من سجل التهاني والتعليقات.',
    onConfirm: async () => {
      art.comments.splice(commentIndex, 1);
      saveData();
      await fsSaveDoc('posts', art.id, art);
      renderModalComments(art);
      renderAll();
      showToast('تم حذف التعليق بنجاح');
    }
  });
}


// =========================================================
// CUSTOM TOAST NOTIFICATION SYSTEM
// =========================================================
function showToast(message) {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = 'bg-ink text-white text-sm font-bold px-4 py-3 rounded-xl shadow-lg border-r-4 border-gold flex items-center gap-2.5 transform transition-all duration-300 translate-y-2 opacity-0';
  toast.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="inline-block shrink-0 w-4 h-4 text-gold" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg> <span>${message}</span>`;
  
  container.appendChild(toast);
  requestAnimationFrame(() => {
    toast.classList.remove('translate-y-2', 'opacity-0');
  });

  setTimeout(() => {
    toast.classList.add('opacity-0', 'translate-y-2');
    setTimeout(() => toast.remove(), 300);
  }, 3200);
}
