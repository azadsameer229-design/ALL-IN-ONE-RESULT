import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AdminPanel } from './components/AdminPanel';
import { CalendarView } from './components/CalendarView';
import { CategoryBox } from './components/CategoryBox';
import { CategoryPageView } from './components/CategoryPageView';
import { DetailView } from './components/DetailView';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HighlightGrid } from './components/HighlightGrid';
import { InfoSection } from './components/InfoSection';
import { LiveSyncBar } from './components/LiveSyncBar';
import { NotificationPanel } from './components/NotificationPanel';
import { OfflineIndicator } from './components/PWAInstallButton';
import { SearchModal } from './components/SearchModal';
import { ContactPage, DisclaimerPage, PrivacyPolicyPage } from './components/StaticPages';
import { ToolsView } from './components/ToolsView';
import {
  CATEGORY_META,
  CATEGORY_ORDER,
  PORTAL_ITEMS,
  hydrateLiveUpdate,
  type LiveFeedPayload,
} from './data/portalData';
import { CATEGORY_LABELS_HI, UI_TEXT } from './data/i18n';
import type { CategoryKey, Lang, PageRoute, PortalItem } from './types';
import { matchesQualificationFilter, matchesStateFilter } from './utils/filters';

const SAVED_STORAGE_KEY = 'all_in_one_result_saved_ids_v1';
const LIVE_CACHE_STORAGE_KEY = 'all_in_one_result_live_cache_v1';
const THEME_STORAGE_KEY = 'all_in_one_result_theme_v1';
const LANG_STORAGE_KEY = 'all_in_one_result_lang_v1';
const READ_ALERTS_KEY = 'all_in_one_result_read_alerts_v1';
const CUSTOM_POSTS_KEY = 'all_in_one_result_custom_posts_v1';
const AUTO_POLL_MS = 3 * 60 * 1000;

function parseHashRoute(hash: string): PageRoute {
  const clean = hash.replace(/^#\/?/, '').trim();
  if (!clean || clean === 'home') return { type: 'home' };
  if (clean === 'calendar') return { type: 'calendar' };
  if (clean === 'tools') return { type: 'tools' };
  if (clean === 'admin') return { type: 'admin' };
  if (clean === 'saved') return { type: 'saved' };
  if (clean === 'contact') return { type: 'contact' };
  if (clean === 'privacy') return { type: 'privacy' };
  if (clean === 'disclaimer') return { type: 'disclaimer' };
  if (clean.startsWith('post/')) {
    return { type: 'detail', id: decodeURIComponent(clean.slice(5)) };
  }
  if (clean.startsWith('search/')) {
    return { type: 'search', query: decodeURIComponent(clean.slice(7)) };
  }
  if (CATEGORY_ORDER.includes(clean as CategoryKey)) {
    return { type: 'category', category: clean as CategoryKey };
  }
  return { type: 'home' };
}

function toHash(route: PageRoute): string {
  switch (route.type) {
    case 'home':
      return '#home';
    case 'calendar':
      return '#calendar';
    case 'category':
      return `#${route.category}`;
    case 'detail':
      return `#post/${encodeURIComponent(route.id)}`;
    case 'search':
      return `#search/${encodeURIComponent(route.query)}`;
    case 'saved':
      return '#saved';
    case 'tools':
      return '#tools';
    case 'admin':
      return '#admin';
    case 'contact':
      return '#contact';
    case 'privacy':
      return '#privacy';
    case 'disclaimer':
      return '#disclaimer';
  }
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() =>
    typeof window !== 'undefined' ? parseHashRoute(window.location.hash) : { type: 'home' },
  );
  const [searchOpen, setSearchOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [stateFilter, setStateFilter] = useState<string>('All');
  const [qualFilter, setQualFilter] = useState<string>('All');

  const [lang, setLang] = useState<Lang>(() => {
    try {
      return localStorage.getItem(LANG_STORAGE_KEY) === 'hi' ? 'hi' : 'en';
    } catch {
      return 'en';
    }
  });

  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem(THEME_STORAGE_KEY) === 'dark';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, darkMode ? 'dark' : 'light');
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // ignore storage errors
    }
  }, [darkMode, lang]);

  const [notifPermission, setNotifPermission] = useState<NotificationPermission | 'unsupported'>(
    () => {
      if (typeof window === 'undefined' || !('Notification' in window)) return 'unsupported';
      return Notification.permission;
    },
  );

  const [savedIds, setSavedIds] = useState<Set<string>>(() => {
    try {
      const raw = localStorage.getItem(SAVED_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return new Set(parsed);
      }
    } catch {
      // ignore storage errors
    }
    return new Set();
  });

  const [readAlertIds, setReadAlertIds] = useState<Set<string>>(() => {
    try {
      const raw = localStorage.getItem(READ_ALERTS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return new Set(parsed);
      }
    } catch {
      // ignore storage errors
    }
    return new Set();
  });

  const [customItems, setCustomItems] = useState<PortalItem[]>(() => {
    try {
      const raw = localStorage.getItem(CUSTOM_POSTS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          return parsed.filter(
            (item: unknown): item is PortalItem =>
              Boolean(
                item &&
                  typeof item === 'object' &&
                  'id' in item &&
                  'title' in item &&
                  'category' in item &&
                  CATEGORY_ORDER.includes((item as PortalItem).category),
              ),
          );
        }
      }
    } catch {
      // ignore storage errors
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem(CUSTOM_POSTS_KEY, JSON.stringify(customItems));
    } catch {
      // ignore storage errors
    }
  }, [customItems]);

  const handleSaveCustomItem = useCallback((item: PortalItem) => {
    setCustomItems((prev) => {
      const exists = prev.some((p) => p.id === item.id);
      if (exists) return prev.map((p) => (p.id === item.id ? item : p));
      return [item, ...prev];
    });
  }, []);

  const handleDeleteCustomItem = useCallback((id: string) => {
    setCustomItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const handleImportCustomItems = useCallback((imported: PortalItem[]) => {
    setCustomItems((prev) => {
      const map = new Map<string, PortalItem>();
      for (const item of imported) map.set(item.id, item);
      for (const item of prev) {
        if (!map.has(item.id)) map.set(item.id, item);
      }
      return Array.from(map.values());
    });
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(Array.from(savedIds)));
    } catch {
      // ignore storage errors
    }
  }, [savedIds]);

  useEffect(() => {
    try {
      localStorage.setItem(READ_ALERTS_KEY, JSON.stringify(Array.from(readAlertIds)));
    } catch {
      // ignore storage errors
    }
  }, [readAlertIds]);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute(window.location.hash));
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navigate = useCallback((next: PageRoute) => {
    setRoute(next);
    if (typeof window !== 'undefined') {
      const nextHash = toHash(next);
      if (window.location.hash !== nextHash) {
        window.history.pushState(null, '', nextHash);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const toggleSave = useCallback((id: string) => {
    setSavedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const [liveItems, setLiveItems] = useState<PortalItem[]>(() => {
    try {
      const raw = localStorage.getItem(LIVE_CACHE_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          return parsed.map((entry: LiveFeedPayload) => hydrateLiveUpdate(entry));
        }
      }
    } catch {
      // ignore storage errors
    }
    return [];
  });
  const [syncing, setSyncing] = useState(false);
  const [liveActive, setLiveActive] = useState(false);
  const [lastCheckedLabel, setLastCheckedLabel] = useState('');
  const knownIdsRef = useRef<Set<string>>(new Set(PORTAL_ITEMS.map((i) => i.id)));
  const initialSyncDoneRef = useRef(false);

  const requestNotificationPermission = useCallback(async () => {
    if (typeof window === 'undefined' || !('Notification' in window)) {
      setNotifPermission('unsupported');
      return;
    }
    try {
      const res = await Notification.requestPermission();
      setNotifPermission(res);
    } catch {
      // ignore permission errors
    }
  }, []);

  const fetchLiveUpdates = useCallback(async (force = false) => {
    setSyncing(true);
    try {
      const res = await fetch(force ? '/api/updates?force=1' : '/api/updates', {
        cache: 'no-store',
      });
      if (!res.ok) throw new Error('Feed endpoint unavailable');
      const data = await res.json();
      if (data?.lastChecked) {
        const dt = new Date(data.lastChecked);
        if (!Number.isNaN(dt.getTime())) {
          setLastCheckedLabel(
            dt.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
          );
        }
      }
      if (Array.isArray(data?.items) && data.items.length > 0) {
        setLiveActive(Boolean(data.live));
        const payloads: LiveFeedPayload[] = data.items.filter(
          (entry: unknown): entry is LiveFeedPayload =>
            Boolean(
              entry &&
                typeof entry === 'object' &&
                'id' in entry &&
                'title' in entry &&
                'category' in entry &&
                'sourceUrl' in entry &&
                CATEGORY_ORDER.includes((entry as LiveFeedPayload).category),
            ),
        );
        const hydrated = payloads.map(hydrateLiveUpdate);

        // Fire browser notification only for brand-new updates discovered after initial sync
        if (initialSyncDoneRef.current && typeof window !== 'undefined' && 'Notification' in window) {
          const brandNew = hydrated.filter((item) => !knownIdsRef.current.has(item.id));
          if (brandNew.length > 0 && Notification.permission === 'granted') {
            try {
              const first = brandNew[0];
              new Notification('ALL IN ONE RESULT', {
                body:
                  brandNew.length === 1
                    ? first.title
                    : `${brandNew.length} new updates: ${first.title}`,
                icon: '/pwa-192x192.png',
              });
            } catch {
              // ignore browser notification failures
            }
          }
        }
        hydrated.forEach((item) => knownIdsRef.current.add(item.id));
        initialSyncDoneRef.current = true;

        setLiveItems(hydrated);
        try {
          localStorage.setItem(LIVE_CACHE_STORAGE_KEY, JSON.stringify(payloads));
        } catch {
          // ignore storage errors
        }
      } else {
        setLiveActive(false);
      }
    } catch {
      setLiveActive(false);
    } finally {
      setSyncing(false);
    }
  }, []);

  useEffect(() => {
    fetchLiveUpdates(false);
    const interval = window.setInterval(() => {
      fetchLiveUpdates(false);
    }, AUTO_POLL_MS);

    const onVisibility = () => {
      if (document.visibilityState === 'visible') {
        fetchLiveUpdates(false);
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      window.clearInterval(interval);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [fetchLiveUpdates]);

  const { allItems, freshItems, newUpdateCount } = useMemo(() => {
    const existingIds = new Set(PORTAL_ITEMS.map((item) => item.id));
    const existingTitles = new Set(
      PORTAL_ITEMS.map((item) => item.title.toLowerCase().replace(/[^a-z0-9]/g, '')),
    );
    const fresh: PortalItem[] = [];
    const seenFresh = new Set<string>();

    for (const item of liveItems) {
      const normalizedTitle = item.title.toLowerCase().replace(/[^a-z0-9]/g, '');
      if (existingIds.has(item.id) || existingTitles.has(normalizedTitle) || seenFresh.has(item.id)) {
        continue;
      }
      seenFresh.add(item.id);
      fresh.push(item);
    }

    return {
      allItems: [...customItems, ...fresh, ...PORTAL_ITEMS],
      freshItems: [...customItems, ...fresh],
      newUpdateCount: fresh.length,
    };
  }, [customItems, liveItems]);

  const notificationItems = useMemo(() => {
    return freshItems.length > 0 ? freshItems : allItems.slice(0, 10);
  }, [freshItems, allItems]);

  const unreadAlertIds = useMemo(() => {
    const set = new Set<string>();
    for (const item of notificationItems) {
      if (!readAlertIds.has(item.id)) set.add(item.id);
    }
    return set;
  }, [notificationItems, readAlertIds]);

  const handleMarkAllRead = useCallback(() => {
    setReadAlertIds((prev) => {
      const next = new Set(prev);
      for (const item of notificationItems) next.add(item.id);
      return next;
    });
  }, [notificationItems]);

  const homeFilteredItems = useMemo(() => {
    if (stateFilter === 'All' && qualFilter === 'All') return allItems;
    return allItems.filter(
      (item) =>
        matchesStateFilter(item, stateFilter) && matchesQualificationFilter(item, qualFilter),
    );
  }, [allItems, stateFilter, qualFilter]);

  const itemsByCategory = useMemo(() => {
    const map: Record<CategoryKey, PortalItem[]> = {
      results: [],
      'admit-cards': [],
      'latest-jobs': [],
      'answer-key': [],
      documents: [],
      admission: [],
      'iti-jobs': [],
      'outsourcing-jobs': [],
      syllabus: [],
    };
    for (const item of allItems) {
      map[item.category].push(item);
    }
    return map;
  }, [allItems]);

  const homeByCategory = useMemo(() => {
    const map: Record<CategoryKey, PortalItem[]> = {
      results: [],
      'admit-cards': [],
      'latest-jobs': [],
      'answer-key': [],
      documents: [],
      admission: [],
      'iti-jobs': [],
      'outsourcing-jobs': [],
      syllabus: [],
    };
    for (const item of homeFilteredItems) {
      map[item.category].push(item);
    }
    return map;
  }, [homeFilteredItems]);

  const selectedItem = useMemo(() => {
    if (route.type !== 'detail') return null;
    return allItems.find((item) => item.id === route.id) ?? null;
  }, [route, allItems]);

  const savedItems = useMemo(
    () => allItems.filter((item) => savedIds.has(item.id)),
    [allItems, savedIds],
  );

  const searchResults = useMemo(() => {
    if (route.type !== 'search') return [];
    const q = route.query.trim().toLowerCase();
    return allItems.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.organization.toLowerCase().includes(q) ||
        item.stateOrScope.toLowerCase().includes(q) ||
        item.qualification.toLowerCase().includes(q) ||
        CATEGORY_META[item.category].label.toLowerCase().includes(q),
    );
  }, [route, allItems]);

  const t = UI_TEXT[lang];

  return (
    <div className="min-h-screen flex flex-col bg-[#f2f2ee] dark:bg-[#0b0f19] text-[#141414] dark:text-slate-100 transition-colors">
      <Header
        route={route}
        savedCount={savedIds.size}
        unreadCount={unreadAlertIds.size}
        lang={lang}
        darkMode={darkMode}
        onToggleLang={() => setLang((prev) => (prev === 'en' ? 'hi' : 'en'))}
        onToggleDarkMode={() => setDarkMode((prev) => !prev)}
        onOpenNotifications={() => setNotifOpen(true)}
        onNavigate={navigate}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main className="flex-1 w-full max-w-[1120px] mx-auto bg-white dark:bg-slate-900 shadow-xs">
        <LiveSyncBar
          syncing={syncing}
          lastCheckedLabel={lastCheckedLabel}
          liveActive={liveActive}
          newCount={newUpdateCount}
          lang={lang}
          onRefresh={() => fetchLiveUpdates(true)}
        />

        {route.type === 'home' && (
          <>
            <HighlightGrid
              lang={lang}
              stateFilter={stateFilter}
              qualFilter={qualFilter}
              filteredCount={homeFilteredItems.length}
              totalCount={allItems.length}
              onChangeStateFilter={setStateFilter}
              onChangeQualFilter={setQualFilter}
              onSelectItem={(id) => navigate({ type: 'detail', id })}
              onNavigate={navigate}
              onOpenSearch={() => setSearchOpen(true)}
            />

            {/* Main 9-Box Broadsheet Grid */}
            <section
              aria-label="Exam & Job Categories"
              className="px-3 sm:px-5 pt-4 pb-2 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 items-stretch"
            >
              {CATEGORY_ORDER.map((cat) => (
                <CategoryBox
                  key={cat}
                  category={cat}
                  items={homeByCategory[cat]}
                  savedIds={savedIds}
                  lang={lang}
                  onSelectItem={(id) => navigate({ type: 'detail', id })}
                  onViewMore={(category) => navigate({ type: 'category', category })}
                  onToggleSave={toggleSave}
                />
              ))}
            </section>

            <InfoSection
              lang={lang}
              onSelectCategory={(category) => navigate({ type: 'category', category })}
              onSearchQuery={(query) => navigate({ type: 'search', query })}
            />
          </>
        )}

        {route.type === 'calendar' && (
          <CalendarView
            items={allItems}
            savedIds={savedIds}
            lang={lang}
            onSelectItem={(id) => navigate({ type: 'detail', id })}
            onToggleSave={toggleSave}
            onBackHome={() => navigate({ type: 'home' })}
          />
        )}

        {route.type === 'category' && (
          <CategoryPageView
            key={`cat-${route.category}`}
            title={
              lang === 'hi'
                ? CATEGORY_LABELS_HI[route.category].label
                : CATEGORY_META[route.category].label
            }
            description={
              lang === 'hi'
                ? CATEGORY_LABELS_HI[route.category].description
                : CATEGORY_META[route.category].description
            }
            category={route.category}
            items={itemsByCategory[route.category]}
            savedIds={savedIds}
            lang={lang}
            onSelectItem={(id) => navigate({ type: 'detail', id })}
            onToggleSave={toggleSave}
            onBackHome={() => navigate({ type: 'home' })}
          />
        )}

        {route.type === 'search' && (
          <CategoryPageView
            key={`search-${route.query}`}
            title={lang === 'hi' ? `खोज परिणाम: “${route.query}”` : `Search Results: “${route.query}”`}
            description={
              lang === 'hi'
                ? 'मिलते-जुलते रिजल्ट, एडमिट कार्ड, ऑनलाइन फॉर्म, सिलेबस और डॉक्यूमेंट अपडेट।'
                : 'Showing matching exam results, admit cards, online forms, syllabus, and citizen documents.'
            }
            items={searchResults}
            savedIds={savedIds}
            lang={lang}
            initialQuery={route.query}
            onSelectItem={(id) => navigate({ type: 'detail', id })}
            onToggleSave={toggleSave}
            onBackHome={() => navigate({ type: 'home' })}
          />
        )}

        {route.type === 'saved' && (
          <CategoryPageView
            key="saved"
            title={lang === 'hi' ? 'सेव्ड अपडेट्स' : 'Saved Updates'}
            description={
              lang === 'hi'
                ? 'आपके ब्राउज़र में बुकमार्क किए गए सभी महत्वपूर्ण सरकारी जॉब, रिजल्ट और एडमिट कार्ड।'
                : 'Your bookmarked government jobs, results, admit cards, and documents saved locally in this browser.'
            }
            items={savedItems}
            savedIds={savedIds}
            lang={lang}
            isSavedPage
            onSelectItem={(id) => navigate({ type: 'detail', id })}
            onToggleSave={toggleSave}
            onBackHome={() => navigate({ type: 'home' })}
          />
        )}

        {route.type === 'detail' && selectedItem && (
          <DetailView
            item={selectedItem}
            relatedItems={itemsByCategory[selectedItem.category].filter(
              (other) => other.id !== selectedItem.id,
            )}
            isSaved={savedIds.has(selectedItem.id)}
            lang={lang}
            onToggleSave={toggleSave}
            onSelectItem={(id) => navigate({ type: 'detail', id })}
            onBackCategory={(category) => navigate({ type: 'category', category })}
            onBackHome={() => navigate({ type: 'home' })}
          />
        )}

        {route.type === 'detail' && !selectedItem && (
          <section className="px-6 py-16 text-center bg-white dark:bg-slate-900">
            <h1 className="text-2xl font-bold text-[#05055f] dark:text-white">
              {lang === 'hi' ? 'सूचना नहीं मिली' : 'Listing Not Found'}
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              {lang === 'hi'
                ? 'मांगी गई अधिसूचना उपलब्ध नहीं है।'
                : 'The requested notification could not be located.'}
            </p>
            <button
              type="button"
              onClick={() => navigate({ type: 'home' })}
              className="mt-5 px-5 py-2.5 bg-[#05055f] text-white text-sm font-semibold rounded cursor-pointer"
            >
              {t.backToHome}
            </button>
          </section>
        )}

        {route.type === 'tools' && (
          <ToolsView lang={lang} onBackHome={() => navigate({ type: 'home' })} />
        )}

        {route.type === 'admin' && (
          <AdminPanel
            customItems={customItems}
            lang={lang}
            onSaveItem={handleSaveCustomItem}
            onDeleteItem={handleDeleteCustomItem}
            onImportItems={handleImportCustomItems}
            onSelectItem={(id) => navigate({ type: 'detail', id })}
            onBackHome={() => navigate({ type: 'home' })}
          />
        )}

        {route.type === 'contact' && (
          <ContactPage lang={lang} onBackHome={() => navigate({ type: 'home' })} />
        )}

        {route.type === 'privacy' && (
          <PrivacyPolicyPage lang={lang} onBackHome={() => navigate({ type: 'home' })} />
        )}

        {route.type === 'disclaimer' && (
          <DisclaimerPage lang={lang} onBackHome={() => navigate({ type: 'home' })} />
        )}
      </main>

      <Footer lang={lang} onNavigate={navigate} />

      <SearchModal
        open={searchOpen}
        items={allItems}
        lang={lang}
        onClose={() => setSearchOpen(false)}
        onSelectItem={(id) => navigate({ type: 'detail', id })}
        onViewAllResults={(query) => navigate({ type: 'search', query })}
      />

      <NotificationPanel
        open={notifOpen}
        items={notificationItems}
        unreadIds={unreadAlertIds}
        lang={lang}
        permission={notifPermission}
        onRequestPermission={requestNotificationPermission}
        onMarkAllRead={handleMarkAllRead}
        onSelectItem={(id) => navigate({ type: 'detail', id })}
        onClose={() => setNotifOpen(false)}
      />

      <OfflineIndicator lang={lang} />
    </div>
  );
}
