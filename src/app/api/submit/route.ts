import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { v4 as uuidv4 } from "uuid";

export type TrialForm = {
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
    const { name, email, phone, course, grade, parent, date, time } = body as TrialForm;

    // --- Save to MySQL Database (LMS) ---
    try {
      // Ensure Table Exists structure first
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
        [trialId, name, parent || '', email || '', phone || '', course, grade || '', date || '', time || '']
      );
      console.log("✅ Successfully saved to MySQL Database");

      return NextResponse.json({ 
        success: true, 
        message: "Trial booking received successfully!" 
      });

    } catch (dbError: any) {
      console.error("❌ MySQL Database Error:", dbError.message || dbError);
      
      // If DB fails, we still return a generic success to the user to avoid 500/503 errors, 
      // but we log it for admin investigation.
      return NextResponse.json({ 
        success: false, 
        message: "We encountered an issue, but our team will contact you shortly." 
      }, { status: 200 }); // Status 200 to keep the UI from showing a crash
    }

  } catch (error: any) {
    console.error("❌ API Submission Error:", error.message || error);
    return NextResponse.json(
      { success: false, message: "Server error. Please try again later." }, 
      { status: 200 } // Always return 200 to prevent Hostinger from showing 503 page
    );
  }
}
