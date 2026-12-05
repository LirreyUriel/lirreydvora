import { GUIDE_PDF_NAME, GUIDE_PDF_URL, PRIMARY_CTA } from "@/config";
import { guideThanks as t } from "@/content/funnel";
import { OfferSection } from "@/components/landing/OfferSection";
import { track } from "@/analytics";
import { trackPrimaryCta } from "@/funnel/tracking";

// עמוד התודה של המדריך (noindex): פס דק שהמדריך נשלח (עם הורדה), כותרת על הקופון,
// ואז סקשן ההשקעה של דף האבחון, עם המחיר מחוק ו-20% הנחה. קוד הקופון לא מופיע כאן: הוא בסוף המדריך.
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
          <p className="fn-thanks__coupon">{t.coupon}</p>
        </div>
      </section>

      <section className="section section--cream" aria-labelledby="fn-price-title">
        <div className="container">
          <OfferSection titleId="fn-price-title" ctaSource="guide_thanks" discount={t.discount} />
          <p className="fn-thanks__call">
            {t.callPrefix}{" "}
            <a href={PRIMARY_CTA.href} onClick={() => trackPrimaryCta("guide_thanks")}>
              {t.callLink}
            </a>
          </p>
        </div>
      </section>
    </main>
  );
}
