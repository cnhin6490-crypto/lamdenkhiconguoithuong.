import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

const DATA_DIR = path.join(__dirname, 'data');
const ANALYTICS_FILE = path.join(DATA_DIR, 'analytics.json');

function getVietnamDateKey() {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Ho_Chi_Minh',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).format(new Date());
}

function getVietnamTimeLabel() {
  return new Intl.DateTimeFormat('vi-VN', {
    timeZone: 'Asia/Ho_Chi_Minh',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  }).format(new Date());
}

function createEmptyDayStore(date) {
  return {
    date,
    visitors: [],
    totalEvents: 0,
    counts: {
      visits: 0,
      studyOpens: 0,
      examStarts: 0,
      examSubmits: 0,
      wrongReviews: 0,
      giftOpens: 0,
      searchUses: 0,
      lessonOpens: {}
    },
    recent: []
  };
}

function loadAnalyticsStore() {
  const today = getVietnamDateKey();
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    if (fs.existsSync(ANALYTICS_FILE)) {
      const parsed = JSON.parse(fs.readFileSync(ANALYTICS_FILE, 'utf8'));
      if (parsed && parsed.date === today && parsed.counts) {
        return {
          ...createEmptyDayStore(today),
          ...parsed,
          counts: {
            ...createEmptyDayStore(today).counts,
            ...(parsed.counts || {}),
            lessonOpens: parsed.counts?.lessonOpens || {}
          },
          visitors: Array.isArray(parsed.visitors) ? parsed.visitors : [],
          recent: Array.isArray(parsed.recent) ? parsed.recent : []
        };
      }
    }
  } catch {
    // Fallback to clean day store
  }
  return createEmptyDayStore(today);
}

let analyticsStore = loadAnalyticsStore();
let saveTimer = null;

function ensureTodayStore() {
  const today = getVietnamDateKey();
  if (analyticsStore.date !== today) {
    analyticsStore = createEmptyDayStore(today);
    scheduleSave();
  }
  return analyticsStore;
}

function scheduleSave() {
  if (saveTimer) return;
  saveTimer = setTimeout(async () => {
    saveTimer = null;
    try {
      await fs.promises.mkdir(DATA_DIR, { recursive: true });
      await fs.promises.writeFile(ANALYTICS_FILE, JSON.stringify(analyticsStore), 'utf8');
    } catch {
      // Ignore write failures
    }
  }, 400);
}

app.use(express.json({ limit: '16kb' }));
app.use('/vendor/gsap', express.static(path.join(__dirname, 'node_modules/gsap/dist'), { maxAge: '1d' }));
app.use('/vendor/lenis', express.static(path.join(__dirname, 'node_modules/lenis/dist'), { maxAge: '1d' }));
app.use('/src/fx', express.static(path.join(__dirname, 'src/fx'), { maxAge: '1d' }));

app.get('/api/analytics/today', (_req, res) => {
  const store = ensureTodayStore();
  res.json({
    date: store.date,
    uniqueVisitors: store.visitors.length,
    totalEvents: store.totalEvents,
    counts: store.counts,
    recent: store.recent.slice(0, 25)
  });
});

app.post('/api/analytics/event', (req, res) => {
  const store = ensureTodayStore();
  const body = req.body && typeof req.body === 'object' ? req.body : {};
  const sessionId = String(body.sessionId || '').trim().slice(0, 64);
  const action = String(body.action || '').trim().slice(0, 40);
  const detail = String(body.detail || '').trim().slice(0, 64);
  const label = String(body.label || '').trim().slice(0, 110);

  if (!action) {
    return res.status(400).json({ ok: false, error: 'Missing action' });
  }

  let isNewVisitor = false;
  if (sessionId && !store.visitors.includes(sessionId)) {
    if (store.visitors.length < 5000) store.visitors.push(sessionId);
    isNewVisitor = true;
  }

  store.totalEvents += 1;
  if (action === 'visit') {
    if (isNewVisitor || store.counts.visits === 0) store.counts.visits += 1;
  } else if (action === 'study_open') {
    store.counts.studyOpens += 1;
    if (detail) {
      store.counts.lessonOpens[detail] = (store.counts.lessonOpens[detail] || 0) + 1;
    }
  } else if (action === 'exam_start') {
    store.counts.examStarts += 1;
  } else if (action === 'exam_submit') {
    store.counts.examSubmits += 1;
  } else if (action === 'wrong_review') {
    store.counts.wrongReviews += 1;
  } else if (action === 'gift_open') {
    store.counts.giftOpens += 1;
  } else if (action === 'search_use') {
    store.counts.searchUses += 1;
  }

  const shouldAppendFeed = action !== 'visit' || isNewVisitor;
  if (shouldAppendFeed && label) {
    store.recent.unshift({
      ts: Date.now(),
      time: getVietnamTimeLabel(),
      action,
      label
    });
    if (store.recent.length > 30) store.recent.length = 30;
  }

  scheduleSave();
  return res.json({
    ok: true,
    uniqueVisitors: store.visitors.length,
    totalEvents: store.totalEvents
  });
});

app.use(express.static(__dirname, { index: 'index.html' }));

app.get('/', (_req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`Server running at http://${HOST}:${PORT}`);
});
