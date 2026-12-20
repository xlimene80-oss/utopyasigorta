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
