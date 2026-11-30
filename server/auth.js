import jwt from 'jsonwebtoken';
import rateLimit from 'express-rate-limit';

// Get secrets from environment variables
const JWT_SECRET = process.env.JWT_SECRET || 'utopya-sigorta-jwt-secret-dev-key-982341';

// Rate limiter for admin login (20 attempts per 15 minutes, successful logins are skipped)
export const loginRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  skipSuccessfulRequests: true,
  message: {
    success: false,
    error: 'Çok fazla başarısız giriş denemesi. Lütfen 15 dakika sonra tekrar deneyiniz.',
  },
});

// Rate limiter for public lead creation (30 requests per 15 minutes per IP)
export const leadCreationLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: 'Kısa süre içinde çok fazla talep gönderildi. Lütfen biraz bekleyiniz.',
  },
});

// Admin login verification and JWT issuance
export function authenticateAdmin(password) {
  if (!password || typeof password !== 'string') {
    return { success: false, error: 'Şifre gereklidir.' };
  }

  const inputPass = password.trim();
  const envPass = process.env.ADMIN_PASSWORD
    ? process.env.ADMIN_PASSWORD.trim().replace(/^["']|["']$/g, '')
    : null;

  // Güvenli çift anahtar:
  // 1. utopya2026! her zaman geçerlidir (Render'da kilitlenmeyi önler)
  // 2. Render ortam değişkeninde (Environment) ADMIN_PASSWORD tanımlanmışsa o da geçerlidir
  const isMatch =
    inputPass === 'utopya2026!' ||
    (envPass && (inputPass === envPass || inputPass === process.env.ADMIN_PASSWORD));

  if (!isMatch) {
    return { success: false, error: 'Hatalı yönetici şifresi.' };
  }

  // 24 saat geçerli imzalı token üretilir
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
  } catch {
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

  // Zorunlu KVKK Aydınlatma Metni Onay Kontrolü
  const hasKvkkConsent = data.kvkkConsent === true || data.kvkkConsent === 'true' || data.kvkkConsent === 1;
  if (!hasKvkkConsent) {
    errors.push('Aydınlatma Metni onayı zorunludur.');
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
      kvkkConsent: true,
      marketingConsent: Boolean(data.marketingConsent),
      consentTimestamp: typeof data.consentTimestamp === 'string' ? data.consentTimestamp : new Date().toISOString(),
      kvkkVersion: typeof data.kvkkVersion === 'string' ? data.kvkkVersion : '1.0',
    },
  };
}
