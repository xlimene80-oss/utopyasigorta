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

      console.log('[DB] ✅ PostgreSQL "leads" ve "site_settings" tabloları hazır.');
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

    console.log(`[DB] ✅ Yerel SQLite "leads" ve "site_settings" tabloları hazır (${sqlitePath}).`);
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
