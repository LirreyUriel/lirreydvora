import { test } from "node:test";
import assert from "node:assert/strict";
import { clamp, estimate, qualifies } from "./estimate.ts";

test("ברירות המחדל: 60 × 20% × 20% × 3,000 = 7,200 בחודש", () => {
  assert.deepEqual(estimate({ inquiries: 60, value: 3000, stuck: 20 }), { monthly: 7200, yearly: 86400 });
});

test("סף שיחת ההיכרות: 50 פניות ו-3,000 ₪ בדיוק עוברים", () => {
  assert.equal(qualifies({ inquiries: 50, value: 3000 }), true);
  assert.equal(qualifies({ inquiries: 49, value: 3000 }), false);
  assert.equal(qualifies({ inquiries: 50, value: 2999 }), false);
  assert.equal(qualifies({ inquiries: 300, value: 20000 }), true);
});

test("ערכים מחוץ לטווח נחתכים לגבולות", () => {
  assert.equal(clamp("inquiries", 1), 5);
  assert.equal(clamp("inquiries", 999), 300);
  assert.equal(clamp("stuck", 70), 60);
  assert.equal(clamp("value", Number.NaN), 3000);
});

test("אחוז סגירה שהמבקר שינה נכנס לחישוב", () => {
  assert.equal(estimate({ inquiries: 100, value: 1000, stuck: 10 }, 0.5).monthly, 5000);
});
