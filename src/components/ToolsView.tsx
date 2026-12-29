import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Calculator,
  Calendar,
  CheckCircle2,
  Download,
  HelpCircle,
  Image as ImageIcon,
  Keyboard,
  Percent,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { UI_TEXT } from '../data/i18n';
import type { Lang } from '../types';

type ToolTab = 'age' | 'percentage' | 'resizer' | 'negative' | 'quiz' | 'typing';

interface ToolsViewProps {
  lang: Lang;
  onBackHome: () => void;
}

const TYPING_SAMPLE_EN =
  'Consistency and daily practice help candidates succeed in competitive typing examinations conducted by SSC, UPSSSC, and High Courts. Focus on steady accuracy first, keep your posture upright, and maintain an even rhythm across every word.';

const TYPING_SAMPLE_HI =
  'नियमित अभ्यास और धैर्य से छात्र SSC, UPSSSC और हाई कोर्ट की टाइपिंग परीक्षाओं में सफलता प्राप्त करते हैं। पहले सटीकता पर ध्यान दें और फिर अपनी गति धीरे-धीरे बढ़ाएं।';

interface QuizQuestion {
  qEn: string;
  qHi: string;
  options: string[];
  answerIndex: number;
  topic: string;
}

const DAILY_QUIZ: QuizQuestion[] = [
  {
    qEn: 'Which article of the Indian Constitution deals with the Election Commission of India?',
    qHi: 'भारतीय संविधान का कौन सा अनुच्छेद भारत निर्वाचन आयोग से संबंधित है?',
    options: ['Article 320', 'Article 324', 'Article 330', 'Article 356'],
    answerIndex: 1,
    topic: 'Polity',
  },
  {
    qEn: 'Where is the headquarters of the Indian Space Research Organisation (ISRO)?',
    qHi: 'भारतीय अंतरिक्ष अनुसंधान संगठन (ISRO) का मुख्यालय कहाँ स्थित है?',
    options: ['Hyderabad', 'New Delhi', 'Bengaluru', 'Thiruvananthapuram'],
    answerIndex: 2,
    topic: 'Static GK',
  },
  {
    qEn: 'Which river is known as the "Sorrow of Bihar"?',
    qHi: 'किस नदी को "बिहार का शोक" कहा जाता है?',
    options: ['Gandak', 'Kosi', 'Son', 'Damodar'],
    answerIndex: 1,
    topic: 'Geography',
  },
  {
    qEn: 'What is the SI unit of electrical resistance?',
    qHi: 'विद्युत प्रतिरोध की SI इकाई क्या है?',
    options: ['Volt', 'Ampere', 'Ohm', 'Watt'],
    answerIndex: 2,
    topic: 'Science',
  },
  {
    qEn: 'Who was the chairman of the Drafting Committee of the Indian Constitution?',
    qHi: 'भारतीय संविधान की प्रारूप समिति के अध्यक्ष कौन थे?',
    options: ['Dr. Rajendra Prasad', 'Dr. B.R. Ambedkar', 'Jawaharlal Nehru', 'Sardar Patel'],
    answerIndex: 1,
    topic: 'History',
  },
  {
    qEn: 'If a train travels 180 km in 3 hours, what is its average speed in m/s?',
    qHi: 'यदि एक ट्रेन 3 घंटे में 180 किमी चलती है, तो उसकी औसत चाल (m/s में) क्या होगी?',
    options: ['12.5 m/s', '15 m/s', '16.67 m/s', '18 m/s'],
    answerIndex: 2,
    topic: 'Quantitative',
  },
];

function estimateDataUrlBytes(dataUrl: string): number {
  const commaIdx = dataUrl.indexOf(',');
  const base64Length = commaIdx >= 0 ? dataUrl.length - commaIdx - 1 : dataUrl.length;
  return Math.round((base64Length * 3) / 4);
}

export const ToolsView: React.FC<ToolsViewProps> = ({ lang, onBackHome }) => {
  const t = UI_TEXT[lang];
  const [activeTab, setActiveTab] = useState<ToolTab>('age');

  // Age Calculator State
  const [dob, setDob] = useState('2002-07-15');
  const [asOf, setAsOf] = useState('2027-01-01');

  const ageResult = useMemo(() => {
    if (!dob || !asOf) return null;
    const start = new Date(dob);
    const end = new Date(asOf);
    if (isNaN(start.getTime()) || isNaN(end.getTime()) || end < start) {
      return {
        error:
          lang === 'hi'
            ? 'कट-ऑफ तिथि जन्म तिथि के बाद या बराबर होनी चाहिए।'
            : 'Cut-off date must be on or after the date of birth.',
      };
    }
    let years = end.getFullYear() - start.getFullYear();
    let months = end.getMonth() - start.getMonth();
    let days = end.getDate() - start.getDate();

    if (days < 0) {
      months -= 1;
      const prevMonthDays = new Date(end.getFullYear(), end.getMonth(), 0).getDate();
      days += prevMonthDays;
    }
    if (months < 0) {
      years -= 1;
      months += 12;
    }
    const totalDays = Math.floor((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    return { years, months, days, totalDays };
  }, [dob, asOf, lang]);

  // Percentage & CGPA State
  const [obtained, setObtained] = useState('425');
  const [total, setTotal] = useState('500');
  const [cgpa, setCgpa] = useState('8.4');

  const percentageResult = useMemo(() => {
    const o = parseFloat(obtained);
    const tot = parseFloat(total);
    if (isNaN(o) || isNaN(tot) || tot <= 0 || o < 0) return null;
    return ((o / tot) * 100).toFixed(2);
  }, [obtained, total]);

  const cgpaPercent = useMemo(() => {
    const c = parseFloat(cgpa);
    if (isNaN(c) || c < 0 || c > 10) return null;
    return (c * 9.5).toFixed(2);
  }, [cgpa]);

  // Photo / Signature Resizer & Target KB Compressor State
  const [imgSrc, setImgSrc] = useState<string | null>(null);
  const [imgName, setImgName] = useState('exam-photo');
  const [targetW, setTargetW] = useState(200);
  const [targetH, setTargetH] = useState(230);
  const [quality, setQuality] = useState(80);
  const [targetKbLimit, setTargetKbLimit] = useState<number>(0); // 0 = manual quality slider
  const [outputUrl, setOutputUrl] = useState<string | null>(null);
  const [outputKb, setOutputKb] = useState<number | null>(null);
  const [usedQuality, setUsedQuality] = useState<number>(80);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImgName(file.name.replace(/\.[^/.]+$/, '') || 'exam-photo');
    const reader = new FileReader();
    reader.onload = () => setImgSrc(reader.result as string);
    reader.readAsDataURL(file);
  };

  useEffect(() => {
    if (!imgSrc || !canvasRef.current) return;
    const img = new window.Image();
    img.onload = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      canvas.width = Math.max(40, targetW);
      canvas.height = Math.max(40, targetH);
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

      let chosenUrl = canvas.toDataURL('image/jpeg', quality / 100);
      let chosenQ = quality;

      if (targetKbLimit > 0) {
        const targetBytes = targetKbLimit * 1024;
        // Binary search JPEG quality to get closest result <= targetBytes
        let low = 0.08;
        let high = 0.96;
        let bestUrl = canvas.toDataURL('image/jpeg', low);
        let bestQ = Math.round(low * 100);
        for (let i = 0; i < 8; i++) {
          const mid = (low + high) / 2;
          const candidate = canvas.toDataURL('image/jpeg', mid);
          if (estimateDataUrlBytes(candidate) <= targetBytes) {
            bestUrl = candidate;
            bestQ = Math.round(mid * 100);
            low = mid;
          } else {
            high = mid;
          }
        }
        chosenUrl = bestUrl;
        chosenQ = bestQ;
      }

      const bytes = estimateDataUrlBytes(chosenUrl);
      setOutputUrl(chosenUrl);
      setUsedQuality(chosenQ);
      setOutputKb(Math.max(1, Math.round(bytes / 1024)));
    };
    img.src = imgSrc;
  }, [imgSrc, targetW, targetH, quality, targetKbLimit]);

  // Negative Marking Calculator State
  const [correctCount, setCorrectCount] = useState('72');
  const [wrongCount, setWrongCount] = useState('18');
  const [marksPerCorrect, setMarksPerCorrect] = useState('2');
  const [penaltyRatio, setPenaltyRatio] = useState('0.25');

  const negStats = useMemo(() => {
    const c = Math.max(0, parseFloat(correctCount) || 0);
    const w = Math.max(0, parseFloat(wrongCount) || 0);
    const m = Math.max(0, parseFloat(marksPerCorrect) || 0);
    const p = Math.max(0, parseFloat(penaltyRatio) || 0);
    const gross = c * m;
    const deducted = w * m * p;
    const net = gross - deducted;
    const attempted = c + w;
    const accuracy = attempted > 0 ? Math.round((c / attempted) * 100) : 0;
    return {
      gross: gross.toFixed(2),
      deducted: deducted.toFixed(2),
      net: net.toFixed(2),
      attempted,
      accuracy,
    };
  }, [correctCount, wrongCount, marksPerCorrect, penaltyRatio]);

  // Daily Quiz State
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const quizScore = useMemo(() => {
    let correct = 0;
    for (const [idx, choice] of Object.entries(answers)) {
      if (DAILY_QUIZ[Number(idx)]?.answerIndex === choice) correct++;
    }
    return correct;
  }, [answers]);
  const answeredCount = Object.keys(answers).length;

  // Typing Test State
  const [typingLang, setTypingLang] = useState<'en' | 'hi'>(lang);
  const activeTypingSample = typingLang === 'hi' ? TYPING_SAMPLE_HI : TYPING_SAMPLE_EN;
  const [typed, setTyped] = useState('');
  const [startTime, setStartTime] = useState<number | null>(null);
  const [elapsedSec, setElapsedSec] = useState(0);

  useEffect(() => {
    if (!startTime || typed.length >= activeTypingSample.length) return;
    const timer = window.setInterval(() => {
      setElapsedSec(Math.floor((Date.now() - startTime) / 1000));
    }, 500);
    return () => window.clearInterval(timer);
  }, [startTime, typed.length, activeTypingSample.length]);

  const handleTypingChange = (value: string) => {
    if (!startTime && value.length > 0) {
      setStartTime(Date.now());
    }
    setTyped(value);
  };

  const resetTyping = () => {
    setTyped('');
    setStartTime(null);
    setElapsedSec(0);
  };

  const typingStats = useMemo(() => {
    const trimmed = typed.trim();
    const words = trimmed ? trimmed.split(/\s+/).length : 0;
    const minutes = Math.max(elapsedSec / 60, 1 / 60);
    const wpm = typed.length > 0 ? Math.round(words / minutes) : 0;
    let correctChars = 0;
    for (let i = 0; i < typed.length; i++) {
      if (typed[i] === activeTypingSample[i]) correctChars++;
    }
    const accuracy = typed.length > 0 ? Math.round((correctChars / typed.length) * 100) : 100;
    return { wpm, accuracy, words };
  }, [typed, elapsedSec, activeTypingSample]);

  const tabs: { id: ToolTab; label: string; icon: React.ReactNode }[] = [
    { id: 'age', label: lang === 'hi' ? 'आयु कैलकुलेटर' : 'Age Calculator', icon: <Calendar className="w-4 h-4" /> },
    { id: 'percentage', label: lang === 'hi' ? 'अंक एवं CGPA' : 'Marks & CGPA', icon: <Percent className="w-4 h-4" /> },
    { id: 'resizer', label: lang === 'hi' ? 'फोटो KB कंप्रेसर' : 'Photo KB Compressor', icon: <ImageIcon className="w-4 h-4" /> },
    { id: 'negative', label: lang === 'hi' ? 'नेगेटिव मार्किंग' : 'Negative Marking', icon: <Calculator className="w-4 h-4" /> },
    { id: 'quiz', label: lang === 'hi' ? 'डेली मॉक क्विज़' : 'Daily Quiz', icon: <HelpCircle className="w-4 h-4" /> },
    { id: 'typing', label: lang === 'hi' ? 'टाइपिंग टेस्ट' : 'Typing Test', icon: <Keyboard className="w-4 h-4" /> },
  ];

  const inputClass =
    'mt-1 w-full px-3 py-2 text-sm border border-slate-300 dark:border-slate-600 rounded font-mono bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:bg-white dark:focus:bg-slate-900 focus:border-[#05055f] focus:outline-none';

  return (
    <section className="px-3 sm:px-6 py-5 bg-white dark:bg-slate-900 min-h-[60vh]">
      <div className="pb-4 border-b border-slate-200 dark:border-slate-700">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0b24b8] dark:text-sky-400 hover:text-[#b90b0b] dark:hover:text-rose-400 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t.backToHome}</span>
        </button>
        <h1
          className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#a80909] dark:text-rose-400"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {lang === 'hi' ? 'ALL IN ONE RESULT — स्टूडेंट टूल्स' : 'ALL IN ONE RESULT — Student Tools'}
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300 max-w-3xl">
          {lang === 'hi'
            ? 'सरकारी नौकरी के ऑनलाइन फॉर्म भरने के लिए मुफ्त ब्राउज़र टूल्स। कोई भी फ़ाइल आपके डिवाइस से बाहर नहीं जाती।'
            : 'Free browser-based utilities for online government job applications. No files leave your device.'}
        </p>
      </div>

      {/* Tab Navigation */}
      <div className="mt-5 flex flex-wrap gap-2 border-b border-slate-200 dark:border-slate-700 pb-3">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-semibold rounded border transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === tab.id
                ? 'bg-[#05055f] text-white border-[#05055f] dark:bg-amber-400 dark:text-slate-950 dark:border-amber-400'
                : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-700'
            }`}
          >
            {tab.icon}
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Tool 1: Age Calculator */}
      {activeTab === 'age' && (
        <div className="mt-6 max-w-2xl border border-[#ab183d] dark:border-rose-900">
          <div className="bg-[#a80909] text-white px-4 py-2.5 font-bold text-base">
            {lang === 'hi' ? 'सटीक आयु पात्रता कैलकुलेटर' : 'Exact Age Eligibility Calculator'}
          </div>
          <div className="p-5 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block">
                <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                  {lang === 'hi' ? 'जन्म तिथि' : 'Date of Birth'}
                </span>
                <input
                  type="date"
                  value={dob}
                  onChange={(e) => setDob(e.target.value)}
                  className={inputClass}
                />
              </label>
              <label className="block">
                <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                  {lang === 'hi' ? 'आयु गणना तिथि (Cut-off Date)' : 'Age As On (Cut-off Date)'}
                </span>
                <input
                  type="date"
                  value={asOf}
                  onChange={(e) => setAsOf(e.target.value)}
                  className={inputClass}
                />
              </label>
            </div>

            {ageResult && 'error' in ageResult ? (
              <p className="text-sm text-[#b90b0b] dark:text-rose-400 font-medium">{ageResult.error}</p>
            ) : ageResult ? (
              <div className="mt-2 p-4 bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-[#05055f] dark:text-amber-300 font-mono tabular-nums">
                    {ageResult.years}
                  </p>
                  <p className="text-xs font-semibold text-slate-600 dark:text-slate-300 mt-0.5">
                    {lang === 'hi' ? 'वर्ष' : 'Years'}
                  </p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-[#05055f] dark:text-amber-300 font-mono tabular-nums">
                    {ageResult.months}
                  </p>
                  <p className="text-xs font-semibold text-slate-600 dark:text-slate-300 mt-0.5">
                    {lang === 'hi' ? 'माह' : 'Months'}
                  </p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-[#05055f] dark:text-amber-300 font-mono tabular-nums">
                    {ageResult.days}
                  </p>
                  <p className="text-xs font-semibold text-slate-600 dark:text-slate-300 mt-0.5">
                    {lang === 'hi' ? 'दिन' : 'Days'}
                  </p>
                </div>
                <p className="col-span-3 pt-2 border-t border-slate-200 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-300 tabular-nums">
                  {lang === 'hi' ? 'कुल दिन:' : 'Total elapsed age:'}{' '}
                  <strong>{ageResult.totalDays.toLocaleString()}</strong>{' '}
                  {lang === 'hi' ? 'दिन' : 'days'}
                </p>
              </div>
            ) : null}
          </div>
        </div>
      )}

      {/* Tool 2: Marks & CGPA */}
      {activeTab === 'percentage' && (
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="border border-[#ab183d] dark:border-rose-900">
            <div className="bg-[#a80909] text-white px-4 py-2.5 font-bold text-base">
              {lang === 'hi' ? 'प्रतिशत कैलकुलेटर' : 'Marks Percentage Calculator'}
            </div>
            <div className="p-5 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <label className="block">
                  <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                    {lang === 'hi' ? 'प्राप्त अंक' : 'Marks Obtained'}
                  </span>
                  <input
                    type="number"
                    min="0"
                    value={obtained}
                    onChange={(e) => setObtained(e.target.value)}
                    className={inputClass}
                  />
                </label>
                <label className="block">
                  <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                    {lang === 'hi' ? 'पूर्णांक' : 'Total Marks'}
                  </span>
                  <input
                    type="number"
                    min="1"
                    value={total}
                    onChange={(e) => setTotal(e.target.value)}
                    className={inputClass}
                  />
                </label>
              </div>
              <div className="p-4 bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-center">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {lang === 'hi' ? 'प्रतिशत' : 'Percentage'}
                </p>
                <p className="text-3xl font-extrabold text-[#05055f] dark:text-amber-300 font-mono tabular-nums mt-1">
                  {percentageResult ? `${percentageResult}%` : '—'}
                </p>
              </div>
            </div>
          </div>

          <div className="border border-[#ab183d] dark:border-rose-900">
            <div className="bg-[#a80909] text-white px-4 py-2.5 font-bold text-base">
              {lang === 'hi' ? 'CGPA से प्रतिशत (× 9.5)' : 'CGPA to Percentage (CBSE × 9.5)'}
            </div>
            <div className="p-5 space-y-4">
              <label className="block">
                <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                  {lang === 'hi' ? 'CGPA दर्ज करें (0 – 10)' : 'Enter CGPA (0 – 10)'}
                </span>
                <input
                  type="number"
                  min="0"
                  max="10"
                  step="0.1"
                  value={cgpa}
                  onChange={(e) => setCgpa(e.target.value)}
                  className={inputClass}
                />
              </label>
              <div className="p-4 bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-center">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {lang === 'hi' ? 'अनुमानित प्रतिशत' : 'Approximate Percentage'}
                </p>
                <p className="text-3xl font-extrabold text-[#05055f] dark:text-amber-300 font-mono tabular-nums mt-1">
                  {cgpaPercent ? `${cgpaPercent}%` : '—'}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tool 3: Photo & Signature Resizer + Target KB Compressor */}
      {activeTab === 'resizer' && (
        <div className="mt-6 max-w-3xl border border-[#ab183d] dark:border-rose-900">
          <div className="bg-[#a80909] text-white px-4 py-2.5 font-bold text-base">
            {lang === 'hi'
              ? 'फोटो और सिग्नेचर रिसाइज़र + KB कंप्रेसर'
              : 'Exam Photo & Signature Resizer + KB Compressor'}
          </div>
          <div className="p-5 space-y-4">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  setTargetW(200);
                  setTargetH(230);
                  setTargetKbLimit(50);
                }}
                className="px-3 py-1.5 text-xs font-semibold border border-slate-300 dark:border-slate-600 rounded hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 cursor-pointer"
              >
                Passport Photo · ≤50 KB (200×230)
              </button>
              <button
                type="button"
                onClick={() => {
                  setTargetW(140);
                  setTargetH(60);
                  setTargetKbLimit(20);
                }}
                className="px-3 py-1.5 text-xs font-semibold border border-slate-300 dark:border-slate-600 rounded hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 cursor-pointer"
              >
                Signature · ≤20 KB (140×60)
              </button>
              <button
                type="button"
                onClick={() => {
                  setTargetW(350);
                  setTargetH(450);
                  setTargetKbLimit(100);
                }}
                className="px-3 py-1.5 text-xs font-semibold border border-slate-300 dark:border-slate-600 rounded hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 cursor-pointer"
              >
                UPSC / SSC · ≤100 KB (350×450)
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
              <label className="block">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Width (px)
                </span>
                <input
                  type="number"
                  min={40}
                  max={1200}
                  value={targetW}
                  onChange={(e) => setTargetW(Number(e.target.value) || 200)}
                  className={inputClass}
                />
              </label>
              <label className="block">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Height (px)
                </span>
                <input
                  type="number"
                  min={40}
                  max={1200}
                  value={targetH}
                  onChange={(e) => setTargetH(Number(e.target.value) || 230)}
                  className={inputClass}
                />
              </label>
              <label className="block">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Target Max KB
                </span>
                <select
                  value={targetKbLimit}
                  onChange={(e) => setTargetKbLimit(Number(e.target.value))}
                  className={inputClass}
                >
                  <option value={0}>Manual Quality</option>
                  <option value={15}>≤ 15 KB</option>
                  <option value={20}>≤ 20 KB</option>
                  <option value={30}>≤ 30 KB</option>
                  <option value={50}>≤ 50 KB</option>
                  <option value={100}>≤ 100 KB</option>
                </select>
              </label>
              <label className="block">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Quality ({targetKbLimit > 0 ? `Auto ${usedQuality}%` : `${quality}%`})
                </span>
                <input
                  type="range"
                  min={15}
                  max={95}
                  disabled={targetKbLimit > 0}
                  value={targetKbLimit > 0 ? usedQuality : quality}
                  onChange={(e) => setQuality(Number(e.target.value))}
                  className="mt-2.5 w-full accent-[#05055f] disabled:opacity-50"
                />
              </label>
            </div>

            <label className="block border border-dashed border-slate-400 dark:border-slate-600 p-5 text-center rounded cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
              <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
              <p className="text-sm font-semibold text-[#0b24b8] dark:text-sky-400">
                {lang === 'hi'
                  ? 'अपने डिवाइस से फोटो या सिग्नेचर चुनने के लिए क्लिक करें'
                  : 'Click to select a photo or signature from your device'}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {lang === 'hi'
                  ? 'पूरी प्रोसेसिंग आपके ब्राउज़र में लोकली होती है।'
                  : 'Processed 100% locally inside your browser.'}
              </p>
            </label>

            <canvas ref={canvasRef} className="hidden" />

            {outputUrl && (
              <div className="p-4 bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row items-center gap-4 justify-between">
                <div className="flex items-center gap-4">
                  <img
                    src={outputUrl}
                    alt="Resized preview"
                    className="border border-slate-300 bg-white max-h-28 max-w-[140px] object-contain"
                  />
                  <div className="text-sm">
                    <p className="font-semibold text-slate-900 dark:text-slate-100">
                      {lang === 'hi' ? 'डाउनलोड के लिए तैयार' : 'Ready to download'}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-300 font-mono tabular-nums mt-0.5">
                      {targetW} × {targetH} px · ~{outputKb} KB (JPEG {usedQuality}%)
                    </p>
                  </div>
                </div>
                <a
                  href={outputUrl}
                  download={`${imgName}-${outputKb ?? ''}kb.jpg`}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[#018a03] hover:bg-[#017002] text-white text-sm font-semibold rounded transition-colors whitespace-nowrap"
                >
                  <Download className="w-4 h-4" />
                  <span>{lang === 'hi' ? 'JPG डाउनलोड करें' : 'Download JPG'}</span>
                </a>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tool 4: Negative Marking Score Calculator */}
      {activeTab === 'negative' && (
        <div className="mt-6 max-w-2xl border border-[#ab183d] dark:border-rose-900">
          <div className="bg-[#a80909] text-white px-4 py-2.5 font-bold text-base">
            {lang === 'hi' ? 'नेगेटिव मार्किंग स्कोर कैलकुलेटर' : 'Negative Marking Score Calculator'}
          </div>
          <div className="p-5 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block">
                <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                  {lang === 'hi' ? 'सही प्रश्न (Correct)' : 'Correct Answers'}
                </span>
                <input
                  type="number"
                  min="0"
                  value={correctCount}
                  onChange={(e) => setCorrectCount(e.target.value)}
                  className={inputClass}
                />
              </label>
              <label className="block">
                <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                  {lang === 'hi' ? 'गलत प्रश्न (Wrong)' : 'Wrong Answers'}
                </span>
                <input
                  type="number"
                  min="0"
                  value={wrongCount}
                  onChange={(e) => setWrongCount(e.target.value)}
                  className={inputClass}
                />
              </label>
              <label className="block">
                <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                  {lang === 'hi' ? 'प्रति सही प्रश्न अंक' : 'Marks per Correct Answer'}
                </span>
                <input
                  type="number"
                  min="0"
                  step="0.5"
                  value={marksPerCorrect}
                  onChange={(e) => setMarksPerCorrect(e.target.value)}
                  className={inputClass}
                />
              </label>
              <label className="block">
                <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                  {lang === 'hi' ? 'नेगेटिव मार्किंग अनुपात' : 'Negative Penalty Ratio'}
                </span>
                <select
                  value={penaltyRatio}
                  onChange={(e) => setPenaltyRatio(e.target.value)}
                  className={inputClass}
                >
                  <option value="0">No Negative Marking (0)</option>
                  <option value="0.25">1/4th (0.25 — SSC/UPSSSC)</option>
                  <option value="0.3333">1/3rd (0.33 — RRB/UPSC)</option>
                  <option value="0.5">1/2 (0.50)</option>
                </select>
              </label>
            </div>

            <div className="p-4 bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
              <div>
                <p className="text-xl sm:text-2xl font-extrabold text-[#05055f] dark:text-amber-300 font-mono tabular-nums">
                  {negStats.net}
                </p>
                <p className="text-xs font-semibold text-slate-600 dark:text-slate-300 mt-0.5">
                  {lang === 'hi' ? 'अंतिम स्कोर' : 'Final Score'}
                </p>
              </div>
              <div>
                <p className="text-xl font-bold text-[#0a6b1d] dark:text-emerald-400 font-mono tabular-nums">
                  +{negStats.gross}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                  {lang === 'hi' ? 'कुल सही अंक' : 'Gross Marks'}
                </p>
              </div>
              <div>
                <p className="text-xl font-bold text-[#b90b0b] dark:text-rose-400 font-mono tabular-nums">
                  -{negStats.deducted}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                  {lang === 'hi' ? 'कटे अंक' : 'Deducted'}
                </p>
              </div>
              <div>
                <p className="text-xl font-bold text-slate-900 dark:text-slate-100 font-mono tabular-nums">
                  {negStats.accuracy}%
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                  {lang === 'hi' ? 'सटीकता' : 'Accuracy'}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tool 5: Daily Mock Test / GK Quiz */}
      {activeTab === 'quiz' && (
        <div className="mt-6 max-w-3xl border border-[#ab183d] dark:border-rose-900">
          <div className="bg-[#a80909] text-white px-4 py-2.5 font-bold text-base flex items-center justify-between gap-2">
            <span>
              {lang === 'hi'
                ? 'सरकारी परीक्षा डेली मॉक क्विज़ (GK & Maths)'
                : 'Daily Govt Exam Mock Quiz (GK & Maths)'}
            </span>
            <button
              type="button"
              onClick={() => setAnswers({})}
              className="inline-flex items-center gap-1 text-xs font-semibold bg-white/15 hover:bg-white/25 px-2.5 py-1 rounded cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{lang === 'hi' ? 'पुनः प्रयास करें' : 'Restart'}</span>
            </button>
          </div>

          <div className="p-5 space-y-5">
            <div className="flex items-center justify-between text-sm bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 px-4 py-2.5">
              <span className="font-semibold text-slate-700 dark:text-slate-200 tabular-nums">
                {lang === 'hi'
                  ? `हल किए गए: ${answeredCount} / ${DAILY_QUIZ.length}`
                  : `Attempted: ${answeredCount} / ${DAILY_QUIZ.length}`}
              </span>
              <span className="font-bold text-[#05055f] dark:text-amber-300 font-mono tabular-nums">
                {lang === 'hi' ? `स्कोर: ${quizScore}` : `Score: ${quizScore}`} / {DAILY_QUIZ.length}
              </span>
            </div>

            {DAILY_QUIZ.map((item, idx) => {
              const selected = answers[idx];
              const isAnswered = selected !== undefined;
              return (
                <div
                  key={item.qEn}
                  className="pb-5 border-b border-slate-200 dark:border-slate-700 last:border-b-0 last:pb-0"
                >
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Q{idx + 1} · {item.topic}
                  </p>
                  <p className="mt-1 text-sm sm:text-[15px] font-semibold text-slate-900 dark:text-slate-100 leading-snug">
                    {lang === 'hi' ? item.qHi : item.qEn}
                  </p>
                  <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {item.options.map((opt, optIdx) => {
                      const isCorrectOpt = optIdx === item.answerIndex;
                      const isPicked = selected === optIdx;
                      let btnClass =
                        'bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-600 text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700';
                      if (isAnswered) {
                        if (isCorrectOpt) {
                          btnClass =
                            'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-600 text-emerald-900 dark:text-emerald-200 font-semibold';
                        } else if (isPicked) {
                          btnClass =
                            'bg-rose-50 dark:bg-rose-950/50 border-rose-600 text-rose-900 dark:text-rose-200';
                        } else {
                          btnClass =
                            'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400';
                        }
                      }

                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={isAnswered}
                          onClick={() => setAnswers((prev) => ({ ...prev, [idx]: optIdx }))}
                          className={`px-3 py-2 text-left text-sm rounded border transition-colors flex items-center justify-between gap-2 ${
                            isAnswered ? 'cursor-default' : 'cursor-pointer'
                          } ${btnClass}`}
                        >
                          <span>{opt}</span>
                          {isAnswered && isCorrectOpt && (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          )}
                          {isAnswered && isPicked && !isCorrectOpt && (
                            <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Tool 6: Typing Speed Test */}
      {activeTab === 'typing' && (
        <div className="mt-6 max-w-3xl border border-[#ab183d] dark:border-rose-900">
          <div className="bg-[#a80909] text-white px-4 py-2.5 font-bold text-base flex flex-wrap items-center justify-between gap-2">
            <span>
              {lang === 'hi' ? 'टाइपिंग स्पीड चेकर (WPM)' : 'Competitive Typing Speed Checker (WPM)'}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setTypingLang('en');
                  resetTyping();
                }}
                className={`text-xs font-semibold px-2.5 py-1 rounded cursor-pointer ${
                  typingLang === 'en' ? 'bg-white text-[#a80909]' : 'bg-white/15 hover:bg-white/25'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => {
                  setTypingLang('hi');
                  resetTyping();
                }}
                className={`text-xs font-semibold px-2.5 py-1 rounded cursor-pointer ${
                  typingLang === 'hi' ? 'bg-white text-[#a80909]' : 'bg-white/15 hover:bg-white/25'
                }`}
              >
                हिंदी
              </button>
              <button
                type="button"
                onClick={resetTyping}
                className="inline-flex items-center gap-1 text-xs font-semibold bg-white/15 hover:bg-white/25 px-2.5 py-1 rounded cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{lang === 'hi' ? 'रीसेट' : 'Reset'}</span>
              </button>
            </div>
          </div>
          <div className="p-5 space-y-4">
            <div className="grid grid-cols-3 gap-3 text-center p-3 bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700">
              <div>
                <p className="text-xl sm:text-2xl font-extrabold text-[#05055f] dark:text-amber-300 font-mono tabular-nums">
                  {typingStats.wpm}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-300">Speed (WPM)</p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-extrabold text-[#05055f] dark:text-amber-300 font-mono tabular-nums">
                  {typingStats.accuracy}%
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-300">Accuracy</p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-extrabold text-[#05055f] dark:text-amber-300 font-mono tabular-nums">
                  {elapsedSec}s
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-300">Elapsed</p>
              </div>
            </div>

            <div className="p-3.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm sm:text-base leading-relaxed text-slate-800 dark:text-slate-200 select-none font-mono">
              {activeTypingSample}
            </div>

            <textarea
              rows={4}
              value={typed}
              onChange={(e) => handleTypingChange(e.target.value)}
              placeholder={
                lang === 'hi'
                  ? 'गति और सटीकता मापने के लिए ऊपर दिया गया पैराग्राफ टाइप करें...'
                  : 'Start typing the paragraph above to measure your speed and accuracy...'
              }
              className="w-full p-3 text-sm sm:text-base font-mono border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded focus:outline-none focus:border-[#05055f]"
            />
          </div>
        </div>
      )}
    </section>
  );
};
