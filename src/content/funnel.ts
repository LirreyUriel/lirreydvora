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
// התפריט: אבחון יעילות עסקית (עוגן לסקשן המחיר בעמוד הראשי), המדריך החינמי, מאסטרקלאס ופרויקטים. /intro לא בתפריט.
export const siteNav = {
  label: "ניווט ראשי",
  menu: "תפריט",
  close: "סגירת התפריט",
  items: [
    { label: "אבחון יעילות עסקית", href: "/#price" },
    { label: "המדריך החינמי", href: GUIDE_PATH },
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
  // כשתיבת הקהילה חובה (טופס המדריך) ולא סומנה.
  optinRequired: "כדי לקבל את המדריך צריך לסמן את התיבה",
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
export const GUIDE_TITLE = "7 התחנות שיגרמו למתעניינים שלכם לקנות";
export const GUIDE_SUBTITLE = "המדריך לשיטת המסילה";
export const GUIDE_BENEFITS_TITLE = "מה תקבלו?";
export const GUIDE_BENEFITS = [
  "איזה פרטים חייבים לשמור על כל מתעניין חדש",
  "פורמטים להודעות ללקוחות שתוכלו להפעיל כבר עכשיו בוואטסאפ",
  "3 שאלות לשיחה הראשונה, שמבהירות מהר אם יש התאמה",
  "איך עושים פולואפ? החוקים והנוסחים שבאמת עובדים",
  "בדיקה שבועית של 10 דקות שתראה לכם איפה המתעניינים נופלים",
  "איך תדעו מתי הגיע הזמן להפוך את התהליך לאוטומטי",
];

// ---------- עמוד ראשי ----------
// שני סקשנים נפרדים: המדריך החינמי (#free) והמאסטרקלאס (#masterclass).
export const homeGuide = {
  eyebrow: "מדריך חינמי",
  title: GUIDE_TITLE,
  subtitle: GUIDE_SUBTITLE,
  text: "מדריך פרקטי החל מקליטת המתעניין ועד שהוא מגיע ליום הראשון איתכם.",
  cta: "הורדת המדריך בחינם",
  href: GUIDE_PATH,
};

export const homeMasterclass = {
  title: "המאסטרקלאס הבא: בונים יחד את המסילה של העסק",
  text: "מאסטרקלאס ממוקד של 3 שעות איתי, בסופו תצאו עם מערכת אוטומטית לעסק שלכם",
  cta: "אני רוצה עדכון על המאסטרקלאס",
  href: MASTERCLASS_PATH,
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
  // תת-הכותרת כמו על כריכת המדריך עצמו (GUIDE_PDF_URL ב-src/config.ts), ואחריה משפט שמתאר אותו.
  subtitle: GUIDE_SUBTITLE,
  text: "מדריך פרקטי החל מקליטת המתעניין ועד שהוא מגיע ליום הראשון איתכם.",
  insideTitle: GUIDE_BENEFITS_TITLE,
  inside: GUIDE_BENEFITS,
  formTitle: "לאן לשלוח את המדריך?",
  submit: "לקבלת המדריך",
};

// ---------- /guide/thanks ----------
// אחרי הכותרת: סקשן ההשקעה של דף האבחון (OfferSection), עם המחיר מחוק וההנחה במקומו. הקישור הקטן ל-/intro.
export const guideThanks = {
  sent: "המדריך נשלח למייל.",
  download: "להורדה עכשיו",
  title: "קיבלת קופון לאבחון יעילות עסקית!",
  coupon: "מי שהוריד את המדריך מקבל קופון ל-20% הנחה על האבחון. הוא מחכה לכם בסוף המדריך.",
  // המחיר הסופי: 1,500 ₪ פחות 20%.
  discount: { label: "20% הנחה", price: "1,200 ₪ + מע\"מ" },
  callPrefix: "עדיין לא בטוחים?",
  callLink: "שיחת התאמה קצרה בטלפון, בחינם",
};

// ---------- /masterclass ----------
// בקול של לירי: פונה ברבים, בגוף ראשון, בלי ניסוחים סבילים. 3 שעות, עד 15 משתתפים, ליווי אישי בזום, מגיעים עם לפטופ.
// התאריך, השעה, המחיר, קישור התשלום והמקומות ב-src/masterclass.config.ts.
export const masterclassPage = {
  eyebrow: "מאסטרקלאס בזום · 3 שעות · עד 15 משתתפים",
  title: "בונים יחד את התחנה הראשונה במסילה של העסק שלכם",
  subtitle:
    "3 שעות בזום, עם הלפטופ פתוח ואני לצידכם. בסוף המפגש כל הפניות שמגיעות לעסק כבר נכנסות למקום אחד, מסודרות לפי מה שחשוב לכם, ואף מתעניין לא הולך לאיבוד בדרך.",
  // שורת הפרטים מעל הכפתור: תאריך · שעה · מחיר. פריט ריק לא מוצג.
  priceSuffix: "לפני מע\"מ",
  cta: "לשריין מקום במאסטרקלאס הקרוב",
  buildTitle: "מה נבנה יחד",
  build:
    "מתחילים מהתחנה הראשונה בשיטת המסילה: מאגר אחד לכל הפניות. כל אחד עובד על העסק שלו, עם הפניות האמיתיות שלו. הפניות מוואטסאפ, מהטפסים ומהטלפון נכנסות לכרטיס אחד לכל מתעניין ומקבלות דירוג, ולפני שנפרדים אנחנו שולחים פנייה אמיתית ובודקים שהכל עובד. לאורך כל המפגש אני עוברת ביניכם בזום, עוזרת, פותרת תקלות ומוודאת שאף אחד לא נשאר מאחור. בגלל זה הקבוצה קטנה, עד 15 משתתפים.",
  getTitle: "עם מה יוצאים מהמפגש",
  get: [
    "תחנה 1 שעובדת בעסק שלכם, כבר בסוף המפגש",
    "ערכה מוכנה: תבנית למאגר המתעניינים, מנגנון הדירוג והאוטומציה שמייבאת את הפניות",
    "הודעות מענה ראשון כתובות ומוכנות לשליחה",
    "מבחן תחנה אישי שמראה איפה העסק שלכם מאבד מתעניינים, וכמה זה עולה לכם",
    "מדריך לפתרון תקלות וצ'קליסט לחיבור הערוץ הבא",
    "הקלטה של המפגש, ושיחת שאלות קבוצתית קצרה שבוע-שבועיים אחרי",
  ],
  promiseTitle: "ההתחייבות שלי",
  promise: "אם בסוף המפגש התחנה לא עובדת אצלכם בעסק, תקבלו את הכסף בחזרה, ואני אסיים איתכם את הבנייה בשיחה אישית.",
  promiseCondition: "בתנאי שמגיעים עם החומרים שביקשתי להכין מראש. אשלח לכם רשימה מסודרת מיד אחרי ההרשמה.",
  stepsTitle: "איך זה עובד",
  steps: [
    "שומרים מקום כאן בדף.",
    "מיד אחרי ההרשמה אשלח לכם רשימה קצרה של מה להכין. 5 הנרשמים הראשונים מקבלים ממני גם שיחת הכנה אישית של 10 דקות.",
    "ביום המפגש מתחברים לזום מהלפטופ, ובונים יחד במשך 3 שעות.",
    "רוצים להמשיך? אם תתחילו אבחון יעילות עסקית תוך 14 יום, כל מה ששילמתם על המאסטרקלאס יורד ממחיר האבחון.",
  ],
  audienceTitle: "למי זה מתאים",
  audience:
    "לעסקים שבהם לקוח צריך לדבר איתכם לפני שהוא קונה, ומגיעות מספיק פניות כדי שחלק מהן ייפלו בין הכיסאות: מרכזים טיפוליים, קליניקות, הכשרות, ריטריטים וליווי ארוך. חשוב שמי שמגיע למפגש יהיה מי שמקבל את ההחלטות בעסק.",
  faqTitle: "שאלות נפוצות",
  faq: [
    {
      q: "צריך ידע טכני?",
      a: "ממש לא. מספיק לא להיבהל מפתיחת חשבון ומהזנה של כמה פרטים. את כל השאר נבנה יחד, ואני שם כדי לעזור לכל אחד ואחת.",
    },
    {
      q: "מה צריך להביא?",
      a: "לפטופ עם אינטרנט יציב (מהטלפון זה לא יעבוד), רשימה של כל הערוצים שדרכם מגיעות אליכם פניות, וחשבון שתפתחו מראש לפי ההוראות שאשלח. הקישור לפתיחת החשבון הוא קישור שותפים שלי.",
    },
    {
      q: "למה רק 15 משתתפים?",
      a: "כי אני מלווה כל אחד אישית במהלך המפגש. בקבוצה גדולה יותר לא אוכל לעבור על כל עסק ולוודא שהתחנה באמת עובדת בסוף.",
    },
    {
      q: "זה מתאים לכל מערכת?",
      a: "במפגש עובדים עם סט כלים אחד שבחרתי מראש. את המערכות שכבר יש לכם בעסק נחבר אליו כערוצי פנייה.",
    },
    { q: "ומה אם לא אצליח להגיע?", a: "תקבלו את ההקלטה. ההחזר הכספי תקף רק למי שהשתתף והגיע עם החומרים מוכנים." },
  ],
  finalCta: "לשריין מקום במאסטרקלאס הקרוב",
  // מוצג מעל כפתור הסיום רק כש-SEATS_LEFT מלא.
  seatsLeft: (seats: string) => `נשארו רק ${seats} מקומות`,
  submit: "שמרו לי מקום",
  // כשאין קישור תשלום (PAYMENT_URL ריק).
  success: "קיבלתי! אשלח לכם בקרוב את כל הפרטים להמשך.",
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
    `${GUIDE_SUBTITLE}, מקליטת המתעניין ועד היום הראשון של הלקוח: הודעות מוכנות להעתקה, שאלות לשיחה הראשונה ורצף פולואפ עד החלטה. בחינם למייל.`;
  const masterclassTitle = "מאסטרקלאס: בונים יחד את התחנה הראשונה במסילה של העסק | לירי דבורה";
  const masterclassDescription =
    "מאסטרקלאס של 3 שעות בזום, עד 15 משתתפים, בליווי אישי של לירי דבורה. בסוף המפגש כל הפניות של העסק נכנסות למקום אחד ואף מתעניין לא הולך לאיבוד.";
  const introTitle = "שיחת התאמה בחינם | לירי דבורה";
  const introDescription =
    "שיחת התאמה בחינם עם לירי דבורה, מומחית לאוטומציות עסקיות בשיטת המסילה. כמה מילים על העסק, ומיד אפשר לקבוע שיחה.";

  return [
    {
      path: GUIDE_PATH,
      title: guideTitle,
      description: guideDescription,
      image: "/og-masila.png",
      imageAlt: `לירי דבורה | ${GUIDE_SUBTITLE}`,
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
      imageAlt: "לירי דבורה | מאסטרקלאס בשיטת המסילה",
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
