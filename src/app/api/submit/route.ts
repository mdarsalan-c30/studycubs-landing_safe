import { google } from "googleapis";
import { NextRequest, NextResponse } from "next/server";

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

    return NextResponse.json({ 
      success: true, 
      message: "Trial booking received successfully!" 
    });

  } catch (error: any) {
    console.error("Error submitting to Google Sheets:", error);
    return NextResponse.json(
      { success: false, message: error.message || "Internal server error" }, 
      { status: 500 }
    );
  }
}
