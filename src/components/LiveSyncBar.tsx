import React from 'react';
import { RefreshCw } from 'lucide-react';
import { UI_TEXT } from '../data/i18n';
import type { Lang } from '../types';
import { PWAInstallButton } from './PWAInstallButton';

interface LiveSyncBarProps {
  syncing: boolean;
  lastCheckedLabel: string;
  liveActive: boolean;
  newCount: number;
  lang: Lang;
  onRefresh: () => void;
}

export const LiveSyncBar: React.FC<LiveSyncBarProps> = ({
  syncing,
  lastCheckedLabel,
  liveActive,
  newCount,
  lang,
  onRefresh,
}) => {
  const t = UI_TEXT[lang];

  return (
    <div className="no-print px-3 sm:px-5 py-2 bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-300">
      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 min-w-0">
        <span className="font-semibold text-[#05055f] dark:text-amber-300">
          {liveActive ? t.autoSyncActive : t.autoSyncReady}
        </span>
        <span aria-hidden="true">·</span>
        <span>{t.checksEvery}</span>
        {lastCheckedLabel && (
          <>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              {t.lastChecked} {lastCheckedLabel}
            </span>
          </>
        )}
        {newCount > 0 && (
          <>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-[#0a6b1d] dark:text-emerald-400 tabular-nums">
              {t.newUpdatesLoaded(newCount)}
            </span>
          </>
        )}
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <PWAInstallButton lang={lang} compact />
        <button
          type="button"
          onClick={onRefresh}
          disabled={syncing}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold text-[#0b24b8] dark:text-sky-300 hover:text-[#b90b0b] dark:hover:text-rose-400 disabled:opacity-60 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 rounded transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${syncing ? 'animate-spin' : ''}`} />
          <span>{syncing ? t.checking : t.checkUpdates}</span>
        </button>
      </div>
    </div>
  );
};
