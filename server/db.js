import pg from 'pg';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const { Pool } = pg;

const databaseUrl = process.env.DATABASE_URL;
let isPostgres = false;
let pgPool = null;
let sqliteDb = null;

export const DEFAULT_SITE_SETTINGS = {
  agencyTitle: 'Volkan Özkanlı Sigorta Aracılık Hizmetleri',
  legalName: 'Volkan Özkanlı Sigorta Aracılık Hizmetleri',
  advisorName: 'Volkan Özkanlı',
  advisorRole: 'Finansal Danışman & Bireysel Emeklilik Uzman Fon Yöneticisi',
  tagline: 'AgeSA Hayat ve Emeklilik Yetkili Acentesi',
  subTagline: 'Geleceğiniz, Birikiminiz ve Aileniz İçin Uzman Finansal Güvence',
  phone: '0541 507 88 90',
  whatsapp: '905415078890',
  email: 'info@vssigorta.com.tr',
  address: 'Mücahitler Mah. 52083 Nolu Sk. Yasem İş Merkezi No: 42/111 Şehitkamil / Gaziantep',
  city: 'Gaziantep',
  district: 'Şehitkamil',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Yasem+%C4%B0%C5%9F+Merkezi+M%C3%BCcahitler+Mah+52083+Nolu+Sk+No+42+%C5%9Eehitkamil+Gaziantep',
  instagramUrl: 'https://www.instagram.com/danismanimvolkanozkanli/',
  workingHoursWeekday: 'Pazartesi - Cumartesi: 09:00 - 18:30',
  workingHoursSunday: 'Pazar: Randevu ile Danışmanlık',
  workingHoursEmergency: 'WhatsApp Üzerinden Hızlı Fon & Poliçe Destek Hattı',
  seddkLevhaNo: 'G231116-BKID',
  saikStatus: 'TOBB Sigorta Acenteleri Levhasına Kayıtlı Yetkili Acente',
  mersisNo: '',
  ticaretSicilNo: '',
  vergiDairesi: '',
  kep: '',
  agencyPartnerCode: '',
  segemStaff: [],
  customLogoUrl: '',
  teamPhotoUrl: '',
  teamTitle: 'Volkan Özkanlı — Finansal Danışman & BES Uzman Fon Yöneticisi',
  teamDescription: '',
  kvkkVersion: '2.0',
  kvkkEffectiveDate: '',
};

function sanitizeString(val, maxLen = 500) {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen);
}

function sanitizeDataUrlOrPath(val, maxLen = 4_000_000) {
  if (typeof val !== 'string') return '';
  const trimmed = val.trim();
  if (!trimmed) return '';
  if (
    trimmed.startsWith('data:image/') ||
    trimmed === '/logo.png' ||
    trimmed.startsWith('/images/') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://')
  ) {
    return trimmed.slice(0, maxLen);
  }
  return '';
}

function sanitizeSegemStaff(list) {
  if (!Array.isArray(list)) return [];
  return list
    .slice(0, 30)
    .map((item, idx) => ({
      id: sanitizeString(item?.id, 64) || `segem-${idx + 1}`,
      fullName: sanitizeString(item?.fullName, 120),
      role: sanitizeString(item?.role, 120),
      segemNo: sanitizeString(item?.segemNo, 64),
    }))
    .filter((item) => item.fullName || item.segemNo);
}

export function normalizeSiteSettings(raw = {}) {
  const input = raw && typeof raw === 'object' ? raw : {};
  const merged = { ...DEFAULT_SITE_SETTINGS };

  const stringFields = [
    ['agencyTitle', 180],
    ['legalName', 220],
    ['advisorName', 120],
    ['advisorRole', 180],
    ['tagline', 140],
    ['subTagline', 200],
    ['phone', 40],
    ['whatsapp', 40],
    ['email', 160],
    ['address', 400],
    ['city', 80],
    ['district', 80],
    ['mapsUrl', 500],
    ['instagramUrl', 300],
    ['workingHoursWeekday', 120],
    ['workingHoursSunday', 120],
    ['workingHoursEmergency', 120],
    ['seddkLevhaNo', 80],
    ['saikStatus', 160],
    ['mersisNo', 80],
    ['ticaretSicilNo', 80],
    ['vergiDairesi', 140],
    ['kep', 160],
    ['agencyPartnerCode', 80],
    ['teamTitle', 160],
    ['teamDescription', 800],
    ['kvkkVersion', 32],
    ['kvkkEffectiveDate', 40],
  ];

  for (const [key, maxLen] of stringFields) {
    if (key in input) {
      merged[key] = sanitizeString(input[key], maxLen);
    }
  }

  if (!merged.agencyTitle) {
    merged.agencyTitle = DEFAULT_SITE_SETTINGS.agencyTitle;
  }
  if (!merged.legalName) {
    merged.legalName = merged.agencyTitle;
  }

  if ('customLogoUrl' in input) {
    merged.customLogoUrl = sanitizeDataUrlOrPath(input.customLogoUrl);
  }
  if ('teamPhotoUrl' in input) {
    merged.teamPhotoUrl = sanitizeDataUrlOrPath(input.teamPhotoUrl);
  }
  if ('segemStaff' in input) {
    merged.segemStaff = sanitizeSegemStaff(input.segemStaff);
  }

  return merged;
}

export async function initDb() {
  console.log('[DB] initDb() called - Starting database initialization...');
  console.log('[DB] DATABASE_URL present:', !!databaseUrl);
  console.log('[DB] DATABASE_URL starts with postgres:', databaseUrl?.startsWith('postgres://') || databaseUrl?.startsWith('postgresql://'));

  if (databaseUrl && (databaseUrl.startsWith('postgres://') || databaseUrl.startsWith('postgresql://'))) {
    isPostgres = true;
    console.log('[DB] PostgreSQL connection starting...');

    const isRender = process.env.RENDER || databaseUrl.includes('render.com');
    console.log('[DB] isRender:', isRender);
    pgPool = new Pool({
      connectionString: databaseUrl,
      ssl: isRender ? { rejectUnauthorized: false } : undefined,
      connectionTimeoutMillis: 10000, // 10 second timeout
      idleTimeoutMillis: 30000,
    });

    console.log('[DB] Pool created, attempting to connect...');
    const client = await pgPool.connect().catch(err => {
      console.error('[DB] ❌ Failed to connect to PostgreSQL:', err.message);
      console.error('[DB] Error code:', err.code);
      throw err;
    });
    console.log('[DB] ✅ Connected to PostgreSQL successfully');
    try {
      console.log('[DB] Creating tables...');
      await client.query(`
        CREATE TABLE IF NOT EXISTS leads (
          id VARCHAR(64) PRIMARY KEY,
          reference_no VARCHAR(32) NOT NULL,
          full_name VARCHAR(255) NOT NULL,
          phone VARCHAR(64) NOT NULL,
          product_type VARCHAR(64) NOT NULL,
          source VARCHAR(64) DEFAULT 'web',
          message TEXT,
          details JSONB,
          status VARCHAR(32) DEFAULT 'Yeni',
          admin_note TEXT,
          kvkk_consent BOOLEAN DEFAULT TRUE,
          marketing_consent BOOLEAN DEFAULT FALSE,
          consent_timestamp TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
          kvkk_version VARCHAR(32) DEFAULT '2.0',
          created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
          updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
        );
      `);
      console.log('[DB] ✅ Leads table created/verified');

      await client.query(`
        DO $$
        BEGIN
          BEGIN
            ALTER TABLE leads ADD COLUMN kvkk_consent BOOLEAN DEFAULT TRUE;
          EXCEPTION WHEN duplicate_column THEN END;
          BEGIN
            ALTER TABLE leads ADD COLUMN marketing_consent BOOLEAN DEFAULT FALSE;
          EXCEPTION WHEN duplicate_column THEN END;
          BEGIN
            ALTER TABLE leads ADD COLUMN consent_timestamp TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP;
          EXCEPTION WHEN duplicate_column THEN END;
          BEGIN
            ALTER TABLE leads ADD COLUMN kvkk_version VARCHAR(32) DEFAULT '2.0';
          EXCEPTION WHEN duplicate_column THEN END;
        END $$;
      `);
      console.log('[DB] ✅ Leads table columns migrated');

      await client.query(`
        CREATE TABLE IF NOT EXISTS site_settings (
          id INTEGER PRIMARY KEY,
          data JSONB NOT NULL,
          updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
        );
      `);
      console.log('[DB] ✅ site_settings table created/verified');

      await client.query(`
        CREATE TABLE IF NOT EXISTS users (
          id VARCHAR(64) PRIMARY KEY,
          full_name VARCHAR(255) NOT NULL,
          phone VARCHAR(64) UNIQUE NOT NULL,
          email VARCHAR(255) UNIQUE NOT NULL,
          password_hash TEXT NOT NULL,
          role VARCHAR(32) DEFAULT 'customer',
          created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
          updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
        );
      `);

      await client.query(`
        CREATE TABLE IF NOT EXISTS customer_policies (
          id VARCHAR(64) PRIMARY KEY,
          user_id VARCHAR(64) NOT NULL REFERENCES users(id) ON DELETE CASCADE,
          branch VARCHAR(80) NOT NULL,
          policy_no VARCHAR(100) NOT NULL,
          company VARCHAR(120) DEFAULT 'AgeSA',
          start_date VARCHAR(32) NOT NULL,
          end_date VARCHAR(32) NOT NULL,
          premium_amount VARCHAR(64) DEFAULT '',
          notes TEXT DEFAULT '',
          created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
          updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
        );
      `);

      await client.query(`
        CREATE TABLE IF NOT EXISTS customer_documents (
          id VARCHAR(64) PRIMARY KEY,
          user_id VARCHAR(64) NOT NULL REFERENCES users(id) ON DELETE CASCADE,
          category VARCHAR(80) NOT NULL,
          original_name VARCHAR(255) NOT NULL,
          stored_name VARCHAR(255) NOT NULL,
          mime_type VARCHAR(120) NOT NULL,
          file_size INTEGER DEFAULT 0,
          description TEXT DEFAULT '',
          status VARCHAR(40) DEFAULT 'İnceleniyor',
          admin_note TEXT DEFAULT '',
          created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
          updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
        );
      `);

      console.log('[DB] ✅ PostgreSQL tabloları hazır (leads, site_settings, users, customer_policies, customer_documents).');
    } finally {
      client.release();
      console.log('[DB] ✅ PostgreSQL client released');
    }
  } else {
    console.log('[DB] DATABASE_URL bulunamadı. Yerel SQLite veritabanı başlatılıyor...');
    const { DatabaseSync } = await import('node:sqlite');
    const dataDir = path.join(__dirname, 'data');
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
      console.log('[DB] Created data directory:', dataDir);
    }

    const sqlitePath = path.join(dataDir, 'vssigorta.db');
    console.log('[DB] SQLite database path:', sqlitePath);
    sqliteDb = new DatabaseSync(sqlitePath);
    console.log('[DB] ✅ SQLite database connected');

    sqliteDb.exec(`
      CREATE TABLE IF NOT EXISTS leads (
        id TEXT PRIMARY KEY,
        reference_no TEXT NOT NULL,
        full_name TEXT NOT NULL,
        phone TEXT NOT NULL,
        product_type TEXT NOT NULL,
        source TEXT DEFAULT 'web',
        message TEXT,
        details TEXT,
        status TEXT DEFAULT 'Yeni',
        admin_note TEXT,
        kvkk_consent INTEGER DEFAULT 1,
        marketing_consent INTEGER DEFAULT 0,
        consent_timestamp TEXT,
        kvkk_version TEXT DEFAULT '2.0',
        created_at TEXT DEFAULT CURRENT_TIMESTAMP,
        updated_at TEXT DEFAULT CURRENT_TIMESTAMP
      );
    `);
    console.log('[DB] ✅ Leads table created/verified');

    const columns = sqliteDb.prepare('PRAGMA table_info(leads)').all().map((c) => c.name);
    if (!columns.includes('kvkk_consent')) {
      sqliteDb.exec('ALTER TABLE leads ADD COLUMN kvkk_consent INTEGER DEFAULT 1');
    }
    if (!columns.includes('marketing_consent')) {
      sqliteDb.exec('ALTER TABLE leads ADD COLUMN marketing_consent INTEGER DEFAULT 0');
    }
    if (!columns.includes('consent_timestamp')) {
      sqliteDb.exec('ALTER TABLE leads ADD COLUMN consent_timestamp TEXT');
    }
    if (!columns.includes('kvkk_version')) {
      sqliteDb.exec("ALTER TABLE leads ADD COLUMN kvkk_version TEXT DEFAULT '2.0'");
    }

    sqliteDb.exec(`
      CREATE TABLE IF NOT EXISTS site_settings (
        id INTEGER PRIMARY KEY,
        data TEXT NOT NULL,
        updated_at TEXT DEFAULT CURRENT_TIMESTAMP
      );
    `);
    console.log('[DB] ✅ site_settings table created/verified');

    sqliteDb.exec(`
      CREATE TABLE IF NOT EXISTS users (
        id TEXT PRIMARY KEY,
        full_name TEXT NOT NULL,
        phone TEXT UNIQUE NOT NULL,
        email TEXT UNIQUE NOT NULL,
        password_hash TEXT NOT NULL,
        role TEXT DEFAULT 'customer',
        created_at TEXT DEFAULT CURRENT_TIMESTAMP,
        updated_at TEXT DEFAULT CURRENT_TIMESTAMP
      );
    `);

    sqliteDb.exec(`
      CREATE TABLE IF NOT EXISTS customer_policies (
        id TEXT PRIMARY KEY,
        user_id TEXT NOT NULL,
        branch TEXT NOT NULL,
        policy_no TEXT NOT NULL,
        company TEXT DEFAULT 'AgeSA',
        start_date TEXT NOT NULL,
        end_date TEXT NOT NULL,
        premium_amount TEXT DEFAULT '',
        notes TEXT DEFAULT '',
        created_at TEXT DEFAULT CURRENT_TIMESTAMP,
        updated_at TEXT DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
      );
    `);

    sqliteDb.exec(`
      CREATE TABLE IF NOT EXISTS customer_documents (
        id TEXT PRIMARY KEY,
        user_id TEXT NOT NULL,
        category TEXT NOT NULL,
        original_name TEXT NOT NULL,
        stored_name TEXT NOT NULL,
        mime_type TEXT NOT NULL,
        file_size INTEGER DEFAULT 0,
        description TEXT DEFAULT '',
        status TEXT DEFAULT 'İnceleniyor',
        admin_note TEXT DEFAULT '',
        created_at TEXT DEFAULT CURRENT_TIMESTAMP,
        updated_at TEXT DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
      );
    `);

    console.log(`[DB] ✅ Yerel SQLite tabloları hazır (${sqlitePath}).`);
  }

  console.log('[DB] initDb() completed successfully');
}

function mapRowToLead(row) {
  if (!row) return null;
  let parsedDetails = {};
  if (row.details) {
    if (typeof row.details === 'object') {
      parsedDetails = row.details;
    } else if (typeof row.details === 'string') {
      try {
        parsedDetails = JSON.parse(row.details);
      } catch {
        parsedDetails = {};
      }
    }
  }

  return {
    id: row.id,
    referenceNo: row.reference_no,
    fullName: row.full_name,
    phone: row.phone,
    productType: row.product_type,
    source: row.source,
    message: row.message || '',
    details: parsedDetails,
    status: row.status || 'Yeni',
    adminNote: row.admin_note || '',
    kvkkConsent: row.kvkk_consent === 1 || row.kvkk_consent === true || row.kvkk_consent === 'true',
    marketingConsent:
      row.marketing_consent === 1 || row.marketing_consent === true || row.marketing_consent === 'true',
    consentTimestamp: row.consent_timestamp || row.created_at,
    kvkkVersion: row.kvkk_version || '2.0',
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export async function getAllLeads() {
  if (isPostgres) {
    const res = await pgPool.query('SELECT * FROM leads ORDER BY created_at DESC');
    return res.rows.map(mapRowToLead);
  }
  const rows = sqliteDb.prepare('SELECT * FROM leads ORDER BY created_at DESC').all();
  return rows.map(mapRowToLead);
}

export async function createLead({
  id,
  referenceNo,
  fullName,
  phone,
  productType,
  source = 'web',
  message = '',
  details = {},
  status = 'Yeni',
  adminNote = '',
  kvkkConsent = true,
  marketingConsent = false,
  consentTimestamp = null,
  kvkkVersion = '2.0',
}) {
  const now = new Date().toISOString();
  const leadId = id || `lead-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
  const refNo = referenceNo || `VS-${Math.floor(100000 + Math.random() * 900000)}`;
  const detailsJson = typeof details === 'object' ? JSON.stringify(details) : '{}';
  const cTimestamp = consentTimestamp || now;

  if (isPostgres) {
    const query = `
      INSERT INTO leads (id, reference_no, full_name, phone, product_type, source, message, details, status, admin_note, kvkk_consent, marketing_consent, consent_timestamp, kvkk_version, created_at, updated_at)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16)
      RETURNING *;
    `;
    const res = await pgPool.query(query, [
      leadId,
      refNo,
      fullName,
      phone,
      productType,
      source,
      message,
      details,
      status,
      adminNote,
      Boolean(kvkkConsent),
      Boolean(marketingConsent),
      cTimestamp,
      kvkkVersion,
      now,
      now,
    ]);
    return mapRowToLead(res.rows[0]);
  }

  const insert = sqliteDb.prepare(`
    INSERT INTO leads (id, reference_no, full_name, phone, product_type, source, message, details, status, admin_note, kvkk_consent, marketing_consent, consent_timestamp, kvkk_version, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  insert.run(
    leadId,
    refNo,
    fullName,
    phone,
    productType,
    source,
    message,
    detailsJson,
    status,
    adminNote,
    kvkkConsent ? 1 : 0,
    marketingConsent ? 1 : 0,
    cTimestamp,
    kvkkVersion,
    now,
    now
  );

  const created = sqliteDb.prepare('SELECT * FROM leads WHERE id = ?').get(leadId);
  return mapRowToLead(created);
}

export async function updateLead(id, { status, adminNote }) {
  const now = new Date().toISOString();

  if (isPostgres) {
    const query = `
      UPDATE leads
      SET status = COALESCE($1, status),
          admin_note = COALESCE($2, admin_note),
          updated_at = $3
      WHERE id = $4
      RETURNING *;
    `;
    const res = await pgPool.query(query, [status, adminNote, now, id]);
    if (res.rows.length === 0) return null;
    return mapRowToLead(res.rows[0]);
  }

  const current = sqliteDb.prepare('SELECT * FROM leads WHERE id = ?').get(id);
  if (!current) return null;

  const newStatus = status !== undefined ? status : current.status;
  const newNote = adminNote !== undefined ? adminNote : current.admin_note;

  const update = sqliteDb.prepare(`
    UPDATE leads
    SET status = ?, admin_note = ?, updated_at = ?
    WHERE id = ?
  `);
  update.run(newStatus, newNote, now, id);

  const updated = sqliteDb.prepare('SELECT * FROM leads WHERE id = ?').get(id);
  return mapRowToLead(updated);
}

export async function deleteLead(id) {
  if (isPostgres) {
    const res = await pgPool.query('DELETE FROM leads WHERE id = $1 RETURNING *;', [id]);
    return res.rows.length > 0;
  }
  const res = sqliteDb.prepare('DELETE FROM leads WHERE id = ?').run(id);
  return res.changes > 0;
}

export async function getSiteSettings() {
  if (isPostgres) {
    const res = await pgPool.query('SELECT data FROM site_settings WHERE id = 1');
    if (res.rows.length === 0) return { ...DEFAULT_SITE_SETTINGS };
    return normalizeSiteSettings(res.rows[0].data);
  }
  const row = sqliteDb.prepare('SELECT data FROM site_settings WHERE id = 1').get();
  if (!row || !row.data) return { ...DEFAULT_SITE_SETTINGS };
  try {
    return normalizeSiteSettings(JSON.parse(row.data));
  } catch {
    return { ...DEFAULT_SITE_SETTINGS };
  }
}

export async function saveSiteSettings(incoming) {
  const current = await getSiteSettings();
  const normalized = normalizeSiteSettings({ ...current, ...(incoming || {}) });
  const now = new Date().toISOString();

  if (isPostgres) {
    await pgPool.query(
      `
        INSERT INTO site_settings (id, data, updated_at)
        VALUES (1, $1, $2)
        ON CONFLICT (id)
        DO UPDATE SET data = EXCLUDED.data, updated_at = EXCLUDED.updated_at;
      `,
      [normalized, now]
    );
    return normalized;
  }

  sqliteDb
    .prepare(
      `
        INSERT INTO site_settings (id, data, updated_at)
        VALUES (1, ?, ?)
        ON CONFLICT(id)
        DO UPDATE SET data = excluded.data, updated_at = excluded.updated_at;
      `
    )
    .run(JSON.stringify(normalized), now);

  return normalized;
}

export async function closeDb() {
  if (isPostgres && pgPool) {
    await pgPool.end();
  } else if (sqliteDb) {
    sqliteDb.close();
  }
}

/* =========================================================
   USERS / CUSTOMERS, POLICIES & DOCUMENTS CRUD
   ========================================================= */

export function normalizePhoneKey(phone = '') {
  const digits = String(phone).replace(/\D/g, '');
  if (digits.length >= 10) return digits.slice(-10);
  return digits;
}

function mapUserRow(row, { includePassword = false } = {}) {
  if (!row) return null;
  const user = {
    id: row.id,
    fullName: row.full_name,
    phone: row.phone,
    email: row.email,
    role: row.role || 'customer',
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
  if (includePassword) user.passwordHash = row.password_hash;
  return user;
}

function mapPolicyRow(row) {
  if (!row) return null;
  const endMs = new Date(`${String(row.end_date).slice(0, 10)}T23:59:59`).getTime();
  const todayStart = new Date();
  todayStart.setHours(0, 0, 0, 0);
  const diffDays = Number.isNaN(endMs)
    ? null
    : Math.ceil((endMs - todayStart.getTime()) / (1000 * 60 * 60 * 24));

  let alertStatus = 'active';
  if (diffDays !== null) {
    if (diffDays < 0) alertStatus = 'expired';
    else if (diffDays <= 30) alertStatus = 'upcoming';
  }

  return {
    id: row.id,
    userId: row.user_id,
    customerName: row.customer_name || undefined,
    customerPhone: row.customer_phone || undefined,
    customerEmail: row.customer_email || undefined,
    branch: row.branch,
    policyNo: row.policy_no,
    company: row.company || 'AgeSA',
    startDate: row.start_date,
    endDate: row.end_date,
    premiumAmount: row.premium_amount || '',
    notes: row.notes || '',
    daysRemaining: diffDays,
    alertStatus,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function mapDocumentRow(row) {
  if (!row) return null;
  return {
    id: row.id,
    userId: row.user_id,
    customerName: row.customer_name || undefined,
    customerPhone: row.customer_phone || undefined,
    customerEmail: row.customer_email || undefined,
    category: row.category,
    originalName: row.original_name,
    storedName: row.stored_name,
    mimeType: row.mime_type,
    fileSize: row.file_size || 0,
    description: row.description || '',
    status: row.status || 'İnceleniyor',
    adminNote: row.admin_note || '',
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export async function createUser({ fullName, phone, email, passwordHash }) {
  const now = new Date().toISOString();
  const id = `usr-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
  const cleanEmail = String(email || '').trim().toLowerCase();
  const cleanPhone = String(phone || '').trim();
  const cleanName = String(fullName || '').trim();

  if (isPostgres) {
    const res = await pgPool.query(
      `INSERT INTO users (id, full_name, phone, email, password_hash, role, created_at, updated_at)
       VALUES ($1, $2, $3, $4, $5, 'customer', $6, $7)
       RETURNING *;`,
      [id, cleanName, cleanPhone, cleanEmail, passwordHash, now, now]
    );
    return mapUserRow(res.rows[0]);
  }

  sqliteDb
    .prepare(
      `INSERT INTO users (id, full_name, phone, email, password_hash, role, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, 'customer', ?, ?)`
    )
    .run(id, cleanName, cleanPhone, cleanEmail, passwordHash, now, now);

  const created = sqliteDb.prepare('SELECT * FROM users WHERE id = ?').get(id);
  return mapUserRow(created);
}

export async function findUserByIdentifier(identifier) {
  const raw = String(identifier || '').trim();
  if (!raw) return null;
  const lower = raw.toLowerCase();
  const phoneKey = normalizePhoneKey(raw);

  if (isPostgres) {
    const res = await pgPool.query(
      `SELECT * FROM users WHERE LOWER(email) = $1 OR phone = $2 LIMIT 1`,
      [lower, raw]
    );
    if (res.rows.length > 0) return mapUserRow(res.rows[0], { includePassword: true });

    if (phoneKey.length === 10) {
      const all = await pgPool.query(`SELECT * FROM users`);
      const matched = all.rows.find((u) => normalizePhoneKey(u.phone) === phoneKey);
      return matched ? mapUserRow(matched, { includePassword: true }) : null;
    }
    return null;
  }

  let row = sqliteDb
    .prepare(`SELECT * FROM users WHERE LOWER(email) = ? OR phone = ? LIMIT 1`)
    .get(lower, raw);
  if (row) return mapUserRow(row, { includePassword: true });

  if (phoneKey.length === 10) {
    const rows = sqliteDb.prepare(`SELECT * FROM users`).all();
    row = rows.find((u) => normalizePhoneKey(u.phone) === phoneKey);
    return row ? mapUserRow(row, { includePassword: true }) : null;
  }
  return null;
}

export async function findUserById(id) {
  if (!id) return null;
  if (isPostgres) {
    const res = await pgPool.query(`SELECT * FROM users WHERE id = $1 LIMIT 1`, [id]);
    return res.rows.length ? mapUserRow(res.rows[0]) : null;
  }
  const row = sqliteDb.prepare(`SELECT * FROM users WHERE id = ? LIMIT 1`).get(id);
  return row ? mapUserRow(row) : null;
}

export async function getAllCustomersWithCounts() {
  if (isPostgres) {
    const res = await pgPool.query(`
      SELECT u.*,
        (SELECT COUNT(*)::int FROM customer_policies p WHERE p.user_id = u.id) AS policy_count,
        (SELECT COUNT(*)::int FROM customer_documents d WHERE d.user_id = u.id) AS document_count
      FROM users u
      ORDER BY u.created_at DESC
    `);
    return res.rows.map((r) => ({
      ...mapUserRow(r),
      policyCount: Number(r.policy_count || 0),
      documentCount: Number(r.document_count || 0),
    }));
  }

  const rows = sqliteDb
    .prepare(`
      SELECT u.*,
        (SELECT COUNT(*) FROM customer_policies p WHERE p.user_id = u.id) AS policy_count,
        (SELECT COUNT(*) FROM customer_documents d WHERE d.user_id = u.id) AS document_count
      FROM users u
      ORDER BY u.created_at DESC
    `)
    .all();

  return rows.map((r) => ({
    ...mapUserRow(r),
    policyCount: Number(r.policy_count || 0),
    documentCount: Number(r.document_count || 0),
  }));
}

export async function getPoliciesByUserId(userId) {
  if (isPostgres) {
    const res = await pgPool.query(
      `SELECT * FROM customer_policies WHERE user_id = $1 ORDER BY end_date ASC`,
      [userId]
    );
    return res.rows.map(mapPolicyRow);
  }
  const rows = sqliteDb
    .prepare(`SELECT * FROM customer_policies WHERE user_id = ? ORDER BY end_date ASC`)
    .all(userId);
  return rows.map(mapPolicyRow);
}

export async function getAllPolicies() {
  if (isPostgres) {
    const res = await pgPool.query(`
      SELECT p.*, u.full_name AS customer_name, u.phone AS customer_phone, u.email AS customer_email
      FROM customer_policies p
      LEFT JOIN users u ON u.id = p.user_id
      ORDER BY p.end_date ASC
    `);
    return res.rows.map(mapPolicyRow);
  }
  const rows = sqliteDb
    .prepare(`
      SELECT p.*, u.full_name AS customer_name, u.phone AS customer_phone, u.email AS customer_email
      FROM customer_policies p
      LEFT JOIN users u ON u.id = p.user_id
      ORDER BY p.end_date ASC
    `)
    .all();
  return rows.map(mapPolicyRow);
}

export async function createPolicy({
  userId,
  branch,
  policyNo,
  company = 'AgeSA',
  startDate,
  endDate,
  premiumAmount = '',
  notes = '',
}) {
  const now = new Date().toISOString();
  const id = `pol-${Date.now()}-${Math.floor(Math.random() * 10000)}`;

  if (isPostgres) {
    const res = await pgPool.query(
      `INSERT INTO customer_policies (id, user_id, branch, policy_no, company, start_date, end_date, premium_amount, notes, created_at, updated_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
       RETURNING *;`,
      [id, userId, branch, policyNo, company, startDate, endDate, premiumAmount, notes, now, now]
    );
    return mapPolicyRow(res.rows[0]);
  }

  sqliteDb
    .prepare(
      `INSERT INTO customer_policies (id, user_id, branch, policy_no, company, start_date, end_date, premium_amount, notes, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .run(id, userId, branch, policyNo, company, startDate, endDate, premiumAmount, notes, now, now);

  const created = sqliteDb.prepare('SELECT * FROM customer_policies WHERE id = ?').get(id);
  return mapPolicyRow(created);
}

export async function updatePolicy(id, fields = {}) {
  const now = new Date().toISOString();
  if (isPostgres) {
    const res = await pgPool.query(
      `UPDATE customer_policies
       SET branch = COALESCE($1, branch),
           policy_no = COALESCE($2, policy_no),
           company = COALESCE($3, company),
           start_date = COALESCE($4, start_date),
           end_date = COALESCE($5, end_date),
           premium_amount = COALESCE($6, premium_amount),
           notes = COALESCE($7, notes),
           updated_at = $8
       WHERE id = $9
       RETURNING *;`,
      [
        fields.branch ?? null,
        fields.policyNo ?? null,
        fields.company ?? null,
        fields.startDate ?? null,
        fields.endDate ?? null,
        fields.premiumAmount ?? null,
        fields.notes ?? null,
        now,
        id,
      ]
    );
    return res.rows.length ? mapPolicyRow(res.rows[0]) : null;
  }

  const current = sqliteDb.prepare('SELECT * FROM customer_policies WHERE id = ?').get(id);
  if (!current) return null;

  sqliteDb
    .prepare(
      `UPDATE customer_policies
       SET branch = ?, policy_no = ?, company = ?, start_date = ?, end_date = ?, premium_amount = ?, notes = ?, updated_at = ?
       WHERE id = ?`
    )
    .run(
      fields.branch ?? current.branch,
      fields.policyNo ?? current.policy_no,
      fields.company ?? current.company,
      fields.startDate ?? current.start_date,
      fields.endDate ?? current.end_date,
      fields.premiumAmount ?? current.premium_amount,
      fields.notes ?? current.notes,
      now,
      id
    );

  const updated = sqliteDb.prepare('SELECT * FROM customer_policies WHERE id = ?').get(id);
  return mapPolicyRow(updated);
}

export async function deletePolicy(id) {
  if (isPostgres) {
    const res = await pgPool.query('DELETE FROM customer_policies WHERE id = $1 RETURNING id', [id]);
    return res.rows.length > 0;
  }
  const res = sqliteDb.prepare('DELETE FROM customer_policies WHERE id = ?').run(id);
  return res.changes > 0;
}

export async function getDocumentsByUserId(userId) {
  if (isPostgres) {
    const res = await pgPool.query(
      `SELECT * FROM customer_documents WHERE user_id = $1 ORDER BY created_at DESC`,
      [userId]
    );
    return res.rows.map(mapDocumentRow);
  }
  const rows = sqliteDb
    .prepare(`SELECT * FROM customer_documents WHERE user_id = ? ORDER BY created_at DESC`)
    .all(userId);
  return rows.map(mapDocumentRow);
}

export async function getAllDocuments() {
  if (isPostgres) {
    const res = await pgPool.query(`
      SELECT d.*, u.full_name AS customer_name, u.phone AS customer_phone, u.email AS customer_email
      FROM customer_documents d
      LEFT JOIN users u ON u.id = d.user_id
      ORDER BY d.created_at DESC
    `);
    return res.rows.map(mapDocumentRow);
  }
  const rows = sqliteDb
    .prepare(`
      SELECT d.*, u.full_name AS customer_name, u.phone AS customer_phone, u.email AS customer_email
      FROM customer_documents d
      LEFT JOIN users u ON u.id = d.user_id
      ORDER BY d.created_at DESC
    `)
    .all();
  return rows.map(mapDocumentRow);
}

export async function getDocumentById(id) {
  if (isPostgres) {
    const res = await pgPool.query('SELECT * FROM customer_documents WHERE id = $1 LIMIT 1', [id]);
    return res.rows.length ? mapDocumentRow(res.rows[0]) : null;
  }
  const row = sqliteDb.prepare('SELECT * FROM customer_documents WHERE id = ? LIMIT 1').get(id);
  return row ? mapDocumentRow(row) : null;
}

export async function createDocument({
  userId,
  category,
  originalName,
  storedName,
  mimeType,
  fileSize,
  description = '',
  status = 'İnceleniyor',
}) {
  const now = new Date().toISOString();
  const id = `doc-${Date.now()}-${Math.floor(Math.random() * 10000)}`;

  if (isPostgres) {
    const res = await pgPool.query(
      `INSERT INTO customer_documents (id, user_id, category, original_name, stored_name, mime_type, file_size, description, status, admin_note, created_at, updated_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, '', $10, $11)
       RETURNING *;`,
      [id, userId, category, originalName, storedName, mimeType, fileSize, description, status, now, now]
    );
    return mapDocumentRow(res.rows[0]);
  }

  sqliteDb
    .prepare(
      `INSERT INTO customer_documents (id, user_id, category, original_name, stored_name, mime_type, file_size, description, status, admin_note, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, '', ?, ?)`
    )
    .run(id, userId, category, originalName, storedName, mimeType, fileSize, description, status, now, now);

  const created = sqliteDb.prepare('SELECT * FROM customer_documents WHERE id = ?').get(id);
  return mapDocumentRow(created);
}

export async function updateDocumentStatus(id, { status, adminNote }) {
  const now = new Date().toISOString();
  if (isPostgres) {
    const res = await pgPool.query(
      `UPDATE customer_documents
       SET status = COALESCE($1, status),
           admin_note = COALESCE($2, admin_note),
           updated_at = $3
       WHERE id = $4
       RETURNING *;`,
      [status ?? null, adminNote ?? null, now, id]
    );
    return res.rows.length ? mapDocumentRow(res.rows[0]) : null;
  }

  const current = sqliteDb.prepare('SELECT * FROM customer_documents WHERE id = ?').get(id);
  if (!current) return null;

  sqliteDb
    .prepare(
      `UPDATE customer_documents
       SET status = ?, admin_note = ?, updated_at = ?
       WHERE id = ?`
    )
    .run(status ?? current.status, adminNote ?? current.admin_note, now, id);

  const updated = sqliteDb.prepare('SELECT * FROM customer_documents WHERE id = ?').get(id);
  return mapDocumentRow(updated);
}

export async function deleteDocument(id) {
  if (isPostgres) {
    const res = await pgPool.query(
      'DELETE FROM customer_documents WHERE id = $1 RETURNING *',
      [id]
    );
    return res.rows.length ? mapDocumentRow(res.rows[0]) : null;
  }
  const existing = sqliteDb.prepare('SELECT * FROM customer_documents WHERE id = ?').get(id);
  if (!existing) return null;
  sqliteDb.prepare('DELETE FROM customer_documents WHERE id = ?').run(id);
  return mapDocumentRow(existing);
}
