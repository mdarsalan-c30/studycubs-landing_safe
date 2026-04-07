import mysql from 'mysql2/promise';

let pool: mysql.Pool | null = null;

const getPool = () => {
  if (pool) return pool;

  const dbConfig = {
    // Force 127.0.0.1 for Hostinger internal connectivity
    host: process.env.DB_HOST === 'studycubs.com' ? '127.0.0.1' : (process.env.DB_HOST || '127.0.0.1'),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: parseInt(process.env.DB_PORT || '3306'),
  };

  // Only create pool if we have essential credentials
  if (!dbConfig.user || !dbConfig.database) {
    console.warn('[Landing DB] Essential credentials missing. DB will not be connected.');
    return null;
  }

  try {
    pool = mysql.createPool({
      ...dbConfig,
      waitForConnections: true,
      connectionLimit: 5,
      queueLimit: 0,
      enableKeepAlive: true,
      connectTimeout: 10000,
    });
    return pool;
  } catch (err) {
    console.error('[Landing DB] Failed to create pool:', err);
    return null;
  }
};

export const db = {
  execute: async (sql: string, params?: any[]) => {
    const activePool = getPool();
    if (!activePool) {
      console.error('[Landing DB] No active connection pool available.');
      throw new Error('Database connection is not configured.');
    }
    
    try {
      const [result]: any = await activePool.execute(sql, params);
      return result;
    } catch (error) {
      console.error('[Landing DB Error]', error);
      throw error;
    }
  },
  get pool() {
    return getPool();
  }
};

export default db;
