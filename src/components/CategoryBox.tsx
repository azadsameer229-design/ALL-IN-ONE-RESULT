import React from 'react';
import { Bookmark, ChevronRight, ExternalLink } from 'lucide-react';
import { CATEGORY_META } from '../data/portalData';
import { CATEGORY_LABELS_HI, UI_TEXT } from '../data/i18n';
import type { CategoryKey, Lang, PortalItem } from '../types';

interface CategoryBoxProps {
  category: CategoryKey;
  items: PortalItem[];
  savedIds: Set<string>;
  lang: Lang;
  onSelectItem: (id: string) => void;
  onViewMore: (category: CategoryKey) => void;
  onToggleSave: (id: string) => void;
}

export const CategoryBox: React.FC<CategoryBoxProps> = ({
  category,
  items,
  savedIds,
  lang,
  onSelectItem,
  onViewMore,
  onToggleSave,
}) => {
  const t = UI_TEXT[lang];
  const headingLabel =
    lang === 'hi' ? CATEGORY_LABELS_HI[category].label : CATEGORY_META[category].label;

  return (
    <section
      aria-labelledby={`cat-heading-${category}`}
      className="flex flex-col bg-white dark:bg-slate-900 border border-[#ab183d] dark:border-rose-900 h-full"
    >
      {/* Solid Crimson Section Header */}
      <h2
        id={`cat-heading-${category}`}
        className="bg-[#a80909] text-white text-center font-bold text-lg sm:text-[20px] py-2 px-3 tracking-tight"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        {headingLabel}
      </h2>

      {/* List of links */}
      {items.length === 0 ? (
        <div className="flex-1 px-4 py-8 text-center text-xs text-slate-500 dark:text-slate-400">
          {lang === 'hi'
            ? 'इस फ़िल्टर में कोई अपडेट उपलब्ध नहीं है।'
            : 'No updates match the selected filters.'}
        </div>
      ) : (
        <ul className="flex-1 divide-y divide-slate-100 dark:divide-slate-800 px-3 sm:px-4 py-2">
          {items.map((item) => {
            const isSaved = savedIds.has(item.id);
            return (
              <li key={item.id} className="group py-2.5 flex items-start gap-2">
                <span
                  aria-hidden="true"
                  className="mt-2 w-1.5 h-1.5 rounded-full bg-slate-800 dark:bg-slate-400 shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <button
                    type="button"
                    onClick={() => onSelectItem(item.id)}
                    className="text-left text-[13.5px] sm:text-[14.5px] font-medium text-[#0b24b8] dark:text-sky-400 hover:text-[#d6001c] dark:hover:text-rose-400 underline decoration-[#0b24b8]/60 dark:decoration-sky-400/50 hover:decoration-[#d6001c] underline-offset-2 leading-snug cursor-pointer transition-colors"
                  >
                    {item.title}
                  </button>
                  {item.statusTag && (
                    <span className="ml-1.5 text-[11px] font-semibold text-[#b90b0b] dark:text-rose-400 whitespace-nowrap">
                      · {item.statusTag}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-0.5 shrink-0">
                  <a
                    href={item.officialSite}
                    target="_blank"
                    rel="noreferrer noopener"
                    title="Open Official Website"
                    aria-label={`Open official website for ${item.title}`}
                    className="p-1 rounded text-slate-300 dark:text-slate-600 hover:text-[#0b24b8] dark:hover:text-sky-400 opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => onToggleSave(item.id)}
                    title={isSaved ? 'Remove bookmark' : 'Save update'}
                    aria-label={isSaved ? `Remove ${item.title} from saved` : `Save ${item.title}`}
                    className={`p-1 rounded transition-opacity cursor-pointer ${
                      isSaved
                        ? 'text-[#b90b0b] dark:text-rose-400 opacity-100'
                        : 'text-slate-300 dark:text-slate-600 hover:text-[#05055f] dark:hover:text-white opacity-0 group-hover:opacity-100 focus:opacity-100'
                    }`}
                  >
                    <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      {/* View More Footer */}
      <div className="px-3 pb-3 pt-2 flex items-center justify-between border-t border-slate-100 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40">
        <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
          {t.updatesCount(items.length)}
        </span>
        <button
          type="button"
          onClick={() => onViewMore(category)}
          className="inline-flex items-center gap-1 px-3.5 py-1.5 bg-[#0f4ea8] hover:bg-[#05055f] text-white text-xs sm:text-sm font-semibold rounded-sm transition-colors cursor-pointer whitespace-nowrap"
        >
          <span>{t.viewMore}</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </section>
  );
};
