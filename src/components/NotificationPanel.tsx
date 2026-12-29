import React from 'react';
import { Bell, BellOff, BellRing, CheckCheck, X } from 'lucide-react';
import { CATEGORY_META } from '../data/portalData';
import { CATEGORY_LABELS_HI, UI_TEXT } from '../data/i18n';
import type { Lang, PortalItem } from '../types';

interface NotificationPanelProps {
  open: boolean;
  items: PortalItem[];
  unreadIds: Set<string>;
  lang: Lang;
  permission: NotificationPermission | 'unsupported';
  onRequestPermission: () => void;
  onMarkAllRead: () => void;
  onSelectItem: (id: string) => void;
  onClose: () => void;
}

export const NotificationPanel: React.FC<NotificationPanelProps> = ({
  open,
  items,
  unreadIds,
  lang,
  permission,
  onRequestPermission,
  onMarkAllRead,
  onSelectItem,
  onClose,
}) => {
  if (!open) return null;
  const t = UI_TEXT[lang];

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/50 flex items-start justify-center sm:justify-end pt-14 sm:pt-16 px-3 sm:pr-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={t.notificationsTitle}
    >
      <div
        className="w-full max-w-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#05055f] text-white px-4 py-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <Bell className="w-4 h-4 shrink-0" />
            <h2 className="text-sm font-bold truncate">{t.notificationsTitle}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close notifications"
            className="p-1 text-white/80 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Browser Permission Action Row */}
        <div className="px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between gap-2 text-xs">
          {permission === 'granted' ? (
            <div className="flex items-center gap-2 min-w-0">
              <span className="inline-flex items-center gap-1 font-semibold text-[#0a6b1d] dark:text-emerald-400">
                <BellRing className="w-3.5 h-3.5 shrink-0" />
                <span>{t.alertsEnabled}</span>
              </span>
              <button
                type="button"
                onClick={() => {
                  try {
                    new Notification('ALL IN ONE RESULT', {
                      body:
                        lang === 'hi'
                          ? 'ब्राउज़र अलर्ट सही से काम कर रहा है!'
                          : 'Browser alerts are working correctly!',
                      icon: '/pwa-192x192.png',
                    });
                  } catch {
                    // ignore browser notification failures
                  }
                }}
                className="px-2 py-0.5 border border-slate-300 dark:border-slate-600 rounded bg-white dark:bg-slate-900 text-[11px] font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer whitespace-nowrap"
              >
                {lang === 'hi' ? 'टेस्ट' : 'Test'}
              </button>
            </div>
          ) : permission === 'denied' ? (
            <span className="inline-flex items-center gap-1.5 font-medium text-slate-500 dark:text-slate-400">
              <BellOff className="w-3.5 h-3.5" />
              {t.alertsBlocked}
            </span>
          ) : permission === 'unsupported' ? (
            <span className="text-slate-500 dark:text-slate-400">
              {lang === 'hi' ? 'इस ब्राउज़र में अलर्ट सपोर्ट नहीं है' : 'Browser alerts unavailable'}
            </span>
          ) : (
            <button
              type="button"
              onClick={onRequestPermission}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#b90b0b] hover:bg-[#8f0808] text-white font-semibold rounded transition-colors cursor-pointer"
            >
              <BellRing className="w-3.5 h-3.5" />
              <span>{t.enableBrowserAlerts}</span>
            </button>
          )}

          {unreadIds.size > 0 && (
            <button
              type="button"
              onClick={onMarkAllRead}
              className="inline-flex items-center gap-1 font-semibold text-[#0b24b8] dark:text-sky-400 hover:underline cursor-pointer whitespace-nowrap"
            >
              <CheckCheck className="w-3.5 h-3.5" />
              <span>{t.markAllRead}</span>
            </button>
          )}
        </div>

        {/* Recent Updates List */}
        <div className="max-h-[55vh] overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
          {items.length === 0 ? (
            <p className="px-4 py-8 text-center text-sm text-slate-500 dark:text-slate-400">
              {t.noNewAlerts}
            </p>
          ) : (
            items.slice(0, 15).map((item) => {
              const isUnread = unreadIds.has(item.id);
              const catLabel =
                lang === 'hi'
                  ? CATEGORY_LABELS_HI[item.category].shortLabel
                  : CATEGORY_META[item.category].shortLabel;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onSelectItem(item.id);
                    onClose();
                  }}
                  className={`w-full text-left px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-colors cursor-pointer ${
                    isUnread ? 'bg-amber-50/60 dark:bg-amber-950/20' : ''
                  }`}
                >
                  <p className="text-sm font-semibold text-[#0b24b8] dark:text-sky-400 leading-snug">
                    {isUnread && (
                      <span className="mr-1.5 text-[11px] font-bold text-[#b90b0b] dark:text-rose-400">
                        {lang === 'hi' ? 'नया' : 'New'} ·
                      </span>
                    )}
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    {catLabel} · {item.postDate}
                  </p>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
