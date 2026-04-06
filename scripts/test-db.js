const mysql = require('mysql2/promise');
require('dotenv').config({ path: '.env.local' });

async function testConnection() {
  console.log('Testing DB connection with environment variables...');
  console.log('Host:', process.env.DB_HOST);
  console.log('User:', process.env.DB_USER);
  console.log('Database:', process.env.DB_NAME);

  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      connectTimeout: 10000,
    });
    console.log('SUCCESS: Connection established.');
    
    console.log('Ensuring Trial table exists...');
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS Trial (
        id VARCHAR(255) PRIMARY KEY,
        childName VARCHAR(255) NOT NULL,
        parentName VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL,
        phone VARCHAR(50) NOT NULL,
        course VARCHAR(255) NOT NULL,
        grade VARCHAR(50) NOT NULL,
        preferredDate VARCHAR(100) NOT NULL,
        preferredTime VARCHAR(100) NOT NULL,
        status ENUM('NEW', 'CONTACTED', 'NOT_ANSWERED', 'RING_BELL', 'FOLLOW_UP_1', 'FOLLOW_UP_2', 'CONVERTED') DEFAULT 'NEW',
        notes TEXT,
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log('SUCCESS: Trial table is ready.');
    await connection.end();
  } catch (err) {
    console.error('FAILURE:', err.message);
    if (err.code === 'ECONNREFUSED' || err.code === 'ETIMEDOUT') {
      console.error('HINT: Your local IP might not be whitelisted in Hostinger Remote MySQL.');
    }
  }
}

testConnection();
