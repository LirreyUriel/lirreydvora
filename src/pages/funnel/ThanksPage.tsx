import { ProofWall } from "@/components/landing/ProofWall";
import { thanksPage as t } from "@/content/funnel";

// עמוד התודה שאחרי השאלון (noindex): מה קורה עכשיו, והמלצות.
export function ThanksPage() {
  return (
    <main id="main" className="fn">
      <section className="fn-hero fn-hero--center" aria-labelledby="fn-title">
        <div className="container fn-narrow">
          <h1 id="fn-title" className="fn-hero__title">
            {t.title}
          </h1>
          <p className="fn-hero__subtitle">{t.text}</p>
        </div>
      </section>
      <section className="fn-section" aria-labelledby="fn-proof-title">
        <div className="container">
          <h2 id="fn-proof-title" className="fn-section__title">
            {t.proofTitle}
          </h2>
          <ProofWall />
        </div>
      </section>
    </main>
  );
}
