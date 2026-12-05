// הטקסטים של העמודים החדשים (/guide, /guide/thanks, /masterclass, /intro), של הדר האתר ושל טופס בדיקת ההתאמה.
// לשון נייטרלית בגוף שני, בלי שמות כלים, "מתעניין" ולא "פונה", ובלי הבטחת זמן תגובה.
import {
  ARTICLES_PATH,
  GUIDE_PATH,
  GUIDE_THANKS_PATH,
  INTRO_PATH,
  MASTERCLASS_PATH,
  PRIVACY_PATH,
  SITE_URL,
} from "@/config";
import type { FieldName, FieldSpec } from "@/funnel/payload";
import type { RouteMeta } from "@/routes";

export const SIGNATURE = "לירי דבורה | אוטומציות עסקיות בשיטת המסילה";

// ---------- הדר ופוטר ----------
// התפריט: אבחון יעילות עסקית (עוגן לסקשן המחיר בעמוד הראשי), מאסטרקלאס ופרויקטים. /intro לא בתפריט.
export const siteNav = {
  label: "ניווט ראשי",
  menu: "תפריט",
  close: "סגירת התפריט",
  items: [
    { label: "אבחון יעילות עסקית", href: "/#price" },
    { label: "מאסטרקלאס", href: MASTERCLASS_PATH },
    { label: "פרויקטים", href: ARTICLES_PATH },
  ],
};

export const siteFooterLinks = [
  { label: "המדריך החינמי", href: GUIDE_PATH },
  { label: "המאסטרקלאס הבא", href: MASTERCLASS_PATH },
  { label: "פרויקטים", href: ARTICLES_PATH },
];

// ---------- הטופס ----------
export const formText = {
  labels: {
    name: "שם",
    email: "מייל",
    phone: "טלפון",
    business_field: "באיזה תחום העסק שלך?",
    motivation: "למה דווקא עכשיו זה הזמן המתאים עבורך לייעל את העסק?",
  } satisfies Record<FieldName, string>,
  optional: "(לא חובה)",
  errors: {
    name: "צריך למלא שם",
    email: "כתובת המייל לא נראית תקינה",
    phone: "מספר הטלפון לא נראה תקין",
    business_field: "צריך למלא את תחום העסק",
    motivation: "כמה מילים יעזרו להבין למה עכשיו",
  } satisfies Record<FieldName, string>,
  sending: "שולחים...",
  failed: "השליחה לא הצליחה. אפשר לנסות שוב בעוד רגע.",
  privacyBefore: "הפרטים נשמרים לפי ",
  privacyLink: "מדיניות הפרטיות",
  privacyPath: PRIVACY_PATH,
};

// השדות של כל טופס, לפי הסדר שבו הם מוצגים.
// שיחת ההתאמה (/intro).
export const INTRO_FIELDS: FieldSpec[] = [
  { name: "name", required: true },
  { name: "phone", required: true },
  { name: "email", required: true },
  { name: "business_field", required: true },
  { name: "motivation", required: true },
];

export const GUIDE_FIELDS: FieldSpec[] = [
  { name: "name", required: true },
  { name: "phone", required: true },
  { name: "email", required: true },
];

export const MASTERCLASS_FIELDS: FieldSpec[] = [
  { name: "name", required: true },
  { name: "phone", required: true },
  { name: "email", required: true },
];

// ---------- המדריך: מה תקבלו ----------
// משותף לעמוד /guide ולסקשן המדריך בעמוד הראשי. כל פריט מבוסס על מה שיש בפועל ב-PDF.
export const GUIDE_TITLE = "איך הפכתי כמה שיותר מהלידים שלי ללקוחות משלמים";
export const GUIDE_BENEFITS_TITLE = "מה תקבלו?";
export const GUIDE_BENEFITS = [
  "איזה פרטים חייבים לשמור על כל ליד חדש",
  "פורמטים להודעות ללקוחות שתוכלו להפעיל כבר עכשיו בוואטסאפ",
  "3 שאלות לשיחה הראשונה, שמבהירות מהר אם יש התאמה",
  "איך עושים פולואפ? החוקים והנוסחים שבאמת עובדים",
  "בדיקה שבועית של 10 דקות שתראה לכם איפה הלידים נופלים",
  "איך תדעו מתי הגיע הזמן להפוך את התהליך לאוטומטי",
];

// ---------- עמוד ראשי ----------
// סקשן המדריך החינמי (#free), ולידו קישור לעמוד הסדנה.
export const homeGuide = {
  eyebrow: "מדריך חינמי",
  title: GUIDE_TITLE,
  text: "מדריך פרקטי החל מקליטת הליד ועד שהוא מגיע ליום הראשון איתכם.",
  cta: "הורדת המדריך בחינם",
  href: GUIDE_PATH,
};

export const homeMasterclass = {
  href: MASTERCLASS_PATH,
  // הקישור לעמוד הסדנה ליד כפתור המדריך (#free).
  guideLink: "סדנה מעשית · קבוצה של 15 · בזום",
};

// ---------- /intro ----------
export const introPage = {
  title: "בואו נצא לדרך",
  subtitle: "ספרו לי קצת על עצמכם ומיד תוכלו לקבוע שיחה!",
  submit: "בואו נקבע!",
};

// ---------- /guide ----------
export const guidePage = {
  eyebrow: "מדריך חינמי",
  title: GUIDE_TITLE,
  // תת-הכותרת והשאלות מהעמוד הראשון של המדריך עצמו (public/files/lead-to-client-guide.pdf).
  subtitle: "מדריך פרקטי החל מקליטת הליד ועד שהוא מגיע ליום הראשון איתכם.",
  insideTitle: GUIDE_BENEFITS_TITLE,
  inside: GUIDE_BENEFITS,
  formTitle: "לאן לשלוח את המדריך?",
  submit: "שלחי לי את המדריך",
};

// ---------- /guide/thanks ----------
export const guideThanks = {
  title: "המדריך נשלח למייל",
  text: "בינתיים, סרטון קצר על שיטת המסילה ושתי שאלות שיעזרו להבין מה הצעד הבא.",
  download: "אפשר גם להוריד את המדריך כאן",
  videoLabel: "סרטון: שיטת המסילה",
  questionsTitle: "שתי שאלות קצרות",
  inquiries: {
    legend: "כמה פניות מגיעות בחודש?",
    options: [
      { value: "lt20", label: "פחות מ-20" },
      { value: "20-50", label: "20–50" },
      { value: "gt50", label: "יותר מ-50" },
    ],
  },
  value: {
    legend: "מה שווה לקוח אחד?",
    options: [
      { value: "lt1500", label: "פחות מ-1,500 ₪" },
      { value: "1500-3000", label: "1,500–3,000 ₪" },
      { value: "gt3000", label: "יותר מ-3,000 ₪" },
    ],
  },
  qualifiedText: "לפי התשובות, שיחת היכרות קצרה יכולה להראות איפה בדיוק אפשר לשפר.",
  otherText: "תודה על התשובות! בינתיים, עוד דרכים להמשיך:",
  links: [
    { label: "המאסטרקלאס הבא", href: MASTERCLASS_PATH },
    { label: "פרויקטים ומאמרים", href: ARTICLES_PATH },
  ],
};

// ---------- /masterclass ----------
// הטקסט של עמוד הסדנה, מילה במילה כפי שנמסר. התאריך, השעה, המחיר, קישור התשלום והמקומות ב-src/masterclass.config.ts.
export const masterclassPage = {
  eyebrow: "סדנה מעשית · קבוצה של 15 · בזום",
  title: "תשתית יציבה לעסק, שנבנית בסדנה אחת",
  subtitle: "בסוף המפגש כל הפניות של העסק מגיעות למקום אחד, מדורגות לפי מה שחשוב לעסק, ואף מתעניין לא נשכח בדרך ללקוח משלם.",
  // שורת הפרטים: תאריך · שעה · משך · מחיר. פריט ריק לא מוצג.
  duration: "שעתיים",
  priceSuffix: "לפני מע\"מ",
  cta: "שריון מקום",
  buildTitle: "מה בונים בסדנה",
  build:
    "סדנה אחת, תחנה אחת: התחנה הראשונה בשיטת המסילה. עובדים על העסק האמיתי, לא על דוגמה. הפניות מכל הערוצים נכנסות לכרטיס מתעניין אחד, מקבלות דירוג, ובסוף המפגש נבדקת התחנה עם פנייה אמיתית.",
  getTitle: "מה מקבלים",
  get: [
    "תחנה 1 פועלת בעסק, בסוף הסדנה",
    "ערכה מוכנה לשימוש: תבנית מסד המתעניינים, מנגנון הדירוג והאוטומציה לייבוא",
    "הודעות מענה ראשון מנוסחות מראש",
    "מבחן התחנה אישי: איפה העסק מאבד מתעניינים, וכמה זה עולה",
    "מדריך תקלות וצ'קליסט לחיבור הערוץ הבא",
    "הקלטה, ושיחת שאלות קבוצתית קצרה כעבור שבוע-שבועיים",
  ],
  promiseTitle: "ההבטחה",
  promise: "אם בסוף הסדנה תחנה 1 לא פועלת בעסק, מתקבל החזר מלא, ואני מסיימת את הבנייה איתך בשיחה אישית.",
  promiseCondition: "תנאי: הגעה עם החומרים מוכנים, כפי שמפורט אחרי השריון.",
  stepsTitle: "איך זה עובד",
  steps: [
    "שריון מקום בדף הזה.",
    "בדיקת מוכנות: אחרי השריון מגיעה הודעה עם רשימה קצרה של מה להכין. ל-5 הראשונים נקבעת גם שיחת הכנה אישית של 10 דקות.",
    "הסדנה: שעתיים של בנייה בידיים, בקבוצה קטנה.",
    "המשך, אם רוצים: דמי הסדנה מתקזזים מהאבחון (אבחון יעילות עסקית בשיטת המסילה) אם מתחילים בתוך 14 יום.",
  ],
  audienceTitle: "למי זה מתאים",
  audience:
    "לעסק שבו מתעניין צריך לדבר עם מישהו לפני שהוא קונה, ושמגיעות אליו מספיק פניות כדי שחלק מהן ייפלו בין הכיסאות: מרכזים טיפוליים, קליניקות, הכשרות, ריטריטים וליווי ארוך. הבעלים הוא מי שמחליט.",
  faqTitle: "שאלות נפוצות",
  faq: [
    { q: "צריך ידע טכני?", a: "לא. חשוב רק לא להיבהל מפתיחת חשבון ומהזנת פרטים. כל השאר נבנה יחד." },
    {
      q: "מה להכין לפני?",
      a: "רשימת הערוצים שבהם מגיעות פניות, וחשבון שנפתח לפי ההוראות שיישלחו אחרי השריון. הקישור לפתיחת החשבון הוא קישור שותפים שלי.",
    },
    {
      q: "זה מתאים לכל מערכת?",
      a: "הסדנה בנויה על סט כלים אחד שנבחר מראש. המערכות הקיימות של העסק מחוברות אליו כערוצי פנייה.",
    },
    { q: "מה קורה אם לא מגיעים?", a: "ההקלטה נשלחת. ההחזר חל רק על מי שהגיע עם החומרים מוכנים." },
  ],
  finalCta: "שריון מקום",
  // מוצג מעל כפתור הסיום רק כש-SEATS_LEFT מלא.
  seatsLeft: (seats: string) => `${seats} מקומות אחרונים`,
  submit: "שריון מקום",
  // כשאין קישור תשלום (PAYMENT_URL ריק).
  success: "הפרטים התקבלו, אשלח אליך את הצעד הבא בקרוב",
  close: "סגירה",
};

// ---------- SEO ----------
// title, description, canonical ו-OG לכל עמוד חדש. נכתבים ב-build (scripts/prerender.mjs).
// בלי Event schema: אין תאריך למאסטרקלאס.
export type FunnelMeta = RouteMeta & { noindex?: boolean };

function webPage(path: string, name: string, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_URL}${path}#webpage`,
    url: `${SITE_URL}${path}`,
    name,
    description,
    inLanguage: "he-IL",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    author: { "@id": `${SITE_URL}/#lirrey` },
    publisher: { "@id": `${SITE_URL}/#business` },
  };
}

export function funnelMeta(): FunnelMeta[] {
  const guideTitle = `מדריך חינמי: ${GUIDE_TITLE} | לירי דבורה`;
  const guideDescription =
    "מדריך פרקטי בשיטת המסילה, מקליטת הליד ועד היום הראשון של הלקוח: הודעות מוכנות להעתקה, שאלות לשיחה הראשונה ורצף פולואפ עד החלטה. בחינם למייל.";
  const masterclassTitle = "תשתית יציבה לעסק, שנבנית בסדנה אחת | לירי דבורה";
  const masterclassDescription =
    "בסוף המפגש כל הפניות של העסק מגיעות למקום אחד, מדורגות לפי מה שחשוב לעסק, ואף מתעניין לא נשכח בדרך ללקוח משלם.";
  const introTitle = "שיחת התאמה בחינם | לירי דבורה";
  const introDescription =
    "שיחת התאמה בחינם עם לירי דבורה, מומחית לאוטומציות עסקיות בשיטת המסילה. כמה מילים על העסק, ומיד אפשר לקבוע שיחה.";

  return [
    {
      path: GUIDE_PATH,
      title: guideTitle,
      description: guideDescription,
      image: "/og-masila.png",
      imageAlt: "לירי דבורה | מדריך שיטת המסילה",
      type: "website",
      jsonLd: webPage(GUIDE_PATH, guideTitle, guideDescription),
    },
    {
      path: GUIDE_THANKS_PATH,
      title: "המדריך בדרך | לירי דבורה",
      description: guideDescription,
      image: "/og-masila.png",
      type: "website",
      noindex: true,
    },
    {
      path: MASTERCLASS_PATH,
      title: masterclassTitle,
      description: masterclassDescription,
      image: "/og-masila.png",
      imageAlt: "לירי דבורה | תשתית יציבה לעסק, שנבנית בסדנה אחת",
      type: "website",
      jsonLd: webPage(MASTERCLASS_PATH, masterclassTitle, masterclassDescription),
    },
    {
      path: INTRO_PATH,
      title: introTitle,
      description: introDescription,
      image: "/og-masila.png",
      imageAlt: "לירי דבורה | שיחת היכרות",
      type: "website",
      jsonLd: webPage(INTRO_PATH, introTitle, introDescription),
    },
  ];
}
