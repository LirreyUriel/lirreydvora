// כפתורי הפעולה, שמובילים לטופס הפנייה.
export type CtaSource =
  | "hero"
  | "header"
  | "how_it_works"
  | "about"
  | "final_cta"
  | "article"
  | "quiz_result"
  // כפתורי דף האבחון בשיטת המסילה.
  | "landing_hero"
  | "landing_mid"
  | "landing_price"
  | "landing_final"
  | "landing_proof"
  | "landing_faq"
  | "landing_sticky"
  // הכפתור לסליקה בעמוד התודה של המדריך.
  | "guide_thanks";

// הקישורים לוואטסאפ: הכפתור הצף, האייקון בהדר, הטלפון בפוטר, והקישור שמופיע בטופס רק אם השליחה נכשלה.
export type WhatsAppSource = "floating" | "header" | "footer" | "lead_form";

const CONSENT_KEY = "lirrey-measurement-consent";
const GA_ID_PATTERN = /^G-[A-Za-z0-9]+$/;
const CLARITY_ID_PATTERN = /^[a-z0-9]+$/i;

// הכפתור הצף ממשיך לשלוח את האירוע של הכפתור הצף הקודם, כדי שהנתונים ב-GA יישארו רציפים.
const namedClicks: Partial<Record<WhatsAppSource, string>> = {
  floating: "sticky_whatsapp_click",
};

type Consent = "granted" | "denied";

const GA_MEASUREMENT_ID = "G-DM9S3T9S54";
const CLARITY_PROJECT_ID = "z2sksixp74";
// תג Google שנוצר לקמפיין הממומן בגוגל. נטען יחד עם GA, ומקבל את אותם צפיות ואירועים.
const GOOGLE_ADS_TAG_ID = "G-V88C9XLYK8";
// מכולת Google Tag Manager. נטענת יחד עם GA ומשתמשת באותו dataLayer.
const GTM_CONTAINER_ID = "GTM-WWB6L379";

const gaId = measurementId(import.meta.env.VITE_GA_MEASUREMENT_ID, GA_ID_PATTERN) || GA_MEASUREMENT_ID;
const googleTagIds = [...new Set([gaId, GOOGLE_ADS_TAG_ID].filter(Boolean))];
const clarityId =
  measurementId(import.meta.env.VITE_CLARITY_PROJECT_ID, CLARITY_ID_PATTERN) || CLARITY_PROJECT_ID;
let started = false;

function measurementId(value: string | undefined, pattern: RegExp) {
  const id = value?.trim() ?? "";
  return pattern.test(id) ? id : "";
}

export function analyticsConfigured() {
  return Boolean(gaId || clarityId);
}

export function getConsent(): Consent | null {
  if (typeof window === "undefined") return null;
  try {
    const value = localStorage.getItem(CONSENT_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
}

// Measurement is on by default. Only an explicit "denied" turns it off.
export function analyticsEnabled() {
  return getConsent() !== "denied";
}

export function grantConsent() {
  rememberConsent("granted");
  for (const id of googleTagIds) delete (window as unknown as Record<string, unknown>)[`ga-disable-${id}`];
  startAnalytics();
}

export function denyConsent() {
  rememberConsent("denied");
  stopAnalytics();
}

function stopAnalytics() {
  if (typeof window === "undefined") return;
  for (const id of googleTagIds) (window as unknown as Record<string, unknown>)[`ga-disable-${id}`] = true;
  window.clarity?.("consent", false);
  for (const name of document.cookie.split(";").map((c) => c.split("=")[0].trim())) {
    if (!/^(_ga|_gid|_gat|_clck|_clsk|CLID|MUID)/.test(name)) continue;
    const domains = ["", location.hostname, `.${location.hostname.replace(/^www\./, "")}`];
    for (const domain of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/${domain ? `; domain=${domain}` : ""}`;
    }
  }
}

function rememberConsent(value: Consent) {
  try {
    localStorage.setItem(CONSENT_KEY, value);
  } catch {
    // Private mode can block storage. The choice still applies for this page view.
  }
}

// בפיתוח מקומי לא טוענים GA וקלריטי, כדי שביקורים ושגיאות מ-npm run dev לא ייכנסו לנתונים.
function isLocalHost() {
  return /^(localhost|127\.0\.0\.1|\[::1\]|.+\.localhost)$/.test(location.hostname);
}

export function startAnalytics() {
  if (started || typeof window === "undefined" || !analyticsEnabled() || isLocalHost()) return;
  started = true;
  // התורים (dataLayer, gtag, clarity) מוכנים מיד, כך שאירועים מהשניות הראשונות נשמרים.
  // הסקריפטים עצמם כבדים, אז מזריקים אותם רק אחרי שהעמוד נטען והדפדפן פנוי,
  // כדי שלא יתחרו בטעינה הראשונה ולא יעכבו את התגובה ללחיצות הראשונות (LCP ו-INP).
  const scripts: (() => void)[] = [];
  if (googleTagIds.length) scripts.push(loadGoogleAnalytics(googleTagIds));
  if (GTM_CONTAINER_ID) scripts.push(loadGoogleTagManager(GTM_CONTAINER_ID));
  if (clarityId) {
    const inject = loadClarity(clarityId);
    if (inject) scripts.push(inject);
  }
  whenIdleAfterLoad(() => scripts.forEach((inject) => inject()));
}

function whenIdleAfterLoad(run: () => void) {
  const idle = () => {
    if ("requestIdleCallback" in window) window.requestIdleCallback(run, { timeout: 3000 });
    else setTimeout(run, 1000);
  };
  if (document.readyState === "complete") idle();
  else window.addEventListener("load", idle, { once: true });
}

function injectScript(src: string) {
  const script = document.createElement("script");
  script.async = true;
  script.src = src;
  document.head.appendChild(script);
}

// ?debug=1 בכתובת שולח את האירועים במצב דיבאג, כדי לראות אותם ב-DebugView של GA4.
// נשמר ללשונית הנוכחית, כך שהמצב נשאר גם במעבר בין עמודים. ?debug=0 מכבה.
const DEBUG_KEY = "lirrey-ga-debug";

function debugMode() {
  try {
    const param = new URLSearchParams(location.search).get("debug");
    if (param === "1") sessionStorage.setItem(DEBUG_KEY, "1");
    if (param === "0") sessionStorage.removeItem(DEBUG_KEY);
    return sessionStorage.getItem(DEBUG_KEY) === "1";
  } catch {
    return new URLSearchParams(location.search).get("debug") === "1";
  }
}

function loadGoogleAnalytics(ids: string[]) {
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer?.push(arguments);
  };
  window.gtag("js", new Date());
  const debug = debugMode();
  for (const id of ids) {
    window.gtag("config", id, { send_page_view: false, ...(debug ? { debug_mode: true } : {}) });
  }

  return () => injectScript(`https://www.googletagmanager.com/gtag/js?id=${ids[0]}`);
}

function loadGoogleTagManager(id: string) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ "gtm.start": new Date().getTime(), event: "gtm.js" });

  return () => injectScript(`https://www.googletagmanager.com/gtm.js?id=${id}`);
}

function loadClarity(id: string): (() => void) | undefined {
  if (window.clarity) return;

  const queued: unknown[][] = [];
  const clarity: NonNullable<Window["clarity"]> = (...args: unknown[]) => {
    queued.push(args);
  };
  clarity.q = queued;
  window.clarity = clarity;

  return () => injectScript(`https://www.clarity.ms/tag/${id}`);
}

// מה נמדד בעמוד הנוכחי. מצורף לכל אירוע, כך שאפשר לראות ב-GA4 ובקלריטי תוצאות לכל מאמר בנפרד.
export type PageContext = {
  page_type: "landing" | "home" | "projects" | "article" | "calculator" | "privacy" | "guide" | "guide_thanks" | "intro" | "masterclass" | "questions" | "start" | "thanks";
  article_slug?: string;
  article_title?: string;
};

let pageContext: PageContext | null = null;

function send(event: string, params: Record<string, unknown>) {
  if (typeof window.gtag === "function") {
    window.gtag("event", event, { ...pageContext, ...params });
  }
}

// צפייה בעמוד: page_view עם הכתובת המלאה וקבוצת תוכן ב-GA4, ותגיות + אירוע בקלריטי.
export function trackPageView(context: PageContext) {
  if (typeof window === "undefined") return;
  pageContext = context;
  if (!analyticsEnabled()) return;
  startAnalytics();

  window.clarity?.("set", "page_type", context.page_type);
  if (context.article_slug) {
    window.clarity?.("set", "article_slug", context.article_slug);
    window.clarity?.("event", "article_view");
  }

  send("page_view", {
    page_location: location.href,
    page_path: location.pathname,
    page_title: document.title,
    content_group: context.page_type,
  });
  if (context.article_slug) send("article_view", {});
}

export function trackArticleRead() {
  if (!pageContext?.article_slug) return;
  window.clarity?.("event", "article_read");
  push("article_read");
}

function push(event: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;

  if (!analyticsEnabled()) return;
  startAnalytics();
  send(event, params);
}

export function track(event: string, params: Record<string, unknown> = {}) {
  push(event, params);
}

// שלבי טופס הפנייה: נשלחים ל-GA עם הפרמטרים, ולקלריטי כאירוע, כדי שאפשר יהיה לסנן הקלטות לפי שלב.
// אף פעם לא שולחים את מה שנכתב בשדות, רק איזה שדה ומה קרה בו.
export function trackLeadForm(event: string, params: Record<string, unknown> = {}) {
  push(event, params);
  if (analyticsEnabled()) window.clarity?.("event", event);
}

export function trackCta(source: CtaSource) {
  push("cta_click", { source });
  if (source.startsWith("landing_")) trackJoinClick(source);
}

// כפתורי "אני בפנים" בדף האבחון: אירוע כללי אחד בקלריטי (join_click), ואירוע נפרד לכל כפתור
// (join_click_landing_hero וכו') כדי שאפשר יהיה לסנן הקלטות ולהשוות בין הכפתורים.
// התגית join_button מוסיפה את שם הכפתור לסשן. לא נשלח שום מידע אישי.
function trackJoinClick(source: CtaSource) {
  if (typeof window === "undefined" || !analyticsEnabled()) return;
  startAnalytics();
  window.clarity?.("set", "join_button", source);
  window.clarity?.("event", "join_click");
  window.clarity?.("event", `join_click_${source}`);
}

export function trackWhatsApp(source: WhatsAppSource) {
  push("whatsapp_click", { source });
  const named = namedClicks[source];
  if (named) push(named);
}

// לחיצה על טלפון, מייל או אינסטגרם בהדר ובפוטר.
export function trackContact(method: "phone" | "email" | "instagram", source: "header" | "footer") {
  push("contact_click", { method, source });
}

const seen = new Set<string>();

export function trackViewOnce(event: string) {
  if (seen.has(event)) return;
  seen.add(event);
  push(event);
}
