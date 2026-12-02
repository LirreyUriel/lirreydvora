import { useEffect } from "react";
import { trackPageView, type PageContext } from "@/analytics";
import { startScrollFallback } from "@/scrollEffects";

// מה שכל עמוד עושה בטעינה: צפייה בעמוד, אפקטי הגלילה, וקפיצה לעוגן שבכתובת.
export function usePageSetup(context: PageContext) {
  useEffect(() => {
    trackPageView(context);
    return startScrollFallback();
    // רק בטעינה הראשונה של העמוד.
  }, []);

  // כתובת עם עוגן (lirrey.com/#contact) נפתחת על הסקשן. הדפדפן קופץ לבד רק אם הסקשן כבר קיים בטעינה,
  // ותמונות שנטענות מעליו מזיזות אותו, אז קופצים שוב אחרי הרינדור ואחרי שהעמוד נטען.
  useEffect(() => {
    const id = decodeURIComponent(location.hash.slice(1));
    if (!id) return;
    // instant: ה-scroll-behavior: smooth של העמוד היה מגלגל את כל הדף מההתחלה.
    const jump = () => document.getElementById(id)?.scrollIntoView({ block: "start", behavior: "instant" });
    requestAnimationFrame(jump);
    if (document.readyState === "complete") return;
    window.addEventListener("load", jump, { once: true });
    return () => window.removeEventListener("load", jump);
  }, []);
}
