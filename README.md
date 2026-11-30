# Ütopya Sigorta — Web Platformu

Ütopya Sigorta acentesi için geliştirilmiş modern, sıcak, güven veren ve yüksek performanslı web platformu.

## 🎨 Tasarım Dili ve Yaklaşım
- **Zemin & Renk Paleti:** Krem (`#FAF6EF`), derin koyu metin (`#1B2430`), derin yeşil-turkuaz ana renk (`#0E7C66`), mercan vurgu (`#FF6B4A`), yumuşak yüzeyler (`#FFFFFF` ve `#F1EBDF`).
- **Tipografi:** Başlıklarda `Fraunces` (serif), gövde metinlerinde `Plus Jakarta Sans`.
- **Görsel Dil:** Stok fotoğraf yok; yumuşak organik soyut hatlar, samimi "ailemizin acentesi" hissiyatı, yumuşak köşeler (`rounded-2xl` / `rounded-3xl`) ve hafif sıcak gölgeler.

## 🛠️ Teknik Altyapı
- **Backend:** Node.js + Express 5 (`server/index.js`) — Statik dosya sunumu, SPA yönlendirmesi ve teklif API uç noktaları (`/api/health`, `/api/quote`).
- **Frontend:** React 19 + Vite 8 + Tailwind CSS v4 (`client/`).
- **İkonlar:** Lucide React.
- **Dağıtım (Deployment):** Render / Heroku / Railway uyumlu tek komutla build & start.

---

## 🚀 Kurulum ve Çalıştırma

### Bağımlılıkları Yükleme
```bash
npm install
cd client && npm install && cd ..
```

### Geliştirme Modu (Development)
1. **Express Sunucusu:**
   ```bash
   npm run dev:server
   ```
2. **React / Vite İstemcisi:**
   ```bash
   npm run dev:client
   ```

### Canlı / Üretim Modu (Production)
```bash
npm run build
npm start
```
Sunucu varsayılan olarak `http://localhost:5000` üzerinde çalışmaya başlayacaktır.

---

## ☁️ Render Deploy Ayarları
Render üzerinde **Web Service** olarak oluşturulduğunda şu ayarlar yeterlidir:
- **Build Command:** `npm run build`
- **Start Command:** `npm start`
- **Environment:** `Node`
