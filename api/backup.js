// גיבוי עצמאי של כל טופס שנשלח באתר. רץ כפונקציה ב-Vercel (/api/backup) ושומר כל שליחה ברשימה ב-Redis (Upstash),
// בלי קשר ל-Make: גם אם התרחיש נופל, נגמרות לו הפעולות או שהכתובת שלו ריקה, הפרטים נשמרים כאן.
// הדפדפן שולח לכאן במקביל לשליחה הרגילה (src/funnel/community.ts). שגיאה כאן לא משפיעה על הטופס.
// משתני סביבה: KV_REST_API_URL ו-KV_REST_API_TOKEN, ש-Vercel מוסיף לבד כשמחברים לפרויקט מסד Upstash Redis.
// לייצוא לקובץ CSV: npm run forms:export

const LIST_KEY = "forms:backup";
const SOURCES = new Set(["guide", "guide-thanks", "masterclass", "intro", "lead", "lead-questions"]);
const MAX_BYTES = 16_000;

const REDIS_URL = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const REDIS_TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

const json = (status, body) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });

export async function POST(request) {
  if (!REDIS_URL || !REDIS_TOKEN) return json(503, { ok: false, error: "backup store not configured" });

  const raw = await request.text();
  if (raw.length > MAX_BYTES) return json(413, { ok: false, error: "too large" });

  let payload;
  try {
    payload = JSON.parse(raw);
  } catch {
    return json(400, { ok: false, error: "invalid json" });
  }
  // רק טפסים של האתר: אובייקט עם source מוכר. כל השאר הוא רעש או ספאם.
  if (!payload || typeof payload !== "object" || Array.isArray(payload) || !SOURCES.has(payload.source)) {
    return json(400, { ok: false, error: "unknown form" });
  }

  const record = {
    received_at: new Date().toISOString(),
    country: request.headers.get("x-vercel-ip-country") || "",
    payload,
  };

  const response = await fetch(REDIS_URL, {
    method: "POST",
    headers: { Authorization: `Bearer ${REDIS_TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify(["RPUSH", LIST_KEY, JSON.stringify(record)]),
  });
  if (!response.ok) {
    console.error(`[backup] redis responded ${response.status}: ${await response.text()}`);
    return json(502, { ok: false });
  }
  return json(200, { ok: true });
}
