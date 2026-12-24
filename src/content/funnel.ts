// הטקסטים של העמודים החדשים (/guide, /guide/thanks, /masterclass, /intro, /thanks), של הדר האתר ושל טופס השארת הפרטים.
// לשון נייטרלית בגוף שני, בלי שמות כלים, "מתעניין" ולא "פונה", ובלי הבטחת זמן תגובה.
import {
  ARTICLES_PATH,
  GUIDE_PATH,
  GUIDE_THANKS_PATH,
  INTRO_PATH,
  MASTERCLASS_PATH,
  PRIVACY_PATH,
  QUESTIONS_PATH,
  SITE_URL,
  THANKS_PATH,
} from "@/config";
import type { FieldName, FieldSpec } from "@/funnel/payload";
import type { RouteMeta } from "@/routes";

export const SIGNATURE = "לירי דבורה | אוטומציות ו-AI לעסקים";

// ---------- הדר ופוטר ----------
// התפריט: איך עובדים איתי (עוגן לסקשן השלבים בעמוד הראשי), הצלחות (דף המאמרים, ARTICLES_PATH), המדריך החינמי ומאסטרקלאס. /intro לא בתפריט.
export const siteNav = {
  label: "ניווט ראשי",
  menu: "תפריט",
  close: "סגירת התפריט",
  items: [
    { label: "איך עובדים איתי", href: "/#how" },
    { label: "הצלחות", href: ARTICLES_PATH },
    { label: "המדריך החינמי", href: GUIDE_PATH },
    { label: "מאסטרקלאס", href: MASTERCLASS_PATH },
  ],
};

// אייקון האינסטגרם בהדר ובפוטר, ושורת הטלפון והמייל בפוטר.
export const siteContact = {
  instagram: "אינסטגרם",
  phone: "טלפון",
  email: "מייל",
};

// הפוטר: אותם יעדים כמו התפריט, והשארת פרטים ומדיניות הפרטיות שאין להן מקום בתפריט.
// TODO: אין באתר הצהרת נגישות. כשתהיה, להוסיף כאן קישור אליה.
export const siteFooterLinks = [
  { label: "איך עובדים איתי", href: "/#how" },
  { label: "הצלחות", href: ARTICLES_PATH },
  { label: "המדריך החינמי", href: GUIDE_PATH },
  { label: "המאסטרקלאס הבא", href: MASTERCLASS_PATH },
  { label: "השארת פרטים", href: "/#lead" },
  { label: "מדיניות פרטיות", href: PRIVACY_PATH },
];

// ---------- הטופס ----------
export const formText = {
  labels: {
    name: "שם",
    email: "מייל",
    phone: "טלפון",
    business_field: "שני משפטים על העסק שלך",
    main_pain: "מה הכי מפריע לך היום בעסק?",
  } satisfies Record<FieldName, string>,
  optional: "(לא חובה)",
  errors: {
    name: "צריך למלא שם",
    email: "כתובת המייל לא נראית תקינה",
    phone: "מספר הטלפון לא נראה תקין",
    business_field: "צריך לכתוב כמה מילים על העסק",
    main_pain: "כמה מילים יעזרו לי להגיע לשיחה מוכנה",
  } satisfies Record<FieldName, string>,
  // כשתיבת הקהילה חובה (טופס המדריך) ולא סומנה.
  // נפתח בחלון כשמנסים לשלוח בלי לסמן את תיבת הקהילה (בטופס המדריך ובטופס המאסטרקלאס).
  optinRequired: "יש לאשר קבלת תוכן חינמי מלירי כדי לקבל את המדריך",
  optinRequiredMasterclass: "יש לאשר קבלת תוכן חינמי מלירי כדי להירשם למאסטרקלאס",
  optinOk: "הבנתי",
  sending: "שולחים...",
  failed: "השליחה לא הצליחה. אפשר לנסות שוב בעוד רגע.",
  privacyBefore: "הפרטים נשמרים לפי ",
  privacyLink: "מדיניות הפרטיות",
  privacyPath: PRIVACY_PATH,
};

// השדות של כל טופס, לפי הסדר שבו הם מוצגים.
// השארת פרטים (העמוד הראשי ו-/intro), בשני שלבים (24.12): קודם שם וטלפון, שנשלחים מיד, ואז השאלון בעמוד /questions.
export const LEAD_FIELDS: FieldSpec[] = [
  { name: "name", required: true },
  { name: "phone", required: true },
];

export const QUESTIONS_FIELDS: FieldSpec[] = [
  { name: "business_field", required: true },
  { name: "main_pain", required: true },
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

// ---------- השארת פרטים ----------
export const leadForm = {
  title: "לבדיקת התאמה",
  submit: "אשמח שנדבר",
  close: "סגירה",
};

// ---------- /intro ----------
// מגיעים לכאן מהמדריך ומהמיילים. 23.12: במקום היומן, אותו טופס השארת פרטים של העמוד הראשי.
export const introPage = {
  title: "בואו נראה איפה המתעניינים שלכם נופלים",
  subtitle:
    "מתחילים בשיחת התאמה של רבע שעה בטלפון. אם יש התאמה נקבע פגישת אפיון בזום, ללא עלות, ונעבור יחד על הדרך של המתעניינים בעסק שלכם.",
};

// ---------- /questions ----------
// השלב השני, אחרי שהשם והטלפון כבר נשלחו.
export const questionsPage = {
  title: "הפרטים אצלי. עוד שתי שאלות קצרות",
  text: "התשובות יעזרו לי להגיע מוכנה לשיחת ההתאמה שלנו.",
  submit: "שליחה",
  // למי שמגיע לעמוד ישירות, בלי שהשאיר קודם שם וטלפון: אותו עמוד עם כל ארבעת השדות.
  directTitle: "כמה פרטים לפני שנדבר",
};

// ---------- /thanks ----------
// בלי הבטחה מתי תתקשר.
export const thanksPage = {
  title: "תודה! הפרטים אצלי.",
  text: "אתקשר אליכם לשיחת התאמה של רבע שעה. נבין מה קורה עם המתעניינים שלכם, ואם יש התאמה נקבע פגישת אפיון בזום.",
  proofTitle: "בינתיים, כמה מילים מבעלי עסקים שעבדו איתי",
};

// ---------- /guide ----------
export const guidePage = {
  eyebrow: "מדריך חינמי",
  title: GUIDE_TITLE,
  insideTitle: GUIDE_BENEFITS_TITLE,
  inside: GUIDE_BENEFITS,
  // הכפתור בעמוד, שפותח את הטופס בחלון.
  cta: "לקבלת המדריך",
  formTitle: "לאן לשלוח את המדריך?",
  submit: "לקבלת המדריך",
  close: "סגירה",
};

// ---------- /guide/thanks ----------
// אחרי הכותרת: הזמנה להשאיר פרטים לשיחת טלפון קצרה (הכפתור הראשי).
export const guideThanks = {
  sent: "המדריך נשלח למייל.",
  download: "להורדה עכשיו",
  title: "המדריך בדרך אליכם!",
  text: "רוצים לדעת איזו תחנה הכי שווה לתקן אצלכם קודם? השאירו פרטים ונדבר כמה דקות בטלפון. אם יש התאמה נקבע פגישת אפיון בזום, ללא עלות, ונעבור יחד על הדרך של המתעניינים בעסק שלכם.",
};

// ---------- /masterclass ----------
// בקול של לירי: פונה ברבים, בגוף ראשון, בלי ניסוחים סבילים. 3 שעות, עד 15 משתתפים, ליווי אישי, מגיעים עם לפטופ.
// התאריך, השעה, המחיר, קישור התשלום והמקומות ב-src/masterclass.config.ts.
export const masterclassPage = {
  eyebrow: "מאסטרקלאס מעשי · 3 שעות · 15 משתתפים",
  title: "אף פנייה לא הולכת לאיבוד.",
  titleLine: "בונים יחד את התחנה הראשונה במסילה של העסק שלכם.",
  intro: [
    "סדנה קבוצתית של 3 שעות שבה כל אחד בונה עבור העסק שלו מערכת: כל המתעניינים שמגיעים לעסק שלכם, מכל הערוצים, במקום אחד. מסודרים, מדורגים ומוכנים לטיפול.",
  ],
  // שורת הפרטים מעל הכפתור: תאריך · שעה · מחיר. פריט ריק לא מוצג.
  priceSuffix: "לפני מע\"מ",
  cta: "אני רוצה מקום במאסטרקלאס",
  getTitle: "מה יהיה לכם בסוף שלוש השעות?",
  get: [
    { title: "מערכת עובדת לניהול מתעניינים", text: "כל הפניות במקום אחד, עם כרטיס אישי לכל מתעניין." },
    { title: "מנגנון דירוג חכם", text: "כדי לזהות אילו פניות דורשות את תשומת הלב שלכם קודם." },
    { title: "אוטומציה לקליטת פניות", text: "שמייבאת פניות מהערוצים שנחבר ומכניסה אותן למערכת." },
    { title: "מענה מיידי ראשוני לכל פנייה", text: "כל פנייה שנכנסת מקבלת תגובה ראשונה מיד, כדי שאף מתעניין לא יישאר בלי מענה." },
    { title: "בדיקת ביצועים אישית", text: "נבחן את התחנה שלכם ונזהה היכן אתם מאבדים מתעניינים והכנסות." },
    { title: "ערכת המשך מלאה", text: "תבניות, מדריך לפתרון תקלות וצ'קליסט לחיבור ערוצי פנייה נוספים." },
    { title: "הקלטת המפגש ושיחת שאלות קבוצתית", text: "כדי שתוכלו להמשיך להתקדם גם אחרי הסדנה." },
  ],
  promiseTitle: "התחייבות מלאה לתוצאה",
  promise: "אנחנו לא נפרדים עד שהתחנה הראשונה שלכם עובדת.",
  promiseDetail:
    "אם לא תספיקו להשלים את הבנייה במסגרת המאסטרקלאס, נמשיך יחד בסשן אישי נוסף, על חשבוני, עד להשלמת הבנייה והטמעת התחנה הראשונה בעסק שלכם.",
  promiseGoal: "המטרה שלי היא לא שתצאו עם ידע, אלא עם מערכת שעובדת.",
  nextTitle: "ומה התחנה הבאה במסילה שלכם?",
  nextBadge: "הטבה למשתתפי המאסטרקלאס",
  // המשפט מחולק לשלושה כדי ש"קיזוז מלא" יודגש בירוק.
  nextOffer: {
    before: "תוך 14 יום מהמאסטרקלאס, תוכלו להתחיל אבחון יעילות עסקית ולקבל ",
    highlight: "קיזוז מלא",
    after: " של מחיר המאסטרקלאס מעלות האבחון.",
  },
  stepsTitle: "איך זה עובד?",
  steps: [
    { title: "שומרים מקום", text: ["משאירים פרטים ומצטרפים לרשימת המשתתפים למאסטרקלאס."] },
    {
      title: "בוחרים תאריך",
      text: [
        "בקרוב תקבלו עדכון על שני המועדים הקרובים ותוכלו לבחור את זה שמתאים לכם (אם התאריכים לא יסתדרו, אשמור לכם מקום בסבב הבא).",
      ],
    },
    {
      title: "מתכוננים מראש",
      text: ["תקבלו הודעת הכנה מסודרת שתסביר לכם עם מה צריך להגיע למפגש."],
    },
    {
      title: "בונים יחד",
      text: ["מגיעים עם הלפטופ, פותחים את העסק ועובדים במשך 3 שעות על בניית התחנה הראשונה."],
    },
  ],
  // הבונוס מוצג מתחת לשלבים, מחוק, עם תווית "נגמר".
  bonusLabel: "בונוס",
  bonus: "שיחת הכנה אישית ל-5 הנרשמים הראשונים",
  bonusEnded: "נגמר",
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
  // \n = ירידת שורה.
  success: "איזה כיף!\nשמרתי לך מקום במאסטרקלאס הקרוב.\nאשלח לך עדכון על מועד הפתיחה בקרוב!",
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
  const introTitle = "השארת פרטים | לירי דבורה";
  const introDescription =
    "משאירים פרטים, מדברים כמה דקות בטלפון, ואם יש התאמה קובעים פגישת אפיון בזום ללא עלות עם לירי דבורה, מומחית לאוטומציות עסקיות בשיטת המסילה.";

  return [
    {
      path: GUIDE_PATH,
      title: guideTitle,
      description: guideDescription,
      image: "/og-lirrey.png",
      imageAlt: `לירי דבורה | ${GUIDE_SUBTITLE}`,
      type: "website",
      jsonLd: webPage(GUIDE_PATH, guideTitle, guideDescription),
    },
    {
      path: GUIDE_THANKS_PATH,
      title: "המדריך בדרך | לירי דבורה",
      description: guideDescription,
      image: "/og-lirrey.png",
      type: "website",
      noindex: true,
    },
    {
      path: MASTERCLASS_PATH,
      title: masterclassTitle,
      description: masterclassDescription,
      image: "/og-lirrey.png",
      imageAlt: "לירי דבורה | מאסטרקלאס בשיטת המסילה",
      type: "website",
      jsonLd: webPage(MASTERCLASS_PATH, masterclassTitle, masterclassDescription),
    },
    {
      path: INTRO_PATH,
      title: introTitle,
      description: introDescription,
      image: "/og-lirrey.png",
      imageAlt: "לירי דבורה | השארת פרטים",
      type: "website",
      jsonLd: webPage(INTRO_PATH, introTitle, introDescription),
    },
    {
      path: QUESTIONS_PATH,
      title: "שתי שאלות קצרות | לירי דבורה",
      description: introDescription,
      image: "/og-lirrey.png",
      type: "website",
      noindex: true,
    },
    {
      path: THANKS_PATH,
      title: "תודה | לירי דבורה",
      description: introDescription,
      image: "/og-lirrey.png",
      type: "website",
      noindex: true,
    },
  ];
}
