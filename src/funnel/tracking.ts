import { track } from "@/analytics";
import { pixelEvent, startPixel } from "@/metaPixel";

// מדידה של העמודים החדשים: GA (הקיים) ופיקסל מטא הקיים בלבד. לא נשלח שום מידע אישי, רק שם העמוד/המקור.

// איפה נלחץ הכפתור הראשי.
export type PrimaryCtaSource =
  | "header"
  | "header_menu"
  | "landing_hero"
  | "landing_proof"
  | "landing_price"
  | "landing_sticky"
  | "guide_thanks"
  | "calculator_thanks";

// ערכי source של הטפסים, כפי שהם נשלחים ב-payload.
export type FormSource = "guide" | "guide-thanks" | "masterclass" | "intro";

// צפייה בעמוד חדש: PageView של הפיקסל (בטעינה) ו-ViewContent עם שם העמוד.
export function trackFunnelView(page: "guide" | "guide_thanks" | "intro" | "masterclass") {
  startPixel();
  pixelEvent("ViewContent", { params: { content_name: page } });
}

export function trackPrimaryCta(source: PrimaryCtaSource) {
  track("primary_cta_click", { source });
  pixelEvent("PrimaryCtaClick", { custom: true, params: { source } });
}

// שליחת טופס מוצלחת. Lead בפיקסל עם המקור, כדי שאפשר יהיה לפלח לפי טופס.
export function trackFormSubmit(source: FormSource) {
  track("form_submit", { source });
  pixelEvent("Lead", { params: { content_name: source } });
}

export function trackFormFailed(source: FormSource, reason: string) {
  track("form_submit_failed", { source, reason });
}
