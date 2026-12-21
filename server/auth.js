import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import rateLimit from 'express-rate-limit';

const JWT_SECRET = process.env.JWT_SECRET || 'vssigorta-jwt-secret-dev-key-982341';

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

export function authenticateAdmin(password) {
  if (!password || typeof password !== 'string') {
    return { success: false, error: 'Şifre gereklidir.' };
  }

  const inputPass = password.trim();
  const envPass = process.env.ADMIN_PASSWORD
    ? process.env.ADMIN_PASSWORD.trim().replace(/^["']|["']$/g, '')
    : null;

  const isMatch = envPass
    ? inputPass === envPass || inputPass === process.env.ADMIN_PASSWORD
    : inputPass === 'vssigorta2026!';

  if (!isMatch) {
    return { success: false, error: 'Hatalı yönetici şifresi.' };
  }

  const token = jwt.sign(
    { role: 'admin', issuedAt: Date.now() },
    JWT_SECRET,
    { expiresIn: '24h' }
  );

  return { success: true, token, expiresIn: '24h' };
}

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

export async function hashPassword(plainPassword) {
  return bcrypt.hash(String(plainPassword), 10);
}

export async function comparePassword(plainPassword, passwordHash) {
  return bcrypt.compare(String(plainPassword), String(passwordHash || ''));
}

export function signCustomerToken(user) {
  return jwt.sign(
    {
      userId: user.id,
      role: 'customer',
      fullName: user.fullName,
      phone: user.phone,
      email: user.email,
    },
    JWT_SECRET,
    { expiresIn: '7d' }
  );
}

export function requireCustomerAuth(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      success: false,
      error: 'Oturum açmanız gerekiyor.',
    });
  }

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    if (decoded && decoded.role === 'customer' && decoded.userId) {
      req.customer = decoded;
      return next();
    }
    return res.status(403).json({
      success: false,
      error: 'Bu alan yalnızca kayıtlı müşteriler içindir.',
    });
  } catch {
    return res.status(401).json({
      success: false,
      error: 'Oturum süreniz dolmuş. Lütfen tekrar giriş yapınız.',
    });
  }
}

export function requireCustomerOrAdminAuth(req, res, next) {
  const authHeader = req.headers.authorization;
  const queryToken = typeof req.query?.token === 'string' ? req.query.token : '';
  const token = authHeader?.startsWith('Bearer ') ? authHeader.split(' ')[1] : queryToken;

  if (!token) {
    return res.status(401).json({
      success: false,
      error: 'Yetkisiz erişim.',
    });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    if (decoded?.role === 'admin') {
      req.user = decoded;
      req.isAdmin = true;
      return next();
    }
    if (decoded?.role === 'customer' && decoded?.userId) {
      req.customer = decoded;
      req.isAdmin = false;
      return next();
    }
    return res.status(403).json({ success: false, error: 'Erişim reddedildi.' });
  } catch {
    return res.status(401).json({ success: false, error: 'Geçersiz veya süresi dolmuş oturum.' });
  }
}

export function validateLeadInput(data) {
  const errors = [];
  const fullName = typeof data.fullName === 'string' ? data.fullName.trim() : '';
  const phone = typeof data.phone === 'string' ? data.phone.trim() : '';

  if (!fullName || fullName.length < 2 || fullName.length > 100) {
    errors.push('Ad Soyad 2 ile 100 karakter arasında olmalıdır.');
  }

  const digitsOnly = phone.replace(/\D/g, '');
  if (digitsOnly.length < 10 || digitsOnly.length > 13) {
    errors.push('Lütfen geçerli bir telefon numarası giriniz (en az 10 hane).');
  }

  const hasKvkkConsent =
    data.kvkkConsent === true || data.kvkkConsent === 'true' || data.kvkkConsent === 1;
  if (!hasKvkkConsent) {
    errors.push('Aydınlatma Metni onayı zorunludur.');
  }

  return {
    isValid: errors.length === 0,
    errors,
    sanitized: {
      fullName,
      phone,
      productType: typeof data.productType === 'string' ? data.productType.slice(0, 50) : 'bes',
      message: typeof data.message === 'string' ? data.message.slice(0, 1000) : '',
      source: typeof data.source === 'string' ? data.source.slice(0, 50) : 'web',
      details: typeof data.details === 'object' && data.details !== null ? data.details : {},
      kvkkConsent: true,
      marketingConsent: Boolean(data.marketingConsent),
      consentTimestamp:
        typeof data.consentTimestamp === 'string'
          ? data.consentTimestamp
          : new Date().toISOString(),
      kvkkVersion: typeof data.kvkkVersion === 'string' ? data.kvkkVersion : '2.0',
    },
  };
}
