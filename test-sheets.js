const { google } = require("googleapis");
require("dotenv").config({ path: ".env.local" });

async function test() {
  let privateKey = process.env.GOOGLE_PRIVATE_KEY;
  if (privateKey?.startsWith('"') && privateKey?.endsWith('"')) {
    privateKey = privateKey.substring(1, privateKey.length - 1);
  }

  const creds = {
    client_email: process.env.GOOGLE_CLIENT_EMAIL,
    private_key: privateKey?.replace(/\\n/g, "\n"),
  };

  console.log("Testing Google Sheets connection...");
  console.log("Client Email:", creds.client_email);
  console.log("Sheet ID:", process.env.GOOGLE_SHEET_ID);
  console.log("Private Key starts with:", creds.private_key?.substring(0, 30));

  try {
    const auth = new google.auth.GoogleAuth({
      credentials: creds,
      scopes: [
        "https://www.googleapis.com/auth/spreadsheets",
      ],
    });

    const sheets = google.sheets({ version: "v4", auth });
    const response = await sheets.spreadsheets.values.append({
      spreadsheetId: process.env.GOOGLE_SHEET_ID,
      range: "A1:H1",
      valueInputOption: "USER_ENTERED",
      requestBody: {
        values: [["Test", "Test", "Test", "Test", "Test", "Test", "Test", "Test"]],
      },
    });

    console.log("Success! Response status:", response.status);
  } catch (error) {
    console.error("Error detected:");
    console.error(error.message);
    if (error.response) {
      console.error("Response data:", error.response.data);
    }
  }
}

test();
