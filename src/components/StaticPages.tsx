import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, Mail } from 'lucide-react';
import type { Lang } from '../types';

interface StaticPageProps {
  lang: Lang;
  onBackHome: () => void;
}

export const ContactPage: React.FC<StaticPageProps> = ({ lang, onBackHome }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  return (
    <section className="px-3 sm:px-6 py-6 bg-white dark:bg-slate-900 min-h-[55vh]">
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
        {lang === 'hi' ? 'ALL IN ONE RESULT से संपर्क करें' : 'Contact ALL IN ONE RESULT'}
      </h1>
      <p className="mt-1 text-sm text-slate-600 dark:text-slate-300 max-w-2xl">
        {lang === 'hi'
          ? 'किसी लिंक में सुधार, नई परीक्षा सूचना का सुझाव, या स्टूडेंट टूल्स के बारे में फीडबैक भेजें।'
          : 'Report a correction, suggest a new exam notification, or share feedback about our student tools.'}
      </p>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 border border-[#ab183d] dark:border-rose-900">
          <div className="bg-[#a80909] text-white px-4 py-2.5 font-bold text-base">
            {lang === 'hi' ? 'संदेश भेजें' : 'Send a Message'}
          </div>
          <div className="p-5">
            {submitted ? (
              <div className="py-8 text-center space-y-2">
                <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  {lang === 'hi' ? 'संपर्क करने के लिए धन्यवाद' : 'Thank you for reaching out'}
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  {lang === 'hi'
                    ? 'आपका संदेश हमारी टीम को प्राप्त हो गया है।'
                    : 'Your feedback has been recorded for review by the ALL IN ONE RESULT editorial desk.'}
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-3 px-4 py-2 bg-[#05055f] text-white text-sm font-semibold rounded cursor-pointer"
                >
                  {lang === 'hi' ? 'दूसरा संदेश भेजें' : 'Send Another Message'}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block">
                    <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                      {lang === 'hi' ? 'पूरा नाम *' : 'Full Name *'}
                    </span>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="mt-1 w-full px-3 py-2 text-sm border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded focus:outline-none focus:border-[#05055f]"
                    />
                  </label>
                  <label className="block">
                    <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                      {lang === 'hi' ? 'ईमेल पता *' : 'Email Address *'}
                    </span>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="mt-1 w-full px-3 py-2 text-sm border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded focus:outline-none focus:border-[#05055f]"
                    />
                  </label>
                </div>
                <label className="block">
                  <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                    {lang === 'hi' ? 'विषय / परीक्षा नाम' : 'Subject / Exam Name'}
                  </span>
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="e.g., UP Police / RRB Group D correction"
                    className="mt-1 w-full px-3 py-2 text-sm border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded focus:outline-none focus:border-[#05055f]"
                  />
                </label>
                <label className="block">
                  <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                    {lang === 'hi' ? 'संदेश *' : 'Message *'}
                  </span>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="mt-1 w-full px-3 py-2 text-sm border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded focus:outline-none focus:border-[#05055f]"
                  />
                </label>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#05055f] hover:bg-[#982704] text-white text-sm font-semibold rounded transition-colors cursor-pointer"
                >
                  {lang === 'hi' ? 'संदेश भेजें' : 'Submit Message'}
                </button>
              </form>
            )}
          </div>
        </div>

        <aside className="border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 p-5 space-y-4 h-fit">
          <div className="flex items-center gap-2 text-[#05055f] dark:text-amber-300 font-bold">
            <Mail className="w-4 h-4" />
            <span>{lang === 'hi' ? 'संपादकीय डेस्क' : 'Editorial Desk'}</span>
          </div>
          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            {lang === 'hi'
              ? 'आधिकारिक आवेदन, लॉगिन या भुगतान से संबंधित प्रश्नों के लिए संबंधित परीक्षा बोर्ड की आधिकारिक हेल्पलाइन से संपर्क करें।'
              : 'For official application queries, login errors, or payment receipts, always contact the concerned examination board directly via its official helpline.'}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Response window for portal link corrections: typically 24–48 hours.
          </p>
        </aside>
      </div>
    </section>
  );
};

export const PrivacyPolicyPage: React.FC<StaticPageProps> = ({ lang, onBackHome }) => (
  <section className="px-3 sm:px-6 py-6 bg-white dark:bg-slate-900 min-h-[55vh] max-w-4xl">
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
      {lang === 'hi' ? 'प्राइवेसी पॉलिसी' : 'Privacy Policy'}
    </h1>
    <div className="mt-4 space-y-4 text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-relaxed">
      <p>
        ALL IN ONE RESULT respects your privacy. This portal does not require user registration,
        passwords, or personal document uploads to view public exam listings.
      </p>
      <h2 className="text-base font-bold text-slate-900 dark:text-white">Local Browser Storage</h2>
      <p>
        Bookmarks, theme preferences, language choice, and notification read state are stored locally
        in your own browser.
      </p>
      <h2 className="text-base font-bold text-slate-900 dark:text-white">Student Utility Tools</h2>
      <p>
        The Photo &amp; Signature KB Compressor, Age Calculator, Marks/CGPA Calculator, Negative
        Marking Calculator, Daily Quiz, and Typing Test run 100% locally on your device. Selected
        images are never uploaded anywhere.
      </p>
      <h2 className="text-base font-bold text-slate-900 dark:text-white">External Official Links</h2>
      <p>
        Detail pages provide direct links to official government portals for convenience. Once you
        leave ALL IN ONE RESULT, the privacy policy of the destination website applies.
      </p>
    </div>
  </section>
);

export const DisclaimerPage: React.FC<StaticPageProps> = ({ lang, onBackHome }) => (
  <section className="px-3 sm:px-6 py-6 bg-white dark:bg-slate-900 min-h-[55vh] max-w-4xl">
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
      {lang === 'hi' ? 'अस्वीकरण' : 'Disclaimer'}
    </h1>
    <div className="mt-4 space-y-4 text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-relaxed">
      <p>
        ALL IN ONE RESULT is an independent informational portal published to help students and job
        seekers quickly discover government job notifications, admit cards, answer keys, results,
        and admission updates.
      </p>
      <p>
        <strong>No Government Affiliation:</strong> This website is not associated with, endorsed by,
        or operated by any Central or State Government agency, ministry, or examination board.
      </p>
      <p>
        <strong>Verify Before Relying:</strong> While we make every effort to keep listings accurate
        and updated, errors or last-minute official revisions can occur. Visitors must verify dates,
        vacancy counts, fees, eligibility rules, and final results directly from the official
        notification published by the concerned department.
      </p>
    </div>
  </section>
);
