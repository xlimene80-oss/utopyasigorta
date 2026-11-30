import express from 'express';
import cors from 'cors';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Leads persistence file setup
const dataDir = path.join(__dirname, 'data');
const leadsFilePath = path.join(dataDir, 'leads.json');

if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

if (!fs.existsSync(leadsFilePath)) {
  const initialLeads = [
    {
      id: 'lead-1',
      referenceNo: 'UTO-849201',
      fullName: 'Ahmet Yılmaz',
      phone: '0532 555 44 33',
      productType: 'kasko',
      source: 'hero_form',
      message: 'Aracım 2022 model Renault Megane, genişletilmiş kasko teklifi rica ediyorum.',
      details: {
        plateNumber: '34 AB 1234',
        documentSerial: 'TR 987654',
      },
      status: 'Yeni',
      adminNote: 'Sistem tarafından örnek olarak eklendi.',
      createdAt: new Date(Date.now() - 3600000 * 2).toISOString(),
    },
    {
      id: 'lead-2',
      referenceNo: 'UTO-391824',
      fullName: 'Zeynep Kaya',
      phone: '0544 333 22 11',
      productType: 'saglik',
      source: 'advisor_widget',
      message: 'Tamamlayıcı sağlıkta Acıbadem veya Florence Nightingale geçerli mi?',
      details: {
        healthType: 'tamamlayici',
        birthYear: '1992',
      },
      status: 'Arandı',
      adminNote: 'Görüşüldü, Anadolu Sigorta ve Allianz teklifleri iletildi.',
      createdAt: new Date(Date.now() - 3600000 * 8).toISOString(),
    },
  ];
  fs.writeFileSync(leadsFilePath, JSON.stringify(initialLeads, null, 2), 'utf-8');
}

function getLeads() {
  try {
    const raw = fs.readFileSync(leadsFilePath, 'utf-8');
    return JSON.parse(raw);
  } catch (err) {
    console.error('leads.json okunamadı, boş dizi dönülüyor:', err);
    return [];
  }
}

function saveLeads(leads) {
  try {
    fs.writeFileSync(leadsFilePath, JSON.stringify(leads, null, 2), 'utf-8');
    return true;
  } catch (err) {
    console.error('leads.json yazılamadı:', err);
    return false;
  }
}

// Health endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    app: 'Ütopya Sigorta Web Servisi',
    leadsCount: getLeads().length,
    timestamp: new Date().toISOString(),
  });
});

// List all leads (for admin panel or metrics)
app.get('/api/leads', (req, res) => {
  const leads = getLeads();
  // Sort newest first
  leads.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  res.json({ success: true, leads });
});

// Create new lead (used by QuickQuoteForm, Advisor Widget, etc.)
app.post('/api/quote', (req, res) => {
  const { productType, fullName, phone, message, source = 'hero_form', details = {} } = req.body;

  if (!fullName || !phone) {
    return res.status(400).json({
      success: false,
      error: 'Lütfen ad soyad ve telefon numaranızı eksiksiz belirtiniz.',
    });
  }

  const referenceNo = `UTO-${Math.floor(100000 + Math.random() * 900000)}`;
  const newLead = {
    id: `lead-${Date.now()}`,
    referenceNo,
    fullName: fullName.trim(),
    phone: phone.trim(),
    productType: productType || 'genel',
    source,
    message: message || '',
    details,
    status: 'Yeni',
    adminNote: '',
    createdAt: new Date().toISOString(),
  };

  const leads = getLeads();
  leads.unshift(newLead);
  saveLeads(leads);

  console.log(`[Yeni Lead Kaydedildi] ${referenceNo} - ${fullName} (${phone}) - Ürün: ${productType}`);

  return res.status(201).json({
    success: true,
    message: 'Talebiniz kaydedildi. Temsilcimiz en kısa sürede sizi arayacaktır.',
    referenceNo,
    lead: newLead,
  });
});

// Update lead status or admin notes (Aşama 4 için de hazır)
app.patch('/api/leads/:id', (req, res) => {
  const { id } = req.params;
  const { status, adminNote } = req.body;

  const leads = getLeads();
  const index = leads.findIndex((l) => l.id === id);

  if (index === -1) {
    return res.status(404).json({ success: false, error: 'Lead bulunamadı.' });
  }

  if (status !== undefined) leads[index].status = status;
  if (adminNote !== undefined) leads[index].adminNote = adminNote;
  leads[index].updatedAt = new Date().toISOString();

  saveLeads(leads);
  res.json({ success: true, lead: leads[index] });
});

// Delete lead
app.delete('/api/leads/:id', (req, res) => {
  const { id } = req.params;
  let leads = getLeads();
  const initialLength = leads.length;
  leads = leads.filter((l) => l.id !== id);

  if (leads.length === initialLength) {
    return res.status(404).json({ success: false, error: 'Lead bulunamadı.' });
  }

  saveLeads(leads);
  res.json({ success: true, message: 'Lead başarıyla silindi.' });
});

// Serve Vite static frontend in production
const clientDistPath = path.join(__dirname, '../client/dist');
app.use(express.static(clientDistPath));

// Fallback to index.html for SPA routing (Express 5 compatible)
app.use((req, res) => {
  res.sendFile(path.join(clientDistPath, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Ütopya Sigorta sunucusu http://localhost:${PORT} üzerinde çalışıyor.`);
});
