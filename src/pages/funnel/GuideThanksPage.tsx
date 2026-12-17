import { GUIDE_PDF_NAME, GUIDE_PDF_URL } from "@/config";
import { guideThanks as t } from "@/content/funnel";
import { PrimaryCta } from "@/components/site/PrimaryCta";
import { track } from "@/analytics";

// עמוד התודה של המדריך (noindex): פס דק שהמדריך נשלח (עם הורדה), ואז הזמנה לשיחת ההתאמה (30 דקות בזום, בחינם) עם הכפתור הראשי.
// עד 17.12 היה כאן סקשן המחיר של האבחון עם קופון. היום האבחון נמכר רק אחרי שיחת ההתאמה.
export function GuideThanksPage() {
  return (
    <main id="main" className="fn">
      <div className="fn-thanks__bar" role="status">
        <div className="container">
          <p>
            <span className="fn-thanks__bar-check" aria-hidden="true">
              ✓
            </span>
            <span>{t.sent}</span>
            {GUIDE_PDF_URL ? (
              <a href={GUIDE_PDF_URL} download={GUIDE_PDF_NAME} onClick={() => track("guide_download_click")}>
                {t.download}
              </a>
            ) : null}
          </p>
        </div>
      </div>

      <section className="fn-hero fn-hero--center" aria-labelledby="fn-title">
        <div className="container fn-narrow">
          <h1 id="fn-title" className="fn-hero__title">
            {t.title}
          </h1>
          <p className="fn-hero__subtitle">{t.text}</p>
          <PrimaryCta source="guide_thanks" className="fn-hero__cta" />
        </div>
      </section>
    </main>
  );
}
