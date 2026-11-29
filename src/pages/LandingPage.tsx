import { Logo } from "@/components/Logo";
import { Reveal } from "@/components/Reveal";
import { WordReveal } from "@/components/WordReveal";
import { LiquidGlassAccordion } from "@/components/ui/liquid-glass-accordion";
import { openConsentSettings } from "@/components/ConsentBanner";
import { Rich } from "@/components/landing/Rich";
import { LandingCta } from "@/components/landing/LandingCta";
import { StationsRail } from "@/components/landing/StationsRail";
import { Calculator } from "@/components/landing/Calculator";
import { StickyCta } from "@/components/landing/StickyCta";
import { ConsultLink } from "@/components/landing/ConsultLink";
import { ConsultForm } from "@/components/landing/ConsultForm";
import { ProofCarousel } from "@/components/landing/ProofCarousel";
import { OutcomeVisualBox, OutcomeIcon } from "@/components/landing/OutcomeVisuals";
import { privacy } from "@/content/site";
import {
  CTA_DETAILS,
  landingCalculator,
  landingFaq,
  landingFinal,
  landingFit,
  landingFooter,
  landingHero,
  landingOutcomes,
  landingPersonal,
  landingPrice,
  landingProblem,
  landingProcess,
  landingProof,
  landingStations,
} from "@/content/landing";
import type { CSSProperties } from "react";
import "@/styles/landing.css";

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
      <path d="m5 12.5 4.2 4.2L19 7" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// רשימת V בתוך מסגרת: שורות מופרדות בקו, עם V מודגש בעיגול מנטה (כמו בעיצוב שנשלח).
function CheckRows({ items }: { items: string[] }) {
  return (
    <ul className="lp-rows">
      {items.map((item) => (
        <li key={item}>
          <span className="lp-rows__check">
            <CheckIcon />
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

// רשימת V פשוטה (במחיר).
function CheckList({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`lp-vlist ${className}`.trim()}>
      {items.map((item) => (
        <li key={item}>
          <span className="lp-checklist__icon">
            <CheckIcon />
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

// כפתור הפעולה והשורה שמלווה אותו. בהירו השורה מעל הכפתור.
function CtaBlock({
  source,
  onDark = false,
  detailsFirst = false,
}: {
  source: Parameters<typeof LandingCta>[0]["source"];
  onDark?: boolean;
  detailsFirst?: boolean;
}) {
  const details = <p className={`lp-micro${onDark ? " lp-micro--on-dark" : ""}`}>{CTA_DETAILS}</p>;
  return (
    <div className={`lp-cta-block${detailsFirst ? " lp-cta-block--details-first" : ""}`}>
      {detailsFirst ? details : null}
      <LandingCta source={source} variant={onDark ? "on-dark" : "primary"} />
      {detailsFirst ? null : details}
    </div>
  );
}

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: landingFaq.items.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

const faqItems = landingFaq.items.map((item, index) => ({
  id: `lq${index + 1}`,
  title: item.q,
  content: (
    <div className="faq__answer">
      <p>{item.a}</p>
    </div>
  ),
}));

export function LandingPage() {
  const [flagship, ...restOutcomes] = landingOutcomes.items;

  return (
    <div className="lp">
      <header className="lp-top">
        <div className="lp-top__inner">
          <Logo href="/#top" compact />
        </div>
      </header>

      <main id="main">
        {/* 1. הירו */}
        <section className="lp-hero" id="top" aria-labelledby="lp-title">
          <div className="lp-hero__glow" aria-hidden="true" />
          <div className="container lp-hero__inner">
            <p className="eyebrow lp-hero__eyebrow">{landingHero.eyebrow}</p>
            <h1 id="lp-title" className="lp-hero__title">
              <Rich text={landingHero.title} />
            </h1>
            <p className="lp-hero__subtitle">{landingHero.subtitle}</p>
            <p className="lp-hero__text">{landingHero.text}</p>

            <div className="lp-hero__actions">
              <CtaBlock source="landing_hero" detailsFirst />
              <a href="#calculator" className="lp-hero__secondary">
                {landingHero.calculatorLink}
              </a>
            </div>
          </div>
        </section>

        {/* 2. הבעיה */}
        <section className="section lp-problem" aria-labelledby="lp-problem-title">
          <div className="container lp-narrow">
            <WordReveal id="lp-problem-title" text={landingProblem.title} />
            <Reveal>
              <p className="lp-lead">
                <Rich text={landingProblem.intro} />
              </p>
              <ul className="lp-pains">
                {landingProblem.pains.map((pain) => (
                  <li key={pain}>{pain}</li>
                ))}
              </ul>
              <p className="lp-problem__closing">{landingProblem.closing}</p>
            </Reveal>
          </div>
        </section>

        {/* 3. איך השיטה עובדת */}
        <section className="section section--cream lp-stations" id="stations" aria-labelledby="lp-stations-title">
          <div className="container">
            <WordReveal id="lp-stations-title" text={landingStations.title} className="measure-wide" />
            <p className="lp-lead lp-lead--muted">{landingStations.intro}</p>
            <StationsRail />
            <Reveal>
              <p className="lp-callout">{landingStations.callout}</p>
            </Reveal>
          </div>
        </section>

        {/* 4. מה מקבלים: כרטיס דגל רחב ושלושה כרטיסים מתחתיו, וכל אחד עם המחשה קטנה */}
        <section className="section lp-outcomes" aria-labelledby="lp-outcomes-title">
          <div className="container">
            <WordReveal id="lp-outcomes-title" text={landingOutcomes.title} />
            <div className="lp-bento">
              <Reveal className="lp-bento__card lp-bento__card--wide">
                <OutcomeIcon visual={flagship.visual} />
                <h3>{flagship.title}</h3>
                <p>{flagship.text}</p>
                <OutcomeVisualBox item={flagship} />
              </Reveal>
              {restOutcomes.map((item, index) => (
                <Reveal key={item.title} delay={(index + 1) * 80} className="lp-bento__card">
                  <OutcomeIcon visual={item.visual} />
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  <OutcomeVisualBox item={item} />
                </Reveal>
              ))}
            </div>
            <Reveal className="lp-next">
              <span className="lp-next__badge">{landingOutcomes.next.badge}</span>
              <h3>{landingOutcomes.next.title}</h3>
              <p>{landingOutcomes.next.text}</p>
            </Reveal>
          </div>
        </section>

        {/* 5. למי זה מתאים */}
        <section className="section section--cream lp-fit-section" id="fit" aria-labelledby="lp-fit-title">
          <div className="container">
            <div className="lp-fit">
              <h2 id="lp-fit-title" className="lp-fit__title">
                {landingFit.title}
              </h2>
              <p className="lp-fit__subtitle">{landingFit.subtitle}</p>
              <CheckRows items={landingFit.conditions} />
              <ConsultForm linkText={landingFit.consult} source="fit" />
            </div>
          </div>
        </section>

        {/* 6. הוכחות: קרוסלת צילומי מסך */}
        <section className="section" id="testimonials" aria-labelledby="lp-proof-title">
          <div className="container">
            <WordReveal id="lp-proof-title" text={landingProof.title} />
            <ProofCarousel />
          </div>
        </section>

        {/* 7. איך זה עובד */}
        <section className="section section--cream" id="process" aria-labelledby="lp-process-title">
          <div className="container">
            <WordReveal id="lp-process-title" text={landingProcess.title} />
            <ol className="lp-timeline">
              {landingProcess.steps.map((step, index) => (
                <li key={step.title} className="lp-timeline__step" style={{ "--i": index } as CSSProperties}>
                  <Reveal delay={index * 90}>
                    <span className="lp-timeline__marker" aria-hidden="true">
                      {index + 1}
                    </span>
                    <h3>
                      <span className="sr-only">{index + 1}. </span>
                      {step.title}
                    </h3>
                    <p>{step.text}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 8. המחשבון */}
        <section className="section lp-calc-section" id="calculator" aria-labelledby="lp-calc-title">
          <div className="container lp-narrow">
            <WordReveal id="lp-calc-title" text={landingCalculator.title} />
            <p className="lp-lead lp-lead--muted">{landingCalculator.intro}</p>
            <Reveal>
              <Calculator />
            </Reveal>
            <p className="lp-statement lp-calc__after">{landingCalculator.after}</p>
            <div className="section-cta">
              <CtaBlock source="landing_mid" />
            </div>
          </div>
        </section>

        {/* 9. מי אני */}
        <section className="section section--cream" id="about" aria-labelledby="lp-personal-title">
          <div className="container lp-personal">
            <Reveal className="lp-personal__photo">
              <img
                src={landingPersonal.photo.src}
                srcSet={`${landingPersonal.photo.srcSmall} 480w, ${landingPersonal.photo.src} 800w`}
                sizes="(max-width: 767px) 100vw, 320px"
                alt={landingPersonal.photo.alt}
                width={800}
                height={800}
                loading="lazy"
                decoding="async"
              />
            </Reveal>
            <div className="lp-personal__copy">
              <WordReveal id="lp-personal-title" text={landingPersonal.title} />
              {landingPersonal.paragraphs.map((p) => (
                <p key={p} className="lp-personal__text">
                  {p}
                </p>
              ))}
              <CheckRows items={landingPersonal.facts} />
            </div>
          </div>
        </section>

        {/* 10. ההשקעה */}
        <section className="section" id="price" aria-labelledby="lp-price-title">
          <div className="container">
            <WordReveal id="lp-price-title" text={landingPrice.title} />
            <div className="lp-price">
              <Reveal className="lp-price__card">
                <h3 className="lp-price__product">{landingPrice.product}</h3>
                <p className="lp-price__amount">{landingPrice.price}</p>
                <p className="lp-price__includes-title">{landingPrice.includesTitle}</p>
                <CheckList items={landingPrice.includes} className="lp-price__list" />
                <p className="lp-price__not">{landingPrice.notIncluded}</p>
                <CtaBlock source="landing_price" />
                <ConsultLink text={landingPrice.consult} source="price" />
              </Reveal>
              <Reveal delay={120} className="lp-price__side">
                <div className="lp-price__offset">
                  <h3>{landingPrice.offsetTitle}</h3>
                  <p>{landingPrice.offset}</p>
                </div>
                <div className="lp-price__note">
                  <h3>{landingPrice.keepTitle}</h3>
                  <p>{landingPrice.keep}</p>
                </div>
                <div className="lp-price__note">
                  <h3>{landingPrice.commitmentTitle}</h3>
                  <p>{landingPrice.commitment}</p>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* 11. שאלות נפוצות */}
        <section className="section section--cream" id="faq" aria-labelledby="lp-faq-title">
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c") }}
          />
          <div className="container">
            <div className="faq">
              <WordReveal id="lp-faq-title" text={landingFaq.title} />
              <div className="faq__glass-stage">
                <LiquidGlassAccordion items={faqItems} defaultOpen={["lq1"]} />
              </div>
            </div>
          </div>
        </section>

        {/* 12. CTA סופי */}
        <section className="final-cta lp-final" id="final-cta" aria-labelledby="lp-final-title">
          <div className="container">
            <h2 id="lp-final-title">{landingFinal.title}</h2>
            <p className="final-cta__text">{landingFinal.text}</p>
            <CtaBlock source="landing_final" onDark />
          </div>
        </section>
      </main>

      {/* 13. פוטר */}
      <footer className="site-footer lp-footer" id="footer">
        <div className="container site-footer__brand">
          <Logo href="/#top" inverted compact />
          <p>{landingFooter.signature}</p>
          <details className="site-footer__privacy">
            <summary>{privacy.summary}</summary>
            <p>{privacy.note}</p>
            <button type="button" className="site-footer__consent" onClick={openConsentSettings}>
              {privacy.settings}
            </button>
          </details>
        </div>
      </footer>

      <StickyCta />
    </div>
  );
}
