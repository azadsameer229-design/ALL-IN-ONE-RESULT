import type { CategoryKey, Lang } from '../types';

export const CATEGORY_LABELS_HI: Record<CategoryKey, { label: string; shortLabel: string; description: string; ctaLabel: string }> = {
  results: {
    label: 'परिणाम (Results)',
    shortLabel: 'परिणाम',
    description: 'केंद्र और राज्य की नवीनतम सरकारी परीक्षाओं के परिणाम, मेरिट सूची और स्कोरकार्ड लिंक।',
    ctaLabel: 'परिणाम देखें',
  },
  'admit-cards': {
    label: 'एडमिट कार्ड',
    shortLabel: 'एडमिट कार्ड',
    description: 'सभी आगामी परीक्षाओं के एडमिट कार्ड, एग्जाम सिटी स्लिप और हॉल टिकट डाउनलोड करें।',
    ctaLabel: 'एडमिट कार्ड डाउनलोड',
  },
  'latest-jobs': {
    label: 'लेटेस्ट जॉब्स',
    shortLabel: 'लेटेस्ट जॉब',
    description: 'ताज़ा सरकारी भर्ती विज्ञापन, ऑनलाइन आवेदन तिथियाँ, योग्यता और आधिकारिक लिंक।',
    ctaLabel: 'ऑनलाइन आवेदन करें',
  },
  'answer-key': {
    label: 'आंसर की',
    shortLabel: 'आंसर की',
    description: 'आधिकारिक उत्तर कुंजी, रिस्पॉन्स शीट और आपत्ति दर्ज करने के डायरेक्ट लिंक।',
    ctaLabel: 'आंसर की देखें',
  },
  documents: {
    label: 'डॉक्यूमेंट्स / सेवाएं',
    shortLabel: 'डॉक्यूमेंट्स',
    description: 'पैन कार्ड, आधार, वोटर आईडी, स्कॉलरशिप और सरकारी प्रमाण पत्र सेवाएं।',
    ctaLabel: 'पोर्टल खोलें',
  },
  admission: {
    label: 'प्रवेश (Admission)',
    shortLabel: 'एडमिशन',
    description: 'यूनिवर्सिटी, NEET, JEE, CUET, B.Ed और पॉलिटेक्निक प्रवेश फॉर्म व काउंसलिंग।',
    ctaLabel: 'प्रवेश पोर्टल',
  },
  'iti-jobs': {
    label: '10वीं / ITI जॉब्स',
    shortLabel: '10वीं / ITI',
    description: 'हाईस्कूल पास, ITI ट्रेड और रेलवे अप्रेंटिस भर्तियों के डायरेक्ट लिंक।',
    ctaLabel: 'ऑनलाइन आवेदन करें',
  },
  'outsourcing-jobs': {
    label: 'आउटसोर्सिंग जॉब्स',
    shortLabel: 'आउटसोर्सिंग',
    description: 'राज्य सेवायोजन और संविदा आधारित नवीनतम भर्तियों के आधिकारिक लिंक।',
    ctaLabel: 'पोर्टल खोलें',
  },
  syllabus: {
    label: 'सिलेबस (Syllabus)',
    shortLabel: 'सिलेबस',
    description: 'प्रतियोगी परीक्षाओं के विस्तृत सिलेबस, परीक्षा पैटर्न और अंक योजना।',
    ctaLabel: 'सिलेबस देखें',
  },
};

export const UI_TEXT: Record<
  Lang,
  {
    brandTagline: string;
    menu: string;
    home: string;
    latestJob: string;
    admitCard: string;
    result: string;
    admission: string;
    syllabus: string;
    answerKey: string;
    calendar: string;
    tools: string;
    more: string;
    saved: string;
    search: string;
    documents: string;
    itiJobs: string;
    outsourcingJobs: string;
    contactUs: string;
    privacyPolicy: string;
    disclaimer: string;
    autoSyncActive: string;
    autoSyncReady: string;
    checksEvery: string;
    lastChecked: string;
    newUpdatesLoaded: (n: number) => string;
    checkUpdates: string;
    checking: string;
    heroIntro: string;
    joinWhatsapp: string;
    joinTelegram: string;
    studentTools: string;
    searchAllUpdates: string;
    examCalendarCta: string;
    toolsShortcut: string;
    updatesCount: (n: number) => string;
    viewMore: string;
    filterByState: string;
    filterByQualification: string;
    allStates: string;
    allQualifications: string;
    clearFilters: string;
    showingCount: (shown: number, total: number) => string;
    backToHome: string;
    officialSite: string;
    allLinks: string;
    save: string;
    savedState: string;
    copyLink: string;
    copied: string;
    print: string;
    shareWhatsapp: string;
    shareTelegram: string;
    connectWithUs: string;
    notificationsTitle: string;
    enableBrowserAlerts: string;
    alertsEnabled: string;
    alertsBlocked: string;
    markAllRead: string;
    noNewAlerts: string;
    calendarTitle: string;
    calendarSubtitle: string;
    daysLeft: (n: number) => string;
    todayDeadline: string;
    closed: string;
    upcoming: string;
    past: string;
    allDates: string;
    noCalendarItems: string;
    quickFiltersTitle: string;
    filteredResultsTitle: string;
  }
> = {
  en: {
    brandTagline: 'AllInOneResult · Govt Jobs, Exam Results & Admit Cards',
    menu: 'Menu',
    home: 'Home',
    latestJob: 'Latest Job',
    admitCard: 'Admit Card',
    result: 'Result',
    admission: 'Admission',
    syllabus: 'Syllabus',
    answerKey: 'Answer Key',
    calendar: 'Calendar',
    tools: 'Tools',
    more: 'More',
    saved: 'Saved',
    search: 'Search',
    documents: 'Documents',
    itiJobs: '10th / ITI Jobs',
    outsourcingJobs: 'Outsourcing Jobs',
    contactUs: 'Contact Us',
    privacyPolicy: 'Privacy Policy',
    disclaimer: 'Disclaimer',
    autoSyncActive: 'Auto-Sync Active',
    autoSyncReady: 'Auto-Sync Ready',
    checksEvery: 'Checks every 3 min',
    lastChecked: 'Last checked:',
    newUpdatesLoaded: (n) => `${n} new update${n === 1 ? '' : 's'} loaded`,
    checkUpdates: 'Check Updates',
    checking: 'Checking...',
    heroIntro:
      'Get Online Forms, Results, Admit Cards, Answer Keys, Syllabus, Admissions, 10th/ITI & Outsourcing Jobs, Exam Calendar, and Citizen Document Updates in one place.',
    joinWhatsapp: 'Join WhatsApp Channel',
    joinTelegram: 'Join Telegram',
    studentTools: 'Student Tools',
    searchAllUpdates: 'Search All Updates',
    examCalendarCta: 'Exam Calendar',
    toolsShortcut:
      'All In One Result Tools — Age Calculator, CGPA, Photo KB Compressor, Negative Marking, Quiz & Typing Test',
    updatesCount: (n) => `${n} Updates`,
    viewMore: 'View More',
    filterByState: 'State / Region',
    filterByQualification: 'Qualification',
    allStates: 'All India / All',
    allQualifications: 'All Qualifications',
    clearFilters: 'Clear Filters',
    showingCount: (shown, total) => `Showing ${shown} of ${total} listing${total === 1 ? '' : 's'}`,
    backToHome: 'Back to Home',
    officialSite: 'Official Site',
    allLinks: 'All Links',
    save: 'Save',
    savedState: 'Saved',
    copyLink: 'Copy Link',
    copied: 'Copied',
    print: 'Print',
    shareWhatsapp: 'WhatsApp',
    shareTelegram: 'Telegram',
    connectWithUs: 'Connect With Us',
    notificationsTitle: 'New Update Alerts',
    enableBrowserAlerts: 'Enable Browser Alerts',
    alertsEnabled: 'Browser Alerts On',
    alertsBlocked: 'Alerts Blocked in Browser',
    markAllRead: 'Mark all read',
    noNewAlerts: 'You are all caught up. No new updates yet.',
    calendarTitle: 'Exam Calendar & Last Date Countdown',
    calendarSubtitle:
      'Track upcoming application deadlines and exam schedules with live day countdowns so you never miss a form.',
    daysLeft: (n) => `${n} day${n === 1 ? '' : 's'} left`,
    todayDeadline: 'Due Today',
    closed: 'Ended',
    upcoming: 'Upcoming',
    past: 'Ended',
    allDates: 'All Dates',
    noCalendarItems: 'No scheduled dates match this filter.',
    quickFiltersTitle: 'Filter Updates by State & Qualification',
    filteredResultsTitle: 'Filtered Updates',
  },
  hi: {
    brandTagline: 'ऑल इन वन रिजल्ट · सरकारी नौकरी, रिजल्ट और एडमिट कार्ड',
    menu: 'मेनू',
    home: 'होम',
    latestJob: 'लेटेस्ट जॉब',
    admitCard: 'एडमिट कार्ड',
    result: 'रिजल्ट',
    admission: 'एडमिशन',
    syllabus: 'सिलेबस',
    answerKey: 'आंसर की',
    calendar: 'कैलेंडर',
    tools: 'टूल्स',
    more: 'अधिक',
    saved: 'सेव्ड',
    search: 'खोजें',
    documents: 'डॉक्यूमेंट्स',
    itiJobs: '10वीं / ITI जॉब्स',
    outsourcingJobs: 'आउटसोर्सिंग जॉब्स',
    contactUs: 'संपर्क करें',
    privacyPolicy: 'प्राइवेसी पॉलिसी',
    disclaimer: 'अस्वीकरण',
    autoSyncActive: 'ऑटो-सिंक चालू',
    autoSyncReady: 'ऑटो-सिंक तैयार',
    checksEvery: 'हर 3 मिनट में जांच',
    lastChecked: 'अंतिम जांच:',
    newUpdatesLoaded: (n) => `${n} नए अपडेट लोड हुए`,
    checkUpdates: 'अपडेट जांचें',
    checking: 'जांच जारी...',
    heroIntro:
      'ऑनलाइन फॉर्म, रिजल्ट, एडमिट कार्ड, आंसर की, सिलेबस, एडमिशन, 10वीं/ITI और आउटसोर्सिंग जॉब्स, एग्जाम कैलेंडर और डॉक्यूमेंट अपडेट एक ही जगह पाएं।',
    joinWhatsapp: 'WhatsApp चैनल जुड़ें',
    joinTelegram: 'Telegram जुड़ें',
    studentTools: 'स्टूडेंट टूल्स',
    searchAllUpdates: 'सभी अपडेट खोजें',
    examCalendarCta: 'एग्जाम कैलेंडर',
    toolsShortcut:
      'ऑल इन वन रिजल्ट टूल्स — आयु कैलकुलेटर, CGPA, फोटो KB कंप्रेसर, नेगेटिव मार्किंग, क्विज़ और टाइपिंग टेस्ट',
    updatesCount: (n) => `${n} अपडेट`,
    viewMore: 'और देखें',
    filterByState: 'राज्य / क्षेत्र',
    filterByQualification: 'योग्यता',
    allStates: 'सभी राज्य / भारत',
    allQualifications: 'सभी योग्यता',
    clearFilters: 'फ़िल्टर हटाएं',
    showingCount: (shown, total) => `${total} में से ${shown} अपडेट दिख रहे हैं`,
    backToHome: 'होम पर वापस जाएं',
    officialSite: 'ऑफिशियल साइट',
    allLinks: 'सभी लिंक',
    save: 'सेव करें',
    savedState: 'सेव्ड',
    copyLink: 'लिंक कॉपी',
    copied: 'कॉपी हुआ',
    print: 'प्रिंट',
    shareWhatsapp: 'WhatsApp',
    shareTelegram: 'Telegram',
    connectWithUs: 'हमसे जुड़ें',
    notificationsTitle: 'नए अपडेट अलर्ट',
    enableBrowserAlerts: 'ब्राउज़र अलर्ट चालू करें',
    alertsEnabled: 'अलर्ट चालू है',
    alertsBlocked: 'ब्राउज़र में अलर्ट बंद है',
    markAllRead: 'सब पढ़ा मानें',
    noNewAlerts: 'कोई नया अपडेट बाकी नहीं है।',
    calendarTitle: 'एग्जाम कैलेंडर और अंतिम तिथि काउंटडाउन',
    calendarSubtitle:
      'आने वाली आवेदन अंतिम तिथियाँ और परीक्षा शेड्यूल काउंटडाउन के साथ देखें ताकि कोई फॉर्म छूट न जाए।',
    daysLeft: (n) => `${n} दिन शेष`,
    todayDeadline: 'आज अंतिम तिथि',
    closed: 'समाप्त',
    upcoming: 'आगामी',
    past: 'समाप्त',
    allDates: 'सभी तिथियाँ',
    noCalendarItems: 'इस फ़िल्टर में कोई निर्धारित तिथि नहीं मिली।',
    quickFiltersTitle: 'राज्य और योग्यता के अनुसार फ़िल्टर करें',
    filteredResultsTitle: 'फ़िल्टर किए गए अपडेट',
  },
};

export function getCategoryLabel(category: CategoryKey, lang: Lang): string {
  return lang === 'hi' ? CATEGORY_LABELS_HI[category].label : '';
}

export const POPULAR_LINK_LABELS_HI: Record<string, string> = {
  'All India Results': 'ऑल इंडिया रिजल्ट्स',
  'UP Police Bharti': 'UP पुलिस भर्ती',
  'Bihar Exam & Jobs': 'बिहार परीक्षा और जॉब्स',
  'Railway RRB / RRC': 'रेलवे RRB / RRC',
  'SSC Exams 2026–27': 'SSC परीक्षाएं 2026–27',
  'UPSSSC Updates': 'UPSSSC अपडेट्स',
  'Teacher & TET Jobs': 'शिक्षक और TET जॉब्स',
  '10th / ITI Apprentice': '10वीं / ITI अप्रेंटिस',
  '10+2 Inter Level': '10+2 इंटर लेवल',
  'Defence & Police': 'रक्षा और पुलिस',
  'Admission 2027': 'प्रवेश (Admission) 2027',
  'Answer Keys': 'आंसर की',
  'Scholarship & Docs': 'स्कॉलरशिप और डॉक्यूमेंट्स',
  'Outsourcing Jobs': 'आउटसोर्सिंग जॉब्स',
  'Exam Syllabus': 'परीक्षा सिलेबस',
};

export const FAQ_ITEMS_HI: { question: string; answer: string }[] = [
  {
    question: 'ALL IN ONE RESULT क्या है?',
    answer:
      'ALL IN ONE RESULT एक एकीकृत शैक्षिक एवं करियर सूचना पोर्टल है जहाँ छात्र नवीनतम सरकारी नौकरियाँ, परीक्षा परिणाम, एडमिट कार्ड, आंसर की, एडमिशन फॉर्म, सिलेबस, डॉक्यूमेंट सेवाएं और मुफ्त स्टूडेंट टूल्स एक ही जगह पा सकते हैं।',
  },
  {
    question: 'मैं नवीनतम सरकारी नौकरी रिक्तियाँ कैसे जांच सकता हूँ?',
    answer:
      'नेविगेशन बार में "लेटेस्ट जॉब" टैब खोलें या होमपेज पर राज्य और योग्यता फ़िल्टर (10वीं, 12वीं, ITI, डिप्लोमा, स्नातक) का उपयोग करें। आप Ctrl+K या सर्च आइकन से किसी भी परीक्षा या बोर्ड को तुरंत खोज सकते हैं।',
  },
  {
    question: 'क्या मैं परीक्षाओं को बाद में देखने के लिए सेव कर सकता हूँ?',
    answer:
      'हाँ। किसी भी जॉब, एडमिट कार्ड, रिजल्ट या आंसर की के पास दिए बुकमार्क आइकन पर क्लिक करें। सभी सेव किए गए अपडेट आपके ब्राउज़र में "सेव्ड" सेक्शन में सुरक्षित रहते हैं।',
  },
  {
    question: 'ALL IN ONE RESULT पर कौन-कौन से मुफ्त टूल्स उपलब्ध हैं?',
    answer:
      'टूल्स सेक्शन में आपको सटीक आयु कैलकुलेटर, प्रतिशत और CGPA कन्वर्टर, फोटो एवं सिग्नेचर KB कंप्रेसर, नेगेटिव मार्किंग स्कोर कैलकुलेटर, डेली मॉक क्विज़, और लाइव हिंदी/इंग्लिश टाइपिंग स्पीड टेस्ट (WPM और सटीकता) मिलता है।',
  },
  {
    question: 'क्या मुझे आधिकारिक सरकारी वेबसाइटों पर विवरण सत्यापित करना चाहिए?',
    answer:
      'हमेशा। ALL IN ONE RESULT त्वरित छात्र संदर्भ के लिए सार्वजनिक परीक्षा जानकारी एकत्र करता है। शुल्क भुगतान, ऑनलाइन आवेदन या अंतिम परिणाम के लिए हमेशा संबंधित आधिकारिक विभाग की वेबसाइट पर पुष्टि करें।',
  },
];

const LINK_LABEL_HI_MAP: Record<string, string> = {
  'Apply Online': 'ऑनलाइन आवेदन करें',
  'Download Result': 'रिजल्ट डाउनलोड करें',
  'Check Result': 'रिजल्ट देखें',
  'Download Admit Card': 'एडमिट कार्ड डाउनलोड करें',
  'Download Answer Key': 'आंसर की डाउनलोड करें',
  'Download Syllabus': 'सिलेबस डाउनलोड करें',
  'Download Official Notification': 'आधिकारिक अधिसूचना डाउनलोड करें',
  'Download Notification': 'अधिसूचना डाउनलोड करें',
  'Official Website': 'आधिकारिक वेबसाइट',
  'Open Official Portal': 'आधिकारिक पोर्टल खोलें',
  'Join WhatsApp Channel': 'WhatsApp चैनल से जुड़ें',
  'Join Telegram Channel': 'Telegram चैनल से जुड़ें',
  'Follow on YouTube': 'YouTube पर जुड़ें',
  'Full Post / All Links': 'पूरी पोस्ट / सभी लिंक',
};

export function translateLinkLabel(label: string, lang: Lang): string {
  if (lang !== 'hi') return label;
  return LINK_LABEL_HI_MAP[label] ?? label;
}

export function translateLinkText(linkText: string, lang: Lang): string {
  if (lang !== 'hi') return linkText;
  if (linkText === 'Click Here') return 'यहाँ क्लिक करें';
  if (linkText === 'Join Now') return 'अभी जुड़ें';
  if (linkText === 'Follow') return 'फ़ॉलो करें';
  return linkText;
}

