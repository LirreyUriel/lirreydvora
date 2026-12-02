// מה שהמחשבון זוכר בלשונית הנוכחית: פרמטרי ה-utm מהכניסה, והשליחה האחרונה בשביל עמוד התודה.
// sessionStorage בלבד, ועטוף ב-try כי מצב פרטי יכול לחסום אותו.

export const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;
export type Utm = Partial<Record<(typeof UTM_KEYS)[number], string>>;

const UTM_STORE = "lirrey-calc-utm";
const SUBMISSION_STORE = "lirrey-calc-submission";

export type Submission = {
  id: string;
  qualified: boolean;
  // הפיקסל כבר ירה בעמוד התודה עבור השליחה הזו.
  pixelFired?: boolean;
};

function read<T>(key: string): T | null {
  try {
    const raw = sessionStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

function write(key: string, value: unknown) {
  try {
    sessionStorage.setItem(key, JSON.stringify(value));
  } catch {
    // אין אחסון: עמוד התודה יחזיר למחשבון, והליד עצמו כבר נשלח.
  }
}

// נשמר בכניסה. כניסה חדשה עם utm (מודעה אחרת) מחליפה את הקודמת; כניסה בלי utm משאירה את מה שהיה.
export function captureUtm(search = location.search): Utm {
  const params = new URLSearchParams(search);
  const fresh: Utm = {};
  for (const key of UTM_KEYS) {
    const value = params.get(key)?.trim();
    if (value) fresh[key] = value.slice(0, 200);
  }
  if (Object.keys(fresh).length) {
    write(UTM_STORE, fresh);
    return fresh;
  }
  return read<Utm>(UTM_STORE) ?? {};
}

export function saveSubmission(submission: Submission) {
  write(SUBMISSION_STORE, submission);
}

export function loadSubmission() {
  return read<Submission>(SUBMISSION_STORE);
}

export function newSubmissionId() {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}
