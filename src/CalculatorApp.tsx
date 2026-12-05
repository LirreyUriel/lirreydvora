import { useEffect } from "react";
import { ConsentBanner, openConsentSettings } from "@/components/ConsentBanner";
import { GlassBackdrop } from "@/components/GlassBackdrop";
import { PrivacyPage } from "@/pages/PrivacyPage";
import { PRIVACY_PATH, whatsappUrl } from "@/config";
import { privacy } from "@/content/site";
import { calculatorMeta } from "@/content/calculatorMeta";
import { usePageSetup } from "@/usePageSetup";
import "@/styles/calculator.css";

// מדיניות הפרטיות (/privacy/). עמוד שעומד בפני עצמו, בקובץ נפרד כדי שייטען רק בו.
// (המחשבון ועמוד התודה שלו, שגם הם נטענו מכאן, הוסרו מהאתר.)
export function CalculatorApp({ path }: { path: string }) {
  usePageSetup({ page_type: "privacy" });

  // הכותרת כבר נכתבת ב-build; כאן זה בשביל סביבת הפיתוח.
  useEffect(() => {
    const meta = calculatorMeta().find((item) => item.path === path);
    if (meta) document.title = meta.title;
  }, [path]);

  return (
    <div className="calc-shell glass-page">
      <GlassBackdrop />
      <header className="calc-top">
        {/* לוגו בלי קישור: מי שהגיע ממודעה לא יוצא מהדף. */}
        <span className="brand calc-top__brand">
          <img src="/images/logo-84.webp" srcSet="/images/logo-84.webp 2x, /images/logo-128.webp 3x" alt="" width={42} height={39} className="brand__mark" />
          <span className="brand__name">לירי דבורה</span>
        </span>
      </header>
      <PrivacyPage />
      <footer className="calc-foot">
        <a href={PRIVACY_PATH}>
          מדיניות פרטיות
        </a>
        <span aria-hidden="true">·</span>
        <button type="button" onClick={openConsentSettings}>
          {privacy.settings}
        </button>
        <span aria-hidden="true">·</span>
        <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
          יצירת קשר בוואטסאפ
        </a>
      </footer>
      <ConsentBanner />
    </div>
  );
}
