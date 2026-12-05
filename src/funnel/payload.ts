// ולידציה וגוף הבקשה של הטפסים החדשים. קוד טהור בלי דפדפן ובלי config, כדי שאפשר לבדוק אותו (payload.test.ts).
import type { Utm } from "../calculator/session.ts";
import type { FormSource } from "./tracking.ts";

// הטקסט המדויק של תיבת הקהילה. הוא מוצג בטופס ונשלח כמו שהוא ב-optin_text.
// שינוי בנוסח = מעלים את OPTIN_VERSION, כדי שיהיה אפשר לדעת למה כל אחד הסכים.
export const OPTIN_TEXT = "אני רוצה להצטרף לקהילת יעילות עסקית ולקבל תוכן חינמי והטבות מלירי";
export const OPTIN_VERSION = "v1";

export type FieldName = "name" | "email" | "phone" | "business_field" | "motivation";
export type FieldValues = Record<FieldName, string>;

export const EMPTY_VALUES: FieldValues = { name: "", email: "", phone: "", business_field: "", motivation: "" };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// טלפון ישראלי בסיסי: נייד/07X (10 ספרות עם 0) או קווי (9 ספרות עם 0), גם עם 972+ במקום ה-0.
// רווחים, מקפים וסוגריים לא נחשבים.
export function isIsraeliPhone(value: string) {
  const compact = value.replace(/[\s\-().]/g, "");
  return /^(?:\+?972|0)(?:5\d|7\d|[2-489])\d{7}$/.test(compact);
}

export function isEmail(value: string) {
  return EMAIL.test(value.trim());
}

export type FieldSpec = { name: FieldName; required: boolean };

// השדה הראשון שיש בו בעיה, לפי סדר השדות בטופס. שדה לא חובה נבדק רק אם מילאו אותו.
export function firstInvalid(fields: FieldSpec[], values: FieldValues): FieldName | null {
  for (const { name, required } of fields) {
    const value = values[name].trim();
    if (!value) {
      if (required) return name;
      continue;
    }
    if (name === "email" && !isEmail(value)) return name;
    if (name === "phone" && !isIsraeliPhone(value)) return name;
  }
  return null;
}

export type CommunityPayload = {
  name: string;
  email: string;
  phone: string;
  source: FormSource;
  page: string;
  community_optin: boolean;
  optin_text: string;
  optin_timestamp: string;
  optin_version: string;
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_content: string;
} & Record<string, unknown>;

// optin_text נשלח תמיד (מה שהוצג בטופס). optin_timestamp רק כשהתיבה סומנה, אחרת ריק.
export function buildCommunityPayload(input: {
  source: FormSource;
  values: Pick<FieldValues, "name" | "email" | "phone">;
  optin: boolean;
  utm: Utm;
  page: string;
  extra?: Record<string, unknown>;
  now?: Date;
}): CommunityPayload {
  return {
    name: input.values.name.trim(),
    email: input.values.email.trim(),
    phone: input.values.phone.trim(),
    source: input.source,
    page: input.page,
    community_optin: input.optin,
    optin_text: OPTIN_TEXT,
    optin_timestamp: input.optin ? (input.now ?? new Date()).toISOString() : "",
    optin_version: OPTIN_VERSION,
    utm_source: input.utm.utm_source ?? "",
    utm_medium: input.utm.utm_medium ?? "",
    utm_campaign: input.utm.utm_campaign ?? "",
    utm_content: input.utm.utm_content ?? "",
    ...input.extra,
  };
}

// תשובות שאלות הסינון בעמוד התודה של המדריך, במפתחות inquiries_bucket ו-value_bucket.
export const INQUIRIES_BUCKETS = ["lt20", "20-50", "gt50"] as const;
export const VALUE_BUCKETS = ["lt1500", "1500-3000", "gt3000"] as const;
export type InquiriesBucket = (typeof INQUIRIES_BUCKETS)[number];
export type ValueBucket = (typeof VALUE_BUCKETS)[number];

export function isQualified(inquiries: InquiriesBucket | null, value: ValueBucket | null) {
  return inquiries === "gt50" && value === "gt3000";
}
