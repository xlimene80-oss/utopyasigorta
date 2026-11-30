import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// API health endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    app: 'Ütopya Sigorta Web Servisi',
    timestamp: new Date().toISOString()
  });
});

// Mock quote submission endpoint
app.post('/api/quote', (req, res) => {
  const { productType, fullName, phone, details } = req.body;

  if (!fullName || !phone) {
    return res.status(400).json({ error: 'Lütfen ad soyad ve telefon numaranızı giriniz.' });
  }

  console.log(`[Teklif Talebi Alındı] Ürün: ${productType}, İsim: ${fullName}, Tel: ${phone}`, details);

  return res.status(200).json({
    success: true,
    message: 'Teklif talebiniz başarıyla alındı. Temsilcimiz en kısa sürede sizi arayacaktır.',
    referenceNo: `UTO-${Math.floor(100000 + Math.random() * 900000)}`
  });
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
