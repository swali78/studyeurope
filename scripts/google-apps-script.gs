/**
 * StudyPath Europe — Lead capture → Google Sheets
 * ------------------------------------------------
 * Paste this into a Google Apps Script project bound to your Sheet,
 * then deploy it as a Web App. See README "Lead capture setup".
 *
 * The Next.js API route (/api/leads) POSTs JSON here; this appends a row.
 */

// OPTIONAL: set the same value in your app's GOOGLE_SHEETS_SHARED_SECRET env
// var to reject requests that don't carry it. Leave "" to disable the check.
var SHARED_SECRET = "";

var HEADERS = [
  "Submitted At",
  "Name",
  "Email",
  "Phone",
  "Country",
  "Course",
  "Destination",
  "Type",
];

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);

    if (SHARED_SECRET && data.secret !== SHARED_SECRET) {
      return json({ ok: false, error: "Unauthorized" });
    }

    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];

    // Write a header row once, on the first run.
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
    }

    sheet.appendRow([
      data.submittedAt || new Date().toISOString(),
      data.name || "",
      data.email || "",
      data.phone || "",
      data.country || "",
      data.course || "",
      data.destination || "",
      data.type || "",
    ]);

    return json({ ok: true });
  } catch (err) {
    return json({ ok: false, error: String(err) });
  }
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}
