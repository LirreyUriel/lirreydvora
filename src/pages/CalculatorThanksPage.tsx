import { useEffect, useState } from "react";
import { CALCULATOR_PATH, CALCULATOR_VIDEO_URL, CALENDAR_URL } from "@/config";
import { calculatorThanks as t } from "@/content/calculator";
import { loadSubmission, saveSubmission, type Submission } from "@/calculator/session";
import { pixelEvent } from "@/metaPixel";
import { track } from "@/analytics";

// נטען רק אחרי שליחה מוצלחת: בלי שליחה בלשונית הזו, חוזרים למחשבון.
// הפיקסל יורה פעם אחת לכל שליחה (Lead, ו-QualifiedLead למי שעבר את הסף). רענון העמוד לא יורה שוב.
export function CalculatorThanksPage() {
  // null עד שהדפדפן קרא את האחסון, כדי שה-HTML המרונדר מראש יתאים ל-hydration.
  const [submission, setSubmission] = useState<Submission | null | undefined>(undefined);

  useEffect(() => {
    const current = loadSubmission();
    if (!current) {
      location.replace(CALCULATOR_PATH);
      setSubmission(null);
      return;
    }
    setSubmission(current);
    if (current.pixelFired) return;
    pixelEvent("Lead", { eventId: current.id });
    if (current.qualified) pixelEvent("QualifiedLead", { custom: true, eventId: `${current.id}-q` });
    track("calculator_thanks_view", { qualified: current.qualified ? 1 : 0 });
    saveSubmission({ ...current, pixelFired: true });
  }, []);

  if (submission === null) {
    return (
      <main id="main" className="calc calc--thanks">
        <p>{t.missing}</p>
        <a href={CALCULATOR_PATH}>{t.back}</a>
      </main>
    );
  }

  const qualified = submission?.qualified ?? false;

  return (
    <main id="main" className="calc calc--thanks">
      <section className="calc-hero">
        <span className="calc-thanks__check" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="28" height="28">
            <path d="m5 12.5 4.2 4.2L19 7" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <h1 className="calc-hero__title">{t.title}</h1>
        <p className="calc-hero__sub">{t.text}</p>
      </section>

      {submission === undefined ? null : qualified ? (
        <section className="calc-card calc-thanks__next">
          <h2 className="calc-form__title">{t.qualifiedTitle}</h2>
          <p className="calc-form__intro">{t.qualifiedText}</p>
          {CALCULATOR_VIDEO_URL ? (
            <video className="calc-thanks__video" src={CALCULATOR_VIDEO_URL} controls playsInline preload="metadata" aria-label={t.videoLabel} />
          ) : null}
          {CALENDAR_URL ? (
            <a
              className="btn btn--primary calc-form__submit"
              href={CALENDAR_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("calculator_call_click")}
            >
              <span className="btn__label">{t.call}</span>
              <span className="btn__arrow" aria-hidden="true">
                ←
              </span>
            </a>
          ) : null}
        </section>
      ) : (
        <section className="calc-card calc-thanks__next">
          <h2 className="calc-form__title">{t.otherTitle}</h2>
          <p className="calc-form__intro">{t.otherText}</p>
          <a className="btn btn--outline calc-form__submit" href={t.articlesPath}>
            <span className="btn__label">{t.articles}</span>
            <span className="btn__arrow" aria-hidden="true">
              ←
            </span>
          </a>
        </section>
      )}
    </main>
  );
}
