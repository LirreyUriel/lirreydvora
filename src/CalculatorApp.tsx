import { useEffect } from "react";
import { ConsentBanner, openConsentSettings } from "@/components/ConsentBanner";
import { CalculatorPage } from "@/pages/CalculatorPage";
import { CalculatorThanksPage } from "@/pages/CalculatorThanksPage";
import { PrivacyPage } from "@/pages/PrivacyPage";
import { CALCULATOR_THANKS_PATH, PRIVACY_PATH, whatsappUrl } from "@/config";
import { privacy } from "@/content/site";
import { startPixel } from "@/metaPixel";
import { calculatorMeta } from "@/content/calculatorMeta";
import { usePageSetup } from "@/usePageSetup";
import "@/styles/calculator.css";

// מחשבון המתעניינים (/calculator/), עמוד התודה ומדיניות הפרטיות.
// דפים שעומדים בפני עצמם: בלי תפריט, בלי קישורים החוצה ובלי וואטסאפ צף. קובץ נפרד, כדי שייטען רק בדפים האלה.
export function CalculatorApp({ path }: { path: string }) {
  const page = path === CALCULATOR_THANKS_PATH ? "thanks" : path === PRIVACY_PATH ? "privacy" : "calculator";
  usePageSetup({ page_type: page === "privacy" ? "privacy" : "calculator" });

  // פיקסל מטא רק בעמודי המחשבון, לא במדיניות הפרטיות.
  // הכותרת כבר נכתבת ב-build; כאן זה בשביל סביבת הפיתוח.
  useEffect(() => {
    if (page !== "privacy") startPixel();
    const meta = calculatorMeta().find((item) => item.path === path);
    if (meta) document.title = meta.title;
  }, [page, path]);

  return (
    <div className="calc-shell">
      <header className="calc-top">
        {/* לוגו בלי קישור: מי שהגיע ממודעה לא יוצא מהדף. */}
        <span className="brand calc-top__brand">
          <img src="/images/logo-84.webp" srcSet="/images/logo-84.webp 2x, /images/logo-128.webp 3x" alt="" width={42} height={39} className="brand__mark" />
          <span className="brand__name">לירי דבורה</span>
        </span>
      </header>
      {page === "thanks" ? <CalculatorThanksPage /> : page === "privacy" ? <PrivacyPage /> : <CalculatorPage />}
      <footer className="calc-foot">
        <a href={PRIVACY_PATH} target={page === "privacy" ? undefined : "_blank"} rel="noopener">
          מדיניות פרטיות
        </a>
        <span aria-hidden="true">·</span>
        <button type="button" onClick={openConsentSettings}>
          {privacy.settings}
        </button>
        {page === "privacy" ? (
          <>
            <span aria-hidden="true">·</span>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              יצירת קשר בוואטסאפ
            </a>
          </>
        ) : null}
      </footer>
      <ConsentBanner />
    </div>
  );
}
