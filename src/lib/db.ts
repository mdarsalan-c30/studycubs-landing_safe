let pool: any = null;

const getPool = async () => {
  if (pool) return pool;

  // ONLY import mysql2 when absolutely needed (not at top-level)
  const mysql = (await import('mysql2/promise')).default;

  const dbConfig = {
    // Force 127.0.0.1 for Hostinger internal connectivity
    host: process.env.DB_HOST === 'studycubs.com' ? '127.0.0.1' : (process.env.DB_HOST || '127.0.0.1'),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: parseInt(process.env.DB_PORT || '3306'),
  };

  if (!dbConfig.user || !dbConfig.database) {
    console.warn('[Landing DB] Credentials missing.');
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
    try {
      const activePool = await getPool();
      if (!activePool) {
        console.error('[Landing DB] No pool available.');
        return null;
      }
      const [result]: any = await activePool.execute(sql, params);
      return result;
    } catch (error) {
      console.error('[Landing DB Error]', error);
      return null;
    }
  }
};

export default db;
