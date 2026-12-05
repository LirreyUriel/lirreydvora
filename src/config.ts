import { contact } from "@/content/site";

// המספר נערך בממשק הניהול, תחת "הגדרות".
export const WHATSAPP_PHONE = contact.whatsappPhone;

export const whatsappUrl = `https://wa.me/${WHATSAPP_PHONE}`;

// קישור לוואטסאפ שנפתח עם הודעה מוכנה.
export const whatsappMessageUrl = (message: string) => `${whatsappUrl}?text=${encodeURIComponent(message)}`;

// המספר כפי שהוא מוצג בפוטר. הלחיצה עליו פותחת הודעת וואטסאפ.
export const PHONE_DISPLAY = `0${WHATSAPP_PHONE.slice(3, 5)}-${WHATSAPP_PHONE.slice(5, 8)}-${WHATSAPP_PHONE.slice(8)}`;

// האתר של אוטומציות ל-Wellness (שהיה עמוד הבית עד שדף האבחון עבר ל-/).
export const WELLNESS_PATH = "/wellness/";

// טופס הפנייה בעמוד ה-Wellness. כתובת מלאה כדי שתעבוד גם מעמודי הפרויקטים.
export const contactFormUrl = `${WELLNESS_PATH}#contact`;

export const SITE_URL = "https://lirrey.com";

// כתובת שמקבלת את תשובות השאלון (POST ב-JSON). כל עוד היא ריקה, השאלון מציג תוצאה ולא שולח כלום.
// מחובר לאוטומציה "שאלון באתר ← מתעניינים" בבסיס Clients ב-Airtable, שיוצרת שורה בטבלת "מילאו שאלון".
// האוטומציה מפנה לטבלה לפי המזהה שלה, כך ששינוי שם הטבלה לא שובר אותה.
export const QUIZ_WEBHOOK_URL =
  "https://hooks.airtable.com/workflows/v1/genericWebhook/appkBihHRyfzNadpq/wflmIZkWuhqEbyQL8/wtrbxc6uSZLR0Ckgn";

// כתובת שמקבלת את טופס "נדבר בקרוב" (POST כטופס רגיל: name, phone, business, notes, submitted_at, page_url).
// מחובר לאוטומציה "טופס באתר ← מילאו טופס" בבסיס Clients ב-Airtable, שיוצרת שורה בטבלת "מילאו טופס".
export const LEAD_FORM_WEBHOOK_URL =
  "https://hooks.airtable.com/workflows/v1/genericWebhook/appkBihHRyfzNadpq/wflMTouYD0xkWkSaV/wtr6NjU8Mv4VmVx4L";

// ---------- מחשבון המתעניינים (/calculator/) ----------
export const CALCULATOR_PATH = "/calculator/";
export const CALCULATOR_THANKS_PATH = "/calculator/thanks/";
export const PRIVACY_PATH = "/privacy/";

// כתובת שמקבלת את טופס המחשבון (POST, גוף JSON לפי חוזה הנתונים: src/calculator/payload.ts).
// מחובר לאוטומציה בבסיס Clients ב-Airtable, שיוצרת שורה, שולחת את קובץ שיטת המסילה ומתריעה כשהליד עבר את הסף.
// הכתובת מאפשרת ליצור שורות, אז לא מדפיסים אותה ללוגים. בפיתוח מקומי לא שולחים אליה בכלל.
export const CALCULATOR_WEBHOOK_URL =
  "https://hooks.airtable.com/workflows/v1/genericWebhook/appkBihHRyfzNadpq/wfle6rX3oyviFuKsP/wtrjR61NJIpitbYo0";


// סרטון קצר (30-60 שניות) בעמוד התודה למי שעבר את הסף, למשל "/videos/calculator-intro.mp4". ריק = בלי סרטון.
export const CALCULATOR_VIDEO_URL = "";

// מזהה פיקסל מטא (ספרות בלבד, מ-Events Manager). ריק = הפיקסל לא נטען.
export const META_PIXEL_ID = "1036658516142468";

// ---------- הכפתור הראשי ----------
// כל כפתור ראשי באתר (הדר, הירו, כפתור דביק, עמוד התודה של המדריך, עמוד התודה של המחשבון) קורא מכאן.
// כדי להחליף את היעד או את הטקסט בכל האתר, משנים רק כאן. הקישור הוא עם / בסוף, כי Vercel מוסיף אותו (trailingSlash).
export const PRIMARY_CTA = {
  label: "לשיחת התאמה בחינם",
  href: "/intro/",
} as const;

// ---------- עמודי המגנט, המאסטרקלאס ובדיקת ההתאמה ----------
export const GUIDE_PATH = "/guide/";
export const GUIDE_THANKS_PATH = "/guide/thanks/";
export const MASTERCLASS_PATH = "/masterclass/";
export const INTRO_PATH = "/intro/";
export const ARTICLES_PATH = "/articles/";

// היומן של שיחת ההתאמה. רק טופס /intro מעביר לכאן, אחרי שליחה מוצלחת. שום כפתור באתר לא מקשר לכאן ישירות.
export const INTRO_CALENDAR_URL = "https://cal.com/lirrey/intro";

// כתובת שמקבלת את כל הטפסים החדשים (POST, גוף JSON: src/funnel/community.ts).
// תרחיש ב-Make. מבדיל בין הטפסים לפי השדה source. אם הכתובת ריקה, הטפסים מציגים שגיאה ולא מדווחים על הצלחה.
export const COMMUNITY_WEBHOOK_URL = "https://hook.eu1.make.com/w7kxgbnq49x55letq9kttyuzrd4bnjrj";

// קובץ המדריך. ה-backend שולח אותו למייל; עמוד התודה מציג גם קישור הורדה ישיר. ריק = בלי קישור הורדה.
export const GUIDE_PDF_URL = "/files/lead-to-client-guide.pdf";
// שם הקובץ כשמורידים אותו מעמוד התודה.
export const GUIDE_PDF_NAME = "לירי דבורה - המדריך מליד ללקוח משלם.pdf";
