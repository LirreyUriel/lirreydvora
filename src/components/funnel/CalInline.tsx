import { useEffect, useRef } from "react";
import { track } from "@/analytics";
import { trackFormSubmit } from "@/funnel/tracking";

// היומן של cal.com מוטמע בתוך /intro (במקום לשלוח את הגולשים לאתר אחר).
// כשקביעה מצליחה, cal.com שולח אירוע bookingSuccessfulV2, ואנחנו שולחים לפייסבוק Lead עם content_name=intro
// ול-Analytics form_submit, בדיוק כמו טופס באתר. כך הקמפיינים יכולים לבצע אופטימיזציה לקביעת שיחה.
const CAL_LINK = "lirrey/intro";
const NAMESPACE = "intro";
const ELEMENT_ID = "cal-inline-intro";

type CalApi = ((...args: unknown[]) => void) & { ns: Record<string, (...args: unknown[]) => void>; loaded?: boolean; q?: unknown[] };

declare global {
  interface Window {
    Cal?: CalApi;
  }
}

// הקוד הרשמי של cal.com לטעינת ההטמעה (loader), בלי שינוי בהתנהגות.
function loadCal() {
  /* eslint-disable */
  (function (C: any, A: string, L: string) {
    const p = function (a: any, ar: any) {
      a.q.push(ar);
    };
    const d = C.document;
    C.Cal =
      C.Cal ||
      function () {
        const cal = C.Cal;
        const ar = arguments;
        if (!cal.loaded) {
          cal.ns = {};
          cal.q = cal.q || [];
          d.head.appendChild(d.createElement("script")).src = A;
          cal.loaded = true;
        }
        if (ar[0] === L) {
          const api: any = function () {
            p(api, arguments);
          };
          const namespace = ar[1];
          api.q = api.q || [];
          if (typeof namespace === "string") {
            cal.ns[namespace] = cal.ns[namespace] || api;
            p(cal.ns[namespace], ar);
            p(cal, ["initNamespace", namespace]);
          } else p(cal, ar);
          return;
        }
        p(cal, ar);
      };
  })(window, "https://app.cal.com/embed/embed.js", "init");
  /* eslint-enable */
}

export function CalInline() {
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    loadCal();
    const Cal = window.Cal!;
    Cal("init", NAMESPACE, { origin: "https://app.cal.com" });
    const api = Cal.ns[NAMESPACE];
    api("inline", { elementOrSelector: `#${ELEMENT_ID}`, calLink: CAL_LINK, config: { layout: "month_view" } });
    api("ui", { hideEventTypeDetails: false, layout: "month_view" });

    let reported = false;
    const onBooked = () => {
      if (reported) return;
      reported = true;
      trackFormSubmit("intro");
      track("intro_booked", { source: "cal_inline" });
    };
    api("on", { action: "bookingSuccessfulV2", callback: onBooked });
    // הגרסה הישנה של האירוע, למקרה שה-V2 לא נשלח.
    api("on", { action: "bookingSuccessful", callback: onBooked });
  }, []);

  return <div id={ELEMENT_ID} className="fn-cal" />;
}
