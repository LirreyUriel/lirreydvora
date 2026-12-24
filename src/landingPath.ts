// דף הנחיתה יושב רק ב-/. עמודי הפרויקטים נטענים דרך App.
// בלי לייבא את רשימת המאמרים, כדי שהבדיקה לא תכניס אותה לקוד של דף הנחיתה.
export function isLandingPath(path: string) {
  return path === "/" || path === "/index.html";
}

// מדיניות הפרטיות: נטענת דרך CalculatorApp (השם נשאר מימי המחשבון, שהוסר), בלי App המלא.
export const CALCULATOR_PATHS = ["/privacy/"];

export function calculatorPath(path: string) {
  const normalized = (path.endsWith("/") ? path : `${path}/`).replace(/index\.html\/$/, "");
  return CALCULATOR_PATHS.includes(normalized) ? normalized : null;
}

// המדריך, עמוד התודה שלו, המאסטרקלאס ובדיקת ההתאמה: נטענים דרך FunnelApp.
export const FUNNEL_PATHS = ["/guide/", "/guide/thanks/", "/masterclass/", "/intro/", "/questions/", "/thanks/"] as const;
export type FunnelPathName = (typeof FUNNEL_PATHS)[number];

export function funnelPath(path: string): FunnelPathName | null {
  const normalized = (path.endsWith("/") ? path : `${path}/`).replace(/index\.html\/$/, "");
  return (FUNNEL_PATHS as readonly string[]).includes(normalized) ? (normalized as FunnelPathName) : null;
}
