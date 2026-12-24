import { track } from "@/analytics";
import { pixelEvent, startPixel } from "@/metaPixel";

// מדידה של העמודים החדשים: GA (הקיים) ופיקסל מטא הקיים בלבד. לא נשלח שום מידע אישי, רק שם העמוד/המקור.

// איפה נלחץ הכפתור הראשי.
export type PrimaryCtaSource =
  | "header"
  | "header_menu"
  | "landing_hero"
  | "landing_price"
  | "landing_end"
  | "guide_thanks"
  | "calculator_thanks";

// ערכי source של הטפסים, כפי שהם נשלחים ב-payload.
// lead = השארת פרטים. lead-answers = השאלון שאחריה, של אותו ליד.
export type FormSource = "guide" | "guide-thanks" | "masterclass" | "lead" | "lead-answers";

// צפייה בעמוד חדש: PageView של הפיקסל (בטעינה) ו-ViewContent עם שם העמוד.
export function trackFunnelView(page: "home" | "guide" | "guide_thanks" | "intro" | "masterclass" | "questions" | "thanks") {
  startPixel();
  pixelEvent("ViewContent", { params: { content_name: page } });
}

export function trackPrimaryCta(source: PrimaryCtaSource) {
  track("primary_cta_click", { source });
  pixelEvent("PrimaryCtaClick", { custom: true, params: { source } });
}

// שליחת טופס מוצלחת. Lead בפיקסל עם המקור, כדי שאפשר יהיה לפלח לפי טופס.
// השאלון לא נספר כ-Lead: אותו אדם כבר נספר כשהשאיר שם וטלפון.
export function trackFormSubmit(source: FormSource) {
  track("form_submit", { source });
  if (source === "lead-answers") return;
  pixelEvent("Lead", { params: { content_name: source } });
}

export function trackFormFailed(source: FormSource, reason: string) {
  track("form_submit_failed", { source, reason });
}
