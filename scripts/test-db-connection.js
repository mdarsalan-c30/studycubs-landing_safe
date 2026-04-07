const mysql = require('mysql2/promise');
const dotenv = require('dotenv');
const path = require('path');

// Load env from .env.local
dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });

async function testConnection() {
  console.log("🔍 Checking Database Connection...");
  console.log(`📡 Host: ${process.env.DB_HOST}`);
  console.log(`👤 User: ${process.env.DB_USER}`);
  console.log(`📂 DB: ${process.env.DB_NAME}`);

  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST || '127.0.0.1',
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      connectTimeout: 10000,
    });

    console.log("✅ SUCCESS: Connected to the database!");

    // Check if Trial table exists
    const [rows] = await connection.execute("SHOW TABLES LIKE 'Trial'");
    if (rows.length > 0) {
      console.log("📊 Table 'Trial' exists.");
      const [countRows] = await connection.execute("SELECT COUNT(*) as count FROM Trial");
      console.log(`📈 Current Row Count in Trial: ${countRows[0].count}`);
    } else {
      console.log("❌ ERROR: Table 'Trial' does NOT exist!");
    }

    await connection.end();
  } catch (error) {
    console.error("❌ CONNECTION FAILED:", error.message);
    if (error.code === 'ECONNREFUSED') {
      console.log("💡 Suggestion: Try changing DB_HOST to '127.0.0.1' in .env.local");
    }
  }
}

testConnection();
