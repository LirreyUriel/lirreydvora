// גוף הבקשה ל-webhook של המחשבון ב-Airtable, לפי חוזה הנתונים שסוכם.
// כל המפתחות תמיד נשלחים (ריק = מחרוזת ריקה). "כן"/"לא" בעברית, כי אלה שמות האפשרויות בשדות הבחירה.
// קוד טהור בלי דפדפן, כדי שאפשר יהיה לבדוק אותו (payload.test.ts).
import { qualifies, type CalculatorInputs } from "./estimate.ts";
import type { Utm } from "./session.ts";

export type CalculatorPayload = {
  name: string;
  email: string;
  phone: string;
  inquiries_per_month: number;
  client_value: number;
  stuck_percent: number;
  close_rate: number;
  monthly_estimate: number;
  yearly_estimate: number;
  qualified: "כן" | "לא";
  consent: "כן" | "לא";
  bot_suspected: "כן" | "לא";
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_content: string;
  submitted_at: string;
  page_url: string;
};

const yesNo = (value: boolean) => (value ? "כן" : "לא") as "כן" | "לא";
const pad = (n: number) => String(Math.abs(n)).padStart(2, "0");

// זמן ISO עם אזור הזמן המקומי, למשל 2026-12-02T12:00:00+02:00 (לא Z).
export function isoWithOffset(date: Date) {
  const offset = -date.getTimezoneOffset();
  const sign = offset >= 0 ? "+" : "-";
  return (
    `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}` +
    `T${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}` +
    `${sign}${pad(Math.trunc(offset / 60))}:${pad(offset % 60)}`
  );
}

export function buildPayload(input: {
  contact: { name: string; email: string; phone: string };
  inputs: CalculatorInputs;
  closeRatePercent: number;
  estimate: { monthly: number; yearly: number };
  consent: boolean;
  botSuspected: boolean;
  utm: Utm;
  pageUrl: string;
  now?: Date;
}): CalculatorPayload {
  return {
    name: input.contact.name.trim(),
    email: input.contact.email.trim(),
    phone: input.contact.phone.trim(),
    inquiries_per_month: input.inputs.inquiries,
    client_value: input.inputs.value,
    stuck_percent: input.inputs.stuck,
    close_rate: input.closeRatePercent,
    monthly_estimate: input.estimate.monthly,
    yearly_estimate: input.estimate.yearly,
    qualified: yesNo(qualifies(input.inputs)),
    consent: yesNo(input.consent),
    bot_suspected: yesNo(input.botSuspected),
    utm_source: input.utm.utm_source ?? "",
    utm_medium: input.utm.utm_medium ?? "",
    utm_campaign: input.utm.utm_campaign ?? "",
    utm_content: input.utm.utm_content ?? "",
    submitted_at: isoWithOffset(input.now ?? new Date()),
    page_url: input.pageUrl,
  };
}
