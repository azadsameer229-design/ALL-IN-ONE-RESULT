import React from 'react';
import { CHANNEL_LINKS } from '../data/portalData';
import { UI_TEXT } from '../data/i18n';
import type { Lang, PageRoute } from '../types';
import { PWAInstallButton } from './PWAInstallButton';

interface FooterProps {
  lang: Lang;
  onNavigate: (route: PageRoute) => void;
}

const SOCIAL_LINKS = [
  { label: 'ALL IN ONE RESULT @ Telegram', href: CHANNEL_LINKS.telegram },
  { label: 'ALL IN ONE RESULT @ WhatsApp', href: CHANNEL_LINKS.whatsapp },
  { label: 'ALL IN ONE RESULT @ X', href: CHANNEL_LINKS.x },
  { label: 'ALL IN ONE RESULT @ Instagram', href: CHANNEL_LINKS.instagram },
  { label: 'ALL IN ONE RESULT @ Facebook', href: CHANNEL_LINKS.facebook },
  { label: 'ALL IN ONE RESULT @ YouTube', href: CHANNEL_LINKS.youtube },
  { label: 'ALL IN ONE RESULT @ Mobile App', href: CHANNEL_LINKS.mobileApp },
  { label: 'ALL IN ONE RESULT @ Online Tools', href: CHANNEL_LINKS.tools },
];

export const Footer: React.FC<FooterProps> = ({ lang, onNavigate }) => {
  const t = UI_TEXT[lang];

  return (
    <footer className="no-print max-w-[1120px] mx-auto w-full mt-2">
      {/* Upper Connect Box */}
      <div className="bg-[#1b1b1b] text-white px-4 py-8">
        <div className="max-w-xl mx-auto text-center">
          <h3 className="text-lg font-bold mb-4" style={{ fontFamily: 'var(--font-display)' }}>
            {t.connectWithUs}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm">
            {SOCIAL_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noreferrer noopener"
                className="py-1.5 px-3 text-white/90 hover:text-amber-300 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="mt-5 flex justify-center">
            <PWAInstallButton lang={lang} />
          </div>
        </div>
      </div>

      {/* Bottom Copyright & Site Links */}
      <div className="bg-[#111111] border-t border-white/15 text-white px-5 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm">
        <p className="text-center sm:text-left text-white/85">
          Copyright © 2026–2027 · <strong className="text-white">ALL IN ONE RESULT</strong>
        </p>

        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          <button
            type="button"
            onClick={() => onNavigate({ type: 'home' })}
            className="text-white/90 hover:text-amber-300 transition-colors cursor-pointer"
          >
            {t.home}
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ type: 'calendar' })}
            className="text-white/90 hover:text-amber-300 transition-colors cursor-pointer"
          >
            {t.calendar}
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ type: 'tools' })}
            className="text-white/90 hover:text-amber-300 transition-colors cursor-pointer"
          >
            {t.tools}
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ type: 'admin' })}
            className="text-white/90 hover:text-amber-300 transition-colors cursor-pointer"
          >
            {lang === 'hi' ? 'एडमिन' : 'Admin'}
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ type: 'contact' })}
            className="text-white/90 hover:text-amber-300 transition-colors cursor-pointer"
          >
            {t.contactUs}
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ type: 'privacy' })}
            className="text-white/90 hover:text-amber-300 transition-colors cursor-pointer"
          >
            {t.privacyPolicy}
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ type: 'disclaimer' })}
            className="text-white/90 hover:text-amber-300 transition-colors cursor-pointer"
          >
            {t.disclaimer}
          </button>
        </div>
      </div>
    </footer>
  );
};
