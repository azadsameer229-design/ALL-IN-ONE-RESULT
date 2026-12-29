import type { PortalItem } from '../types';

export const STATE_FILTER_OPTIONS = [
  'All',
  'All India',
  'Uttar Pradesh',
  'Bihar',
  'Rajasthan',
  'Madhya Pradesh',
  'Haryana',
  'Uttarakhand',
  'Delhi',
] as const;

export const QUALIFICATION_FILTER_OPTIONS = [
  'All',
  '10th',
  '12th',
  'ITI',
  'Diploma',
  'Graduate',
  'Post Graduate',
] as const;

export function matchesStateFilter(item: PortalItem, stateFilter: string): boolean {
  if (!stateFilter || stateFilter === 'All') return true;
  const hay = `${item.stateOrScope} ${item.title} ${item.organization}`.toLowerCase();
  if (stateFilter === 'All India') return item.stateOrScope.toLowerCase().includes('all india');
  if (stateFilter === 'Uttar Pradesh') {
    return /\b(up|uttar pradesh|upsssc|uppsc|upessc|uppbpb|prayagraj|lucknow|sewayojan)\b/.test(hay);
  }
  if (stateFilter === 'Bihar') return /\b(bihar|bpsc|bssc|btsc|bseb|csbc|patna)\b/.test(hay);
  if (stateFilter === 'Rajasthan') return /\b(rajasthan|rpsc|rssb|rsmssb|reet|jaipur)\b/.test(hay);
  if (stateFilter === 'Madhya Pradesh') return /\b(mp|madhya pradesh|mpesb|mppsc|bhopal)\b/.test(hay);
  if (stateFilter === 'Haryana') return /\b(haryana|hssc|hpsc|htet)\b/.test(hay);
  if (stateFilter === 'Uttarakhand') return /\b(uttarakhand|ukpsc|uksssc)\b/.test(hay);
  if (stateFilter === 'Delhi') return /\b(delhi|dsssb|aiims delhi|du|jnu|nct)\b/.test(hay);
  return hay.includes(stateFilter.toLowerCase());
}

export function matchesQualificationFilter(item: PortalItem, qualFilter: string): boolean {
  if (!qualFilter || qualFilter === 'All') return true;
  const hay = `${item.qualification} ${item.title} ${item.category}`.toLowerCase();
  if (qualFilter === '10th') return /(10th|high school|matric|class 10|mts|group d)/.test(hay);
  if (qualFilter === '12th') return /(10\+2|12th|intermediate|hsc|chsl|cpo|constable)/.test(hay);
  if (qualFilter === 'ITI') return /\b(iti|apprentice|trade|technician|alp)\b/.test(hay);
  if (qualFilter === 'Diploma') return /\b(diploma|polytechnic|je|junior engineer|d\.el\.ed|gnm)\b/.test(hay);
  if (qualFilter === 'Graduate') {
    return /(graduate|bachelor|degree|b\.tech|b\.e\.|b\.ed|b\.sc|b\.a\.|b\.com|cgl|ibps|sbi|upsc|psc)/.test(
      hay,
    );
  }
  if (qualFilter === 'Post Graduate') {
    return /(post graduate|master|m\.sc|m\.a\.|m\.com|m\.tech|phd|net|jrf|pgt|professor)/.test(hay);
  }
  return hay.includes(qualFilter.toLowerCase());
}

const MONTH_MAP: Record<string, number> = {
  jan: 0,
  january: 0,
  feb: 1,
  february: 1,
  mar: 2,
  march: 2,
  apr: 3,
  april: 3,
  may: 4,
  jun: 5,
  june: 5,
  jul: 6,
  july: 6,
  aug: 7,
  august: 7,
  sep: 8,
  sept: 8,
  september: 8,
  oct: 9,
  october: 9,
  nov: 10,
  november: 10,
  dec: 11,
  december: 11,
};

/**
 * Parses common Indian portal date strings such as:
 * "15 Jan 2027", "2027-01-15", "10/01/2027", "05 January 2027"
 * Returns null for vague labels like "Notified Soon" or "Check Notice".
 */
export function parsePortalDate(raw?: string): Date | null {
  if (!raw) return null;
  const text = raw.trim();
  if (!text || /soon|check|notice|tba|notify|available|extended/i.test(text) && !/\d{4}/.test(text)) {
    return null;
  }

  // ISO format YYYY-MM-DD
  const iso = text.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
  if (iso) {
    const dt = new Date(Number(iso[1]), Number(iso[2]) - 1, Number(iso[3]));
    return Number.isNaN(dt.getTime()) ? null : dt;
  }

  // DD/MM/YYYY or DD-MM-YYYY
  const dmy = text.match(/(\d{1,2})[/-](\d{1,2})[/-](\d{4})/);
  if (dmy) {
    const dt = new Date(Number(dmy[3]), Number(dmy[2]) - 1, Number(dmy[1]));
    return Number.isNaN(dt.getTime()) ? null : dt;
  }

  // DD Mon YYYY or Mon DD, YYYY
  const dMonY = text.match(/(\d{1,2})\s+([A-Za-z]+),?\s+(\d{4})/);
  if (dMonY) {
    const m = MONTH_MAP[dMonY[2].toLowerCase()];
    if (m !== undefined) {
      const dt = new Date(Number(dMonY[3]), m, Number(dMonY[1]));
      return Number.isNaN(dt.getTime()) ? null : dt;
    }
  }

  const monDY = text.match(/([A-Za-z]+)\s+(\d{1,2}),?\s+(\d{4})/);
  if (monDY) {
    const m = MONTH_MAP[monDY[1].toLowerCase()];
    if (m !== undefined) {
      const dt = new Date(Number(monDY[3]), m, Number(monDY[2]));
      return Number.isNaN(dt.getTime()) ? null : dt;
    }
  }

  return null;
}

export function getDaysRemaining(target: Date, now: Date = new Date()): number {
  const startToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const targetDay = new Date(target.getFullYear(), target.getMonth(), target.getDate()).getTime();
  return Math.round((targetDay - startToday) / (1000 * 60 * 60 * 24));
}
