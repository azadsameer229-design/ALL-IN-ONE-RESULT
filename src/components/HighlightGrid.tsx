import React from 'react';
import { Calculator, CalendarDays, ExternalLink, Filter, Search, Wrench } from 'lucide-react';
import { CHANNEL_LINKS, HIGHLIGHT_CARDS } from '../data/portalData';
import { UI_TEXT } from '../data/i18n';
import type { Lang, PageRoute } from '../types';
import { QUALIFICATION_FILTER_OPTIONS, STATE_FILTER_OPTIONS } from '../utils/filters';

interface HighlightGridProps {
  lang: Lang;
  stateFilter: string;
  qualFilter: string;
  filteredCount: number;
  totalCount: number;
  onChangeStateFilter: (state: string) => void;
  onChangeQualFilter: (qual: string) => void;
  onSelectItem: (id: string) => void;
  onNavigate: (route: PageRoute) => void;
  onOpenSearch: () => void;
}

export const HighlightGrid: React.FC<HighlightGridProps> = ({
  lang,
  stateFilter,
  qualFilter,
  filteredCount,
  totalCount,
  onChangeStateFilter,
  onChangeQualFilter,
  onSelectItem,
  onNavigate,
  onOpenSearch,
}) => {
  const t = UI_TEXT[lang];
  const hasActiveFilter = stateFilter !== 'All' || qualFilter !== 'All';

  return (
    <section className="px-3 sm:px-5 pt-4 pb-2 bg-white dark:bg-slate-900">
      {/* Intro lead statement */}
      <p className="text-center text-sm sm:text-[15px] text-slate-800 dark:text-slate-200 max-w-4xl mx-auto leading-relaxed">
        <strong className="font-bold text-slate-950 dark:text-white">ALL IN ONE RESULT</strong> —{' '}
        {t.heroIntro}
      </p>

      {/* Quick Action Bar */}
      <div className="mt-4 pb-4 border-b border-slate-200 dark:border-slate-700 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
        <a
          href={CHANNEL_LINKS.whatsapp}
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex items-center gap-2 px-4 py-2 bg-[#018a03] hover:bg-[#017002] text-white text-sm font-semibold rounded-md shadow-xs transition-colors whitespace-nowrap"
        >
          <span>{t.joinWhatsapp}</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>

        <a
          href={CHANNEL_LINKS.telegram}
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex items-center gap-2 px-4 py-2 bg-[#0077b5] hover:bg-[#005f91] text-white text-sm font-semibold rounded-md shadow-xs transition-colors whitespace-nowrap"
        >
          <span>{t.joinTelegram}</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>

        <button
          type="button"
          onClick={() => onNavigate({ type: 'calendar' })}
          className="inline-flex items-center gap-2 px-4 py-2 bg-[#05055f] hover:bg-[#0f1f6b] dark:bg-amber-400 dark:hover:bg-amber-300 text-white dark:text-slate-950 text-sm font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap"
        >
          <CalendarDays className="w-4 h-4" />
          <span>{t.examCalendarCta}</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate({ type: 'tools' })}
          className="inline-flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-[#05055f] dark:text-slate-100 border border-[#05055f]/30 dark:border-slate-600 text-sm font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap"
        >
          <Wrench className="w-4 h-4" />
          <span>{t.studentTools}</span>
        </button>

        <button
          type="button"
          onClick={onOpenSearch}
          className="inline-flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 border border-slate-300 dark:border-slate-600 text-sm font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap"
        >
          <Search className="w-4 h-4" />
          <span>{t.searchAllUpdates}</span>
        </button>
      </div>

      {/* Tools Shortcut Link */}
      <div className="py-2.5 text-center">
        <button
          type="button"
          onClick={() => onNavigate({ type: 'tools' })}
          className="inline-flex items-center gap-1.5 text-sm sm:text-[15px] font-bold text-[#0b24b8] dark:text-sky-400 hover:text-[#b90b0b] dark:hover:text-rose-400 underline underline-offset-4 transition-colors cursor-pointer"
        >
          <Calculator className="w-4 h-4 shrink-0" />
          <span>{t.toolsShortcut}</span>
        </button>
      </div>

      {/* 8 Color-Coded Highlight Quick Boxes */}
      <div className="mt-1 grid grid-cols-2 md:grid-cols-4 gap-1.5 sm:gap-2">
        {HIGHLIGHT_CARDS.map((card) => (
          <button
            key={card.id}
            type="button"
            onClick={() => onSelectItem(card.targetItemId)}
            className={`${card.bgClass} ${card.hoverClass} text-white rounded-md px-2.5 py-3 sm:py-3.5 min-h-[64px] sm:min-h-[72px] flex flex-col items-center justify-center text-center transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#05055f]`}
          >
            <span className="text-[13px] sm:text-[15px] font-bold leading-snug tracking-tight">
              {card.label}
            </span>
            {card.subLabel && (
              <span className="mt-0.5 text-[11px] sm:text-xs font-medium text-white/90 leading-tight">
                {card.subLabel}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* State & Qualification Filter Bar */}
      <div className="mt-4 p-3 bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#05055f] dark:text-slate-100">
            <Filter className="w-3.5 h-3.5" />
            <span>{t.quickFiltersTitle}</span>
          </div>
          <div className="flex items-center gap-3 text-xs">
            <span className="text-slate-600 dark:text-slate-300 tabular-nums">
              {t.showingCount(filteredCount, totalCount)}
            </span>
            {hasActiveFilter && (
              <button
                type="button"
                onClick={() => {
                  onChangeStateFilter('All');
                  onChangeQualFilter('All');
                }}
                className="font-semibold text-[#b90b0b] dark:text-rose-400 hover:underline cursor-pointer"
              >
                {t.clearFilters}
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          <label className="flex items-center gap-2 text-xs">
            <span className="font-semibold text-slate-700 dark:text-slate-300 whitespace-nowrap w-24 shrink-0">
              {t.filterByState}
            </span>
            <select
              value={stateFilter}
              onChange={(e) => onChangeStateFilter(e.target.value)}
              className="flex-1 min-w-0 px-2.5 py-1.5 text-xs sm:text-sm bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-600 rounded focus:outline-none focus:border-[#05055f]"
            >
              {STATE_FILTER_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt === 'All' ? t.allStates : opt}
                </option>
              ))}
            </select>
          </label>

          <label className="flex items-center gap-2 text-xs">
            <span className="font-semibold text-slate-700 dark:text-slate-300 whitespace-nowrap w-24 shrink-0">
              {t.filterByQualification}
            </span>
            <select
              value={qualFilter}
              onChange={(e) => onChangeQualFilter(e.target.value)}
              className="flex-1 min-w-0 px-2.5 py-1.5 text-xs sm:text-sm bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border border-slate-300 dark:border-slate-600 rounded focus:outline-none focus:border-[#05055f]"
            >
              {QUALIFICATION_FILTER_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt === 'All' ? t.allQualifications : opt}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>
    </section>
  );
};
