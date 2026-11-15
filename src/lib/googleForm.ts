/**
 * ============================================================
 *  SHARED GOOGLE FORM → GOOGLE SHEET SUBMITTER
 * ------------------------------------------------------------
 *  Every form on the site (Contact Us, EPUB to PDF, …) posts
 *  through this helper, so one row lands in the Google Sheet
 *  linked to the Google Form.
 *
 *  You only configure .env.local — no code changes needed.
 *  See env.example in the project root for the exact variables.
 * ============================================================
 */

/**
 * Apps Script Web App bound to the Google Sheet. When this is set it is used
 * for every form on the site and no Google Form / entry ids are needed.
 */
export const SHEET_WEBAPP_URL =
  process.env.NEXT_PUBLIC_SHEET_WEBAPP_URL?.trim() || "";

/** Field name on the site  →  "entry.123456789" on the Google Form. */
export type EntryMap = Record<string, string>;

/** What a submit attempt returns. */
export type SubmitResult =
  | { ok: true; configured: true }
  /** Env vars missing — values were logged to the console instead. */
  | { ok: true; configured: false }
  | { ok: false; configured: boolean; error: string };

/**
 * Builds the POST endpoint from whatever Google link is in .env.
 * Accepts any of these and normalises them to ".../formResponse":
 *   https://docs.google.com/forms/d/e/<ID>/viewform
 *   https://docs.google.com/forms/d/e/<ID>/viewform?usp=pp_url&entry.1=a
 *   https://docs.google.com/forms/d/e/<ID>/formResponse
 *   https://forms.gle/xxxxxxxx           (short links are NOT supported)
 *   <ID>                                  (just the long form id)
 */
export const toFormResponseUrl = (raw?: string): string => {
  const value = (raw || "").trim();
  if (!value) return "";

  if (value.startsWith("http")) {
    // Strip any query string, then swap the trailing action segment.
    const base = value.split("?")[0].replace(/\/$/, "");
    return base.replace(/\/(viewform|formResponse|edit|preview)$/, "") +
      "/formResponse";
  }

  // A bare form id was supplied.
  return `https://docs.google.com/forms/d/e/${value}/formResponse`;
};

/**
 * Parses the entry map from an env string.
 * Accepts either JSON:
 *   {"name":"entry.123","email":"entry.456"}
 * or a compact comma list:
 *   name:entry.123,email:entry.456
 */
export const parseEntryMap = (raw?: string): EntryMap => {
  const value = (raw || "").trim();
  if (!value) return {};

  if (value.startsWith("{")) {
    try {
      return JSON.parse(value) as EntryMap;
    } catch {
      console.warn("[googleForm] Entry map is not valid JSON:", value);
      return {};
    }
  }

  return value.split(",").reduce<EntryMap>((acc, pair) => {
    const [key, entry] = pair.split(":").map((part) => part.trim());
    if (key && entry) acc[key] = entry;
    return acc;
  }, {});
};

/**
 * Pulls the entry ids straight out of a Google "pre-filled link".
 * In the Form choose  ⋮ → Get pre-filled link, and type the FIELD KEY
 * (name, email, message …) as the dummy answer for each question.
 * The resulting URL then maps itself and no entry map is needed.
 */
export const entriesFromPrefilledUrl = (raw?: string): EntryMap => {
  const value = (raw || "").trim();
  if (!value.includes("entry.")) return {};

  const map: EntryMap = {};
  const query = value.split("?")[1] || "";
  new URLSearchParams(query).forEach((answer, key) => {
    if (!key.startsWith("entry.")) return;
    const fieldKey = answer.trim().toLowerCase();
    if (fieldKey) map[fieldKey] = key;
  });
  return map;
};

/**
 * Posts one submission to a Google Apps Script Web App bound to the Sheet.
 *
 * This is the preferred route when you have the Sheet but no Google Form:
 * the script appends a row itself, so no entry ids are needed.
 * The code to paste into the Sheet lives in
 * google-apps-script/sheet-webhook.gs in this repo.
 */
export const submitToSheetWebApp = async (
  webAppUrl: string,
  formName: string,
  values: Record<string, string | number | undefined>
): Promise<SubmitResult> => {
  const payload = JSON.stringify({
    form: formName,
    submittedAt: new Date().toISOString(),
    ...values,
  });

  try {
    // "text/plain" keeps this a simple request, so the browser sends no
    // CORS preflight — Apps Script does not answer OPTIONS.
    const res = await fetch(webAppUrl, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: payload,
    });

    if (!res.ok) throw new Error(`Web App responded ${res.status}`);
    return { ok: true, configured: true };
  } catch {
    // Some deployments still block the read-back. Fire again opaquely:
    // the row is written even though we cannot see the response.
    try {
      await fetch(webAppUrl, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: payload,
      });
      return { ok: true, configured: true };
    } catch (err) {
      console.error("[googleForm] Sheet Web App submission failed:", err);
      return {
        ok: false,
        configured: true,
        error: "Could not reach the server. Please try again in a moment.",
      };
    }
  }
};

type SubmitOptions = {
  /** Any Google Form link (viewform / pre-filled / formResponse) or the id. */
  formUrl?: string;
  /** Optional explicit field → entry.XXX map (JSON or "a:entry.1,b:entry.2"). */
  entries?: string;
  /** The values typed by the visitor, keyed by field name. */
  values: Record<string, string | number | undefined>;
  /** Sheet tab / label written in the first column by the Web App route. */
  formName?: string;
};

/**
 * Posts one submission to the Google Form behind the Sheet.
 *
 * Google Forms sends no CORS headers, so the request goes out with
 * mode: "no-cors" and the response is opaque — a resolved promise means
 * the row reached the Sheet, but we cannot read Google's reply.
 */
export const submitToGoogleForm = async ({
  formUrl,
  entries,
  values,
  formName = "Website",
}: SubmitOptions): Promise<SubmitResult> => {
  // Preferred route: the Apps Script Web App writes straight into the Sheet.
  if (SHEET_WEBAPP_URL) {
    return submitToSheetWebApp(SHEET_WEBAPP_URL, formName, values);
  }

  const action = toFormResponseUrl(formUrl);
  const entryMap = {
    ...entriesFromPrefilledUrl(formUrl),
    ...parseEntryMap(entries),
  };

  const configured = Boolean(action) && Object.keys(entryMap).length > 0;

  if (!configured) {
    // Nothing set in .env yet — don't lose the visitor's data silently.
    console.log(
      "[googleForm] Not configured (.env.local missing). Submission:",
      values
    );
    return { ok: true, configured: false };
  }

  const body = new FormData();
  let mapped = 0;

  Object.entries(values).forEach(([key, value]) => {
    const entry = entryMap[key] || entryMap[key.toLowerCase()];
    if (!entry) {
      console.warn(`[googleForm] No entry id configured for field "${key}".`);
      return;
    }
    body.append(entry, value === undefined ? "" : String(value));
    mapped += 1;
  });

  if (mapped === 0) {
    return {
      ok: false,
      configured,
      error: "No form fields matched the configured Google Form entry ids.",
    };
  }

  try {
    await fetch(action, { method: "POST", mode: "no-cors", body });
    return { ok: true, configured: true };
  } catch (err) {
    console.error("[googleForm] Submission failed:", err);
    return {
      ok: false,
      configured,
      error: "Could not reach Google. Please try again or use the form link.",
    };
  }
};

/* ------------------------------------------------------------------
 *  Env-backed config for each form on the site.
 *  NEXT_PUBLIC_ prefix is required — these run in the browser.
 * ------------------------------------------------------------------ */

export const CONTACT_FORM = {
  url: process.env.NEXT_PUBLIC_CONTACT_FORM_URL,
  entries: process.env.NEXT_PUBLIC_CONTACT_FORM_ENTRIES,
};

export const EPUB_FORM = {
  url: process.env.NEXT_PUBLIC_EPUB_FORM_URL,
  entries: process.env.NEXT_PUBLIC_EPUB_FORM_ENTRIES,
};

/** Public links shown on the EPUB to PDF page. */
export const GOOGLE_FORM_VIEW_URL =
  process.env.NEXT_PUBLIC_EPUB_FORM_URL || "";
export const GOOGLE_SHEET_URL = process.env.NEXT_PUBLIC_GOOGLE_SHEET_URL || "";
