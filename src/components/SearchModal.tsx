import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { CATEGORY_META } from '../data/portalData';
import { CATEGORY_LABELS_HI } from '../data/i18n';
import type { Lang, PortalItem } from '../types';

interface SearchModalProps {
  open: boolean;
  items: PortalItem[];
  lang: Lang;
  onClose: () => void;
  onSelectItem: (id: string) => void;
  onViewAllResults: (query: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  open,
  items,
  lang,
  onClose,
  onSelectItem,
  onViewAllResults,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items.slice(0, 10);
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.organization.toLowerCase().includes(q) ||
        item.stateOrScope.toLowerCase().includes(q) ||
        item.qualification.toLowerCase().includes(q) ||
        CATEGORY_META[item.category].label.toLowerCase().includes(q),
    );
  }, [items, query]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onViewAllResults(query.trim());
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-[2px] flex items-start justify-center pt-16 sm:pt-24 px-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Search ALL IN ONE RESULT"
    >
      <div
        className="w-full max-w-2xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 shadow-2xl rounded-md overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <form onSubmit={handleSubmit} className="flex items-center border-b border-slate-200 dark:border-slate-700 px-4">
          <Search className="w-5 h-5 text-slate-400 shrink-0" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              lang === 'hi'
                ? 'UP Police, RRB, SSC, एडमिट कार्ड, रिजल्ट खोजें...'
                : 'Search exams, UP Police, RRB, SSC, Admit Card, Result...'
            }
            className="w-full px-3 py-4 text-sm sm:text-base text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none bg-transparent"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-1.5 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </form>

        <div className="max-h-[55vh] overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
          {matches.length === 0 ? (
            <div className="px-5 py-10 text-center">
              <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
                {lang === 'hi'
                  ? `“${query}” के लिए कोई अपडेट नहीं मिला।`
                  : `No matching notices found for “${query}”.`}
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                {lang === 'hi'
                  ? 'SSC, RRB, UPSSSC, BPSC या राज्य के नाम से खोजें।'
                  : 'Try searching by board name (SSC, RRB, UPSSSC, BPSC) or state.'}
              </p>
            </div>
          ) : (
            matches.slice(0, 12).map((item) => {
              const catLabel =
                lang === 'hi'
                  ? CATEGORY_LABELS_HI[item.category].shortLabel
                  : CATEGORY_META[item.category].label;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onSelectItem(item.id);
                    onClose();
                  }}
                  className="w-full text-left px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors flex items-start justify-between gap-3 cursor-pointer"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#0b24b8] dark:text-sky-400 leading-snug">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                      {catLabel} · {item.stateOrScope} · {item.postDate}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 shrink-0 mt-1" />
                </button>
              );
            })
          )}
        </div>

        {query.trim() && matches.length > 0 && (
          <div className="px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between text-xs text-slate-600 dark:text-slate-300">
            <span className="tabular-nums">
              {matches.length} result{matches.length === 1 ? '' : 's'} found
            </span>
            <button
              type="button"
              onClick={() => {
                onViewAllResults(query.trim());
                onClose();
              }}
              className="font-semibold text-[#0b24b8] dark:text-sky-400 hover:text-[#b90b0b] dark:hover:text-rose-400 cursor-pointer"
            >
              {lang === 'hi' ? 'सभी परिणाम देखें →' : 'View all matches →'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
