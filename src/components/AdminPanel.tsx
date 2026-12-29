import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Download,
  ExternalLink,
  Pencil,
  Plus,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { CATEGORY_META, CATEGORY_ORDER } from '../data/portalData';
import { CATEGORY_LABELS_HI } from '../data/i18n';
import type { CategoryKey, ImportantLink, Lang, PortalItem } from '../types';

interface AdminPanelProps {
  customItems: PortalItem[];
  lang: Lang;
  onSaveItem: (item: PortalItem) => void;
  onDeleteItem: (id: string) => void;
  onImportItems: (items: PortalItem[]) => void;
  onSelectItem: (id: string) => void;
  onBackHome: () => void;
}

interface FormState {
  id: string;
  title: string;
  category: CategoryKey;
  organization: string;
  postDate: string;
  lastDate: string;
  examDate: string;
  vacancies: string;
  qualification: string;
  stateOrScope: string;
  statusTag: string;
  officialSite: string;
  summary: string;
  feeSummary: string;
  ageLimit: string;
}

function sanitizeSafeUrl(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return 'https://india.gov.in';
  try {
    const parsed = new URL(trimmed.startsWith('http') ? trimmed : `https://${trimmed}`);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
  } catch {
    // fall through
  }
  return 'https://india.gov.in';
}

function createEmptyForm(): FormState {
  const today = new Date().toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
  return {
    id: '',
    title: '',
    category: 'latest-jobs',
    organization: '',
    postDate: today,
    lastDate: '',
    examDate: '',
    vacancies: '',
    qualification: 'Any Graduate / 10+2',
    stateOrScope: 'All India',
    statusTag: 'New',
    officialSite: '',
    summary: '',
    feeSummary: 'Check official notification for category-wise fee details.',
    ageLimit: 'As per official department rules.',
  };
}

function buildCustomLinks(officialUrl: string, category: CategoryKey): ImportantLink[] {
  const cta = CATEGORY_META[category].ctaLabel;
  return [
    { label: cta, linkText: 'Click Here', url: officialUrl, highlightColor: 'red' },
    { label: 'Download Official Notification', linkText: 'Click Here', url: officialUrl, highlightColor: 'green' },
    { label: 'Official Website', linkText: 'Click Here', url: officialUrl, highlightColor: 'navy' },
  ];
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  customItems,
  lang,
  onSaveItem,
  onDeleteItem,
  onImportItems,
  onSelectItem,
  onBackHome,
}) => {
  const [form, setForm] = useState<FormState>(() => createEmptyForm());
  const [editingId, setEditingId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const isEditing = editingId !== null;

  const sortedCustom = useMemo(
    () => [...customItems].sort((a, b) => b.postDate.localeCompare(a.postDate)),
    [customItems],
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const title = form.title.trim();
    const organization = form.organization.trim() || 'Official Department';
    if (!title) {
      setFeedback({
        kind: 'err',
        text: lang === 'hi' ? 'कृपया पोस्ट का शीर्षक दर्ज करें।' : 'Please enter a post title.',
      });
      return;
    }

    const safeSite = sanitizeSafeUrl(form.officialSite);
    const id =
      editingId ??
      `custom-${Date.now()}-${title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .slice(0, 28)}`;

    const nextItem: PortalItem = {
      id,
      title,
      category: form.category,
      organization,
      postDate: form.postDate.trim() || new Date().toISOString().slice(0, 10),
      lastDate: form.lastDate.trim() || undefined,
      examDate: form.examDate.trim() || undefined,
      vacancies: form.vacancies.trim() || undefined,
      qualification: form.qualification.trim() || 'Check Notice',
      stateOrScope: form.stateOrScope.trim() || 'All India',
      statusTag: form.statusTag.trim() || undefined,
      officialSite: safeSite,
      sourceUrl: safeSite,
      importantLinks: buildCustomLinks(safeSite, form.category),
      feeSummary:
        form.feeSummary.trim() || 'Check official notification for category-wise fee details.',
      ageLimit: form.ageLimit.trim() || 'As per official department rules.',
      selectionProcess: ['Check Official Notification', 'Document Verification'],
      summary:
        form.summary.trim() ||
        `${title} update published by ${organization}. Verify final dates and eligibility on the official website.`,
      steps: [
        'Open the official website link provided below.',
        'Read the full notification PDF carefully for eligibility and dates.',
        'Complete the online form or download the document using your registration details.',
      ],
    };

    onSaveItem(nextItem);
    setForm(createEmptyForm());
    setEditingId(null);
    setFeedback({
      kind: 'ok',
      text: isEditing
        ? lang === 'hi'
          ? 'पोस्ट सफलतापूर्वक अपडेट हो गई।'
          : 'Post updated successfully.'
        : lang === 'hi'
          ? 'नई पोस्ट पोर्टल पर जुड़ गई।'
          : 'New post published to the portal.',
    });
  };

  const startEdit = (item: PortalItem) => {
    setEditingId(item.id);
    setForm({
      id: item.id,
      title: item.title,
      category: item.category,
      organization: item.organization,
      postDate: item.postDate,
      lastDate: item.lastDate ?? '',
      examDate: item.examDate ?? '',
      vacancies: item.vacancies ?? '',
      qualification: item.qualification,
      stateOrScope: item.stateOrScope,
      statusTag: item.statusTag ?? '',
      officialSite: item.officialSite,
      summary: item.summary,
      feeSummary: item.feeSummary,
      ageLimit: item.ageLimit,
    });
    setFeedback(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm(createEmptyForm());
  };

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(customItems, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'all-in-one-result-custom-posts.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!Array.isArray(parsed)) throw new Error('Invalid JSON format');
        const valid: PortalItem[] = [];
        for (const raw of parsed) {
          if (
            raw &&
            typeof raw === 'object' &&
            typeof raw.title === 'string' &&
            typeof raw.category === 'string' &&
            CATEGORY_ORDER.includes(raw.category as CategoryKey)
          ) {
            const safeSite = sanitizeSafeUrl(
              typeof raw.officialSite === 'string' ? raw.officialSite : '',
            );
            valid.push({
              id:
                typeof raw.id === 'string' && raw.id.trim()
                  ? raw.id.trim()
                  : `custom-${Date.now()}-${valid.length}`,
              title: raw.title.trim().slice(0, 200),
              category: raw.category as CategoryKey,
              organization:
                typeof raw.organization === 'string' && raw.organization.trim()
                  ? raw.organization.trim().slice(0, 140)
                  : 'Official Department',
              postDate:
                typeof raw.postDate === 'string' && raw.postDate.trim()
                  ? raw.postDate.trim().slice(0, 40)
                  : new Date().toISOString().slice(0, 10),
              lastDate: typeof raw.lastDate === 'string' && raw.lastDate.trim() ? raw.lastDate.trim() : undefined,
              examDate: typeof raw.examDate === 'string' && raw.examDate.trim() ? raw.examDate.trim() : undefined,
              vacancies: typeof raw.vacancies === 'string' && raw.vacancies.trim() ? raw.vacancies.trim() : undefined,
              qualification:
                typeof raw.qualification === 'string' && raw.qualification.trim()
                  ? raw.qualification.trim().slice(0, 140)
                  : 'Check Notice',
              stateOrScope:
                typeof raw.stateOrScope === 'string' && raw.stateOrScope.trim()
                  ? raw.stateOrScope.trim().slice(0, 80)
                  : 'All India',
              statusTag: typeof raw.statusTag === 'string' && raw.statusTag.trim() ? raw.statusTag.trim().slice(0, 30) : undefined,
              officialSite: safeSite,
              sourceUrl: safeSite,
              importantLinks: buildCustomLinks(safeSite, raw.category as CategoryKey),
              feeSummary:
                typeof raw.feeSummary === 'string' && raw.feeSummary.trim()
                  ? raw.feeSummary.trim()
                  : 'Check official notification.',
              ageLimit:
                typeof raw.ageLimit === 'string' && raw.ageLimit.trim()
                  ? raw.ageLimit.trim()
                  : 'As per official rules.',
              selectionProcess: ['Check Official Notification'],
              summary:
                typeof raw.summary === 'string' && raw.summary.trim()
                  ? raw.summary.trim()
                  : raw.title.trim(),
              steps: ['Open the official link below and follow official instructions.'],
            });
          }
        }
        onImportItems(valid);
        setFeedback({
          kind: 'ok',
          text:
            lang === 'hi'
              ? `${valid.length} पोस्ट इम्पोर्ट की गईं।`
              : `Imported ${valid.length} custom post${valid.length === 1 ? '' : 's'}.`,
        });
      } catch {
        setFeedback({
          kind: 'err',
          text: lang === 'hi' ? 'अमान्य JSON फ़ाइल।' : 'Could not read that JSON backup file.',
        });
      } finally {
        e.target.value = '';
      }
    };
    reader.readAsText(file);
  };

  const inputClass =
    'mt-1 w-full px-3 py-2 text-sm border border-slate-300 dark:border-slate-600 rounded bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:bg-white dark:focus:bg-slate-900 focus:outline-none focus:border-[#05055f]';

  return (
    <section className="px-3 sm:px-6 py-5 bg-white dark:bg-slate-900 min-h-[60vh]">
      <div className="pb-4 border-b border-slate-200 dark:border-slate-700 flex flex-wrap items-start justify-between gap-3">
        <div>
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0b24b8] dark:text-sky-400 hover:text-[#b90b0b] dark:hover:text-rose-400 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{lang === 'hi' ? 'होम पर वापस जाएं' : 'Back to Home'}</span>
          </button>

          <h1
            className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#a80909] dark:text-rose-400"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {lang === 'hi' ? 'एडमिन पैनल (लोकल प्रबंधन)' : 'Admin Panel (Local Post Manager)'}
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300 max-w-3xl">
            {lang === 'hi'
              ? 'अपनी तरफ से नई सरकारी जॉब, रिजल्ट या एडमिट कार्ड जोड़ें, संपादित करें या हटाएं। पोस्ट इस ब्राउज़र में सुरक्षित रहती हैं; बैकअप के लिए Export/Import JSON का उपयोग करें।'
              : 'Add, edit, or delete custom job, result, or admit card posts. Posts are stored locally in this browser—use Export/Import JSON to back up or transfer between devices.'}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            onChange={handleImportFile}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-700 cursor-pointer whitespace-nowrap"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>{lang === 'hi' ? 'JSON इम्पोर्ट' : 'Import JSON'}</span>
          </button>
          <button
            type="button"
            disabled={customItems.length === 0}
            onClick={handleExport}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded bg-[#05055f] hover:bg-[#0f1f6b] disabled:opacity-50 text-white cursor-pointer whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{lang === 'hi' ? 'JSON बैकअप' : 'Export JSON'}</span>
          </button>
        </div>
      </div>

      {feedback && (
        <div
          role="status"
          className={`mt-4 px-4 py-2.5 text-sm font-medium border rounded-sm flex items-center justify-between gap-2 ${
            feedback.kind === 'ok'
              ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
              : 'bg-rose-50 dark:bg-rose-950/40 border-rose-300 dark:border-rose-800 text-rose-900 dark:text-rose-200'
          }`}
        >
          <span>{feedback.text}</span>
          <button
            type="button"
            onClick={() => setFeedback(null)}
            aria-label="Dismiss message"
            className="cursor-pointer opacity-70 hover:opacity-100"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Add / Edit Form */}
      <form
        onSubmit={handleSubmit}
        className="mt-5 border border-[#ab183d] dark:border-rose-900"
      >
        <div className="bg-[#a80909] text-white px-4 py-2.5 font-bold text-base flex items-center justify-between">
          <span>
            {isEditing
              ? lang === 'hi'
                ? 'पोस्ट संपादित करें'
                : 'Edit Custom Post'
              : lang === 'hi'
                ? 'नई पोस्ट जोड़ें'
                : 'Add New Custom Post'}
          </span>
          {isEditing && (
            <button
              type="button"
              onClick={cancelEdit}
              className="text-xs font-semibold bg-white/15 hover:bg-white/25 px-2.5 py-1 rounded cursor-pointer"
            >
              {lang === 'hi' ? 'रद्द करें' : 'Cancel Edit'}
            </button>
          )}
        </div>

        <div className="p-5 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="block md:col-span-2">
              <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                {lang === 'hi' ? 'पोस्ट का शीर्षक *' : 'Post Title *'}
              </span>
              <input
                type="text"
                required
                maxLength={200}
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="e.g., SSC GD Constable Online Form 2027"
                className={inputClass}
              />
            </label>

            <label className="block">
              <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                {lang === 'hi' ? 'श्रेणी (Category) *' : 'Category *'}
              </span>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value as CategoryKey })}
                className={inputClass}
              >
                {CATEGORY_ORDER.map((cat) => (
                  <option key={cat} value={cat}>
                    {lang === 'hi' ? CATEGORY_LABELS_HI[cat].label : CATEGORY_META[cat].label}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                {lang === 'hi' ? 'विभाग / बोर्ड' : 'Organization / Board'}
              </span>
              <input
                type="text"
                maxLength={140}
                value={form.organization}
                onChange={(e) => setForm({ ...form, organization: e.target.value })}
                placeholder="e.g., Staff Selection Commission"
                className={inputClass}
              />
            </label>

            <label className="block">
              <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                {lang === 'hi' ? 'राज्य / क्षेत्र' : 'State / Scope'}
              </span>
              <input
                type="text"
                maxLength={80}
                value={form.stateOrScope}
                onChange={(e) => setForm({ ...form, stateOrScope: e.target.value })}
                placeholder="All India / Uttar Pradesh / Bihar"
                className={inputClass}
              />
            </label>

            <label className="block">
              <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                {lang === 'hi' ? 'योग्यता (Qualification)' : 'Qualification'}
              </span>
              <input
                type="text"
                maxLength={140}
                value={form.qualification}
                onChange={(e) => setForm({ ...form, qualification: e.target.value })}
                placeholder="10th / 12th / ITI / Graduate"
                className={inputClass}
              />
            </label>

            <label className="block">
              <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                {lang === 'hi' ? 'कुल पद (Vacancies)' : 'Vacancies (optional)'}
              </span>
              <input
                type="text"
                maxLength={40}
                value={form.vacancies}
                onChange={(e) => setForm({ ...form, vacancies: e.target.value })}
                placeholder="e.g., 12500"
                className={inputClass}
              />
            </label>

            <label className="block">
              <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                {lang === 'hi' ? 'स्टेटस टैग' : 'Status Tag (optional)'}
              </span>
              <input
                type="text"
                maxLength={30}
                value={form.statusTag}
                onChange={(e) => setForm({ ...form, statusTag: e.target.value })}
                placeholder="New / Out / Extended"
                className={inputClass}
              />
            </label>

            <label className="block">
              <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                {lang === 'hi' ? 'पोस्ट तिथि' : 'Post Date'}
              </span>
              <input
                type="text"
                maxLength={40}
                value={form.postDate}
                onChange={(e) => setForm({ ...form, postDate: e.target.value })}
                className={inputClass}
              />
            </label>

            <label className="block">
              <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                {lang === 'hi' ? 'अंतिम तिथि (Last Date)' : 'Last Date (e.g., 31 Jan 2027)'}
              </span>
              <input
                type="text"
                maxLength={40}
                value={form.lastDate}
                onChange={(e) => setForm({ ...form, lastDate: e.target.value })}
                placeholder="31 Jan 2027"
                className={inputClass}
              />
            </label>

            <label className="block">
              <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                {lang === 'hi' ? 'परीक्षा तिथि (Exam Date)' : 'Exam Date (optional)'}
              </span>
              <input
                type="text"
                maxLength={40}
                value={form.examDate}
                onChange={(e) => setForm({ ...form, examDate: e.target.value })}
                placeholder="15 Mar 2027"
                className={inputClass}
              />
            </label>

            <label className="block">
              <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                {lang === 'hi' ? 'आधिकारिक वेबसाइट URL *' : 'Official Website URL *'}
              </span>
              <input
                type="url"
                required
                value={form.officialSite}
                onChange={(e) => setForm({ ...form, officialSite: e.target.value })}
                placeholder="https://ssc.gov.in"
                className={inputClass}
              />
            </label>

            <label className="block md:col-span-2">
              <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                {lang === 'hi' ? 'संक्षिप्त विवरण (Summary)' : 'Short Summary'}
              </span>
              <textarea
                rows={2}
                value={form.summary}
                onChange={(e) => setForm({ ...form, summary: e.target.value })}
                className={inputClass}
              />
            </label>

            <label className="block">
              <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                {lang === 'hi' ? 'आवेदन शुल्क' : 'Application Fee'}
              </span>
              <input
                type="text"
                value={form.feeSummary}
                onChange={(e) => setForm({ ...form, feeSummary: e.target.value })}
                className={inputClass}
              />
            </label>

            <label className="block">
              <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                {lang === 'hi' ? 'आयु सीमा' : 'Age Limit'}
              </span>
              <input
                type="text"
                value={form.ageLimit}
                onChange={(e) => setForm({ ...form, ageLimit: e.target.value })}
                className={inputClass}
              />
            </label>
          </div>

          <div className="flex items-center gap-3 pt-1">
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-[#05055f] hover:bg-[#982704] text-white text-sm font-semibold rounded transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>
                {isEditing
                  ? lang === 'hi'
                    ? 'अपडेट सेव करें'
                    : 'Save Changes'
                  : lang === 'hi'
                    ? 'पोस्ट प्रकाशित करें'
                    : 'Publish Post'}
              </span>
            </button>
          </div>
        </div>
      </form>

      {/* Published Custom Posts List */}
      <div className="mt-8">
        <h2
          className="text-lg font-bold text-[#05055f] dark:text-white mb-3 tabular-nums"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {lang === 'hi'
            ? `आपकी कस्टम पोस्ट (${customItems.length})`
            : `Your Custom Posts (${customItems.length})`}
        </h2>

        {sortedCustom.length === 0 ? (
          <div className="border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 px-6 py-10 text-center text-sm text-slate-600 dark:text-slate-300">
            {lang === 'hi'
              ? 'अभी कोई कस्टम पोस्ट नहीं जोड़ी गई है। ऊपर दिए गए फॉर्म से अपनी पहली पोस्ट जोड़ें।'
              : 'No custom posts added yet. Use the form above to publish your first update.'}
          </div>
        ) : (
          <div className="border border-[#ab183d] dark:border-rose-900 divide-y divide-slate-200 dark:divide-slate-700">
            {sortedCustom.map((item) => {
              const catLabel =
                lang === 'hi'
                  ? CATEGORY_LABELS_HI[item.category].shortLabel
                  : CATEGORY_META[item.category].shortLabel;

              return (
                <div
                  key={item.id}
                  className="p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="min-w-0 flex-1">
                    <button
                      type="button"
                      onClick={() => onSelectItem(item.id)}
                      className="text-left text-[15px] font-semibold text-[#0b24b8] dark:text-sky-400 hover:underline leading-snug cursor-pointer"
                    >
                      {item.title}
                    </button>
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                      {catLabel} · {item.stateOrScope} · {item.postDate}
                      {item.lastDate ? ` · Last Date: ${item.lastDate}` : ''}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <a
                      href={item.officialSite}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="p-2 rounded border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                      aria-label="Open official site"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                    <button
                      type="button"
                      onClick={() => startEdit(item)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-700 cursor-pointer"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                      <span>{lang === 'hi' ? 'संपादित' : 'Edit'}</span>
                    </button>
                    {pendingDeleteId === item.id ? (
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => {
                            onDeleteItem(item.id);
                            setPendingDeleteId(null);
                          }}
                          className="px-2.5 py-1.5 text-xs font-semibold rounded bg-[#b90b0b] text-white cursor-pointer"
                        >
                          {lang === 'hi' ? 'पुष्टि करें' : 'Confirm'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setPendingDeleteId(null)}
                          className="px-2 py-1.5 text-xs font-semibold rounded border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 cursor-pointer"
                        >
                          {lang === 'hi' ? 'नहीं' : 'Cancel'}
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setPendingDeleteId(item.id)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded border border-rose-300 dark:border-rose-800 text-[#b90b0b] dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>{lang === 'hi' ? 'हटाएं' : 'Delete'}</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
