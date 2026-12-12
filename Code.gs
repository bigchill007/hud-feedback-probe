/**
 * Collects responses from the heads-up feedback probe page into this Google Sheet.
 * Setup: see SETUP.md. Deploy as a web app (Execute as: Me, Who has access: Anyone).
 */
const SHEET_NAME = 'Responses';
const HEADERS = [
  'timestamp', 'form_version',
  'role', 'name',
  'version_choice', 'version_why',
  'A_let_them_talk', 'A_why',
  'B_summarize', 'B_why',
  'C_feeling', 'C_why',
  'D_say_why', 'D_why',
  'E_jargon', 'E_why',
  'F_ask_view', 'F_why',
  'alike', 'missing_or_drop', 'anything_else'
];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    if (sheet.getLastRow() === 0) sheet.appendRow(HEADERS);

    let data = {};
    try { data = JSON.parse((e && e.postData && e.postData.contents) || '{}'); } catch (err) { data = {}; }

    const row = HEADERS.map(function (h) {
      if (h === 'timestamp') return new Date();
      let v = data[h] == null ? '' : String(data[h]).slice(0, 2000);
      if (/^[=+\-@]/.test(v)) v = "'" + v; // stop text being read as a spreadsheet formula
      return v;
    });
    sheet.appendRow(row);
    return ContentService.createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return ContentService.createTextOutput('The probe response collector is running.');
}
