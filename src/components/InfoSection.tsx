import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS, POPULAR_LINKS } from '../data/portalData';
import { FAQ_ITEMS_HI, POPULAR_LINK_LABELS_HI } from '../data/i18n';
import type { CategoryKey, Lang } from '../types';

interface InfoSectionProps {
  lang: Lang;
  onSelectCategory: (category: CategoryKey) => void;
  onSearchQuery: (query: string) => void;
}

export const InfoSection: React.FC<InfoSectionProps> = ({
  lang,
  onSelectCategory,
  onSearchQuery,
}) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="px-3 sm:px-5 pb-8 pt-6 bg-white dark:bg-slate-900 space-y-6">
      {/* Popular Pages Table Box */}
      <section className="border border-slate-300 dark:border-slate-700 rounded-sm overflow-hidden">
        <div className="p-4 text-center space-y-3">
          <p className="text-sm sm:text-[15px] text-slate-800 dark:text-slate-200 max-w-3xl mx-auto leading-relaxed">
            <strong className="underline underline-offset-4">ALL IN ONE RESULT 2027</strong>:{' '}
            {lang === 'hi'
              ? 'पूरे भारत की नवीनतम सरकारी नौकरियाँ, परीक्षा परिणाम, एडमिट कार्ड, आंसर की और ऑनलाइन फॉर्म एक ही तेज़ और व्यवस्थित पोर्टल पर।'
              : 'Find latest government job vacancies, exam results, admit cards, answer keys, and online forms across India in one fast, organized portal.'}
          </p>

          <p className="text-sm sm:text-base font-bold text-[#0b5c1c] dark:text-emerald-400 pt-1">
            {lang === 'hi' ? 'लोकप्रिय त्वरित श्रेणियाँ' : 'Popular Quick Categories'}
          </p>

          <div className="max-w-3xl mx-auto grid grid-cols-1 sm:grid-cols-3 border-t border-l border-slate-800 dark:border-slate-600">
            {POPULAR_LINKS.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => {
                  if (item.category) onSelectCategory(item.category);
                  else if (item.query) onSearchQuery(item.query);
                }}
                className="px-3 py-2 text-sm font-medium text-[#0b24b8] dark:text-sky-400 hover:text-[#b90b0b] dark:hover:text-rose-400 hover:bg-slate-50 dark:hover:bg-slate-800 border-r border-b border-slate-800 dark:border-slate-600 transition-colors cursor-pointer"
              >
                {lang === 'hi' ? (POPULAR_LINK_LABELS_HI[item.label] ?? item.label) : item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Broadsheet Informational Sub-sections */}
        <div className="divide-y divide-slate-200 dark:divide-slate-700 border-t border-slate-200 dark:border-slate-700">
          <div>
            <h2
              className="bg-[#a80909] text-white text-center font-bold text-lg sm:text-xl py-2 px-3"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {lang === 'hi'
                ? 'ALL IN ONE RESULT — 10वीं, 12वीं और ग्रेजुएट जॉब्स'
                : 'ALL IN ONE RESULT — 10th, 10+2 & Graduate Jobs'}
            </h2>
            <p className="p-4 text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 text-center max-w-4xl mx-auto leading-relaxed">
              {lang === 'hi'
                ? 'कक्षा 10वीं, ITI अप्रेंटिस, 10+2 इंटरमीडिएट, डिप्लोमा और स्नातक उम्मीदवारों के लिए सक्रिय भर्ती अभियान देखें। प्रत्येक पोस्ट में महत्वपूर्ण तिथियाँ, आयु सीमा, शुल्क और सीधे आधिकारिक लिंक दिए गए हैं।'
                : 'Browse active recruitment drives for Class 10th, ITI Apprentice, 10+2 Intermediate, Diploma, and Graduate candidates. Every listing organizes key dates, age limits, fee details, selection stages, and direct official department links for quick reference.'}
            </p>
          </div>

          <div>
            <h2
              className="bg-[#a80909] text-white text-center font-bold text-lg sm:text-xl py-2 px-3"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {lang === 'hi' ? 'राज्य और केंद्र परीक्षा अपडेट' : 'State & Central Exam Updates'}
            </h2>
            <p className="p-4 text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 text-center max-w-4xl mx-auto leading-relaxed">
              {lang === 'hi'
                ? 'SSC, रेलवे RRB/RRC, UPSC, IBPS, NTA, UPSSSC, UP पुलिस, BPSC, MPESB, HSSC, RPSC, UKPSC और हाई कोर्ट परीक्षाओं के अपडेट एक ही डैशबोर्ड पर पाएं।'
                : 'Track SSC, Railway RRB/RRC, UPSC, IBPS, NTA, UPSSSC, UP Police, UPESSC, BPSC, MPESB, HSSC, RPSC, UKPSC, High Court, Defence, and Board exam notices from one dashboard. Save important exams locally using the bookmark button so you never miss a deadline.'}
            </p>
          </div>

          <div>
            <h2
              className="bg-[#a80909] text-white text-center font-bold text-lg sm:text-xl py-2 px-3"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {lang === 'hi' ? 'अस्वीकरण सूचना' : 'Disclaimer Notice'}
            </h2>
            <p className="p-4 text-xs sm:text-sm text-slate-600 dark:text-slate-400 text-center max-w-4xl mx-auto leading-relaxed">
              {lang === 'hi'
                ? 'ALL IN ONE RESULT एक स्वतंत्र सूचना वेबसाइट है और किसी भी सरकारी विभाग या परीक्षा बोर्ड से संबद्ध नहीं है। कोई भी कार्रवाई करने से पहले आधिकारिक सरकारी अधिसूचना अवश्य जांचें।'
                : 'ALL IN ONE RESULT is an independent informational website and is not affiliated with any Government department or examination board. Information shown here is for general reference only. Always confirm official dates, eligibility, vacancies, and results on the respective official government notification before taking action.'}
            </p>
          </div>
        </div>
      </section>

      {/* Interactive FAQ Section */}
      <section className="border border-slate-300 dark:border-slate-700 rounded-sm overflow-hidden">
        <div className="bg-[#05055f] text-white px-4 py-2.5">
          <h2 className="text-lg sm:text-xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>
            FAQ — ALL IN ONE RESULT
          </h2>
        </div>

        <div className="divide-y divide-slate-200 dark:divide-slate-700">
          {(lang === 'hi' ? FAQ_ITEMS_HI : FAQ_ITEMS).map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={faq.question}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full text-left px-4 py-3.5 flex items-center justify-between gap-4 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <span className="text-sm sm:text-[15px] font-bold text-slate-900 dark:text-slate-100">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-500 dark:text-slate-400 shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-4 pb-4 text-sm text-slate-700 dark:text-slate-300 leading-relaxed bg-slate-50/50 dark:bg-slate-800/40">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
