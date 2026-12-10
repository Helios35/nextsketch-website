/**
 * Inbound Leads — Google Apps Script web app (NextSketch · Sprint 02 Unit 06;
 * update action added by decision-log #65, the email-first modal; upsert
 * action added by decision-log #83, V4's one person one lead)
 *
 * Receives one captured lead as JSON from the site's lead pipeline and
 * appends it as a row to the bound "Inbound Leads" spreadsheet, or, for a
 * step 2 follow-up, fills in the row an earlier append wrote, or, for a
 * V4 call request or guide sign-up, updates that person's row if their
 * email is already in the Sheet and appends one if not. This is the
 * script behind LEADS_SHEET_WEBHOOK_URL — the credential that gates
 * capture (build-note 10, Unit 02).
 *
 * THE SCRIPT MATCHES THE SITE — not the other way around.
 *
 * It accepts every body the live site sends today (append, update) and
 * the V4 site's (upsert), so it can be redeployed before V4 launches
 * without breaking the live site.
 *
 *   • Upsert (V4: the call form and the guide sign-up, #82, #83): POST,
 *     body = the append record below plus {action:"upsert",
 *     asked_for:"call"|"guide"}, and for a guide sign-up since #94 the
 *     guide's slug, {guide:"small-business-guide-to-ai"}. Finds the newest row whose Email matches
 *     (case ignored; waitlist rows never match). No row: appends one, with
 *     "Asked For" set. A row: updates it in place (never its Captured At,
 *     Email or Lead ID): Name, Company and Project / Needs take the new
 *     value when it is not blank; a new note is added under the old
 *     Details with its date, so nothing the person wrote is lost; Lead
 *     Type and Signal take the new values, except that a guide sign-up
 *     never downgrades someone who asked for a call. "Asked For" (a
 *     column added on the right the first time it is needed, like Lead
 *     ID) lists what this person has asked for: "call", and since #94
 *     each guide by its slug, "guide:<slug>" (a call first, then the
 *     guides in the order taken, e.g. "call, guide:small-business-guide-
 *     to-ai"). A plain "guide" (written before #94, or sent by a site that
 *     names no guide) stays as it is; the site reads it as The Small
 *     Business Guide to AI, the only guide there was. For a row older than
 *     the column it is read from the row's Lead Type. Reply: {ok:true, upserted:true, created:true|false,
 *     asked_before:[...]}; the site reads asked_before so nobody gets the
 *     same email twice.
 *   • Append (step 1 of the modal, and the waitlist band): POST, body =
 *     JSON.stringify(toSheetRecord(...)) from src/lib/lead-format.ts — a
 *     flat object with these keys, in order:
 *       timestamp, lead_type, signal, name, email, company,
 *       project_type, readiness, authority, validation, details, lead_id
 *     Reply: {ok:true}.
 *   • Update (step 2, #65): POST, body = JSON.stringify(toSheetUpdate(...))
 *     — {action:"update", lead_id, email, fields:{...}}. Finds the row
 *     whose Lead ID matches AND whose Email matches, and writes each key of
 *     `fields` into its column. It never touches the row's timestamp,
 *     email or lead ID. Reply: {ok:true, updated:true}. The site requires
 *     that exact reply for an update, so an older copy of this script
 *     (which would append the update as a new row) can never pass for one.
 *   • Success: we write first, THEN return, so a reply means the row is
 *     durably written — no fake success.
 *   • Failure: any error is allowed to throw, so the site reports not-ok
 *     → the visitor keeps their answers (Business Rule 2.7). We never
 *     catch-and-return-ok, which would manufacture a false success for a
 *     lead that was NOT saved. An update whose lead ID or email matches no
 *     row throws too.
 *
 * Bound script: writes to the spreadsheet it is pasted into
 * (SpreadsheetApp.getActiveSpreadsheet) — no Sheet ID or URL is hardcoded.
 *
 * Security: lead-supplied text whose first character is = + - @ (or a
 * tab/CR) is prefixed with a single quote so a cell can never execute as
 * a spreadsheet formula — the injection risk flagged in build-note 10.
 *
 * Deploying a change: paste this whole file over the old one, save, then
 * Deploy → Manage deployments → (the existing web app) → Edit → Version:
 * New version → Deploy. Editing the existing deployment keeps the /exec
 * URL, so LEADS_SHEET_WEBHOOK_URL does not change.
 */

// Optional: target a specific tab by name. Leave "" to use the first tab
// of the bound spreadsheet (the common single-tab "Inbound Leads" sheet).
const TAB_NAME = "";

// Column order + human headers. `key` is the exact key the site sends
// (toSheetRecord); the order here IS the sheet's left-to-right column
// order. Keep this aligned to toSheetRecord — if the site's record
// changes shape, this is what moves (and gets flagged), never the site.
const COLUMNS = [
  { key: "timestamp", header: "Captured At" },
  { key: "lead_type", header: "Lead Type" },
  { key: "signal", header: "Signal" },
  { key: "name", header: "Name" },
  { key: "email", header: "Email" },
  { key: "company", header: "Company" },
  { key: "project_type", header: "Project / Needs" },
  { key: "readiness", header: "Readiness" },
  { key: "authority", header: "Authority" },
  { key: "validation", header: "Validation" },
  { key: "details", header: "Details" },
];

// The column an update finds its row by (#65). Not in COLUMNS: it is found
// by its header, wherever it sits, and added after the last used column
// the first time it is needed. A Sheet made before #65 therefore gains it
// on the right, and no existing row or column moves.
const LEAD_ID = { key: "lead_id", header: "Lead ID" };

// What a person has asked for (#83), one column, found by its header and
// added after the last used column the first time an upsert needs it.
const ASKED_FOR = { key: "asked_for", header: "Asked For" };

// The two things an upsert can be for (#83).
const ASK_KINDS = ["call", "guide"];

// A guide's slug as the site sends it (#94): lower-case words and digits
// joined by single hyphens, e.g. "small-business-guide-to-ai".
const GUIDE_SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

// Lead Type values that mean the person asked to talk: V4's call request,
// and every type the email-first form (#65) wrote. A row older than the
// "Asked For" column is read through these.
const CALL_LEAD_TYPES = ["call", "quick", "qualified", "partial", "flagged", "exploring"];

// Keys an update may never write: the row's identity and capture time.
const PROTECTED_KEYS = ["timestamp", "email", "lead_id"];

// Which version of this script is deployed. A GET on the /exec URL shows it,
// so the redeploy can be checked in a browser without writing a row.
const SCRIPT_VERSION = "2026-12-10 V4 upsert, Asked For per guide (#83, #94)";

// Max time to wait for the write lock before giving up (→ throw → not-ok).
const LOCK_TIMEOUT_MS = 15000;

function doPost(e) {
  if (!e || !e.postData || !e.postData.contents) {
    // No body to record — fail loudly so the site reports not-ok rather
    // than silently 200-ing an empty capture.
    throw new Error("inbound-leads: empty POST body");
  }

  // Malformed JSON throws here → non-2xx → site reports not-ok.
  const data = JSON.parse(e.postData.contents);

  // Serialize writes so two concurrent captures can't clobber a row or
  // double-write the header. If the lock can't be taken, waitLock throws
  // → not-ok (the site preserves the visitor's answers — far better than
  // a lost or corrupted row).
  const lock = LockService.getScriptLock();
  lock.waitLock(LOCK_TIMEOUT_MS);
  let reply;
  try {
    if (data.action === "update") {
      updateLeadRow(data);
      reply = { ok: true, updated: true };
    } else if (data.action === "upsert") {
      reply = upsertLeadRow(data);
    } else {
      appendLeadRow(data);
      reply = { ok: true };
    }
  } finally {
    lock.releaseLock();
  }

  // Reached only if the write did not throw → the row is written.
  return jsonOutput(reply);
}

// A GET is not part of the lead contract; provide a harmless liveness
// reply so the deploy URL can be sanity-checked in a browser. Never
// writes a row. `version` says which copy of this script is deployed.
function doGet() {
  return jsonOutput({
    ok: true,
    version: SCRIPT_VERSION,
    note: "Inbound Leads webhook is live. POST a lead JSON to append or update a row.",
  });
}

function appendLeadRow(data) {
  const sheet = getLeadsSheet();
  ensureHeaderRow(sheet);
  appendRowWith(sheet, data, [[LEAD_ID.header, data[LEAD_ID.key]]]);
}

// Create the header row once, on a blank sheet, and freeze it.
function ensureHeaderRow(sheet) {
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(COLUMNS.map((column) => column.header).concat(LEAD_ID.header));
    sheet.setFrozenRows(1);
  }
}

// Append one row: the eleven columns from `data`, plus each [header, value]
// in `extras` written under its header (the header is added if missing).
function appendRowWith(sheet, data, extras) {
  const row = COLUMNS.map((column) => sanitizeCell(data[column.key]));
  extras.forEach(function (extra) {
    const column = headerColumn(sheet, extra[0], true);
    // Blank cells up to the extra column, if the owner has added columns
    // of their own there (a new row has nothing to lose).
    while (row.length < column) row.push("");
    row[column - 1] = sanitizeCell(extra[1]);
  });
  // appendRow atomically writes a new last row; a write failure throws
  // and propagates → the site reports not-ok (no fake success).
  sheet.appendRow(row);
}

// V4's one person, one lead (#83): update the person's row, or append one.
// Returns the reply, including what the person had asked for before this.
function upsertLeadRow(data) {
  if (!data.email || ASK_KINDS.indexOf(data.asked_for) === -1) {
    throw new Error("inbound-leads: an upsert needs email and asked_for (call or guide)");
  }
  const sheet = getLeadsSheet();
  ensureHeaderRow(sheet);
  const askedColumn = headerColumn(sheet, ASKED_FOR.header, true);
  const row = findPersonRow(sheet, data.email);
  // What "Asked For" records for this request: "call", or a guide by its
  // slug (#94), or a plain "guide" from a site that names none.
  const value = askedValue(data);

  if (row === 0) {
    appendRowWith(sheet, data, [
      [LEAD_ID.header, data[LEAD_ID.key]],
      [ASKED_FOR.header, value],
    ]);
    return { ok: true, upserted: true, created: true, asked_before: [] };
  }

  const before = askedOf(sheet, row, askedColumn);
  // A call request makes the row a call lead; a guide sign-up never
  // downgrades someone who already asked for a call.
  if (data.asked_for === "call" || before.indexOf("call") === -1) {
    setCell(sheet, row, "lead_type", data.lead_type);
    setCell(sheet, row, "signal", data.signal);
  }
  ["name", "company", "project_type"].forEach(function (key) {
    if (!isBlank(data[key])) setCell(sheet, row, key, data[key]);
  });
  if (!isBlank(data.details)) {
    const current = String(sheet.getRange(row, columnOf("details")).getValue());
    const dated = String(data.timestamp || "").slice(0, 10) + ": " + data.details;
    setCell(sheet, row, "details", current.trim() === "" ? data.details : current + "\n" + dated);
  }
  // Everything asked for so far, a call first, then each guide in the
  // order it was taken; a value already listed is not listed twice.
  const asked = before.slice();
  if (asked.indexOf(value) === -1) asked.push(value);
  asked.sort(function (a, b) {
    return (a === "call" ? 0 : 1) - (b === "call" ? 0 : 1);
  });
  sheet.getRange(row, askedColumn).setValue(asked.join(", "));
  return { ok: true, upserted: true, created: false, asked_before: before };
}

// What "Asked For" records for one upsert (#94): "call" for a call
// request; "guide:<slug>" for a guide sign-up that names its guide; a
// plain "guide" for one that names none (the live site before V4, whose
// one guide is The Small Business Guide to AI).
function askedValue(data) {
  if (data.asked_for === "guide" && GUIDE_SLUG.test(String(data.guide || ""))) {
    return "guide:" + data.guide;
  }
  return data.asked_for;
}

// A value "Asked For" may hold: "call", "guide", or "guide:<slug>".
function isAskedValue(value) {
  if (ASK_KINDS.indexOf(value) !== -1) return true;
  return value.indexOf("guide:") === 0 && GUIDE_SLUG.test(value.slice("guide:".length));
}

// The newest row (1-based) whose Email matches, ignoring waitlist rows, or 0.
function findPersonRow(sheet, email) {
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return 0;
  const emails = sheet.getRange(2, columnOf("email"), lastRow - 1, 1).getValues();
  const types = sheet.getRange(2, columnOf("lead_type"), lastRow - 1, 1).getValues();
  const target = normalizeEmail(email);
  for (let i = emails.length - 1; i >= 0; i--) {
    if (String(types[i][0]) === "waitlist") continue;
    if (normalizeEmail(emails[i][0]) === target) return i + 2;
  }
  return 0;
}

// What a row's person has asked for: its "Asked For" cell, or, for a row
// older than that column, what its Lead Type says.
function askedOf(sheet, row, askedColumn) {
  const listed = String(sheet.getRange(row, askedColumn).getValue())
    .split(",")
    .map(function (kind) {
      return kind.trim();
    })
    .filter(isAskedValue);
  if (listed.length > 0) return listed;
  const type = String(sheet.getRange(row, columnOf("lead_type")).getValue());
  if (CALL_LEAD_TYPES.indexOf(type) !== -1) return ["call"];
  if (type === "guide") return ["guide"];
  return [];
}

function setCell(sheet, row, key, value) {
  sheet.getRange(row, columnOf(key)).setValue(sanitizeCell(value));
}

function isBlank(value) {
  return value === null || value === undefined || String(value).trim() === "";
}

function updateLeadRow(data) {
  if (!data.lead_id || !data.email || !data.fields) {
    throw new Error("inbound-leads: an update needs lead_id, email and fields");
  }
  const sheet = getLeadsSheet();
  const idColumn = headerColumn(sheet, LEAD_ID.header, false);
  const lastRow = sheet.getLastRow();
  if (idColumn === 0 || lastRow < 2) {
    throw new Error("inbound-leads: no row carries that lead_id");
  }

  const match = sheet
    .getRange(2, idColumn, lastRow - 1, 1)
    .createTextFinder(String(data.lead_id))
    .matchEntireCell(true)
    .findNext();
  if (!match) throw new Error("inbound-leads: no row carries that lead_id");
  const row = match.getRow();

  const emailColumn = columnOf("email");
  const stored = sheet.getRange(row, emailColumn).getValue();
  if (normalizeEmail(stored) !== normalizeEmail(data.email)) {
    throw new Error("inbound-leads: that lead_id belongs to another email");
  }

  COLUMNS.forEach((column, index) => {
    if (PROTECTED_KEYS.indexOf(column.key) !== -1) return;
    if (!Object.prototype.hasOwnProperty.call(data.fields, column.key)) return;
    sheet.getRange(row, index + 1).setValue(sanitizeCell(data.fields[column.key]));
  });
}

// 1-based column of a header found by name (Lead ID, Asked For), or 0 if
// the sheet has none yet. With `create`, a missing header is written after
// the last used column, so no existing row or column moves.
function headerColumn(sheet, header, create) {
  const lastColumn = sheet.getLastColumn();
  if (lastColumn > 0) {
    const headers = sheet.getRange(1, 1, 1, lastColumn).getValues()[0];
    const index = headers.indexOf(header);
    if (index !== -1) return index + 1;
  }
  if (!create) return 0;
  const column = Math.max(lastColumn, COLUMNS.length) + 1;
  sheet.getRange(1, column).setValue(header);
  return column;
}

function columnOf(key) {
  return COLUMNS.findIndex((column) => column.key === key) + 1;
}

// Compare emails the way the cell stores them: the formula guard may have
// prefixed a quote, and case never distinguishes two addresses here.
function normalizeEmail(value) {
  return String(value).replace(/^'/, "").trim().toLowerCase();
}

function getLeadsSheet() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  if (TAB_NAME) {
    const named = spreadsheet.getSheetByName(TAB_NAME);
    if (named) return named;
  }
  return spreadsheet.getSheets()[0];
}

// Neutralize spreadsheet formula injection: a value whose first character
// is = + - @ (or a tab/CR that some tools coerce the same way) is stored
// as inert text by prefixing a single quote. Everything else passes
// through unchanged. null/undefined become an empty cell.
function sanitizeCell(value) {
  if (value === null || value === undefined) return "";
  const text = String(value);
  if (/^[=+\-@\t\r]/.test(text)) return "'" + text;
  return text;
}

function jsonOutput(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON,
  );
}
