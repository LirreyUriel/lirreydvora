import { contact } from "@/content/site";

// המספר נערך בממשק הניהול, תחת "הגדרות".
export const WHATSAPP_PHONE = contact.whatsappPhone;

export const whatsappUrl = `https://wa.me/${WHATSAPP_PHONE}`;

// קישור לוואטסאפ שנפתח עם הודעה מוכנה.
export const whatsappMessageUrl = (message: string) => `${whatsappUrl}?text=${encodeURIComponent(message)}`;

// המספר כפי שהוא מוצג בפוטר. הלחיצה עליו פותחת הודעת וואטסאפ.
export const PHONE_DISPLAY = `0${WHATSAPP_PHONE.slice(3, 5)}-${WHATSAPP_PHONE.slice(5, 8)}-${WHATSAPP_PHONE.slice(8)}`;

export const SITE_URL = "https://lirrey.com";

export const PRIVACY_PATH = "/privacy/";

// מזהה פיקסל מטא (ספרות בלבד, מ-Events Manager). ריק = הפיקסל לא נטען.
export const META_PIXEL_ID = "1036658516142468";

// ---------- הכפתור הראשי ----------
// כל כפתור ראשי באתר (הדר, כפתור דביק, עמוד התודה של המדריך, עמודי ההצלחות) קורא מכאן.
// 23.12: הפעולה היחידה היא השארת פרטים, בטופס שבראש העמוד הראשי (#lead). הזום נקבע רק אחרי שיחת טלפון.
// פותח את חלון השארת הפרטים בעמוד הראשי (LeadDialog).
export const LEAD_HASH = "#lead";

export const PRIMARY_CTA = {
  label: "להשארת פרטים",
  // הטקסט הקצר של הכפתור בתפריט העליון.
  headerLabel: "השארת פרטים",
  href: `/${LEAD_HASH}`,
} as const;

// ---------- עמודי המגנט, המאסטרקלאס ובדיקת ההתאמה ----------
export const GUIDE_PATH = "/guide/";
export const GUIDE_THANKS_PATH = "/guide/thanks/";
export const MASTERCLASS_PATH = "/masterclass/";
export const INTRO_PATH = "/intro/";
export const ARTICLES_PATH = "/articles/";
// אחרי השארת הפרטים: שאלון קצר, ואז עמוד תודה.
export const START_PATH = "/start/";
export const THANKS_PATH = "/thanks/";

// תרחיש ב-Make של השארת הפרטים והשאלון (source: lead / lead-questions). כותב לטבלת הלידים, ומחבר בין השניים לפי lead_id.
export const LEAD_WEBHOOK_URL = "https://hook.eu1.make.com/dq1opd8thbvasywfrr8l73rqn7xpf60k";

// כתובת שמקבלת את טופס המדריך (POST, גוף JSON: src/funnel/community.ts).
// תרחיש ב-Make. אם הכתובת ריקה, הטפסים מציגים שגיאה ולא מדווחים על הצלחה.
export const COMMUNITY_WEBHOOK_URL = "https://hook.eu1.make.com/w7kxgbnq49x55letq9kttyuzrd4bnjrj";

// תרחיש ב-Make של המאסטרקלאס: הרשמות למאסטרקלאס נשלחות רק לכאן (לא ל-COMMUNITY_WEBHOOK_URL). אותו גוף JSON.
export const MASTERCLASS_WEBHOOK_URL = "https://hook.eu1.make.com/gkgupneop2kkhr8mqnld95sirmweedt3";

// קובץ המדריך. ה-backend שולח אותו למייל; עמוד התודה מציג גם קישור הורדה ישיר. ריק = בלי קישור הורדה.
// שם הקובץ בכתובת באותיות לטיניות (תעתיק של שם המדריך), כדי שהקישור יעבוד בכל מקום, גם במייל.
export const GUIDE_PDF_URL = "/files/lirrey-dvora-rail-7-stations.pdf";
// שם הקובץ כשמורידים אותו מעמוד התודה.
export const GUIDE_PDF_NAME = "lirrey-dvora-rail-7-stations.pdf";
