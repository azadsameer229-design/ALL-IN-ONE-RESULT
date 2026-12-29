import dotenv from 'dotenv';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

const ALLOWED_FEED_HOST = 'sarkariresult.com.cm';
const WP_POSTS_URL = `https://${ALLOWED_FEED_HOST}/wp-json/wp/v2/posts?per_page=30&_fields=id,slug,date,link,title,excerpt`;
const RSS_FEED_URL = `https://${ALLOWED_FEED_HOST}/feed/`;
const CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutes
const FORCE_COOLDOWN_MS = 15 * 1000; // 15 seconds

type CategoryKey =
  | 'results'
  | 'admit-cards'
  | 'latest-jobs'
  | 'answer-key'
  | 'documents'
  | 'admission'
  | 'iti-jobs'
  | 'outsourcing-jobs'
  | 'syllabus';

interface FeedUpdateItem {
  id: string;
  title: string;
  category: CategoryKey;
  postDate: string;
  sourceUrl: string;
  summary: string;
  isLive: true;
}

interface CacheState {
  items: FeedUpdateItem[];
  lastChecked: string;
  lastFetchedMs: number;
  live: boolean;
  source: 'wp-api' | 'rss' | 'none';
}

let cache: CacheState = {
  items: [],
  lastChecked: '',
  lastFetchedMs: 0,
  live: false,
  source: 'none',
};

function decodeEntities(input: string): string {
  return input
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&#8211;|&ndash;/g, '–')
    .replace(/&#8212;|&mdash;/g, '—')
    .replace(/&#8216;|&#8217;|&rsquo;|&lsquo;/g, "'")
    .replace(/&#8220;|&#8221;|&rdquo;|&ldquo;/g, '"')
    .replace(/&#038;|&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/&#(\d+);/g, (_, code) => {
      const n = Number(code);
      return Number.isFinite(n) ? String.fromCharCode(n) : '';
    });
}

function stripHtml(input: string): string {
  return decodeEntities(input)
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function sanitizeHttpUrl(raw: string): string | null {
  try {
    const parsed = new URL(raw.trim());
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return null;
    if (parsed.hostname !== ALLOWED_FEED_HOST && !parsed.hostname.endsWith(`.${ALLOWED_FEED_HOST}`)) {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

function formatDateLabel(dateStr: string): string {
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return 'Latest';
  return d.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function categorizeTitle(title: string): CategoryKey {
  const t = title.toLowerCase();
  if (t.includes('answer key')) return 'answer-key';
  if (t.includes('admit card') || t.includes('exam city') || t.includes('exam date') || t.includes('pmt schedule') || t.includes('application status') || t.includes('interview schedule')) {
    return 'admit-cards';
  }
  if (t.includes('result') || t.includes('score card') || t.includes('merit list') || t.includes('paper-ii marks')) {
    return 'results';
  }
  if (t.includes('syllabus')) return 'syllabus';
  if (t.includes('ecce educator') || t.includes('bus conductor') || t.includes('sewayojan')) {
    return 'outsourcing-jobs';
  }
  if (t.includes('apprentice') || t.includes('iti') || t.includes('motor mechanic') || t.includes('anganwadi')) {
    return 'iti-jobs';
  }
  if (
    t.includes('admission') ||
    t.includes('counselling') ||
    t.includes('counseling') ||
    t.includes('deled') ||
    t.includes('jeecup') ||
    t.includes('cmat') ||
    t.includes('cuet') ||
    t.includes('jee main') ||
    t.includes('kvs class') ||
    t.includes('up rte') ||
    t.includes('aissee')
  ) {
    return 'admission';
  }
  if (
    t.includes('aadhar') ||
    t.includes('pan card') ||
    t.includes('voter id') ||
    t.includes('scholarship') ||
    t.includes('certificate') ||
    t.includes('dakhil kharij') ||
    t.includes('otr registration') ||
    t.includes('ccc')
  ) {
    return 'documents';
  }
  return 'latest-jobs';
}

function slugFromUrl(urlStr: string, fallbackId: string): string {
  try {
    const parsed = new URL(urlStr);
    const cleaned = parsed.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
    if (/^[a-z0-9-]+$/.test(cleaned)) return cleaned;
  } catch {
    // ignore
  }
  return fallbackId.toLowerCase().replace(/[^a-z0-9-]+/g, '-');
}

async function fetchFromWpApi(): Promise<FeedUpdateItem[]> {
  const res = await fetch(WP_POSTS_URL, {
    headers: { Accept: 'application/json', 'User-Agent': 'AllInOneResult/1.0' },
    signal: AbortSignal.timeout(7000),
  });
  if (!res.ok) throw new Error(`WP API status ${res.status}`);
  const data = await res.json();
  if (!Array.isArray(data)) throw new Error('WP API payload is not an array');

  const items: FeedUpdateItem[] = [];
  for (const post of data) {
    const safeUrl = sanitizeHttpUrl(String(post?.link || ''));
    const cleanTitle = stripHtml(String(post?.title?.rendered || ''));
    if (!safeUrl || !cleanTitle) continue;
    const slug = slugFromUrl(safeUrl, String(post?.slug || post?.id || cleanTitle));
    items.push({
      id: slug,
      title: cleanTitle,
      category: categorizeTitle(cleanTitle),
      postDate: formatDateLabel(String(post?.date || '')),
      sourceUrl: safeUrl,
      summary: stripHtml(String(post?.excerpt?.rendered || '')).slice(0, 260),
      isLive: true,
    });
  }
  return items;
}

async function fetchFromRss(): Promise<FeedUpdateItem[]> {
  const res = await fetch(RSS_FEED_URL, {
    headers: { Accept: 'application/rss+xml, application/xml, text/xml', 'User-Agent': 'AllInOneResult/1.0' },
    signal: AbortSignal.timeout(7000),
  });
  if (!res.ok) throw new Error(`RSS status ${res.status}`);
  const xml = await res.text();
  const blocks = xml.match(/<item[\s\S]*?<\/item>/gi) || [];

  const items: FeedUpdateItem[] = [];
  for (const block of blocks.slice(0, 30)) {
    const rawTitle = (block.match(/<title>([\s\S]*?)<\/title>/i) || [])[1] || '';
    const rawLink = (block.match(/<link>([\s\S]*?)<\/link>/i) || [])[1] || '';
    const rawDate = (block.match(/<pubDate>([\s\S]*?)<\/pubDate>/i) || [])[1] || '';
    const rawDesc = (block.match(/<description>([\s\S]*?)<\/description>/i) || [])[1] || '';

    const safeUrl = sanitizeHttpUrl(decodeEntities(rawLink));
    const cleanTitle = stripHtml(rawTitle);
    if (!safeUrl || !cleanTitle) continue;

    items.push({
      id: slugFromUrl(safeUrl, cleanTitle),
      title: cleanTitle,
      category: categorizeTitle(cleanTitle),
      postDate: formatDateLabel(rawDate),
      sourceUrl: safeUrl,
      summary: stripHtml(rawDesc).slice(0, 260),
      isLive: true,
    });
  }
  return items;
}

async function refreshCache(force: boolean): Promise<CacheState> {
  const now = Date.now();
  const age = now - cache.lastFetchedMs;
  if (!force && cache.lastFetchedMs > 0 && age < CACHE_TTL_MS) {
    return cache;
  }
  if (force && cache.lastFetchedMs > 0 && age < FORCE_COOLDOWN_MS) {
    return cache;
  }

  let items: FeedUpdateItem[] = [];
  let source: CacheState['source'] = 'none';

  try {
    items = await fetchFromWpApi();
    if (items.length > 0) source = 'wp-api';
  } catch {
    // Fallback to RSS feed
  }

  if (items.length === 0) {
    try {
      items = await fetchFromRss();
      if (items.length > 0) source = 'rss';
    } catch {
      // Both remote feeds unreachable right now
    }
  }

  if (items.length > 0) {
    cache = {
      items,
      lastChecked: new Date().toISOString(),
      lastFetchedMs: now,
      live: true,
      source,
    };
  } else {
    cache = {
      ...cache,
      lastChecked: new Date().toISOString(),
      lastFetchedMs: now,
      live: false,
      source: cache.items.length > 0 ? cache.source : 'none',
    };
  }

  return cache;
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');

  app.get('/api/updates', async (req, res) => {
    const force = req.query.force === '1';
    const data = await refreshCache(force);
    res.setHeader('Cache-Control', 'no-store');
    res.json({
      live: data.live,
      source: data.source,
      lastChecked: data.lastChecked,
      count: data.items.length,
      items: data.items,
    });
  });

  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'API route not found' });
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distDir)) {
      app.use(
        express.static(distDir, {
          setHeaders: (res, filePath) => {
            if (
              filePath.endsWith('sw.js') ||
              filePath.endsWith('manifest.webmanifest') ||
              filePath.endsWith('registerSW.js') ||
              filePath.endsWith('index.html')
            ) {
              res.setHeader('Cache-Control', 'no-cache');
            }
          },
        }),
      );
      app.get('*', (_req, res) => {
        res.setHeader('Cache-Control', 'no-cache');
        res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`ALL IN ONE RESULT server listening on port ${PORT}`);
  });
}

startServer();
