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
// בקול של לירי: פונה ברבים, בגוף ראשון, בלי ניסוחים סבילים. 3 שעות, עד 15 משתתפים, ליווי אישי, מגיעים עם לפטופ.
// התאריך, השעה, המחיר, קישור התשלום והמקומות ב-src/masterclass.config.ts.
export const masterclassPage = {
  eyebrow: "מאסטרקלאס מעשי · 3 שעות · 15 משתתפים",
  title: "אף פנייה לא הולכת לאיבוד.",
  titleLine: "בונים יחד את התחנה הראשונה במסילה של העסק שלכם.",
  intro: [
    "כל המתעניינים שמגיעים לעסק שלכם, מכל הערוצים, במקום אחד. מסודרים, מדורגים ומוכנים לטיפול.",
    "במשך 3 שעות נעבוד יחד, כשהלפטופ פתוח ואני מלווה אתכם צעד אחר צעד. כל אחד יבנה את המערכת בעסק שלו, עם הפניות האמיתיות שלו.",
    "בסוף המפגש תהיה לכם תחנה ראשונה פעילה: מערכת שמרכזת את הפניות, עושה בהן סדר ועוזרת לכם להבין למי כדאי לחזור קודם.",
  ],
  // שורת הפרטים מעל הכפתור: תאריך · שעה · מחיר. פריט ריק לא מוצג.
  priceSuffix: "לפני מע\"מ",
  cta: "אני רוצה מקום במאסטרקלאס",
  buildTitle: "מה נבנה יחד?",
  build: [
    "נתחיל מהתחנה הראשונה בשיטת המסילה: מערכת מרכזית לניהול כל המתעניינים בעסק.",
    "במקום לחפש פניות בין הודעות וואטסאפ, טפסים ושיחות טלפון, נבנה מקום אחד שאליו הפניות מגיעות, שבו לכל מתעניין יש כרטיס משלו, וכל פנייה מקבלת דירוג לפי הקריטריונים שחשובים לעסק שלכם.",
    "נעבוד על העסק שלכם, עם הנתונים שלכם, ולא על דוגמאות תיאורטיות.",
    "לאורך כל המפגש אלווה אתכם אישית, אעזור בחיבורים, אפתור תקלות ואוודא שאתם מתקדמים. זו גם הסיבה שהקבוצה מוגבלת ל-15 משתתפים בלבד.",
  ],
  getTitle: "מה יהיה לכם בסוף שלוש השעות?",
  get: [
    { title: "מערכת עובדת לניהול מתעניינים", text: "כל הפניות במקום אחד, עם כרטיס אישי לכל מתעניין." },
    { title: "מנגנון דירוג חכם", text: "כדי לזהות אילו פניות דורשות את תשומת הלב שלכם קודם." },
    { title: "אוטומציה לקליטת פניות", text: "שמייבאת פניות מהערוצים שנחבר ומכניסה אותן למערכת." },
    { title: "הודעות מוכנות למענה ראשוני", text: "כדי שאף מתעניין לא יישאר בלי תגובה." },
    { title: "בדיקת ביצועים אישית", text: "נבחן את התחנה שלכם ונזהה היכן אתם מאבדים מתעניינים והכנסות." },
    { title: "ערכת המשך מלאה", text: "תבניות, מדריך לפתרון תקלות וצ'קליסט לחיבור ערוצי פנייה נוספים." },
    { title: "הקלטת המפגש ושיחת שאלות קבוצתית", text: "כדי שתוכלו להמשיך להתקדם גם אחרי הסדנה." },
  ],
  promiseTitle: "התחייבות מלאה לתוצאה",
  promise: "אנחנו לא נפרדים עד שהתחנה הראשונה שלכם עובדת.",
  promiseDetail:
    "אם לא נספיק להשלים את הבנייה במסגרת המאסטרקלאס, נמשיך יחד בסשן אישי נוסף, על חשבוני, עד להשלמת הבנייה והטמעת התחנה הראשונה בעסק שלכם.",
  promiseGoal: "המטרה שלי היא לא שתצאו עם ידע, אלא עם מערכת שעובדת.",
  nextTitle: "ומה התחנה הבאה במסילה שלכם?",
  next: [
    "המאסטרקלאס הוא רק הצעד הראשון.",
    "אם תרצו להמשיך ולייעל את העסק, תוכלו להתקדם לאבחון יעילות עסקית בשיטת המסילה – תהליך שבו נבחן את כל התהליכים בעסק, נזהה היכן אתם מאבדים לקוחות, זמן והכנסות, ונבנה תוכנית מעשית לשיפורם באמצעות אוטומציות ו-AI.",
  ],
  nextBadge: "הטבה למשתתפי המאסטרקלאס",
  nextOffer: "תוך 14 יום מהמאסטרקלאס, תוכלו להתחיל אבחון יעילות עסקית ולקבל קיזוז מלא של מחיר המאסטרקלאס מעלות האבחון.",
  nextOfferNote: "כך שההשקעה שלכם במאסטרקלאס לא הולכת לאיבוד – היא הופכת לצעד הראשון בתהליך רחב יותר.",
  stepsTitle: "איך זה עובד?",
  steps: [
    { title: "שומרים מקום", text: ["משאירים פרטים ומצטרפים לרשימת המשתתפים למאסטרקלאס."] },
    {
      title: "בוחרים תאריך",
      text: [
        "כשייפתח מועד המאסטרקלאס, אשלח לכם מייל עם שני תאריכים לבחירה. תוכלו לבחור את המועד שמתאים לכם.",
        "לא מסתדר באף אחד מהתאריכים? אין בעיה, נשמור לכם מקום בסבב הבא.",
      ],
    },
    {
      title: "מתכוננים מראש",
      text: ["תקבלו הודעת הכנה מסודרת שתסביר לכם עם מה צריך להגיע למפגש."],
      note: "הבונוס של שיחת הכנה אישית ל-5 הנרשמים הראשונים כבר הסתיים.",
    },
    {
      title: "בונים יחד",
      text: ["מגיעים עם הלפטופ, פותחים את העסק ועובדים במשך 3 שעות על בניית התחנה הראשונה."],
    },
  ] as { title: string; text: string[]; note?: string }[],
  audienceTitle: "למי המאסטרקלאס מתאים?",
  audience: [
    "לבעלי ובעלות עסקים שכבר מקבלים פניות מלקוחות פוטנציאליים, אבל מתקשים לנהל את כולן בצורה מסודרת.",
    "אם הפניות שלכם מפוזרות בין וואטסאפ, טפסים, שיחות טלפון ומקומות נוספים, ואתם רוצים לוודא שכל מתעניין מקבל מענה ושאף הזדמנות עסקית לא מתפספסת – המאסטרקלאס הזה בשבילכם.",
    "חשוב להגיע עם לפטופ, נכונות לעבוד ויכולת לקבל החלטות לגבי תהליכי העבודה בעסק.",
  ],
  finalCta: "אני רוצה מקום במאסטרקלאס",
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
    "מאסטרקלאס מעשי של 3 שעות, עד 15 משתתפים, בליווי אישי של לירי דבורה. בונים יחד את התחנה הראשונה במסילה: כל המתעניינים מכל הערוצים במקום אחד, מסודרים ומדורגים.";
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
