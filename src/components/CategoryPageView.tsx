import React, { useMemo, useState } from 'react';
import { ArrowLeft, Bookmark, ExternalLink, Search } from 'lucide-react';
import { CATEGORY_META } from '../data/portalData';
import { CATEGORY_LABELS_HI, UI_TEXT } from '../data/i18n';
import type { CategoryKey, Lang, PortalItem } from '../types';
import {
  QUALIFICATION_FILTER_OPTIONS,
  STATE_FILTER_OPTIONS,
  matchesQualificationFilter,
  matchesStateFilter,
} from '../utils/filters';

interface CategoryPageViewProps {
  title: string;
  description: string;
  category?: CategoryKey;
  items: PortalItem[];
  savedIds: Set<string>;
  lang: Lang;
  initialQuery?: string;
  isSavedPage?: boolean;
  onSelectItem: (id: string) => void;
  onToggleSave: (id: string) => void;
  onBackHome: () => void;
}

export const CategoryPageView: React.FC<CategoryPageViewProps> = ({
  title,
  description,
  category,
  items,
  savedIds,
  lang,
  initialQuery = '',
  isSavedPage = false,
  onSelectItem,
  onToggleSave,
  onBackHome,
}) => {
  const t = UI_TEXT[lang];
  const [localQuery, setLocalQuery] = useState(initialQuery);
  const [stateFilter, setStateFilter] = useState<string>('All');
  const [qualFilter, setQualFilter] = useState<string>('All');

  const filtered = useMemo(() => {
    const q = localQuery.trim().toLowerCase();
    return items.filter((item) => {
      if (!matchesStateFilter(item, stateFilter)) return false;
      if (!matchesQualificationFilter(item, qualFilter)) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.organization.toLowerCase().includes(q) ||
        item.stateOrScope.toLowerCase().includes(q) ||
        item.qualification.toLowerCase().includes(q)
      );
    });
  }, [items, localQuery, stateFilter, qualFilter]);

  const hasFilters = stateFilter !== 'All' || qualFilter !== 'All' || localQuery.trim() !== '';

  return (
    <section className="px-3 sm:px-6 py-5 bg-white dark:bg-slate-900 min-h-[60vh]">
      <div className="pb-4 border-b border-slate-200 dark:border-slate-700">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0b24b8] dark:text-sky-400 hover:text-[#b90b0b] dark:hover:text-rose-400 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t.backToHome}</span>
        </button>

        <h1
          className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#a80909] dark:text-rose-400"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {title}
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
          {description}
        </p>
      </div>

      {/* Filter & Search Bar */}
      <div className="mt-4 grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
        <div className="relative md:col-span-5">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={localQuery}
            onChange={(e) => setLocalQuery(e.target.value)}
            placeholder={lang === 'hi' ? `${title} में खोजें...` : `Filter ${title.toLowerCase()}...`}
            className="w-full pl-9 pr-3 py-2 text-sm border border-slate-300 dark:border-slate-600 rounded focus:outline-none focus:border-[#05055f] bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:bg-white dark:focus:bg-slate-900"
          />
        </div>

        <select
          aria-label={t.filterByState}
          value={stateFilter}
          onChange={(e) => setStateFilter(e.target.value)}
          className="md:col-span-3 px-3 py-2 text-sm bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-600 rounded focus:outline-none focus:border-[#05055f]"
        >
          {STATE_FILTER_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt === 'All' ? t.allStates : opt}
            </option>
          ))}
        </select>

        <select
          aria-label={t.filterByQualification}
          value={qualFilter}
          onChange={(e) => setQualFilter(e.target.value)}
          className="md:col-span-3 px-3 py-2 text-sm bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-600 rounded focus:outline-none focus:border-[#05055f]"
        >
          {QUALIFICATION_FILTER_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt === 'All' ? t.allQualifications : opt}
            </option>
          ))}
        </select>

        {hasFilters && (
          <button
            type="button"
            onClick={() => {
              setLocalQuery('');
              setStateFilter('All');
              setQualFilter('All');
            }}
            className="md:col-span-1 text-xs font-semibold text-[#b90b0b] dark:text-rose-400 hover:underline cursor-pointer whitespace-nowrap"
          >
            {lang === 'hi' ? 'रीसेट' : 'Reset'}
          </button>
        )}
      </div>

      {/* Count Line */}
      <p className="mt-4 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
        {t.showingCount(filtered.length, items.length)}
      </p>

      {/* Listings Table / List */}
      {filtered.length === 0 ? (
        <div className="mt-4 border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 px-6 py-12 text-center">
          <p className="text-base font-semibold text-slate-800 dark:text-slate-100">
            {isSavedPage && items.length === 0
              ? lang === 'hi'
                ? 'आपने अभी तक कोई अपडेट सेव नहीं किया है।'
                : 'You have not saved any updates yet.'
              : lang === 'hi'
                ? 'कोई मिलता-जुलता अपडेट नहीं मिला।'
                : 'No matching updates found.'}
          </p>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {isSavedPage && items.length === 0
              ? lang === 'hi'
                ? 'किसी भी जॉब, रिजल्ट या एडमिट कार्ड को ट्रैक करने के लिए बुकमार्क आइकन दबाएं।'
                : 'Click the bookmark icon on any exam, job, admit card, or result to track it here.'
              : lang === 'hi'
                ? 'कृपया खोज शब्द या फ़िल्टर बदलकर देखें।'
                : 'Try clearing the search query or selecting All states/qualifications.'}
          </p>
        </div>
      ) : (
        <div className="mt-3 border border-[#ab183d] dark:border-rose-900 divide-y divide-slate-200 dark:divide-slate-700">
          {filtered.map((item) => {
            const isSaved = savedIds.has(item.id);
            const catLabel =
              lang === 'hi'
                ? CATEGORY_LABELS_HI[item.category].shortLabel
                : CATEGORY_META[item.category].label;

            return (
              <div
                key={item.id}
                className="p-3.5 sm:p-4 hover:bg-slate-50/80 dark:hover:bg-slate-800/60 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="min-w-0 flex-1">
                  <button
                    type="button"
                    onClick={() => onSelectItem(item.id)}
                    className="text-left text-[15px] font-semibold text-[#0b24b8] dark:text-sky-400 hover:text-[#b90b0b] dark:hover:text-rose-400 underline underline-offset-2 leading-snug cursor-pointer"
                  >
                    {item.title}
                  </button>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 flex flex-wrap items-center gap-x-2 gap-y-0.5">
                    {!category && <span>{catLabel}</span>}
                    {!category && <span aria-hidden="true">·</span>}
                    <span>{item.stateOrScope}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.qualification}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{item.postDate}</span>
                    {item.vacancies && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                          {item.vacancies} Posts
                        </span>
                      </>
                    )}
                    {item.statusTag && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-semibold text-[#b90b0b] dark:text-rose-400">
                          {item.statusTag}
                        </span>
                      </>
                    )}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onToggleSave(item.id)}
                    aria-label={isSaved ? 'Remove saved item' : 'Save item'}
                    className={`p-2 rounded border transition-colors cursor-pointer ${
                      isSaved
                        ? 'bg-[#b90b0b] text-white border-[#b90b0b]'
                        : 'bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-300 border-slate-300 dark:border-slate-600 hover:text-[#05055f] dark:hover:text-white'
                    }`}
                  >
                    <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                  </button>
                  <a
                    href={item.officialSite}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1 px-3 py-2 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-[#05055f] dark:text-slate-100 border border-slate-300 dark:border-slate-600 text-xs font-semibold rounded transition-colors whitespace-nowrap"
                  >
                    <span>{t.officialSite}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => onSelectItem(item.id)}
                    className="inline-flex items-center gap-1 px-3 py-2 bg-[#05055f] hover:bg-[#982704] text-white text-xs font-semibold rounded transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>{t.allLinks}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
