// הטפסים החדשים (מדריך, מאסטרקלאס, בדיקת התאמה בעמוד הראשי וב-/intro): ולידציה, גוף הבקשה ושליחה.
// כולם שולחים לאותה כתובת (COMMUNITY_WEBHOOK_URL) באותו מבנה, ונבדלים ב-source ובשדות הנוספים.
import { COMMUNITY_WEBHOOK_URL, MASTERCLASS_WEBHOOK_URL } from "@/config";
import type { CommunityPayload, InquiriesBucket, ValueBucket } from "@/funnel/payload";

export class NotConfiguredError extends Error {
  constructor() {
    super("community webhook not configured");
  }
}

// POST JSON. בלי כתובת לא מזייפים הצלחה: זורקים שגיאה, והטופס מציג הודעת שגיאה כללית.
// הערה ל-backend: גוף JSON מדפדפן דורש שהשרת יענה לבדיקת CORS (OPTIONS). ה-webhooks של Airtable לא עונים לה.
// הרשמה למאסטרקלאס הולכת רק לתרחיש של המאסטרקלאס. כל שאר הטפסים (המדריך ובדיקת ההתאמה) ל-COMMUNITY_WEBHOOK_URL.
export async function sendCommunity(payload: CommunityPayload) {
  backupForm(payload);
  const url = payload.source === "masterclass" ? MASTERCLASS_WEBHOOK_URL : COMMUNITY_WEBHOOK_URL;
  if (!url) {
    console.warn(`[community] No webhook URL. The "${payload.source}" form was not sent.`);
    throw new NotConfiguredError();
  }
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    keepalive: true,
  });
  if (!response.ok) throw new Error(`community webhook responded ${response.status}`);
}

// גיבוי עצמאי בבסיס הנתונים של האתר (api/backup.js), במקביל ל-Make ולפני בדיקת הכתובת שלו,
// כדי שהפרטים יישמרו גם כשהתרחיש לא זמין. לא מחכים לו ולא מדווחים עליו: כישלון כאן לא נוגע בטופס.
// בשרת הפיתוח המקומי אין /api, והבקשה פשוט נכשלת בשקט.
function backupForm(payload: CommunityPayload) {
  try {
    fetch("/api/backup/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      keepalive: true,
    }).catch(() => {});
  } catch {
    // דפדפן ישן בלי fetch/keepalive. הטופס ממשיך כרגיל.
  }
}

// ---------- sessionStorage ----------

function readJson<T>(key: string): T | null {
  try {
    const raw = sessionStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

function writeJson(key: string, value: unknown) {
  try {
    sessionStorage.setItem(key, JSON.stringify(value));
  } catch {
    // מצב פרטי יכול לחסום אחסון. הטופס עצמו כבר נשלח.
  }
}

export function saveBuckets(inquiries: InquiriesBucket, value: ValueBucket) {
  try {
    sessionStorage.setItem("inquiries_bucket", inquiries);
    sessionStorage.setItem("value_bucket", value);
  } catch {
    // בלי אחסון, ב-/intro פשוט לא יצורפו התשובות.
  }
}

export function loadBuckets(): { inquiries_bucket: string; value_bucket: string } | null {
  try {
    const inquiries = sessionStorage.getItem("inquiries_bucket");
    const value = sessionStorage.getItem("value_bucket");
    return inquiries && value ? { inquiries_bucket: inquiries, value_bucket: value } : null;
  } catch {
    return null;
  }
}


// מי שהשאיר פרטים בעמוד המדריך: נשמר ללשונית, כדי שתשובות הסינון בעמוד התודה יישלחו עם אותם פרטים.
const GUIDE_LEAD_KEY = "lirrey-guide-lead";
export type GuideLead = Pick<CommunityPayload, "name" | "email" | "phone" | "community_optin" | "optin_timestamp">;

export function saveGuideLead(lead: GuideLead) {
  writeJson(GUIDE_LEAD_KEY, lead);
}

export function loadGuideLead() {
  return readJson<GuideLead>(GUIDE_LEAD_KEY);
}
