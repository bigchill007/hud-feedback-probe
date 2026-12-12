/**
 * Saves each response from the smart glasses feedback form into this Google Sheet.
 * Setup: see SETUP.md. Deploy as a web app (Execute as: Me, Who has access: Anyone).
 */
// Leave SHEET_ID empty when the script is made from the sheet (Extensions > Apps Script).
// For a standalone script, paste the sheet's ID (the long code in its link).
const SHEET_ID = '';
const SHEET_NAME = 'Responses';
const COLUMNS = [
  ['timestamp', 'Submitted'],
  ['role', 'Role'],
  ['name', 'Name'],
  ['version_choice', 'Part 1: A or B'],
  ['version_why', 'Part 1: why'],
  ['A_let_them_talk', 'A. Let them talk'],
  ['A_why', 'A: why'],
  ['B_summarize', 'B. Summarize or close out'],
  ['B_why', 'B: why'],
  ['C_feeling', 'C. Acknowledge a feeling'],
  ['C_why', 'C: why'],
  ['D_say_why', 'D. Say why'],
  ['D_why', 'D: why'],
  ['E_jargon', 'E. Too much jargon'],
  ['E_why', 'E: why'],
  ['F_ask_view', 'F. Ask their view'],
  ['F_why', 'F: why'],
  ['alike', 'Symbols that look alike'],
  ['missing_or_drop', 'Cue missing or to drop'],
  ['anything_else', 'Anything else'],
  ['form_version', 'Form version']
];

function sheet_() {
  const ss = SHEET_ID ? SpreadsheetApp.openById(SHEET_ID) : SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.getSheets()[0];
    sh.setName(SHEET_NAME);
  }
  if (sh.getLastRow() === 0) {
    const head = sh.getRange(1, 1, 1, COLUMNS.length);
    head.setValues([COLUMNS.map(function (c) { return c[1]; })]);
    head.setFontWeight('bold').setFontColor('#ffffff').setBackground('#005a65').setWrap(true).setVerticalAlignment('middle');
    sh.setFrozenRows(1);
    sh.setFrozenColumns(2);
    sh.setRowHeight(1, 40);
    sh.setColumnWidth(1, 150);
    sh.setColumnWidths(2, COLUMNS.length - 1, 190);
    sh.getRange('A:A').setNumberFormat('d mmm yyyy, h:mm am/pm');
  }
  return sh;
}

/** Run once from the editor to create the formatted header row. */
function setup() {
  sheet_();
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sh = sheet_();
    let data = {};
    try { data = JSON.parse((e && e.postData && e.postData.contents) || '{}'); } catch (err) { data = {}; }
    if (data.website) return ContentService.createTextOutput('ok'); // spam trap
    const row = COLUMNS.map(function (c) {
      if (c[0] === 'timestamp') return new Date();
      let v = data[c[0]] == null ? '' : String(data[c[0]]).slice(0, 2000);
      if (/^[=+\-@]/.test(v)) v = "'" + v; // stop text being read as a formula
      return v;
    });
    sh.appendRow(row);
    sh.getRange(sh.getLastRow(), 1, 1, COLUMNS.length).setWrap(true).setVerticalAlignment('top');
    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return ContentService.createTextOutput('The feedback form collector is running.');
}
