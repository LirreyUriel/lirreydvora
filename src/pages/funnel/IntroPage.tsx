import { IntroForm } from "@/components/funnel/IntroForm";
import { FormPrivacy } from "@/components/funnel/CommunityForm";
import { introPage } from "@/content/funnel";

export function IntroPage() {
  return (
    <main id="main" className="fn">
      <section className="fn-hero fn-hero--center" aria-labelledby="fn-title">
        <div className="container fn-narrow">
          <h1 id="fn-title" className="fn-hero__title">
            {introPage.title}
          </h1>
          <p className="fn-hero__subtitle">{introPage.subtitle}</p>
        </div>
      </section>
      <section className="fn-section" aria-label={introPage.title}>
        <div className="container fn-narrow">
          <div className="fn-card">
            <IntroForm />
          </div>
          <FormPrivacy className="fn-form-privacy" />
        </div>
      </section>
    </main>
  );
}
