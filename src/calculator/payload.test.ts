import { test } from "node:test";
import assert from "node:assert/strict";
import { buildPayload, isoWithOffset } from "./payload.ts";

const base = {
  contact: { name: " בדיקה ", email: "a@b.co", phone: "050-0000000" },
  inputs: { inquiries: 50, value: 3000, stuck: 20 },
  closeRatePercent: 20,
  estimate: { monthly: 6000, yearly: 72000 },
  consent: true,
  botSuspected: false,
  utm: { utm_source: "meta" },
  pageUrl: "https://lirrey.com/calculator/",
};

test("כל המפתחות של החוזה נשלחים, ורק הם", () => {
  assert.deepEqual(Object.keys(buildPayload(base)).sort(), [
    "bot_suspected", "client_value", "close_rate", "consent", "email", "inquiries_per_month",
    "monthly_estimate", "name", "page_url", "phone", "qualified", "stuck_percent", "submitted_at",
    "utm_campaign", "utm_content", "utm_medium", "utm_source", "yearly_estimate",
  ]);
});

test("כן/לא בעברית, מספרים כמספרים, utm חסר כמחרוזת ריקה", () => {
  const p = buildPayload(base);
  assert.equal(p.qualified, "כן");
  assert.equal(p.consent, "כן");
  assert.equal(p.bot_suspected, "לא");
  assert.equal(p.inquiries_per_month, 50);
  assert.equal(p.stuck_percent, 20);
  assert.equal(p.utm_medium, "");
  assert.equal(p.name, "בדיקה");
  assert.equal(buildPayload({ ...base, inputs: { ...base.inputs, inquiries: 49 } }).qualified, "לא");
});

test("זמן ISO עם אזור זמן, בלי Z", () => {
  assert.match(isoWithOffset(new Date()), /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d[+-]\d\d:\d\d$/);
});
