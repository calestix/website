/**
 * ============================================================
 *  CELESTIX — WEBSITE FORMS → GOOGLE SHEET
 * ------------------------------------------------------------
 *  Writes every website form submission as a new row in the
 *  spreadsheet this script is bound to.
 *
 *  Target sheet:
 *  https://docs.google.com/spreadsheets/d/1ycGRwcYKrKYBrl_LbaEP8uPBih_UxWcGG_LpbfVoly0/edit
 *
 *  ------------------------------------------------------------
 *  SETUP (5 minutes, one time)
 *  ------------------------------------------------------------
 *  1. Open the spreadsheet above.
 *  2. Extensions → Apps Script. Delete whatever is in Code.gs
 *     and paste this whole file in. Save (Ctrl+S).
 *  3. Click "Deploy" → "New deployment".
 *  4. Click the gear next to "Select type" → choose "Web app".
 *  5. Set:
 *        Description      : website forms
 *        Execute as       : Me
 *        Who has access   : Anyone            <-- IMPORTANT
 *  6. Click Deploy → Authorize access → pick your Google account →
 *     "Advanced" → "Go to <project> (unsafe)" → Allow.
 *     (That warning is normal for your own private script.)
 *  7. Copy the "Web app URL". It looks like:
 *        https://script.google.com/macros/s/AKfy..../exec
 *  8. Put it in .env.local in the website project:
 *        NEXT_PUBLIC_SHEET_WEBAPP_URL=https://script.google.com/macros/s/AKfy..../exec
 *  9. Restart `npm run dev`. Done — both forms now write to the Sheet.
 *
 *  If you ever change this script, you must Deploy → "Manage
 *  deployments" → edit → "New version" for the change to go live.
 * ============================================================
 */

/** One tab per form, so the two forms do not fight over columns. */
var SHEETS = {
  'Contact Us': ['submittedAt', 'name', 'email', 'company', 'inquiry', 'message'],
  'EPUB to PDF': ['submittedAt', 'name', 'email', 'conversion', 'files', 'message'],
  'Demo Request': [
    'submittedAt',
    'name',
    'email',
    'organisation',
    'candidates',
    'message',
  ],
};

/** Tab used when a submission arrives with an unknown form name. */
var FALLBACK_SHEET = 'Other';

function doPost(e) {
  try {
    var data = parseBody_(e);
    var formName = String(data.form || FALLBACK_SHEET);
    var sheet = getOrCreateSheet_(formName, data);

    var headers = sheet
      .getRange(1, 1, 1, Math.max(sheet.getLastColumn(), 1))
      .getValues()[0];

    var row = headers.map(function (header) {
      var value = data[header];
      if (value === undefined || value === null) return '';
      return String(value);
    });

    sheet.appendRow(row);

    return json_({ ok: true, sheet: sheet.getName() });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  }
}

/** Lets you open the Web App URL in a browser to check it is live. */
function doGet() {
  return json_({ ok: true, status: 'Celestix form endpoint is running' });
}

/** Accepts JSON (text/plain or application/json) or classic form posts. */
function parseBody_(e) {
  if (e && e.postData && e.postData.contents) {
    try {
      return JSON.parse(e.postData.contents);
    } catch (err) {
      // fall through to form-encoded parameters
    }
  }
  return (e && e.parameter) || {};
}

/** Finds the tab for this form, creating it with headers if missing. */
function getOrCreateSheet_(formName, data) {
  var book = SpreadsheetApp.getActiveSpreadsheet();
  var name = SHEETS[formName] ? formName : FALLBACK_SHEET;
  var sheet = book.getSheetByName(name);

  if (!sheet) {
    sheet = book.insertSheet(name);
  }

  if (sheet.getLastRow() === 0) {
    var headers =
      SHEETS[name] ||
      ['submittedAt', 'form'].concat(
        Object.keys(data).filter(function (key) {
          return key !== 'submittedAt' && key !== 'form';
        })
      );

    sheet.appendRow(headers);
    sheet
      .getRange(1, 1, 1, headers.length)
      .setFontWeight('bold')
      .setBackground('#50C878');
    sheet.setFrozenRows(1);
  }

  return sheet;
}

function json_(payload) {
  return ContentService.createTextOutput(
    JSON.stringify(payload)
  ).setMimeType(ContentService.MimeType.JSON);
}
