import { test } from "node:test";
import assert from "node:assert/strict";
import { EMPTY_VALUES, OPTIN_TEXT, buildCommunityPayload, firstInvalid, isIsraeliPhone, isQualified } from "./payload.ts";

test("Israeli phone numbers", () => {
  for (const ok of ["0521234567", "052-123-4567", "052 1234567", "+972521234567", "972-52-1234567", "03-1234567", "077-1234567"]) {
    assert.equal(isIsraeliPhone(ok), true, ok);
  }
  for (const bad of ["", "12345", "052123456", "05212345678", "+1 555 123 4567", "0612345678", "abc"]) {
    assert.equal(isIsraeliPhone(bad), false, bad);
  }
});

test("firstInvalid follows field order and skips empty optional fields", () => {
  const fields = [
    { name: "email" as const, required: true },
    { name: "phone" as const, required: false },
    { name: "name" as const, required: false },
  ];
  assert.equal(firstInvalid(fields, { ...EMPTY_VALUES }), "email");
  assert.equal(firstInvalid(fields, { ...EMPTY_VALUES, email: "a@b.co" }), null);
  assert.equal(firstInvalid(fields, { ...EMPTY_VALUES, email: "a@b.co", phone: "123" }), "phone");
  assert.equal(firstInvalid(fields, { ...EMPTY_VALUES, email: "not-an-email" }), "email");
});

test("payload carries opt-in, utm and extra fields", () => {
  const now = new Date("2026-12-05T10:00:00Z");
  const base = {
    source: "intro" as const,
    values: { name: " דנה ", email: "d@x.co", phone: "0521234567" },
    utm: { utm_source: "article", utm_content: "slug" },
    page: "/intro/",
    extra: { business_field: "קליניקה", motivation: "רוצה סדר" },
    now,
  };
  const opted = buildCommunityPayload({ ...base, optin: true });
  assert.equal(opted.name, "דנה");
  assert.equal(opted.community_optin, true);
  assert.equal(opted.optin_text, OPTIN_TEXT);
  assert.equal(opted.optin_timestamp, "2026-12-05T10:00:00.000Z");
  assert.equal(opted.optin_version, "v1");
  assert.equal(opted.utm_source, "article");
  assert.equal(opted.utm_medium, "");
  assert.equal(opted.business_field, "קליניקה");

  const notOpted = buildCommunityPayload({ ...base, optin: false });
  assert.equal(notOpted.community_optin, false);
  assert.equal(notOpted.optin_timestamp, "");
});

test("only >50 inquiries and >3,000 value qualify", () => {
  assert.equal(isQualified("gt50", "gt3000"), true);
  assert.equal(isQualified("gt50", "1500-3000"), false);
  assert.equal(isQualified("20-50", "gt3000"), false);
  assert.equal(isQualified(null, null), false);
});
