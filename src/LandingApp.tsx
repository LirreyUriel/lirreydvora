import { ConsentBanner } from "@/components/ConsentBanner";
import { ScrollProgress } from "@/components/ScrollProgress";
import { LandingPage } from "@/pages/LandingPage";
import { usePageSetup } from "@/usePageSetup";

// דף האבחון בשיטת המסילה (/) עומד בפני עצמו: הדר, פוטר וכפתור דביק משלו.
// קובץ נפרד מ-App כדי שהדף הזה יטען רק את הקוד שלו, בלי המאמרים ואתר ה-Wellness (main.tsx).
export function LandingApp() {
  usePageSetup({ page_type: "landing" });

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
