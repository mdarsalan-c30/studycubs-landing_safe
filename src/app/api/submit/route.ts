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
      const trialId = `trial_${uuidv4()}`;
      await db.execute(
        `INSERT INTO Trial (id, childName, parentName, email, phone, course, grade, preferredDate, preferredTime) 
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [trialId, name, parent || '', email || '', phone, course, grade || '', date || '', time || '']
      );
      console.log("✅ Successfully saved to MySQL Database");
    } catch (dbError) {
      console.error("❌ MySQL Database Error:", dbError);
      // We don't throw here so Google Sheets can still work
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
