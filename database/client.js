const { Pool } = require('pg');
const dotenv = require('dotenv');

dotenv.config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false
  }
});

async function initializeTables() {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS extractions (
        id SERIAL PRIMARY KEY,
        filename TEXT NOT NULL,
        extraction_date TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
      )
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS menu_items (
        id SERIAL PRIMARY KEY,
        extraction_id INTEGER REFERENCES extractions(id) ON DELETE CASCADE,
        name TEXT NOT NULL,
        description TEXT,
        price TEXT,
        category TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    console.log('Database tables initialized successfully');
    return true;
  } catch (error) {
    console.error('Error initializing database tables:', error);
    return false;
  }
}

async function storeMenuItems(menuData, filename) {
  const client = await pool.connect();
  
  try {
    await client.query('BEGIN');
    
    const extractionResult = await client.query(
      'INSERT INTO extractions (filename, extraction_date) VALUES ($1, NOW()) RETURNING id',
      [filename]
    );
    
    const extractionId = extractionResult.rows[0].id;
    
    if (menuData && menuData.menuItems && menuData.menuItems.length > 0) {
      for (const item of menuData.menuItems) {
        await client.query(
          'INSERT INTO menu_items (extraction_id, name, description, price, category) VALUES ($1, $2, $3, $4, $5)',
          [extractionId, item.name, item.description || null, item.price || null, item.category || null]
        );
      }
    }
    
    await client.query('COMMIT');
    return true;
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Error storing menu items:', error);
    return false;
  } finally {
    client.release();
  }
}

async function getExtractions() {
  try {
    const result = await pool.query('SELECT * FROM extractions ORDER BY extraction_date DESC');
    return result.rows;
  } catch (error) {
    console.error('Error getting extractions:', error);
    return [];
  }
}

async function getMenuItems(extractionId) {
  try {
    const result = await pool.query('SELECT * FROM menu_items WHERE extraction_id = $1', [extractionId]);
    return result.rows;
  } catch (error) {
    console.error('Error getting menu items:', error);
    return [];
  }
}

module.exports = {
  initializeTables,
  storeMenuItems,
  getExtractions,
  getMenuItems
};