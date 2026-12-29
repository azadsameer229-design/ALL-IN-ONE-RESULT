export type Lang = 'en' | 'hi';

export type CategoryKey =
  | 'results'
  | 'admit-cards'
  | 'latest-jobs'
  | 'answer-key'
  | 'documents'
  | 'admission'
  | 'iti-jobs'
  | 'outsourcing-jobs'
  | 'syllabus';

export type PageRoute =
  | { type: 'home' }
  | { type: 'category'; category: CategoryKey }
  | { type: 'detail'; id: string }
  | { type: 'search'; query: string }
  | { type: 'saved' }
  | { type: 'calendar' }
  | { type: 'tools' }
  | { type: 'admin' }
  | { type: 'contact' }
  | { type: 'privacy' }
  | { type: 'disclaimer' };

export interface ImportantLink {
  label: string;
  linkText: string;
  url: string;
  highlightColor?: 'red' | 'green' | 'blue' | 'navy';
}

export interface PortalItem {
  id: string;
  title: string;
  category: CategoryKey;
  organization: string;
  postDate: string;
  lastDate?: string;
  examDate?: string;
  vacancies?: string;
  qualification: string;
  statusTag?: string;
  stateOrScope: string;
  officialSite: string;
  sourceUrl: string;
  importantLinks: ImportantLink[];
  feeSummary: string;
  ageLimit: string;
  selectionProcess: string[];
  summary: string;
  steps: string[];
}

export interface HighlightCard {
  id: string;
  targetItemId: string;
  label: string;
  subLabel?: string;
  bgClass: string;
  hoverClass: string;
  category: CategoryKey;
}

export interface CategoryMeta {
  key: CategoryKey;
  label: string;
  shortLabel: string;
  description: string;
  ctaLabel: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface PopularLinkItem {
  label: string;
  query?: string;
  category?: CategoryKey;
}
