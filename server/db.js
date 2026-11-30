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
          created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
          updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
        );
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
        created_at TEXT DEFAULT CURRENT_TIMESTAMP,
        updated_at TEXT DEFAULT CURRENT_TIMESTAMP
      );
    `);
    console.log(`[DB] Yerel SQLite "leads" tablosu hazır (${sqlitePath}).`);

    // Seed sample leads if table is empty
    const countRow = sqliteDb.prepare('SELECT count(*) as count FROM leads').get();
    if (countRow && countRow.count === 0) {
      const insert = sqliteDb.prepare(`
        INSERT INTO leads (id, reference_no, full_name, phone, product_type, source, message, details, status, admin_note, created_at, updated_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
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
        now,
        now
      );
      insert.run(
        'lead-seed-2',
        'UTO-391824',
        'Zeynep Kaya',
        '0544 333 22 11',
        'saglik',
        'advisor_widget',
        'Tamamlayıcı sağlıkta Acıbadem geçerli mi?',
        JSON.stringify({ healthType: 'tamamlayici', birthYear: '1992' }),
        'Arandı',
        'Anadolu Sigorta ve Allianz teklifleri iletildi.',
        now,
        now
      );
      console.log('[DB] Örnek başlangıç lead kayıtları oluşturuldu.');
    }
  }
}

// Convert DB row to frontend lead model
function mapRowToLead(row) {
  if (!row) return null;
  let parsedDetails = {};
  if (row.details) {
    if (typeof row.details === 'object') {
      parsedDetails = row.details;
    } else {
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
}) {
  const now = new Date().toISOString();
  const leadId = id || `lead-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
  const refNo = referenceNo || `UTO-${Math.floor(100000 + Math.random() * 900000)}`;
  const detailsJson = typeof details === 'object' ? JSON.stringify(details) : '{}';

  if (isPostgres) {
    const query = `
      INSERT INTO leads (id, reference_no, full_name, phone, product_type, source, message, details, status, admin_note, created_at, updated_at)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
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
      now,
      now,
    ]);
    return mapRowToLead(res.rows[0]);
  } else {
    const insert = sqliteDb.prepare(`
      INSERT INTO leads (id, reference_no, full_name, phone, product_type, source, message, details, status, admin_note, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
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
    let query = 'UPDATE leads SET updated_at = $1';
    const values = [now];
    let paramIndex = 2;

    if (status !== undefined) {
      query += `, status = $${paramIndex}`;
      values.push(status);
      paramIndex++;
    }
    if (adminNote !== undefined) {
      query += `, admin_note = $${paramIndex}`;
      values.push(adminNote);
      paramIndex++;
    }

    query += ` WHERE id = $${paramIndex} RETURNING *;`;
    values.push(id);

    const res = await pgPool.query(query, values);
    return mapRowToLead(res.rows[0]);
  } else {
    const existing = sqliteDb.prepare('SELECT * FROM leads WHERE id = ?').get(id);
    if (!existing) return null;

    const newStatus = status !== undefined ? status : existing.status;
    const newAdminNote = adminNote !== undefined ? adminNote : existing.admin_note;

    sqliteDb
      .prepare('UPDATE leads SET status = ?, admin_note = ?, updated_at = ? WHERE id = ?')
      .run(newStatus, newAdminNote, now, id);

    const updated = sqliteDb.prepare('SELECT * FROM leads WHERE id = ?').get(id);
    return mapRowToLead(updated);
  }
}

export async function deleteLead(id) {
  if (isPostgres) {
    const res = await pgPool.query('DELETE FROM leads WHERE id = $1 RETURNING id', [id]);
    return res.rowCount > 0;
  } else {
    const info = sqliteDb.prepare('DELETE FROM leads WHERE id = ?').run(id);
    return info.changes > 0;
  }
}

export async function closeDb() {
  if (isPostgres && pgPool) {
    await pgPool.end();
  } else if (sqliteDb) {
    sqliteDb.close();
  }
}
