import React, { useState } from 'react';
import { Download, WifiOff } from 'lucide-react';
import { useOnlineStatus, usePWAInstall } from '../hooks/usePWAInstall';
import type { Lang } from '../types';

interface PWAInstallButtonProps {
  lang: Lang;
  compact?: boolean;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ lang, compact = false }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) return null;

  const installLabel = lang === 'hi' ? 'ऐप इंस्टॉल करें' : 'Install App';
  const iosLabel = lang === 'hi' ? 'होम स्क्रीन पर जोड़ें' : 'Add to Home';

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className={`inline-flex items-center gap-1.5 font-semibold rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
          compact
            ? 'px-2.5 py-1 text-xs bg-[#05055f] hover:bg-[#0f1f6b] dark:bg-amber-400 dark:hover:bg-amber-300 text-white dark:text-slate-950'
            : 'px-4 py-2.5 text-sm bg-[#05055f] hover:bg-[#0f1f6b] dark:bg-amber-400 dark:hover:bg-amber-300 text-white dark:text-slate-950'
        }`}
      >
        <Download className="w-3.5 h-3.5" />
        <span>{installLabel}</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className={`inline-flex items-center gap-1.5 font-semibold rounded border border-slate-300 dark:border-slate-600 text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
            compact ? 'px-2.5 py-1 text-xs' : 'px-4 py-2.5 text-sm'
          }`}
        >
          <Download className="w-3.5 h-3.5" />
          <span>{iosLabel}</span>
        </button>

        {showIOSGuide && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
            onClick={() => setShowIOSGuide(false)}
          >
            <div
              className="w-full max-w-sm rounded-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-5 shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="text-base font-bold text-[#05055f] dark:text-white">
                {lang === 'hi' ? 'iPhone / iPad पर इंस्टॉल करें' : 'Install on iPhone / iPad'}
              </h3>
              <p className="mt-2 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {lang === 'hi' ? (
                  <>
                    1. Safari टूलबार में <strong>Share</strong> बटन दबाएं।
                    <br />
                    2. नीचे स्क्रॉल करके <strong>Add to Home Screen</strong> चुनें।
                  </>
                ) : (
                  <>
                    1. Tap the <strong>Share</strong> button in Safari&apos;s toolbar.
                    <br />
                    2. Scroll down and tap <strong>Add to Home Screen</strong>.
                  </>
                )}
              </p>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-4 w-full rounded bg-[#05055f] text-white py-2 text-sm font-semibold hover:bg-[#0f1f6b] cursor-pointer"
              >
                {lang === 'hi' ? 'बंद करें' : 'Close'}
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  if (!compact) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold rounded border border-white/30 text-white hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <Download className="w-3.5 h-3.5" />
          <span>{installLabel}</span>
        </button>

        {showIOSGuide && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
            onClick={() => setShowIOSGuide(false)}
          >
            <div
              className="w-full max-w-sm rounded-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-5 shadow-xl text-left"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="text-base font-bold text-[#05055f] dark:text-white">
                {lang === 'hi' ? 'ऐप के रूप में इंस्टॉल करें' : 'Install ALL IN ONE RESULT App'}
              </h3>
              <p className="mt-2 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {lang === 'hi'
                  ? 'Android / Chrome / Edge में ब्राउज़र मेनू (⋮) खोलें और "Install app" या "Add to Home screen" चुनें। iPhone Safari में Share बटन → Add to Home Screen चुनें।'
                  : 'In Chrome / Edge on Android or Desktop, open the browser menu (⋮) and select "Install app" or "Add to Home screen". On iPhone Safari, tap Share → Add to Home Screen.'}
              </p>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-4 w-full rounded bg-[#05055f] text-white py-2 text-sm font-semibold hover:bg-[#0f1f6b] cursor-pointer"
              >
                {lang === 'hi' ? 'बंद करें' : 'Close'}
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};

export const OfflineIndicator: React.FC<{ lang: Lang }> = ({ lang }) => {
  const isOnline = useOnlineStatus();
  if (isOnline) return null;

  return (
    <div
      role="status"
      className="fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded bg-amber-600 px-3.5 py-2 text-xs font-semibold text-white shadow-lg"
    >
      <WifiOff className="w-3.5 h-3.5 shrink-0" />
      <span>
        {lang === 'hi'
          ? 'ऑफ़लाइन मोड — सेव किया गया डेटा दिख रहा है।'
          : 'Offline mode — showing cached updates.'}
      </span>
    </div>
  );
};
