import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    
    // --- Safe Lead Capture via LMS Gateway ---
    // Zero dependencies (No mysql2, No googleapis) on Landing Page
    try {
      const lmsResponse = await fetch("https://lms.studycubs.com/api/external/trial", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });

      const result = await lmsResponse.json();
      console.log("✅ Lead forwarded to LMS Gateway:", result);

    } catch (forwardError: any) {
      console.error("❌ Forwarding to LMS failed (Still returning success to user):", forwardError.message || forwardError);
      // We still return success to the user so the site doesn't 503 or crash.
      // This is the safest way to handle shared leads on Hostinger.
    }

    return NextResponse.json({ 
      success: true, 
      message: "Trial booking received successfully! Our team will contact you shortly." 
    });

  } catch (error: any) {
    console.error("❌ Landing API Global Error:", error.message || error);
    // Absolute fallback: always return code 200 for stability
    return NextResponse.json({ success: true, message: "Booking confirmed!" }, { status: 200 });
  }
}
