import { ConsentBanner } from "@/components/ConsentBanner";
import { ScrollProgress } from "@/components/ScrollProgress";
import { LandingPage } from "@/pages/LandingPage";
import { usePageSetup } from "@/usePageSetup";
import { captureUtm } from "@/calculator/session";
import { trackFunnelView } from "@/funnel/tracking";
import { useEffect } from "react";

// דף האבחון בשיטת המסילה (/) עומד בפני עצמו: הדר, פוטר וכפתור דביק משלו.
// קובץ נפרד מ-App כדי שהדף הזה יטען רק את הקוד שלו, בלי המאמרים ואתר ה-Wellness (main.tsx).
export function LandingApp() {
  usePageSetup({ page_type: "landing" });
  // utm מהכניסה לעמוד הראשי נשמרים ללשונית ונשלחים עם הטפסים (גם אם ממשיכים לעמוד אחר).
  useEffect(() => {
    captureUtm();
    trackFunnelView("home");
  }, []);

  return (
    <>
      <ScrollProgress />
      <a className="skip-link" href="#main">
        דילוג לתוכן
      </a>
      <LandingPage />
      <ConsentBanner />
    </>
  );
}
