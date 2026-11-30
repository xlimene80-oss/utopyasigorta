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

// Initialize Database connection
export async function initDb() {
  if (databaseUrl && (databaseUrl.startsWith('postgres://') || databaseUrl.startsWith('postgresql://'))) {
    isPostgres = true;
    console.log('[DB] PostgreSQL bağlantısı kuruluyor (DATABASE_URL)...');

    // Render PostgreSQL requires SSL in production
    const isRender = process.env.RENDER || databaseUrl.includes('render.com');
    pgPool = new Pool({
      connectionString: databaseUrl,
      ssl: isRender ? { rejectUnauthorized: false } : undefined,
    });

    // Test connection
    const client = await pgPool.connect();
    try {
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
          kvkk_version VARCHAR(32) DEFAULT '1.0',
          created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
          updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
        );
      `);

      // Add columns if table already existed without them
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
            ALTER TABLE leads ADD COLUMN kvkk_version VARCHAR(32) DEFAULT '1.0';
          EXCEPTION WHEN duplicate_column THEN END;
        END $$;
      `);

      console.log('[DB] PostgreSQL "leads" tablosu hazır.');
    } finally {
      client.release();
    }
  } else {
    // Local SQLite fallback using Node 22+ built-in node:sqlite
    console.log('[DB] DATABASE_URL bulunamadı. Yerel SQLite veritabanı başlatılıyor...');
    const { DatabaseSync } = await import('node:sqlite');
    const dataDir = path.join(__dirname, 'data');
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }

    const sqlitePath = path.join(dataDir, 'utopya.db');
    sqliteDb = new DatabaseSync(sqlitePath);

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
        kvkk_version TEXT DEFAULT '1.0',
        created_at TEXT DEFAULT CURRENT_TIMESTAMP,
        updated_at TEXT DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Migration for existing SQLite table
    const columns = sqliteDb.prepare("PRAGMA table_info(leads)").all().map(c => c.name);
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
      sqliteDb.exec("ALTER TABLE leads ADD COLUMN kvkk_version TEXT DEFAULT '1.0'");
    }

    console.log(`[DB] Yerel SQLite "leads" tablosu hazır (${sqlitePath}).`);

    // Seed sample leads if table is empty
    const countRow = sqliteDb.prepare('SELECT count(*) as count FROM leads').get();
    if (countRow && countRow.count === 0) {
      const insert = sqliteDb.prepare(`
        INSERT INTO leads (id, reference_no, full_name, phone, product_type, source, message, details, status, admin_note, kvkk_consent, marketing_consent, consent_timestamp, kvkk_version, created_at, updated_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `);
      const now = new Date().toISOString();
      insert.run(
        'lead-seed-1',
        'UTO-849201',
        'Ahmet Yılmaz',
        '0532 555 44 33',
        'kasko',
        'hero_form',
        'Renault Megane kasko teklifi rica ediyorum.',
        JSON.stringify({ plateNumber: '34 AB 1234', documentSerial: 'TR 987654' }),
        'Yeni',
        'Sistem başlangıç kaydı.',
        1,
        1,
        now,
        '1.0',
        now,
        now
      );
      insert.run(
        'lead-seed-2',
        'UTO-391823',
        'Zeynep Kaya',
        '0533 111 22 33',
        'saglik',
        'advisor_widget',
        'Ailem için tamamlayıcı sağlık sigortası teklifi almak istiyorum.',
        JSON.stringify({ healthType: 'tamamlayici', birthYear: '1990' }),
        'Arandı',
        'Müşteri ile ilk görüşme yapıldı. Teklif hazırlanıyor.',
        1,
        0,
        now,
        '1.0',
        now,
        now
      );
      console.log('[DB] Örnek başlangıç lead kayıtları eklendi.');
    }
  }
}

// Helper to normalize lead format across engines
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
    marketingConsent: row.marketing_consent === 1 || row.marketing_consent === true || row.marketing_consent === 'true',
    consentTimestamp: row.consent_timestamp || row.created_at,
    kvkkVersion: row.kvkk_version || '1.0',
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export async function getAllLeads() {
  if (isPostgres) {
    const res = await pgPool.query('SELECT * FROM leads ORDER BY created_at DESC');
    return res.rows.map(mapRowToLead);
  } else {
    const rows = sqliteDb.prepare('SELECT * FROM leads ORDER BY created_at DESC').all();
    return rows.map(mapRowToLead);
  }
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
  kvkkVersion = '1.0',
}) {
  const now = new Date().toISOString();
  const leadId = id || `lead-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
  const refNo = referenceNo || `UTO-${Math.floor(100000 + Math.random() * 900000)}`;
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
  } else {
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
  } else {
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
}

export async function deleteLead(id) {
  if (isPostgres) {
    const res = await pgPool.query('DELETE FROM leads WHERE id = $1 RETURNING *;', [id]);
    return res.rows.length > 0;
  } else {
    const res = sqliteDb.prepare('DELETE FROM leads WHERE id = ?').run(id);
    return res.changes > 0;
  }
}

export async function closeDb() {
  if (isPostgres && pgPool) {
    await pgPool.end();
  } else if (sqliteDb) {
    sqliteDb.close();
  }
}
