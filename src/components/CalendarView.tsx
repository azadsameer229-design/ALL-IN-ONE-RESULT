import React, { useMemo, useState } from 'react';
import { ArrowLeft, Bookmark, CalendarDays, Clock, ExternalLink } from 'lucide-react';
import { CATEGORY_META } from '../data/portalData';
import { CATEGORY_LABELS_HI, UI_TEXT } from '../data/i18n';
import type { Lang, PortalItem } from '../types';
import { getDaysRemaining, parsePortalDate } from '../utils/filters';

interface CalendarViewProps {
  items: PortalItem[];
  savedIds: Set<string>;
  lang: Lang;
  onSelectItem: (id: string) => void;
  onToggleSave: (id: string) => void;
  onBackHome: () => void;
}

interface CalendarEntry {
  key: string;
  item: PortalItem;
  kind: 'lastDate' | 'examDate';
  rawDate: string;
  parsedDate: Date | null;
  daysRemaining: number | null;
}

type DateFilter = 'upcoming' | 'all' | 'past';

export const CalendarView: React.FC<CalendarViewProps> = ({
  items,
  savedIds,
  lang,
  onSelectItem,
  onToggleSave,
  onBackHome,
}) => {
  const t = UI_TEXT[lang];
  const [filter, setFilter] = useState<DateFilter>('upcoming');
  const [kindFilter, setKindFilter] = useState<'all' | 'lastDate' | 'examDate'>('all');

  const entries = useMemo<CalendarEntry[]>(() => {
    const now = new Date();
    const list: CalendarEntry[] = [];
    for (const item of items) {
      if (item.lastDate) {
        const parsed = parsePortalDate(item.lastDate);
        list.push({
          key: `${item.id}-last`,
          item,
          kind: 'lastDate',
          rawDate: item.lastDate,
          parsedDate: parsed,
          daysRemaining: parsed ? getDaysRemaining(parsed, now) : null,
        });
      }
      if (item.examDate && item.examDate !== item.lastDate) {
        const parsed = parsePortalDate(item.examDate);
        list.push({
          key: `${item.id}-exam`,
          item,
          kind: 'examDate',
          rawDate: item.examDate,
          parsedDate: parsed,
          daysRemaining: parsed ? getDaysRemaining(parsed, now) : null,
        });
      }
    }

    return list.sort((a, b) => {
      if (a.daysRemaining !== null && b.daysRemaining !== null) {
        const aFuture = a.daysRemaining >= 0;
        const bFuture = b.daysRemaining >= 0;
        if (aFuture && !bFuture) return -1;
        if (!aFuture && bFuture) return 1;
        if (aFuture && bFuture) return a.daysRemaining - b.daysRemaining;
        return b.daysRemaining - a.daysRemaining;
      }
      if (a.daysRemaining !== null) return -1;
      if (b.daysRemaining !== null) return 1;
      return a.item.title.localeCompare(b.item.title);
    });
  }, [items]);

  const filtered = useMemo(() => {
    return entries.filter((entry) => {
      if (kindFilter !== 'all' && entry.kind !== kindFilter) return false;
      if (filter === 'upcoming') {
        return entry.daysRemaining === null || entry.daysRemaining >= 0;
      }
      if (filter === 'past') {
        return entry.daysRemaining !== null && entry.daysRemaining < 0;
      }
      return true;
    });
  }, [entries, filter, kindFilter]);

  const upcomingCount = useMemo(
    () => entries.filter((e) => e.daysRemaining !== null && e.daysRemaining >= 0).length,
    [entries],
  );
  const dueSoonCount = useMemo(
    () =>
      entries.filter((e) => e.daysRemaining !== null && e.daysRemaining >= 0 && e.daysRemaining <= 7)
        .length,
    [entries],
  );
  const examDatesCount = useMemo(() => entries.filter((e) => e.kind === 'examDate').length, [entries]);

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
          {t.calendarTitle}
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
          {t.calendarSubtitle}
        </p>
      </div>

      {/* Summary Row */}
      <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 p-4">
          <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
            {lang === 'hi' ? 'आगामी तिथियाँ' : 'Upcoming Dates'}
          </p>
          <p className="mt-1 text-2xl font-extrabold text-[#05055f] dark:text-white font-mono tabular-nums">
            {upcomingCount}
          </p>
        </div>
        <div className="border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 p-4">
          <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
            {lang === 'hi' ? 'अगले 7 दिनों में अंतिम तिथि' : 'Due Within 7 Days'}
          </p>
          <p className="mt-1 text-2xl font-extrabold text-[#b90b0b] dark:text-rose-400 font-mono tabular-nums">
            {dueSoonCount}
          </p>
        </div>
        <div className="border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 p-4">
          <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
            {lang === 'hi' ? 'निर्धारित परीक्षा तिथियाँ' : 'Scheduled Exam Dates'}
          </p>
          <p className="mt-1 text-2xl font-extrabold text-[#0a6b1d] dark:text-emerald-400 font-mono tabular-nums">
            {examDatesCount}
          </p>
        </div>
      </div>

      {/* Interactive Filter Tabs */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded">
          {(['upcoming', 'all', 'past'] as DateFilter[]).map((key) => {
            const label = key === 'upcoming' ? t.upcoming : key === 'all' ? t.allDates : t.past;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                className={`px-3 py-1.5 text-xs font-semibold rounded transition-colors cursor-pointer whitespace-nowrap ${
                  filter === key
                    ? 'bg-[#05055f] text-white dark:bg-amber-400 dark:text-slate-950'
                    : 'text-slate-700 dark:text-slate-200 hover:bg-white/70 dark:hover:bg-slate-700'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          {(
            [
              { id: 'all', label: lang === 'hi' ? 'दोनों' : 'All Types' },
              { id: 'lastDate', label: lang === 'hi' ? 'अंतिम तिथि' : 'Last Dates' },
              { id: 'examDate', label: lang === 'hi' ? 'परीक्षा तिथि' : 'Exam Dates' },
            ] as const
          ).map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => setKindFilter(btn.id)}
              className={`px-3 py-1.5 text-xs font-semibold rounded border transition-colors cursor-pointer whitespace-nowrap ${
                kindFilter === btn.id
                  ? 'bg-[#b90b0b] text-white border-[#b90b0b]'
                  : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-700'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      {/* Calendar Table */}
      {filtered.length === 0 ? (
        <div className="mt-5 border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 px-6 py-12 text-center">
          <CalendarDays className="w-8 h-8 text-slate-400 mx-auto mb-2" />
          <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
            {t.noCalendarItems}
          </p>
        </div>
      ) : (
        <div className="mt-4 border border-[#ab183d] dark:border-rose-900 divide-y divide-slate-200 dark:divide-slate-700">
          {filtered.map((entry) => {
            const isSaved = savedIds.has(entry.item.id);
            const catLabel =
              lang === 'hi'
                ? CATEGORY_LABELS_HI[entry.item.category].shortLabel
                : CATEGORY_META[entry.item.category].shortLabel;

            let countdownText = entry.rawDate;
            let countdownColor = 'text-slate-700 dark:text-slate-300';
            if (entry.daysRemaining !== null) {
              if (entry.daysRemaining === 0) {
                countdownText = t.todayDeadline;
                countdownColor = 'text-[#b90b0b] dark:text-rose-400';
              } else if (entry.daysRemaining > 0) {
                countdownText = t.daysLeft(entry.daysRemaining);
                countdownColor =
                  entry.daysRemaining <= 7
                    ? 'text-[#b90b0b] dark:text-rose-400'
                    : 'text-[#0a6b1d] dark:text-emerald-400';
              } else {
                countdownText = t.closed;
                countdownColor = 'text-slate-500 dark:text-slate-400';
              }
            }

            return (
              <div
                key={entry.key}
                className="p-3.5 sm:p-4 hover:bg-slate-50/80 dark:hover:bg-slate-800/60 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="min-w-0 flex-1">
                  <button
                    type="button"
                    onClick={() => onSelectItem(entry.item.id)}
                    className="text-left text-[15px] font-semibold text-[#0b24b8] dark:text-sky-400 hover:text-[#b90b0b] dark:hover:text-rose-400 underline underline-offset-2 leading-snug cursor-pointer"
                  >
                    {entry.item.title}
                  </button>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 flex flex-wrap items-center gap-x-2 gap-y-0.5">
                    <span>{catLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {entry.kind === 'lastDate'
                        ? lang === 'hi'
                          ? 'आवेदन अंतिम तिथि'
                          : 'Application Last Date'
                        : lang === 'hi'
                          ? 'परीक्षा तिथि'
                          : 'Exam Date'}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums font-medium text-slate-800 dark:text-slate-200">
                      {entry.rawDate}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className={`font-semibold tabular-nums inline-flex items-center gap-1 ${countdownColor}`}>
                      <Clock className="w-3 h-3" />
                      {countdownText}
                    </span>
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onToggleSave(entry.item.id)}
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
                    href={entry.item.officialSite}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1 px-3 py-2 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-[#05055f] dark:text-slate-100 border border-slate-300 dark:border-slate-600 text-xs font-semibold rounded transition-colors whitespace-nowrap"
                  >
                    <span>{t.officialSite}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
