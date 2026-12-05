// מוריד את כל גיבויי הטפסים מ-Redis (ראו api/backup.js) לקובץ CSV שנפתח באקסל ובגוגל שיטס.
// הרצה: npm run forms:export
// צריך את פרטי החיבור בקובץ .env.local (לא עולה לגיט): KV_REST_API_URL ו-KV_REST_API_READ_ONLY_TOKEN
// (או KV_REST_API_TOKEN). מעתיקים אותם מ-Vercel: Storage > המסד > .env.local.
import { existsSync, readFileSync, writeFileSync } from "node:fs";

const LIST_KEY = "forms:backup";

// טעינה פשוטה של .env.local בלי תלות חיצונית. משתני סביבה שכבר מוגדרים גוברים.
if (existsSync(".env.local")) {
  for (const line of readFileSync(".env.local", "utf8").split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*"?([^"]*)"?\s*$/);
    if (match && !process.env[match[1]]) process.env[match[1]] = match[2];
  }
}

const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const token =
  process.env.KV_REST_API_READ_ONLY_TOKEN || process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
if (!url || !token) {
  console.error("forms:export: חסרים KV_REST_API_URL ו-KV_REST_API_READ_ONLY_TOKEN ב-.env.local");
  process.exit(1);
}

const response = await fetch(url, {
  method: "POST",
  headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
  body: JSON.stringify(["LRANGE", LIST_KEY, "0", "-1"]),
});
if (!response.ok) {
  console.error(`forms:export: redis responded ${response.status}: ${await response.text()}`);
  process.exit(1);
}
const { result } = await response.json();

const rows = result.map((item) => {
  const { received_at, country, payload } = JSON.parse(item);
  return { received_at, country, ...payload };
});

// עמודות קבועות קודם, ואחריהן כל שדה נוסף שהופיע באחד הטפסים.
const fixed = ["received_at", "source", "name", "email", "phone", "page", "community_optin"];
const columns = [...fixed, ...new Set(rows.flatMap(Object.keys).filter((key) => !fixed.includes(key)))];

const cell = (value) => {
  const text = value == null ? "" : typeof value === "object" ? JSON.stringify(value) : String(value);
  return /[",\n\r]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
};
const csv = [columns.join(","), ...rows.map((row) => columns.map((column) => cell(row[column])).join(","))].join("\r\n");

const file = `forms-backup-${new Date().toISOString().slice(0, 10)}.csv`;
// BOM כדי שאקסל יציג עברית נכון.
writeFileSync(file, "﻿" + csv, "utf8");
console.log(`forms:export: ${rows.length} טפסים נשמרו ב-${file}`);
