import React, { useEffect, useRef, useState } from 'react';
import {
  Bell,
  Bookmark,
  ChevronDown,
  Globe,
  Menu,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { UI_TEXT } from '../data/i18n';
import type { CategoryKey, Lang, PageRoute } from '../types';

interface HeaderProps {
  route: PageRoute;
  savedCount: number;
  unreadCount: number;
  lang: Lang;
  darkMode: boolean;
  onToggleLang: () => void;
  onToggleDarkMode: () => void;
  onOpenNotifications: () => void;
  onNavigate: (route: PageRoute) => void;
  onOpenSearch: () => void;
}

function isRouteActive(current: PageRoute, item: PageRoute): boolean {
  if (current.type !== item.type) return false;
  if (current.type === 'category' && item.type === 'category') {
    return current.category === item.category;
  }
  return true;
}

export const Header: React.FC<HeaderProps> = ({
  route,
  savedCount,
  unreadCount,
  lang,
  darkMode,
  onToggleLang,
  onToggleDarkMode,
  onOpenNotifications,
  onNavigate,
  onOpenSearch,
}) => {
  const t = UI_TEXT[lang];
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);

  const primaryLinks: { label: string; route: PageRoute; match?: CategoryKey }[] = [
    { label: t.home, route: { type: 'home' } },
    { label: t.latestJob, route: { type: 'category', category: 'latest-jobs' }, match: 'latest-jobs' },
    { label: t.admitCard, route: { type: 'category', category: 'admit-cards' }, match: 'admit-cards' },
    { label: t.result, route: { type: 'category', category: 'results' }, match: 'results' },
    { label: t.calendar, route: { type: 'calendar' } },
    { label: t.tools, route: { type: 'tools' } },
  ];

  const moreLinks: { label: string; route: PageRoute }[] = [
    { label: t.admission, route: { type: 'category', category: 'admission' } },
    { label: t.syllabus, route: { type: 'category', category: 'syllabus' } },
    { label: t.answerKey, route: { type: 'category', category: 'answer-key' } },
    { label: t.documents, route: { type: 'category', category: 'documents' } },
    { label: t.itiJobs, route: { type: 'category', category: 'iti-jobs' } },
    { label: t.outsourcingJobs, route: { type: 'category', category: 'outsourcing-jobs' } },
    { label: t.saved, route: { type: 'saved' } },
    { label: lang === 'hi' ? 'एडमिन पैनल' : 'Admin Panel', route: { type: 'admin' } },
    { label: t.contactUs, route: { type: 'contact' } },
    { label: t.privacyPolicy, route: { type: 'privacy' } },
    { label: t.disclaimer, route: { type: 'disclaimer' } },
  ];

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleNavClick = (next: PageRoute) => {
    setMobileOpen(false);
    setMoreOpen(false);
    onNavigate(next);
  };

  return (
    <div className="w-full no-print">
      {/* Masthead */}
      <header className="relative max-w-[1120px] mx-auto bg-[#b90b0b] text-white px-5 py-6 sm:py-9 text-center">
        <button
          type="button"
          onClick={() => handleNavClick({ type: 'home' })}
          className="cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80 rounded-sm"
        >
          <h1
            className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-none text-white"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            ALL IN ONE RESULT
          </h1>
          <p className="mt-2 text-sm sm:text-base font-medium text-white/90 tracking-wide">
            {t.brandTagline}
          </p>
        </button>
        <p className="mt-2 sm:mt-0 sm:absolute sm:right-4 sm:bottom-2.5 text-center sm:text-right text-[11px] sm:text-xs font-medium text-white/85 tracking-wide">
          By Azad Sameer
        </p>
      </header>

      {/* Primary Navigation Bar */}
      <nav
        aria-label="Primary Navigation"
        className="sticky top-0 z-40 max-w-[1120px] mx-auto bg-[#05055f] text-white shadow-sm border-b border-white/10"
      >
        <div className="flex items-center justify-between h-12 px-1.5 sm:px-3 gap-1">
          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="md:hidden inline-flex items-center gap-1 px-2 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-[#982704] rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            <span>{t.menu}</span>
          </button>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-0.5 flex-1 min-w-0">
            {primaryLinks.map((item) => {
              const active = isRouteActive(route, item.route);
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleNavClick(item.route)}
                  className={`px-3 h-12 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/80 ${
                    active ? 'bg-[#982704] text-white' : 'text-white/95 hover:bg-[#982704] hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}

            {/* More Dropdown */}
            <div ref={moreRef} className="relative">
              <button
                type="button"
                onClick={() => setMoreOpen((prev) => !prev)}
                aria-expanded={moreOpen}
                className="inline-flex items-center gap-1 px-3 h-12 text-sm font-semibold text-white/95 hover:bg-[#982704] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/80"
              >
                <span>{t.more}</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${moreOpen ? 'rotate-180' : ''}`} />
              </button>

              {moreOpen && (
                <div className="absolute left-0 top-12 w-52 bg-[#05055f] border border-white/15 shadow-lg z-50 py-1">
                  {moreLinks.map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => handleNavClick(item.route)}
                      className="block w-full text-left px-4 py-2 text-sm font-medium text-white/95 hover:bg-[#9f0404] hover:text-white transition-colors whitespace-nowrap cursor-pointer"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right utility actions */}
          <div className="flex items-center gap-0.5 shrink-0">
            <button
              type="button"
              onClick={onToggleLang}
              aria-label={lang === 'en' ? 'Switch to Hindi' : 'Switch to English'}
              title={lang === 'en' ? 'हिंदी में देखें' : 'Switch to English'}
              className="inline-flex items-center gap-1 px-2 h-12 text-xs sm:text-sm font-semibold text-white/95 hover:bg-[#982704] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Globe className="w-4 h-4" />
              <span>{lang === 'en' ? 'हिं' : 'EN'}</span>
            </button>

            <button
              type="button"
              onClick={onToggleDarkMode}
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              title={darkMode ? 'Light Mode' : 'Dark Mode'}
              className="inline-flex items-center justify-center w-9 h-12 text-white/95 hover:bg-[#982704] transition-colors shrink-0 cursor-pointer"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={onOpenNotifications}
              aria-label={t.notificationsTitle}
              title={t.notificationsTitle}
              className="inline-flex items-center gap-1 px-2 h-12 text-xs sm:text-sm font-semibold text-white/95 hover:bg-[#982704] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="text-xs font-mono tabular-nums text-amber-300 font-bold">
                  {unreadCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => handleNavClick({ type: 'saved' })}
              aria-label={t.saved}
              className={`inline-flex items-center gap-1 px-2 h-12 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                route.type === 'saved' ? 'bg-[#982704] text-white' : 'text-white/95 hover:bg-[#982704]'
              }`}
            >
              <Bookmark className="w-4 h-4" />
              {savedCount > 0 && (
                <span className="text-xs font-mono tabular-nums text-amber-200">{savedCount}</span>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenSearch}
              aria-label={t.search}
              className="inline-flex items-center gap-1 px-2.5 h-12 text-xs sm:text-sm font-semibold text-white hover:bg-[#982704] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Search className="w-4 h-4" />
              <span className="hidden lg:inline">{t.search}</span>
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        {mobileOpen && (
          <div className="md:hidden border-t border-white/15 bg-[#04044a] px-2 py-2 grid grid-cols-2 gap-1">
            {primaryLinks.map((item) => {
              const active = isRouteActive(route, item.route);
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleNavClick(item.route)}
                  className={`text-left px-3 py-2.5 text-sm font-semibold rounded transition-colors cursor-pointer ${
                    active ? 'bg-[#982704] text-white' : 'text-white/90 hover:bg-white/10'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            {moreLinks.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item.route)}
                className="text-left px-3 py-2.5 text-sm font-medium text-white/85 hover:bg-white/10 rounded transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </nav>
    </div>
  );
};
