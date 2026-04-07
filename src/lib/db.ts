import mysql from 'mysql2/promise';

const dbConfig = {
  // Use 127.0.0.1 for Hostinger internal connectivity
  host: process.env.DB_HOST === 'studycubs.com' ? '127.0.0.1' : (process.env.DB_HOST || '127.0.0.1'),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: parseInt(process.env.DB_PORT || '3306'),
};

const pool = mysql.createPool({
  ...dbConfig,
  waitForConnections: true,
  connectionLimit: 5,
  queueLimit: 0,
  enableKeepAlive: true,
  connectTimeout: 10000,
});

export const db = {
  execute: async (sql: string, params?: any[]) => {
    try {
      const [result]: any = await pool.execute(sql, params);
      return result;
    } catch (error) {
      console.error('[Landing DB Error]', error);
      throw error;
    }
  },
  pool
};

export default db;
