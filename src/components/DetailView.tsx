import React, { useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  Check,
  Copy,
  ExternalLink,
  Printer,
  Send,
  Share2,
  ShieldAlert,
} from 'lucide-react';
import { CATEGORY_META } from '../data/portalData';
import { CATEGORY_LABELS_HI, UI_TEXT, translateLinkLabel, translateLinkText } from '../data/i18n';
import type { CategoryKey, Lang, PortalItem } from '../types';

interface DetailViewProps {
  item: PortalItem;
  relatedItems: PortalItem[];
  isSaved: boolean;
  lang: Lang;
  onToggleSave: (id: string) => void;
  onSelectItem: (id: string) => void;
  onBackCategory: (category: CategoryKey) => void;
  onBackHome: () => void;
}

export const DetailView: React.FC<DetailViewProps> = ({
  item,
  relatedItems,
  isSaved,
  lang,
  onToggleSave,
  onSelectItem,
  onBackCategory,
  onBackHome,
}) => {
  const t = UI_TEXT[lang];
  const meta = CATEGORY_META[item.category];
  const catLabel = lang === 'hi' ? CATEGORY_LABELS_HI[item.category].label : meta.label;
  const ctaLabel = lang === 'hi' ? CATEGORY_LABELS_HI[item.category].ctaLabel : meta.ctaLabel;
  const [copied, setCopied] = useState(false);

  const shareUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}#post/${encodeURIComponent(item.id)}`
      : '';
  const shareMessage = `${item.title} (${catLabel}) — ${shareUrl}`;
  const whatsappShareHref = `https://wa.me/?text=${encodeURIComponent(shareMessage)}`;
  const telegramShareHref = `https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(item.title)}`;

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(shareUrl).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <article className="px-3 sm:px-6 py-5 bg-white dark:bg-slate-900">
      {/* Breadcrumb & Actions */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-700">
        <div className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1 text-[#0b24b8] dark:text-sky-400 hover:text-[#b90b0b] dark:hover:text-rose-400 font-medium cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{t.home}</span>
          </button>
          <span aria-hidden="true">/</span>
          <button
            type="button"
            onClick={() => onBackCategory(item.category)}
            className="text-[#0b24b8] dark:text-sky-400 hover:text-[#b90b0b] dark:hover:text-rose-400 font-medium cursor-pointer"
          >
            {catLabel}
          </button>
          <span aria-hidden="true">/</span>
          <span className="text-slate-500 dark:text-slate-400 truncate max-w-[180px] sm:max-w-[300px]">
            {lang === 'hi' ? 'विवरण' : 'Notice Details'}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 shrink-0">
          <a
            href={whatsappShareHref}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-semibold rounded bg-[#018a03] hover:bg-[#017002] text-white transition-colors whitespace-nowrap"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>{t.shareWhatsapp}</span>
          </a>

          <a
            href={telegramShareHref}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-semibold rounded bg-[#0077b5] hover:bg-[#005f91] text-white transition-colors whitespace-nowrap"
          >
            <Send className="w-3.5 h-3.5" />
            <span>{t.shareTelegram}</span>
          </a>

          <button
            type="button"
            onClick={() => onToggleSave(item.id)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-semibold rounded border transition-colors cursor-pointer whitespace-nowrap ${
              isSaved
                ? 'bg-[#b90b0b] text-white border-[#b90b0b]'
                : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 border-slate-300 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-700'
            }`}
          >
            <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
            <span>{isSaved ? t.savedState : t.save}</span>
          </button>

          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-semibold rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors cursor-pointer whitespace-nowrap"
          >
            {copied ? (
              <Check className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
            <span>{copied ? t.copied : t.copyLink}</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-semibold rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Printer className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{t.print}</span>
          </button>
        </div>
      </div>

      {/* Main Title Block */}
      <div className="mt-5">
        <p className="text-xs sm:text-sm font-semibold text-[#b90b0b] dark:text-rose-400 tracking-wide">
          {catLabel} · {item.stateOrScope} · {item.postDate}
        </p>
        <h1
          className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-[#05055f] dark:text-white leading-tight text-balance"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {item.title}
        </h1>
        <p className="mt-2 text-sm text-slate-700 dark:text-slate-300 leading-relaxed max-w-4xl">
          {item.summary}
        </p>

        {/* Direct Quick Action Buttons */}
        <div className="no-print mt-4 flex flex-wrap items-center gap-2.5">
          <a
            href={item.officialSite}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#b90b0b] hover:bg-[#8f0808] text-white text-sm font-bold rounded transition-colors whitespace-nowrap"
          >
            <span>{ctaLabel}</span>
            <ExternalLink className="w-4 h-4" />
          </a>

          <a
            href={item.sourceUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#05055f] hover:bg-[#0f1f6b] dark:bg-sky-700 dark:hover:bg-sky-600 text-white text-sm font-bold rounded transition-colors whitespace-nowrap"
          >
            <span>{lang === 'hi' ? 'आधिकारिक अपडेट लिंक देखें' : 'View Official Update Link'}</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Classic Broadsheet Structured Specification Table */}
      <div className="mt-6 border border-slate-800 dark:border-slate-600 overflow-hidden">
        {/* Table Title Banner */}
        <div className="bg-[#a80909] text-white text-center py-3 px-4">
          <p className="text-base sm:text-lg font-bold tracking-tight" style={{ fontFamily: 'var(--font-display)' }}>
            {item.organization}
          </p>
          <p className="text-xs sm:text-sm text-white/90 mt-0.5">
            {item.title} — ALL IN ONE RESULT
          </p>
        </div>

        {/* Two-column Important Dates & Fee Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-slate-800 dark:border-slate-600 divide-y md:divide-y-0 md:divide-x divide-slate-800 dark:divide-slate-600">
          <div className="p-4">
            <h2 className="text-center text-base font-bold text-[#0b5c1c] dark:text-emerald-400 pb-2 border-b border-slate-200 dark:border-slate-700">
              {lang === 'hi' ? 'महत्वपूर्ण तिथियाँ' : 'Important Dates'}
            </h2>
            <dl className="mt-3 space-y-2 text-sm">
              <div className="flex justify-between gap-3">
                <dt className="text-slate-600 dark:text-slate-400">
                  {lang === 'hi' ? 'अपडेट तिथि:' : 'Notice Updated:'}
                </dt>
                <dd className="font-semibold text-slate-900 dark:text-slate-100 font-mono tabular-nums">
                  {item.postDate}
                </dd>
              </div>
              {item.lastDate && (
                <div className="flex justify-between gap-3">
                  <dt className="text-slate-600 dark:text-slate-400">
                    {lang === 'hi' ? 'अंतिम तिथि:' : 'Last Date / Deadline:'}
                  </dt>
                  <dd className="font-semibold text-[#b90b0b] dark:text-rose-400 font-mono tabular-nums">
                    {item.lastDate}
                  </dd>
                </div>
              )}
              {item.examDate && (
                <div className="flex justify-between gap-3">
                  <dt className="text-slate-600 dark:text-slate-400">
                    {lang === 'hi' ? 'परीक्षा तिथि:' : 'Exam Schedule:'}
                  </dt>
                  <dd className="font-semibold text-slate-900 dark:text-slate-100 font-mono tabular-nums">
                    {item.examDate}
                  </dd>
                </div>
              )}
              <div className="flex justify-between gap-3">
                <dt className="text-slate-600 dark:text-slate-400">
                  {lang === 'hi' ? 'क्षेत्र:' : 'Region / Scope:'}
                </dt>
                <dd className="font-semibold text-slate-900 dark:text-slate-100">{item.stateOrScope}</dd>
              </div>
              {item.vacancies && (
                <div className="flex justify-between gap-3">
                  <dt className="text-slate-600 dark:text-slate-400">
                    {lang === 'hi' ? 'कुल पद:' : 'Total Posts:'}
                  </dt>
                  <dd className="font-bold text-[#05055f] dark:text-amber-300 font-mono tabular-nums">
                    {item.vacancies}
                  </dd>
                </div>
              )}
            </dl>
          </div>

          <div className="p-4">
            <h2 className="text-center text-base font-bold text-[#a80909] dark:text-rose-400 pb-2 border-b border-slate-200 dark:border-slate-700">
              {lang === 'hi' ? 'आवेदन शुल्क और आयु सीमा' : 'Application Fee & Age Limit'}
            </h2>
            <div className="mt-3 space-y-2.5 text-sm">
              <div>
                <p className="font-semibold text-slate-900 dark:text-slate-100">
                  {lang === 'hi' ? 'आवेदन शुल्क:' : 'Application Fee:'}
                </p>
                <p className="text-slate-700 dark:text-slate-300 mt-0.5 leading-relaxed">
                  {item.feeSummary}
                </p>
              </div>
              <div>
                <p className="font-semibold text-slate-900 dark:text-slate-100">
                  {lang === 'hi' ? 'आयु सीमा:' : 'Age Limit:'}
                </p>
                <p className="text-slate-700 dark:text-slate-300 mt-0.5 leading-relaxed">
                  {item.ageLimit}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Eligibility & Selection Row */}
        <div className="border-t border-slate-800 dark:border-slate-600 p-4 bg-slate-50/60 dark:bg-slate-800/40">
          <h2 className="text-center text-base font-bold text-[#05055f] dark:text-white pb-2 border-b border-slate-300 dark:border-slate-700">
            {lang === 'hi' ? 'पात्रता एवं चयन प्रक्रिया' : 'Eligibility Criteria & Selection Process'}
          </h2>
          <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <p className="font-semibold text-slate-900 dark:text-slate-100">
                {lang === 'hi' ? 'योग्यता:' : 'Qualification:'}
              </p>
              <p className="mt-1 text-slate-700 dark:text-slate-300 leading-relaxed">
                {item.qualification}
              </p>
            </div>
            <div>
              <p className="font-semibold text-slate-900 dark:text-slate-100">
                {lang === 'hi' ? 'चयन चरण:' : 'Selection Stages:'}
              </p>
              <ul className="mt-1 space-y-1 list-disc pl-5 text-slate-700 dark:text-slate-300">
                {item.selectionProcess.map((stage) => (
                  <li key={stage}>{stage}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* How to Apply / Check */}
        <div className="border-t border-slate-800 dark:border-slate-600 p-4">
          <h2 className="text-center text-base font-bold text-[#05055f] dark:text-white pb-2 border-b border-slate-200 dark:border-slate-700">
            {lang === 'hi' ? 'आवेदन / जांच करने के चरण' : 'How to Proceed Step by Step'}
          </h2>
          <ol className="mt-3 space-y-2 list-decimal pl-5 text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
            {item.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>

        {/* Classic Multi-Row Some Useful Important Links Table */}
        <div className="border-t border-slate-800 dark:border-slate-600">
          <div className="bg-[#05055f] text-white text-center py-2.5 px-4 text-base sm:text-lg font-bold">
            {lang === 'hi' ? 'कुछ उपयोगी महत्वपूर्ण लिंक' : 'Some Useful Important Links'}
          </div>
          <div className="divide-y divide-slate-800 dark:divide-slate-600 text-sm sm:text-[15px]">
            {item.importantLinks.map((link, idx) => {
              const labelColor =
                link.highlightColor === 'red'
                  ? 'text-[#b90b0b] dark:text-rose-400'
                  : link.highlightColor === 'green'
                    ? 'text-[#0a6b1d] dark:text-emerald-400'
                    : link.highlightColor === 'navy'
                      ? 'text-[#05055f] dark:text-amber-300'
                      : 'text-slate-900 dark:text-slate-100';

              return (
                <div
                  key={link.label}
                  className={`grid grid-cols-1 sm:grid-cols-2 items-center ${
                    idx % 2 === 1
                      ? 'bg-slate-50/80 dark:bg-slate-800/50'
                      : 'bg-white dark:bg-slate-900'
                  } sm:divide-x divide-slate-800 dark:divide-slate-600`}
                >
                  <div className={`px-4 py-3 font-bold sm:text-center ${labelColor}`}>
                    {translateLinkLabel(link.label, lang)}
                  </div>
                  <div className="px-4 pb-3 sm:py-3 sm:text-center">
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1.5 font-bold text-[#0b24b8] dark:text-sky-400 hover:text-[#d6001c] dark:hover:text-rose-400 underline underline-offset-2"
                    >
                      <span>{translateLinkText(link.linkText, lang)}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              );
            })}

            <div className="grid grid-cols-1 sm:grid-cols-2 items-center bg-slate-100/70 dark:bg-slate-800/70 sm:divide-x divide-slate-800 dark:divide-slate-600">
              <div className="px-4 py-3 font-bold text-slate-800 dark:text-slate-100 sm:text-center">
                {lang === 'hi' ? 'विभाग की वेबसाइट' : 'Department Domain'}
              </div>
              <div className="px-4 pb-3 sm:py-3 sm:text-center">
                <a
                  href={item.officialSite}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="font-mono text-xs sm:text-sm text-[#0b24b8] dark:text-sky-400 hover:text-[#b90b0b] dark:hover:text-rose-400 underline break-all"
                >
                  {item.officialSite.replace('https://', '')}
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 items-center bg-white dark:bg-slate-900 sm:divide-x divide-slate-800 dark:divide-slate-600">
              <div className="px-4 py-3 font-bold text-slate-800 dark:text-slate-100 sm:text-center">
                {lang === 'hi' ? `${catLabel} के सभी अपडेट` : `All Updates in ${meta.label}`}
              </div>
              <div className="px-4 pb-3 sm:py-3 sm:text-center">
                <button
                  type="button"
                  onClick={() => onBackCategory(item.category)}
                  className="font-bold text-[#0b24b8] dark:text-sky-400 hover:text-[#b90b0b] dark:hover:text-rose-400 underline cursor-pointer"
                >
                  {lang === 'hi' ? `${catLabel} सूची देखें` : `Browse ${meta.label} List`}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Verification Disclaimer */}
      <div className="mt-5 p-3.5 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-sm flex items-start gap-2.5 text-xs sm:text-sm text-amber-950 dark:text-amber-100">
        <ShieldAlert className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          {lang === 'hi' ? (
            <>
              <strong>महत्वपूर्ण सूचना:</strong> ALL IN ONE RESULT एक स्वतंत्र सूचना पोर्टल है। किसी भी आवेदन से पहले आधिकारिक वेबसाइट पर अंतिम तिथि, शुल्क और पात्रता अवश्य सत्यापित करें।
            </>
          ) : (
            <>
              <strong>Important Notice:</strong> ALL IN ONE RESULT is an independent informational portal and is not affiliated with any government agency. Please verify final dates, fee structures, eligibility rules, and PDF notifications directly on the official website before submitting any application.
            </>
          )}
        </p>
      </div>

      {/* Related Updates */}
      {relatedItems.length > 0 && (
        <section className="no-print mt-8 pt-6 border-t border-slate-200 dark:border-slate-700">
          <h2
            className="text-lg font-bold text-[#05055f] dark:text-white mb-3"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {lang === 'hi' ? `${catLabel} में और देखें` : `More in ${meta.label}`}
          </h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2.5">
            {relatedItems.slice(0, 8).map((rel) => (
              <li key={rel.id} className="flex items-start gap-2 text-sm">
                <span aria-hidden="true" className="mt-2 w-1.5 h-1.5 rounded-full bg-slate-700 dark:bg-slate-400 shrink-0" />
                <button
                  type="button"
                  onClick={() => onSelectItem(rel.id)}
                  className="text-left text-[#0b24b8] dark:text-sky-400 hover:text-[#b90b0b] dark:hover:text-rose-400 underline underline-offset-2 leading-snug cursor-pointer"
                >
                  {rel.title}
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
};
