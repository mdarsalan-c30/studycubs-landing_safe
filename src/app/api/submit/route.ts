import { NextRequest, NextResponse } from "next/server";
import mysql from "mysql2/promise";
import { v4 as uuidv4 } from 'uuid';

export type SheetForm = {
  name: string;
  email: string;
  phone: string;
  course: string;
  grade: string;
  parent: string;
  date: string;
  time: string;
};

export async function POST(req: NextRequest) {
  let connection;
  try {
    const body = await req.json();
    const { name, email, phone, course, grade, parent, date, time } =
      body as SheetForm;

    console.log("[DB PRE-CHECK] Validating database connection to host:", process.env.DB_HOST);

    // Use discrete database credentials
    const dbConfig = {
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      connectTimeout: 20000, // Increased timeout for potentially slow remote DB
    };

    try {
      console.log("[DB CONNECT] Attempting connection...");
      connection = await mysql.createConnection(dbConfig);
      console.log("[DB CONNECT] Success!");
    } catch (connErr: any) {
      console.error("[DB CONNECT FAILED]:", connErr);
      throw new Error(`Database connection failed: ${connErr.message} (Code: ${connErr.code}). Please verify Remote MySQL IP whitelisting in Hostinger.`);
    }
    
    // Ensure table exists 
    try {
      console.log("[DB SCHEMA] Ensuring Trial table exists...");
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
      console.log("[DB SCHEMA] Table check/creation success!");
    } catch (tblErr: any) {
      console.error("[DB SCHEMA FAILED]:", tblErr);
      throw new Error(`Failed to ensure Trial table exists: ${tblErr.message}`);
    }

    const id = `trial_${uuidv4().substring(0, 8)}`;

    try {
      console.log("[DB INSERT] Attempting to insert trial booking...");
      const sql = `
        INSERT INTO Trial (
          id, childName, parentName, email, phone, course, grade, preferredDate, preferredTime, status
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'NEW')
      `;

      const values = [
        id,
        name,
        parent,
        email,
        phone,
        course,
        grade,
        date,
        time
      ];

      await connection.execute(sql, values);
      console.log("[DB INSERT] Success! ID:", id);
    } catch (insErr: any) {
      console.error("[DB INSERT FAILED]:", insErr);
      throw new Error(`Failed to insert record: ${insErr.message}`);
    }

    return NextResponse.json({ message: "Success", id }, { status: 200 });
  } catch (error: any) {
    console.error("[API TOTAL FAILURE]:", error.message);
    
    const status = 500;
    return NextResponse.json({ 
      error: "Internal Server Error", 
      message: error.message, 
      details: error.code || "UNKNOWN_ERROR" 
    }, { status });
  } finally {
    if (connection) {
      console.log("[DB CLOSE] Closing connection.");
      await connection.end();
    }
  }
}
