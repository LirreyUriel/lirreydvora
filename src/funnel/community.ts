// הטפסים (מדריך, מאסטרקלאס, השארת פרטים בעמוד הראשי וב-/intro): ולידציה, גוף הבקשה ושליחה.
// כולם באותו מבנה, ונבדלים ב-source ובשדות הנוספים. הכתובת לכל source ב-webhookFor.
import { COMMUNITY_WEBHOOK_URL, LEAD_ANSWERS_WEBHOOK_URL, LEAD_WEBHOOK_URL, MASTERCLASS_WEBHOOK_URL } from "@/config";
import type { CommunityPayload } from "@/funnel/payload";
import type { FormSource } from "@/funnel/tracking";

export class NotConfiguredError extends Error {
  constructor() {
    super("community webhook not configured");
  }
}

// POST JSON. בלי כתובת לא מזייפים הצלחה: זורקים שגיאה, והטופס מציג הודעת שגיאה כללית.
// הערה ל-backend: גוף JSON מדפדפן דורש שהשרת יענה לבדיקת CORS (OPTIONS). ה-webhooks של Airtable לא עונים לה.
function webhookFor(source: FormSource) {
  if (source === "masterclass") return MASTERCLASS_WEBHOOK_URL;
  if (source === "lead") return LEAD_WEBHOOK_URL;
  if (source === "lead-answers") return LEAD_ANSWERS_WEBHOOK_URL;
  return COMMUNITY_WEBHOOK_URL;
}

export async function sendCommunity(payload: CommunityPayload) {
  backupForm(payload);
  const url = webhookFor(payload.source);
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

// מי שהשאיר פרטים בעמוד המדריך: נשמר ללשונית, כדי שתשובות הסינון בעמוד התודה יישלחו עם אותם פרטים.
const GUIDE_LEAD_KEY = "lirrey-guide-lead";
export type GuideLead = Pick<CommunityPayload, "name" | "email" | "phone" | "community_optin" | "optin_timestamp">;

export function saveGuideLead(lead: GuideLead) {
  writeJson(GUIDE_LEAD_KEY, lead);
}

export function loadGuideLead() {
  return readJson<GuideLead>(GUIDE_LEAD_KEY);
}

// מי שהשאיר שם וטלפון: נשמר ללשונית, כדי שתשובות השאלון יישלחו עם אותו lead_id ויצורפו לאותה שורה.
const LEAD_KEY = "lirrey-lead";
export type SavedLead = { lead_id: string; name: string; phone: string; page: string };

export function saveLead({ lead_id, name, phone, page }: CommunityPayload) {
  writeJson(LEAD_KEY, { lead_id, name, phone, page });
}

export function loadLead() {
  return readJson<SavedLead>(LEAD_KEY);
}
