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

// Render ve ters vekil sunucular (reverse proxy) arkasında doğru IP tespiti
app.set('trust proxy', 1);

app.use(cors());
app.use(express.json());

// API health endpoint
app.get('/api/health', async (req, res) => {
  try {
    const leads = await getAllLeads();
    res.json({
      status: 'ok',
      app: 'Ütopya Sigorta Web Servisi',
      database: process.env.DATABASE_URL ? 'PostgreSQL' : 'SQLite (Local)',
      leadsCount: leads.length,
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    res.status(500).json({ status: 'error', message: err.message });
  }
});

// Admin Login endpoint (Rate Limited)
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

// Create new lead endpoint (Public, Rate Limited & Validated)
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
      `[Yeni Lead] ${newLead.referenceNo} - ${newLead.fullName} (${newLead.phone}) - Ürün: ${newLead.productType}`
    );

    return res.status(201).json({
      success: true,
      message: 'Talebiniz başarıyla alındı. Temsilcimiz en kısa sürede sizi arayacaktır.',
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

// Protected: Get all leads (Requires Bearer token)
app.get('/api/leads', requireAuth, async (req, res) => {
  try {
    const leads = await getAllLeads();
    res.json({ success: true, leads });
  } catch (err) {
    console.error('Leads listelenemedi:', err);
    res.status(500).json({ success: false, error: 'Kayıtlar listelenemedi.' });
  }
});

// Protected: Update lead status or notes (Requires Bearer token)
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

// Protected: Delete lead (Requires Bearer token)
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

// Serve Service Worker with no-cache so updates are immediately picked up
app.get('/sw.js', (req, res) => {
  res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
  res.setHeader('Service-Worker-Allowed', '/');
  res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
  res.sendFile(path.join(clientDistPath, 'sw.js'));
});

// Serve web app manifest with correct MIME type
app.get('/manifest.webmanifest', (req, res) => {
  res.setHeader('Cache-Control', 'public, max-age=3600');
  res.setHeader('Content-Type', 'application/manifest+json; charset=utf-8');
  res.sendFile(path.join(clientDistPath, 'manifest.webmanifest'));
});

// Immutable caching for hashed Vite assets, short/no-cache for index.html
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

// Fallback to index.html for SPA routing (Express 5 compatible)
app.use((req, res) => {
  res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
  res.sendFile(path.join(clientDistPath, 'index.html'));
});

// Server control helpers
let serverInstance = null;

export async function startServer(port = PORT) {
  await initDb();
  return new Promise((resolve) => {
    serverInstance = app.listen(port, () => {
      console.log(`Ütopya Sigorta sunucusu http://localhost:${port} üzerinde çalışıyor.`);
      resolve(serverInstance);
    });
  });
}

export async function stopServer() {
  if (serverInstance) {
    await new Promise((resolve) => serverInstance.close(resolve));
    serverInstance = null;
  }
  await closeDb();
}

// Auto-start when executed directly
if (process.argv[1] && process.argv[1].endsWith('index.js')) {
  startServer().catch((err) => {
    console.error('Sunucu başlatılırken kritik hata:', err);
    process.exit(1);
  });
}

export default app;
