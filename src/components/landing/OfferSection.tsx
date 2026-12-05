import { Reveal } from "@/components/Reveal";
import { WordReveal } from "@/components/WordReveal";
import { LandingCta } from "@/components/landing/LandingCta";
import type { CtaSource } from "@/analytics";
import { CTA_DETAILS, landingOffer } from "@/content/landing";

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
      <path d="m5 12.5 4.2 4.2L19 7" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const shekel = new Intl.NumberFormat("he-IL", { maximumFractionDigits: 0 });
// סכום השווי של כל הפריטים (5,500 ₪), מוצג מחוק מעל המחיר בפועל.
const totalValue = landingOffer.items.reduce((sum, row) => sum + row.value, 0);

type Props = {
  // מזהה הכותרת, כדי שיהיה ייחודי בכל עמוד.
  titleId: string;
  ctaSource: CtaSource;
  // הנחה: המחיר הרגיל נמחק בקו, מתחתיו תגית ההנחה (label) והמחיר הסופי (price). בלי זה: המחיר הרגיל.
  discount?: { label: string; price: string };
};

// סקשן "ההשקעה" של דף האבחון: כותרת, פתיח, כרטיס מה כלול (עם השווי של כל פריט), המחיר והכפתור לסליקה, ובאנר הקיזוז.
// מופיע בעמוד הראשי (#price) ובעמוד התודה של המדריך (עם הנחה).
export function OfferSection({ titleId, ctaSource, discount }: Props) {
  return (
    <>
      <WordReveal id={titleId} text={landingOffer.title} />
      <p className="lp-lead lp-offer__lead">{landingOffer.lead}</p>
      <Reveal className="lp-offer">
        <div className="lp-included">
          <h3 className="lp-included__title">{landingOffer.product}</h3>
          <p className="lp-included__intro">{landingOffer.intro}</p>
          <ul className="lp-included__list">
            {landingOffer.items.map((row) => (
              <li key={row.title}>
                <span className="lp-included__check">
                  <CheckIcon />
                </span>
                <p className="lp-included__body">
                  <strong>{row.title}</strong> – {row.text}
                </p>
                <s className="lp-included__value">
                  <span dir="ltr">{shekel.format(row.value)}</span> ₪
                </s>
              </li>
            ))}
          </ul>
          <div className={`lp-included__price${discount ? " lp-included__price--discount" : ""}`}>
            <p className="lp-included__total">
              <span>{landingOffer.totalLabel}</span>{" "}
              <s className="lp-deadline__was">
                <span dir="ltr">{shekel.format(totalValue)}</span> ₪
              </s>
            </p>
            <p className="lp-included__now">{landingOffer.priceLabel}</p>
            {discount ? (
              <>
                <p className="lp-included__was-price">
                  <s className="lp-deadline__was">{landingOffer.price}</s>
                </p>
                <p className="lp-included__discount">{discount.label}</p>
                <p className="lp-price__amount">{discount.price}</p>
              </>
            ) : (
              <p className="lp-price__amount">{landingOffer.price}</p>
            )}
            <p className="lp-spots lp-included__spots">
              <span className="lp-spots__dot" aria-hidden="true" />
              <span>{CTA_DETAILS}</span>
            </p>
            <LandingCta source={ctaSource} />
          </div>
        </div>
      </Reveal>
      <Reveal className="lp-build">
        <h3 className="lp-build__title">{landingOffer.build.title}</h3>
        <p className="lp-build__highlight">{landingOffer.build.highlight}</p>
        <p className="lp-build__text">{landingOffer.build.text}</p>
      </Reveal>
    </>
  );
}
