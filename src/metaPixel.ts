import { META_PIXEL_ID } from "@/config";
import { analyticsEnabled } from "@/analytics";

// פיקסל מטא, רק בעמודי המחשבון. נטען רק כשיש מזהה, כשהמדידה לא כובתה, ולא בפיתוח מקומי.
// כיבוי המדידה בהגדרות העוגיות מכבה גם אותו.

type Fbq = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[][];
  loaded: boolean;
  version: string;
  push: Fbq;
};

declare global {
  interface Window {
    fbq?: Fbq;
    _fbq?: Fbq;
  }
}

let started = false;

function isLocalHost() {
  return /^(localhost|127\.0\.0\.1|\[::1\]|.+\.localhost)$/.test(location.hostname);
}

export function pixelReady() {
  return Boolean(/^\d+$/.test(META_PIXEL_ID) && typeof window !== "undefined" && analyticsEnabled() && !isLocalHost());
}

// הסניפט הרשמי של מטא, בלי ה-noscript: התור מוכן מיד והסקריפט נטען ברקע.
export function startPixel() {
  if (started || !pixelReady()) return;
  started = true;
  const fbq = function (...args: unknown[]) {
    if (fbq.callMethod) fbq.callMethod(...args);
    else fbq.queue.push(args);
  } as Fbq;
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = "2.0";
  fbq.queue = [];
  window.fbq = window.fbq ?? fbq;
  window._fbq = window._fbq ?? window.fbq;

  const script = document.createElement("script");
  script.async = true;
  script.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(script);

  window.fbq("init", META_PIXEL_ID);
  window.fbq("track", "PageView");
}

// eventID זהה לזה שנשלח עם הליד, כדי שבהמשך Conversions API יוכל למנוע ספירה כפולה.
export function pixelEvent(name: string, options: { custom?: boolean; eventId?: string; params?: Record<string, unknown> } = {}) {
  startPixel();
  if (!started || !window.fbq) return;
  window.fbq(options.custom ? "trackCustom" : "track", name, options.params ?? {}, options.eventId ? { eventID: options.eventId } : undefined);
}
