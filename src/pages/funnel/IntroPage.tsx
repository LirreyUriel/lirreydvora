import { CalInline } from "@/components/funnel/CalInline";
import { introPage } from "@/content/funnel";

// 17.12: היומן מוטמע כאן (cal.com שואל שם, טלפון, מייל ושאלות העסק). קביעה מצליחה = Lead בפייסבוק (ראו CalInline).
// הטופס הקודם (IntroForm) נשאר בקוד אבל לא מוצג.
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
        <div className="container">
          <CalInline />
        </div>
      </section>
    </main>
  );
}
