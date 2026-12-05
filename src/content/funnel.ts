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
  { name: "name", required: false },
  { name: "phone", required: true },
  { name: "email", required: true },
];

export const MASTERCLASS_FIELDS: FieldSpec[] = [
  { name: "name", required: false },
  { name: "email", required: true },
  { name: "phone", required: false },
];

// ---------- המדריך: מה תקבלו ----------
// משותף לעמוד /guide ולסקשן המדריך בעמוד הראשי. כל פריט מבוסס על מה שיש בפועל ב-PDF.
export const GUIDE_TITLE = "איך הפכתי כמה שיותר מהלידים שלי ללקוחות משלמים";
export const GUIDE_BENEFITS_TITLE = "מה תקבלו?";
export const GUIDE_BENEFITS = [
  "מקום אחד שאליו נכנס כל ליד, מכל ערוץ, עם 8 הפרטים שחייבים להיות בכרטיס שלו",
  "הודעת מענה ראשונה מוכנה להעתקה, שאפשר לשלוח כבר מחר בבוקר",
  "3 שאלות לשיחה הראשונה, שמבהירות מהר אם יש התאמה",
  "הודעת סיכום אחרי שיחה, מוכנה להעתקה, שמשאירה את המתעניין עם הצעד הבא",
  "רצף פולואפ מסודר עד החלטה, וגם מתי נכון לעצור",
  "בדיקה שבועית של 10 דקות על 4 מספרים שמראים איפה לידים נופלים",
  "איך לדעת מתי הגיע הזמן להפוך את התהליך לאוטומטי",
];

// ---------- עמוד ראשי ----------
// שני סקשנים נפרדים: המדריך החינמי (#free) וההרשמה למאסטרקלאס (#masterclass).
export const homeGuide = {
  eyebrow: "מדריך חינמי",
  title: GUIDE_TITLE,
  text: "מדריך פרקטי החל מקליטת הליד ועד שהוא מגיע ליום הראשון איתכם.",
  cta: "הורדת המדריך בחינם",
  href: GUIDE_PATH,
};

export const homeMasterclass = {
  eyebrow: "מאסטרקלאס חי",
  title: "המאסטרקלאס הבא: בונים יחד את המסילה של העסק",
  text: "מאסטרקלאס חי אחד, ובסופו אצלך במקום אחד כל הפניות, מענה ראשון מיידי ומעקב שלא נופל.",
  cta: "אני רוצה עדכון על המאסטרקלאס",
  href: MASTERCLASS_PATH,
};

// ---------- /intro ----------
export const introPage = {
  title: "בואו נכיר קצת לפני שאני שולחת אתכם ליומן שלי",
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
  submit: "שולחים לי את המדריך",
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
export const masterclassPage = {
  eyebrow: "מאסטרקלאס חי",
  title: "המאסטרקלאס הבא: בונים יחד את המסילה של העסק",
  subtitle: "מאסטרקלאס חי אחד, ובסופו אצלך במקום אחד כל הפניות, מענה ראשון מיידי ומעקב שלא נופל.",
  cta: "אני רוצה עדכון על המאסטרקלאס",
  audienceTitle: "למי זה מתאים",
  audience: "בעלי עסקים שהפניות אליהם מגיעות בוואטסאפ, בטופס או בטלפון.",
  blocksTitle: "מה עושים במאסטרקלאס",
  blocks: [
    { title: "מקום אחד לכל הפניות", text: "כל פנייה, מכל ערוץ, נכנסת לאותו מקום ולא הולכת לאיבוד." },
    { title: "מענה ראשון בדקות", text: "כל מתעניין מקבל תשובה ראשונה מיד, גם כשאין זמן לענות בעצמך." },
    { title: "מעקב עד החלטה", text: "תזכורות והודעות המשך שממשיכות עד שמתקבלת החלטה." },
  ],
  outcomesTitle: "מה יוצא לך מזה",
  outcomes: ["מערכת שעובדת כבר למחרת", "תבניות הודעות מוכנות"],
  formTitle: "עדכנו אותי על המאסטרקלאס הבא",
  submit: "אני רוצה עדכון",
  success: "נרשמת. אעדכן ברגע שיש תאריך.",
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
  const masterclassTitle = "המאסטרקלאס הבא: בונים יחד את המסילה של העסק | לירי דבורה";
  const masterclassDescription =
    "מאסטרקלאס חי אחד, ובסופו כל הפניות במקום אחד, מענה ראשון מיידי ומעקב שלא נופל. לבעלי עסקים שהפניות אליהם מגיעות בוואטסאפ, בטופס או בטלפון.";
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
      imageAlt: "לירי דבורה | המאסטרקלאס הבא",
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
