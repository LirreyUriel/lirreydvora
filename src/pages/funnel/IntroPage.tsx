import { LeadForm } from "@/components/funnel/LeadForm";
import { introPage } from "@/content/funnel";

// מגיעים לכאן מהמדריך ומהמיילים. 23.12: היומן ירד, כי הזום נקבע רק אחרי שיחת טלפון.
export function IntroPage() {
  return (
    <main id="main" className="fn">
      <section className="fn-hero fn-hero--center" aria-labelledby="fn-title">
        <div className="container fn-narrow">
          <h1 id="fn-title" className="fn-hero__title">
            {introPage.title}
          </h1>
          <p className="fn-hero__subtitle">{introPage.subtitle}</p>
          <LeadForm />
        </div>
      </section>
    </main>
  );
}
