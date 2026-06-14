import "dotenv/config";
import mysql from "mysql2/promise";

const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  port: parseInt(process.env.DB_PORT || "3306"),
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "Ekanemiboro121",
  database: process.env.DB_NAME || "mhob_db",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

pool.on("error", (err) => {
  console.error("Unexpected database pool error:", err);
});

export async function createTables() {
  const connection = await pool.getConnection();
  try {
    await connection.query(`
      CREATE TABLE IF NOT EXISTS users (
        id VARCHAR(36) PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL UNIQUE,
        role VARCHAR(50) NOT NULL DEFAULT 'Editor',
        status VARCHAR(50) NOT NULL DEFAULT 'Active',
        password VARCHAR(255) NOT NULL
      )
    `);
    await connection.query(`
      CREATE TABLE IF NOT EXISTS leads (
        id VARCHAR(36) PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL,
        type VARCHAR(100) NOT NULL DEFAULT 'General',
        message TEXT,
        status VARCHAR(50) NOT NULL DEFAULT 'New',
        date VARCHAR(50) NOT NULL,
        replies TEXT
      )
    `);
      try {
        await connection.query(`ALTER TABLE leads ADD COLUMN replies TEXT`);
      } catch (_) {
        // column already exists
      }
    await connection.query(`
      CREATE TABLE IF NOT EXISTS services (
        id VARCHAR(36) PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        icon VARCHAR(100) DEFAULT 'Compass',
        description TEXT,
        features TEXT,
        pricingNote TEXT,
        ctaLink VARCHAR(255) DEFAULT '/contact',
        status VARCHAR(50) NOT NULL DEFAULT 'Active'
      )
    `);
    await connection.query(`
      CREATE TABLE IF NOT EXISTS blog_posts (
        id VARCHAR(36) PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        category VARCHAR(100) DEFAULT 'General',
        excerpt TEXT,
        content TEXT,
        image VARCHAR(500) DEFAULT '',
        status VARCHAR(50) NOT NULL DEFAULT 'Draft',
        date VARCHAR(50) NOT NULL,
        metaTitle VARCHAR(255) DEFAULT '',
        metaDescription TEXT
      )
    `);
    await connection.query(`
      CREATE TABLE IF NOT EXISTS settings (
        id VARCHAR(36) PRIMARY KEY,
        siteName VARCHAR(255) DEFAULT '',
        tagline VARCHAR(255) DEFAULT '',
        email VARCHAR(255) DEFAULT '',
        phone VARCHAR(100) DEFAULT '',
        address VARCHAR(500) DEFAULT '',
        instagram VARCHAR(255) DEFAULT '',
        linkedin VARCHAR(255) DEFAULT '',
        twitter VARCHAR(255) DEFAULT '',
        defaultMetaTitle VARCHAR(255) DEFAULT '',
        defaultMetaDescription TEXT,
        notificationsEnabled TINYINT(1) DEFAULT 1,
        notifyNewLead TINYINT(1) DEFAULT 1,
        notifyNewInquiry TINYINT(1) DEFAULT 1,
        notifyContactForm TINYINT(1) DEFAULT 1,
        notificationEmail VARCHAR(255) DEFAULT ''
      )
    `);
    await connection.query(`
      CREATE TABLE IF NOT EXISTS content (
        id VARCHAR(36) PRIMARY KEY,
        homepage TEXT,
        about TEXT,
        training TEXT,
        ecosystem TEXT
      )
    `);
    await connection.query(`
      CREATE TABLE IF NOT EXISTS portfolio (
        id VARCHAR(36) PRIMARY KEY,
        client VARCHAR(255) NOT NULL,
        service VARCHAR(255) NOT NULL,
        result TEXT,
        image VARCHAR(500) DEFAULT '',
        description TEXT,
        status VARCHAR(50) NOT NULL DEFAULT 'Active',
        date VARCHAR(50) NOT NULL,
        order_index INT DEFAULT 0
      )
    `);
    console.log("Database tables created successfully");
  } finally {
    connection.release();
  }
}

function quoteIdent(name) {
  return "`" + name.replace(/`/g, "``") + "`";
}

export async function getAll(table) {
  const [rows] = await pool.query(`SELECT * FROM ${quoteIdent(table)}`);
  return rows;
}

export async function getById(table, id) {
  const [rows] = await pool.query(`SELECT * FROM ${quoteIdent(table)} WHERE id = ?`, [id]);
  return rows[0] || null;
}

export async function create(table, data) {
  const keys = Object.keys(data);
  const values = Object.values(data);
  const placeholders = keys.map(() => "?").join(", ");
  const [result] = await pool.query(
    `INSERT INTO ${quoteIdent(table)} (${keys.map(k => quoteIdent(k)).join(", ")}) VALUES (${placeholders})`,
    values,
  );
  return { id: data.id, ...data };
}

export async function update(table, id, updates) {
  const existing = await getById(table, id);
  if (!existing) return null;
  const merged = { ...existing, ...updates };
  const keys = Object.keys(merged);
  const values = Object.values(merged);
  const setClause = keys.map((k) => `${quoteIdent(k)} = ?`).join(", ");
  await pool.query(
    `UPDATE ${quoteIdent(table)} SET ${setClause} WHERE id = ?`,
    [...values, id],
  );
  return merged;
}

export async function remove(table, id) {
  const existing = await getById(table, id);
  if (!existing) return false;
  await pool.query(`DELETE FROM ${quoteIdent(table)} WHERE id = ?`, [id]);
  return true;
}

export default { getAll, getById, create, update, remove };
