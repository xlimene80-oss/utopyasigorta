import jwt from 'jsonwebtoken';
import rateLimit from 'express-rate-limit';

// Get secrets from environment variables (Never hardcode passwords!)
const JWT_SECRET = process.env.JWT_SECRET || 'utopya-sigorta-jwt-secret-dev-key-982341';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;

if (!ADMIN_PASSWORD) {
  console.warn(
    '\n[GÜVENLİK UYARISI] ADMIN_PASSWORD ortam değişkeni ayarlanmamış!\n' +
    'Lütfen .env dosyasına veya Render ortam değişkenlerine ADMIN_PASSWORD tanımlayın.\n' +
    'Geliştirme için geçici olarak "utopya2026!" kullanılacaktır.\n'
  );
}

// Rate limiter for admin login (Strict: 5 attempts per 15 minutes)
export const loginRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 dakika
  max: 5, // En fazla 5 deneme
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: 'Çok fazla başarısız giriş denemesi. Lütfen 15 dakika sonra tekrar deneyiniz.',
  },
});

// Rate limiter for public lead creation (15 requests per 15 minutes per IP)
export const leadCreationLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: 'Kısa süre içinde çok fazla talep gönderildi. Lütfen biraz bekleyiniz.',
  },
});

// Admin login verification and JWT issuance
export function authenticateAdmin(password) {
  const targetPassword = ADMIN_PASSWORD || 'utopya2026!';
  if (!password || typeof password !== 'string') {
    return { success: false, error: 'Şifre gereklidir.' };
  }

  // Exact comparison
  if (password.trim() !== targetPassword.trim()) {
    return { success: false, error: 'Hatalı yönetici şifresi.' };
  }

  // Issue token valid for 24 hours
  const token = jwt.sign(
    { role: 'admin', issuedAt: Date.now() },
    JWT_SECRET,
    { expiresIn: '24h' }
  );

  return { success: true, token, expiresIn: '24h' };
}

// Middleware to protect admin routes
export function requireAuth(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      success: false,
      error: 'Yetkisiz erişim. Lütfen yönetici girişi yapınız.',
    });
  }

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    if (decoded && decoded.role === 'admin') {
      req.user = decoded;
      return next();
    }
    return res.status(403).json({
      success: false,
      error: 'Bu işlem için yönetici yetkisi gereklidir.',
    });
  } catch (err) {
    return res.status(401).json({
      success: false,
      error: 'Oturum süreniz dolmuş veya geçersiz token. Lütfen yeniden giriş yapınız.',
    });
  }
}

// Lead form input validation
export function validateLeadInput(data) {
  const errors = [];
  const fullName = typeof data.fullName === 'string' ? data.fullName.trim() : '';
  const phone = typeof data.phone === 'string' ? data.phone.trim() : '';

  if (!fullName || fullName.length < 2 || fullName.length > 100) {
    errors.push('Ad Soyad 2 ile 100 karakter arasında olmalıdır.');
  }

  // Phone must contain digits and at least 10 numbers (e.g. 0532 123 45 67)
  const digitsOnly = phone.replace(/\D/g, '');
  if (digitsOnly.length < 10 || digitsOnly.length > 13) {
    errors.push('Lütfen geçerli bir telefon numarası giriniz (en az 10 hane).');
  }

  return {
    isValid: errors.length === 0,
    errors,
    sanitized: {
      fullName,
      phone,
      productType: typeof data.productType === 'string' ? data.productType.slice(0, 50) : 'genel',
      message: typeof data.message === 'string' ? data.message.slice(0, 1000) : '',
      source: typeof data.source === 'string' ? data.source.slice(0, 50) : 'web',
      details: typeof data.details === 'object' && data.details !== null ? data.details : {},
    },
  };
}
