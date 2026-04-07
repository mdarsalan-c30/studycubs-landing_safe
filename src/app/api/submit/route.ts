import { google } from "googleapis";
import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { v4 as uuidv4 } from "uuid";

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
  try {
    const body = await req.json();
    const { name, email, phone, course, grade, parent, date, time } = body as SheetForm;

    // --- 1. Save to MySQL Database (LMS) ---
    try {
      // Ensure Table Exists
      await db.execute(`
        CREATE TABLE IF NOT EXISTS Trial (
          id VARCHAR(191) PRIMARY KEY,
          childName VARCHAR(191) NOT NULL,
          parentName VARCHAR(191),
          email VARCHAR(191),
          phone VARCHAR(191) NOT NULL,
          course VARCHAR(191) NOT NULL,
          grade VARCHAR(191),
          preferredDate VARCHAR(191),
          preferredTime VARCHAR(191),
          status ENUM('NEW', 'CONTACTED', 'NOT_ANSWERED', 'RING_BELL', 'FOLLOW_UP_1', 'FOLLOW_UP_2', 'CONVERTED') DEFAULT 'NEW',
          notes TEXT,
          createdAt DATETIME(3) DEFAULT CURRENT_TIMESTAMP(3),
          updatedAt DATETIME(3) DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3)
        )
      `);

      const trialId = `trial_${uuidv4()}`;
      await db.execute(
        `INSERT INTO Trial (id, childName, parentName, email, phone, course, grade, preferredDate, preferredTime) 
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [trialId, name, parent || '', email || '', phone, course, grade || '', date || '', time || '']
      );
      console.log("✅ Successfully saved to MySQL Database");
    } catch (dbError: any) {
      console.error("❌ MySQL Database Error (Site stays up):", dbError.message || dbError);
      // We don't throw here so Google Sheets can still work and site stays up
    }

    // --- 2. Save to Google Sheets (Fallback/Backup) ---
    try {
      const creds = {
        client_email: process.env.GOOGLE_CLIENT_EMAIL,
        private_key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
      };

      const auth = new google.auth.GoogleAuth({
        credentials: creds,
        scopes: [
          "https://www.googleapis.com/auth/drive",
          "https://www.googleapis.com/auth/drive.file",
          "https://www.googleapis.com/auth/spreadsheets",
        ],
      });

      const sheets = google.sheets({ version: "v4", auth });
      const range = "Sheet1!A2";
      const values = [[name, email, phone, course, grade, parent, date, time]];

      await sheets.spreadsheets.values.append({
        spreadsheetId: process.env.GOOGLE_SHEET_ID,
        range,
        valueInputOption: "USER_ENTERED",
        requestBody: {
          values,
        },
      });
      console.log("✅ Successfully saved to Google Sheets");
    } catch (sheetError) {
      console.error("❌ Google Sheets Error:", sheetError);
    }

    return NextResponse.json({
      success: true,
      message: "Trial booking received successfully!"
    });

  } catch (error: any) {
    console.error("❌ API Submission Error:", error);
    return NextResponse.json(
      { success: false, message: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}
