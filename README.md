# Ütopya Sigorta — Canlıya Hazır Web Platformu

Ütopya Sigorta acentesi için geliştirilmiş modern, sıcak, güven veren ve yüksek performanslı web platformu.

---

## 🎨 Tasarım Kimliği & Kurallar
- **Renkler:** Krem zemin (`#FAF6EF`), derin koyu metin (`#1B2430`), derin yeşil-turkuaz ana renk (`#0E7C66`), mercan vurgu (`#FF6B4A`), yumuşak yüzeyler (`#FFFFFF` ve `#F1EBDF`).
- **Tipografi:** Başlıklarda `Fraunces` (serif), gövde metinlerinde `Plus Jakarta Sans`.
- **13 Sigorta'dan Fark:** Koyu lacivert zemin, sarı/turuncu gradient, stok aile fotoğraflı hero, cam efektli kart ızgarası ve sağ alttaki yapay zeka robotu **kesinlikle kullanılmamıştır**.

---

## ⚙️ Merkezi Firma Yapılandırması (`client/src/config/site.js`)

Tüm firma bilgileri (telefon, WhatsApp, e-posta, adres, SEDDK levha numarası, çalışma saatleri, anlaşmalı şirketler ve müşteri yorumları) tek bir merkezi dosyada toplanmıştır:
📁 `client/src/config/site.js`

> ⚠️ **KRİTİK KURAL:** Değeri boş (`""` veya `null` veya `[]`) bırakılan hiçbir alan (levha no, müşteri puanı, yorumlar vb.) sitede **kesinlikle gösterilmez**. Gerçek bilgiler acenteden geldikçe ilgili `TODO` alanları doldurulur.

---

## 🔒 Güvenlik, Kimlik Doğrulama ve API
- **Yönetici Paneli Koruması:** `/api/leads` (GET, PATCH, DELETE) uç noktaları `Bearer <JWT>` token korumalıdır.
- **Şifre Yönetimi:** `process.env.ADMIN_PASSWORD` ortam değişkeninden okunur; kod içine yazılmaz.
- **Brute-Force Koruması:** Giriş denemelerine karşı `loginRateLimiter` (15 dakikada en fazla 5 deneme).
- **Public Lead Formu:** `/api/quote` ucu rate limit ve ad/soyad/telefon formatı doğrulaması içerir.

---

## 🗄️ Veritabanı ve Kalıcı Saklama
Render üzerinde dosya sistemi geçici (ephemeral) olduğu için çift katmanlı veritabanı altyapısı kurulmuştur:
1. **Canlı Ortam (Render / Production):** `DATABASE_URL` ortam değişkeni tanımlandığında doğrudan **PostgreSQL** (`pg`) havuzuna bağlanır ve `leads` tablosunu otomatik oluşturur.
2. **Yerel Geliştirme (Local Dev):** `DATABASE_URL` tanımlı değilse Node.js v24 dahili `node:sqlite` modülü üzerinden `server/data/utopya.db` SQLite veritabanını kullanır. Dış C++ derlemesi gerektirmez.

---

## 🚀 Render Dağıtımı (Deployment)

Proje `render.yaml` Blueprint dosyası ile Render'a tek tıkla bağlanabilir.

### 1. Manuel Web Service Olarak Eklerken:
- **Build Command:** `npm run build`
- **Start Command:** `npm start`
- **Environment:** `Node`

### 2. Gerekli Ortam Değişkenleri (Environment Variables):
| Değişken Adı | Açıklama | Örnek Değer |
|---|---|---|
| `NODE_ENV` | Çalışma ortamı | `production` |
| `DATABASE_URL` | Render PostgreSQL bağlantı adresi | `postgres://user:pass@host/db` |
| `ADMIN_PASSWORD` | Acente yöneticisi giriş şifresi | *(Güçlü bir parola)* |
| `JWT_SECRET` | JWT token imzalama anahtarı | *(Rastgele gizli anahtar)* |
| `PORT` | Sunucu portu | `5000` (Render otomatik tanımlar) |

---

## 🧪 Yerel Test ve Çalıştırma

```bash
# 1. Bağımlılıkları kurma
npm install
cd client && npm install && cd ..

# 2. API ve Uç Nokta Testlerini Çalıştırma
npm test

# 3. Geliştirme Sunucusu
npm run dev:server   # Express API (http://localhost:5000)
npm run dev:client   # Vite Frontend (http://localhost:5173)

# 4. Üretim Derlemesi ve Başlatma
npm run build
npm start            # http://localhost:5000
```

Yönetici paneline tarayıcıda `http://localhost:5000/#/admin` adresinden veya footer'daki **"Yönetici Paneli"** bağlantısından erişebilirsiniz.
