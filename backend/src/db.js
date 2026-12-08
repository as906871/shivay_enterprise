const { Pool, Client } = require('pg');
const bcrypt = require('bcryptjs');

// On Render (or any host) a single DATABASE_URL is provided; locally we use DB_* values.
const DATABASE_URL = process.env.DATABASE_URL;
const ssl = process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : undefined;

const baseConfig = {
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 5432,
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || '',
};
const dbName = process.env.DB_NAME || 'shivay_construction';

const pool = DATABASE_URL
  ? new Pool({ connectionString: DATABASE_URL, ssl })
  : new Pool({ ...baseConfig, database: dbName });

// The sections an admin can publish content to. Keep in sync with the frontend.
const SECTIONS = ['services', 'projects', 'testimonials', 'team'];

async function ensureDatabase() {
  if (DATABASE_URL) return; // hosted databases already exist
  const client = new Client({ ...baseConfig, database: 'postgres' });
  await client.connect();
  try {
    const { rowCount } = await client.query('SELECT 1 FROM pg_database WHERE datname = $1', [dbName]);
    if (rowCount === 0) {
      // Identifiers cannot be parameterised; dbName comes from our own env file.
      await client.query(`CREATE DATABASE "${dbName.replace(/"/g, '')}"`);
      console.log(`Created database "${dbName}"`);
    }
  } finally {
    await client.end();
  }
}

async function ensureSchema() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS admins (
      id SERIAL PRIMARY KEY,
      email VARCHAR(255) UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      created_at TIMESTAMPTZ DEFAULT NOW()
    );

    -- Uploaded images live in the database so they survive redeploys on hosts with temporary disks
    CREATE TABLE IF NOT EXISTS images (
      id SERIAL PRIMARY KEY,
      mime VARCHAR(40) NOT NULL,
      data BYTEA NOT NULL,
      created_at TIMESTAMPTZ DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS entries (
      id SERIAL PRIMARY KEY,
      section VARCHAR(40) NOT NULL,
      title VARCHAR(200) NOT NULL,
      subtitle VARCHAR(200),
      description TEXT NOT NULL,
      image_url TEXT,
      sort_order INTEGER DEFAULT 0,
      created_at TIMESTAMPTZ DEFAULT NOW(),
      updated_at TIMESTAMPTZ DEFAULT NOW()
    );
    CREATE INDEX IF NOT EXISTS idx_entries_section ON entries(section);

    CREATE TABLE IF NOT EXISTS queries (
      id SERIAL PRIMARY KEY,
      name VARCHAR(120) NOT NULL,
      email VARCHAR(255) NOT NULL,
      phone VARCHAR(30),
      service VARCHAR(120),
      budget VARCHAR(60),
      message TEXT NOT NULL,
      status VARCHAR(20) DEFAULT 'new',
      created_at TIMESTAMPTZ DEFAULT NOW()
    );
  `);
}

async function ensureAdmin() {
  const email = (process.env.ADMIN_EMAIL || 'admin@shivayconstruction.com').toLowerCase();
  const password = process.env.ADMIN_PASSWORD || 'Admin@123';
  const { rowCount } = await pool.query('SELECT 1 FROM admins LIMIT 1');
  if (rowCount === 0) {
    const hash = await bcrypt.hash(password, 10);
    await pool.query('INSERT INTO admins (email, password_hash) VALUES ($1, $2)', [email, hash]);
    console.log(`Created admin account: ${email}`);
  }
}

async function initDb() {
  await ensureDatabase();
  await ensureSchema();
  await ensureAdmin();
}

module.exports = { pool, initDb, SECTIONS };
