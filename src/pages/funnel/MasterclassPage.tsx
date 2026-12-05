import { CommunityForm } from "@/components/funnel/CommunityForm";
import { MASTERCLASS_FIELDS, masterclassPage as m } from "@/content/funnel";

function scrollToForm(event: React.MouseEvent<HTMLAnchorElement>) {
  const form = document.getElementById("masterclass-form");
  if (!form) return;
  event.preventDefault();
  form.scrollIntoView({ behavior: "smooth", block: "start" });
  history.replaceState(null, "", "#masterclass-form");
  form.querySelector<HTMLInputElement>("input")?.focus({ preventScroll: true });
}

export function MasterclassPage() {
  return (
    <main id="main" className="fn">
      <section className="fn-hero fn-hero--center" aria-labelledby="fn-title">
        <div className="container fn-narrow">
          <p className="fn-eyebrow">{m.eyebrow}</p>
          <h1 id="fn-title" className="fn-hero__title">
            {m.title}
          </h1>
          <p className="fn-hero__subtitle">{m.subtitle}</p>
          <a href="#masterclass-form" className="btn btn--primary fn-hero__cta" onClick={scrollToForm}>
            <span className="btn__label">{m.cta}</span>
            <span className="btn__arrow" aria-hidden="true">
              ↓
            </span>
          </a>
        </div>
      </section>

      <section className="fn-section" aria-labelledby="fn-audience">
        <div className="container fn-narrow">
          <h2 id="fn-audience" className="fn-section__title">
            {m.audienceTitle}
          </h2>
          <p className="fn-lead">{m.audience}</p>
        </div>
      </section>

      <section className="fn-section fn-section--cream" aria-labelledby="fn-blocks">
        <div className="container">
          <h2 id="fn-blocks" className="fn-section__title">
            {m.blocksTitle}
          </h2>
          <ol className="fn-blocks">
            {m.blocks.map((block, index) => (
              <li key={block.title} className="fn-block">
                <span className="fn-block__num" aria-hidden="true">
                  {index + 1}
                </span>
                <h3>{block.title}</h3>
                <p>{block.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="fn-section" aria-labelledby="fn-outcomes">
        <div className="container fn-narrow">
          <h2 id="fn-outcomes" className="fn-section__title">
            {m.outcomesTitle}
          </h2>
          <ul className="fn-checks fn-checks--large">
            {m.outcomes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="fn-section fn-section--cream" id="masterclass-form" aria-labelledby="fn-form-title">
        <div className="container fn-narrow">
          <div className="fn-card">
            <h2 id="fn-form-title" className="fn-card__title">
              {m.formTitle}
            </h2>
            <CommunityForm
              source="masterclass"
              fields={MASTERCLASS_FIELDS}
              submitLabel={m.submit}
              successMessage={m.success}
              extra={() => ({ masterclass_interest: true })}
            />
          </div>
        </div>
      </section>
    </main>
  );
}
