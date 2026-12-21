import express from 'express';
import cors from 'cors';
import path from 'path';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';

dotenv.config();

import {
  initDb,
  getAllLeads,
  createLead,
  updateLead,
  deleteLead,
  getSiteSettings,
  saveSiteSettings,
  closeDb,
} from './db.js';

import {
  loginRateLimiter,
  leadCreationLimiter,
  authenticateAdmin,
  requireAuth,
  validateLeadInput,
} from './auth.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;
const APP_URL = process.env.APP_URL || 'https://www.vssigorta.com.tr';

app.set('trust proxy', 1);

const allowedOrigins = new Set([
  'https://www.vssigorta.com.tr',
  'https://vssigorta.com.tr',
  APP_URL.replace(/\/$/, ''),
  'http://localhost:5173',
  'http://localhost:5000',
  'http://127.0.0.1:5173',
  'http://127.0.0.1:5000',
  ...(process.env.CORS_ORIGIN
    ? process.env.CORS_ORIGIN.split(',').map((o) => o.trim().replace(/\/$/, ''))
    : []),
]);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin) return callback(null, true);
      const cleanOrigin = origin.replace(/\/$/, '');
      if (allowedOrigins.has(cleanOrigin)) {
        return callback(null, true);
      }
      return callback(null, false);
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

app.use(express.json({ limit: '8mb' }));

// API health endpoint
app.get('/api/health', async (req, res) => {
  try {
    const leads = await getAllLeads();
    res.json({
      status: 'ok',
      app: 'Volkan Özkanlı Sigorta Aracılık Hizmetleri - AgeSA Yetkili Acentesi',
      url: APP_URL,
      database: process.env.DATABASE_URL ? 'PostgreSQL' : 'SQLite (Local)',
      leadsCount: leads.length,
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    res.status(500).json({ status: 'error', message: err.message });
  }
});

// AgeSA Official Campaigns Cache (6 hours)
const AGESA_CACHE_TTL_MS = 6 * 60 * 60 * 1000;
let agesaCampaignsCache = {
  data: null,
  source: null,
  fetchedAt: 0,
};

const AGESA_FALLBACK_CAMPAIGNS = [
  {
    id: 'agesa-fallback-1',
    tag: 'BES Kampanyası',
    title: 'BES Planınıza Toplu Ödeme Yapın, Hediye Kazanma Şansını Yakalayın!',
    description:
      'Mevcut veya yeni AgeSA Bireysel Emeklilik (BES) sözleşmenize toplu ek katkı payı ödemesi yaparak %20 devlet katkınızı artırın ve güncel kampanya ayrıcalıklarından yararlanın.',
    image: '/images/photos/bes.jpg',
    url: 'https://www.agesa.com.tr/kampanyalar',
    badge: 'Güncel Fırsat',
    color: '#FF5A36',
    productTab: 'bes',
  },
  {
    id: 'agesa-fallback-2',
    tag: '18 Yaş Altı BES',
    title: '18 Yaş Altı Çocuklarınız BES ile Güvence Altında!',
    description:
      'Çocuğunuzun eğitim ve gelecek hedefleri için bugünden %20 devlet katkılı AgeSA Çocuk BES hesabı başlatın, uzman fon yönetimiyle birikimini güvenle büyütün.',
    image: '/images/photos/cocuk-bes.jpg',
    url: 'https://www.agesa.com.tr/kampanyalar',
    badge: 'Geleceğe Yatırım',
    color: '#00A8B5',
    productTab: 'cocuk_bes',
  },
  {
    id: 'agesa-fallback-3',
    tag: 'Vergi Avantajı',
    title: 'Hayata Yatırım Sigortası ile Vergi Avantajı ve Güvence',
    description:
      'Hem kendinizin hem de sevdiklerinizin yaşam standardını koruma altına alın, ödediğiniz primlerde gelir vergisi matrah indirimi avantajından faydalanın.',
    image: '/images/photos/hayat.jpg',
    url: 'https://www.agesa.com.tr/kampanyalar',
    badge: 'Hayat Güvencesi',
    color: '#0B1F41',
    productTab: 'hayat',
  },
  {
    id: 'agesa-fallback-4',
    tag: 'Sağlık Çözümleri',
    title: 'Tamamlayıcı Sağlık Sigortası ile Özel Hastanelerde Fark Ücreti Ödemeyin',
    description:
      'SGK güvencenizi AgeSA Tamamlayıcı Sağlık Sigortası (TSS) ile tamamlayın; geniş anlaşmalı özel hastane ağında muayene ve tedavilerde fark ücreti ödemeden hizmet alın.',
    image: '/images/photos/saglik.jpg',
    url: 'https://www.agesa.com.tr/kampanyalar',
    badge: 'Sağlık Avantajı',
    color: '#008C97',
    productTab: 'saglik',
  },
];

function stripHtmlTags(html = '') {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/\s+/g, ' ')
    .trim();
}

function resolveAgesaUrl(rawUrl, fallback = 'https://www.agesa.com.tr/kampanyalar') {
  if (!rawUrl || typeof rawUrl !== 'string') return fallback;
  const trimmed = rawUrl.trim();
  if (!trimmed || trimmed.startsWith('data:') || trimmed.startsWith('javascript:')) return fallback;
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) return trimmed;
  if (trimmed.startsWith('//')) return `https:${trimmed}`;
  if (trimmed.startsWith('/')) return `https://www.agesa.com.tr${trimmed}`;
  return `https://www.agesa.com.tr/${trimmed}`;
}

function inferProductTab(text = '') {
  const lower = text.toLowerCase();
  if (lower.includes('çocuk') || lower.includes('18 yaş') || lower.includes('eğitim')) {
    return 'cocuk_bes';
  }
  if (lower.includes('sağlık') || lower.includes('tss') || lower.includes('hastane')) {
    return 'saglik';
  }
  if (lower.includes('hayat') || lower.includes('vergi') || lower.includes('prim iadeli')) {
    return 'hayat';
  }
  if (lower.includes('kaza')) {
    return 'ferdi_kaza';
  }
  if (lower.includes('kurumsal') || lower.includes('grup')) {
    return 'kurumsal';
  }
  return 'bes';
}

function getFallbackImageForTab(tab) {
  const map = {
    bes: '/images/photos/bes.jpg',
    cocuk_bes: '/images/photos/cocuk-bes.jpg',
    hayat: '/images/photos/hayat.jpg',
    saglik: '/images/photos/saglik.jpg',
    ferdi_kaza: '/images/photos/ferdi-kaza.jpg',
    kurumsal: '/images/photos/kurumsal.jpg',
  };
  return map[tab] || '/images/photos/bes.jpg';
}

function parseAgesaCampaignsFromHtml(html) {
  if (!html || typeof html !== 'string') return [];

  const results = [];
  const seenTitles = new Set();
  const colors = ['#FF5A36', '#00A8B5', '#0B1F41', '#008C97'];

  // Try extracting structured campaign cards from <a ...>...</a> blocks referencing /kampanyalar/
  const cardRegex = /<a\b[^>]*href=["']([^"']*kampanya[^"']*)["'][^>]*>([\s\S]*?)<\/a>/gi;
  let match;
  while ((match = cardRegex.exec(html)) !== null && results.length < 6) {
    const href = match[1];
    const inner = match[2];

    const headingMatch = inner.match(/<h[2-5][^>]*>([\s\S]*?)<\/h[2-5]>/i);
    const title = headingMatch ? stripHtmlTags(headingMatch[1]) : stripHtmlTags(inner);

    if (!title || title.length < 16 || title.length > 160) continue;
    const lowerTitle = title.toLowerCase();
    if (
      lowerTitle === 'kampanyalar' ||
      lowerTitle.includes('tüm kampanyalar') ||
      lowerTitle.includes('detaylı bilgi') ||
      lowerTitle.includes('hemen incele')
    ) {
      continue;
    }

    const normalizedKey = lowerTitle.slice(0, 40);
    if (seenTitles.has(normalizedKey)) continue;
    seenTitles.add(normalizedKey);

    const pMatch = inner.match(/<p[^>]*>([\s\S]*?)<\/p>/i);
    const description = pMatch
      ? stripHtmlTags(pMatch[1]).slice(0, 220)
      : 'AgeSA resmi web sitesinde yayınlanan güncel kampanya ve avantaj detaylarını inceleyin.';

    const imgMatch = inner.match(/<img[^>]+(?:data-src|src)=["']([^"']+)["']/i);
    const productTab = inferProductTab(`${title} ${description}`);
    const image = imgMatch ? resolveAgesaUrl(imgMatch[1], getFallbackImageForTab(productTab)) : getFallbackImageForTab(productTab);

    results.push({
      id: `agesa-live-${results.length + 1}`,
      tag: 'AgeSA Resmi Kampanya',
      title,
      description,
      image,
      url: resolveAgesaUrl(href),
      badge: 'Güncel Fırsat',
      color: colors[results.length % colors.length],
      productTab,
    });
  }

  return results;
}

async function fetchAgesaCampaignsLive() {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);

  try {
    const response = await fetch('https://www.agesa.com.tr/kampanyalar', {
      method: 'GET',
      signal: controller.signal,
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
        Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'tr-TR,tr;q=0.9,en;q=0.8',
      },
    });

    if (!response.ok) {
      throw new Error(`AgeSA HTTP ${response.status}`);
    }

    const html = await response.text();
    const parsed = parseAgesaCampaignsFromHtml(html);

    if (parsed.length >= 2) {
      return { campaigns: parsed.slice(0, 4), source: 'agesa.com.tr' };
    }

    throw new Error('AgeSA sayfasından yeterli kampanya başlığı ayrıştırılamadı.');
  } finally {
    clearTimeout(timeout);
  }
}

// Public: Get current AgeSA campaigns (6-hour in-memory cache + safe fallback)
app.get('/api/agesa-campaigns', async (req, res) => {
  const now = Date.now();
  const forceRefresh = req.query.refresh === '1';

  if (
    !forceRefresh &&
    agesaCampaignsCache.data &&
    now - agesaCampaignsCache.fetchedAt < AGESA_CACHE_TTL_MS
  ) {
    return res.json({
      success: true,
      source: agesaCampaignsCache.source,
      cached: true,
      updatedAt: new Date(agesaCampaignsCache.fetchedAt).toISOString(),
      campaigns: agesaCampaignsCache.data,
    });
  }

  try {
    const liveResult = await fetchAgesaCampaignsLive();
    agesaCampaignsCache = {
      data: liveResult.campaigns,
      source: liveResult.source,
      fetchedAt: now,
    };

    return res.json({
      success: true,
      source: liveResult.source,
      cached: false,
      updatedAt: new Date(now).toISOString(),
      campaigns: liveResult.campaigns,
    });
  } catch (err) {
    console.warn('[AgeSA Campaigns] Fallback veri kullanılıyor:', err.message);
    agesaCampaignsCache = {
      data: AGESA_FALLBACK_CAMPAIGNS,
      source: 'fallback',
      fetchedAt: now,
    };

    return res.json({
      success: true,
      source: 'fallback',
      cached: false,
      updatedAt: new Date(now).toISOString(),
      campaigns: AGESA_FALLBACK_CAMPAIGNS,
    });
  }
});

// Public: Get dynamic corporate & legal settings
app.get('/api/settings', async (req, res) => {
  try {
    res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
    const settings = await getSiteSettings();
    res.json({ success: true, settings });
  } catch (err) {
    console.error('Ayarlar okunamadı:', err);
    res.status(500).json({ success: false, error: 'Kurumsal ayarlar yüklenemedi.' });
  }
});

// Protected: Update corporate & legal settings
app.put('/api/settings', requireAuth, async (req, res) => {
  try {
    const updated = await saveSiteSettings(req.body);
    res.json({
      success: true,
      message: 'Kurumsal ve yasal ayarlar veritabanına kaydedildi.',
      settings: updated,
    });
  } catch (err) {
    console.error('Ayarlar kaydedilemedi:', err);
    res.status(500).json({ success: false, error: 'Ayarlar kaydedilemedi.' });
  }
});

// Admin Login endpoint
app.post('/api/auth/login', loginRateLimiter, (req, res) => {
  const { password } = req.body;
  const result = authenticateAdmin(password);

  if (!result.success) {
    return res.status(401).json(result);
  }

  return res.json({
    success: true,
    token: result.token,
    expiresIn: result.expiresIn,
    message: 'Giriş başarılı.',
  });
});

// Admin Token Verify endpoint
app.get('/api/auth/verify', requireAuth, (req, res) => {
  return res.json({ success: true, valid: true, user: req.user });
});

// Create new lead endpoint
app.post('/api/quote', leadCreationLimiter, async (req, res) => {
  const validation = validateLeadInput(req.body);

  if (!validation.isValid) {
    return res.status(400).json({
      success: false,
      error: validation.errors.join(' '),
    });
  }

  try {
    const newLead = await createLead(validation.sanitized);
    console.log(
      `[Yeni Lead] ${newLead.referenceNo} - ${newLead.fullName} (${newLead.phone}) - Ürün: ${newLead.productType} - KVKK Onay: ${newLead.consentTimestamp}`
    );

    return res.status(201).json({
      success: true,
      message: 'Talebiniz başarıyla alındı. Danışmanımız en kısa sürede sizinle iletişime geçecektir.',
      referenceNo: newLead.referenceNo,
      lead: newLead,
    });
  } catch (err) {
    console.error('Lead oluşturulamadı:', err);
    return res.status(500).json({
      success: false,
      error: 'Talep kaydedilirken bir hata oluştu. Lütfen tekrar deneyiniz.',
    });
  }
});

// Protected: Get all leads
app.get('/api/leads', requireAuth, async (req, res) => {
  try {
    const leads = await getAllLeads();
    res.json({ success: true, leads });
  } catch (err) {
    console.error('Leads listelenemedi:', err);
    res.status(500).json({ success: false, error: 'Kayıtlar listelenemedi.' });
  }
});

// Protected: Update lead status or notes
app.patch('/api/leads/:id', requireAuth, async (req, res) => {
  const { id } = req.params;
  const { status, adminNote } = req.body;

  try {
    const updated = await updateLead(id, { status, adminNote });
    if (!updated) {
      return res.status(404).json({ success: false, error: 'Lead bulunamadı.' });
    }
    res.json({ success: true, lead: updated });
  } catch (err) {
    console.error('Lead güncellenemedi:', err);
    res.status(500).json({ success: false, error: 'Kayıt güncellenemedi.' });
  }
});

// Protected: Delete lead
app.delete('/api/leads/:id', requireAuth, async (req, res) => {
  const { id } = req.params;

  try {
    const deleted = await deleteLead(id);
    if (!deleted) {
      return res.status(404).json({ success: false, error: 'Lead bulunamadı.' });
    }
    res.json({ success: true, message: 'Kayıt başarıyla silindi.' });
  } catch (err) {
    console.error('Lead silinemedi:', err);
    res.status(500).json({ success: false, error: 'Kayıt silinemedi.' });
  }
});

// Serve Vite static frontend in production
const clientDistPath = path.join(__dirname, '../client/dist');

app.get('/sw.js', (req, res) => {
  res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
  res.setHeader('Service-Worker-Allowed', '/');
  res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
  res.sendFile(path.join(clientDistPath, 'sw.js'));
});

app.get(['/manifest.json', '/manifest.webmanifest'], (req, res) => {
  res.setHeader('Cache-Control', 'public, max-age=3600');
  res.setHeader('Content-Type', 'application/manifest+json; charset=utf-8');
  res.sendFile(path.join(clientDistPath, 'manifest.json'));
});

app.use(
  '/assets',
  express.static(path.join(clientDistPath, 'assets'), {
    maxAge: '1y',
    immutable: true,
  })
);

app.use(
  express.static(clientDistPath, {
    setHeaders: (res, filePath) => {
      if (filePath.endsWith('index.html') || filePath.endsWith('offline.html')) {
        res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
      }
    },
  })
);

app.use((req, res) => {
  res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
  res.sendFile(path.join(clientDistPath, 'index.html'));
});

let serverInstance = null;
let dbInitPromise = null;

export async function startServer(port = PORT) {
  // Start HTTP server IMMEDIATELY - don't wait for DB
  console.log('[START] Starting HTTP server on port', port, '...');
  serverInstance = app.listen(port, '0.0.0.0', () => {
    console.log(
      `[START] ✅ Volkan Özkanlı Sigorta sunucusu http://localhost:${port} üzerinde çalışıyor (${APP_URL}).`
    );
  });

  // Initialize database in background (non-blocking)
  console.log('[START] Initializing database in background...');
  dbInitPromise = initDb()
    .then(() => {
      console.log('[START] ✅ Database initialization completed successfully');
    })
    .catch((err) => {
      console.error('[START] ❌ Database initialization failed:', err.message);
      console.error('[START] Stack:', err.stack);
      // Don't exit - server stays up for health checks
    });

  return serverInstance;
}

export async function stopServer() {
  if (serverInstance) {
    await new Promise((resolve) => serverInstance.close(resolve));
    serverInstance = null;
  }
  await closeDb();
}

if (process.argv[1] && process.argv[1].endsWith('index.js')) {
  startServer().catch((err) => {
    console.error('Sunucu başlatılırken kritik hata:', err);
    process.exit(1);
  });
}

export default app;
