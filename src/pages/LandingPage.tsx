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
import { Quiz } from "@/components/Quiz";
import { quiz } from "@/content/quiz";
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
  landingQuizSubtitle,
  landingStations,
  type Testimonial,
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

// רשימה עם סימני V.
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

// כפתור הפעולה עם השורה שמתחתיו.
function CtaBlock({ source, onDark = false }: { source: Parameters<typeof LandingCta>[0]["source"]; onDark?: boolean }) {
  return (
    <div className="lp-cta-block">
      <LandingCta source={source} variant={onDark ? "on-dark" : "primary"} />
      <p className={`lp-micro${onDark ? " lp-micro--on-dark" : ""}`}>{CTA_DETAILS}</p>
    </div>
  );
}

function QuoteCard({ quote, featured = false }: { quote: Testimonial; featured?: boolean }) {
  return (
    <figure className={`lp-quote${featured ? " lp-quote--featured" : ""}`}>
      <figcaption className="lp-quote__who">
        <strong>{quote.name}</strong>
        {quote.business ? <span>{quote.business}</span> : null}
      </figcaption>
      {quote.result ? (
        <p className="lp-quote__result">
          <span className="lp-checklist__icon">
            <CheckIcon />
          </span>
          <span>{quote.result}</span>
        </p>
      ) : null}
      <blockquote>
        <span className="lp-quote__mark" aria-hidden="true">
          ”
        </span>
        <p>{quote.text}</p>
      </blockquote>
    </figure>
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
  return (
    <div className="lp">
      <header className="lp-top">
        <div className="lp-top__inner">
          <Logo href="/#top" compact />
        </div>
      </header>

      <main id="main">
        {/* 1. הירו: ההבטחה */}
        <section className="lp-hero" id="top" aria-labelledby="lp-title">
          <div className="lp-hero__glow" aria-hidden="true" />
          <div className="container lp-hero__inner">
            <p className="eyebrow lp-hero__eyebrow">{landingHero.eyebrow}</p>
            <h1 id="lp-title" className="lp-hero__title">
              <Rich text={landingHero.title} />
            </h1>
            <p className="lp-hero__text">{landingHero.text}</p>

            <div className="lp-hero__actions">
              <CtaBlock source="landing_hero" />
              <a href="#calculator" className="lp-hero__secondary">
                {landingHero.calculatorLink}
              </a>
            </div>
          </div>
        </section>

        {/* 2. הזדהות עם הבעיה: טקסט רציף */}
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

        {/* 3. שיטת המסילה */}
        <section className="section section--cream lp-stations" id="stations" aria-labelledby="lp-stations-title">
          <div className="container">
            <WordReveal id="lp-stations-title" text={landingStations.title} className="measure-wide" />
            <p className="lp-lead lp-lead--muted">{landingStations.intro}</p>
            <p className="lp-statement lp-stations__lead">{landingStations.lead}</p>
            <StationsRail />
            <Reveal>
              <p className="lp-callout">{landingStations.callout}</p>
            </Reveal>
          </div>
        </section>

        {/* 4. מה מקבלים: מטריצה 2×2 */}
        <section className="section lp-outcomes" aria-labelledby="lp-outcomes-title">
          <div className="container">
            <WordReveal id="lp-outcomes-title" text={landingOutcomes.title} />
            <ul className="lp-matrix">
              {landingOutcomes.items.map((item, index) => (
                <li key={item.title}>
                  <Reveal delay={index * 80} className="lp-matrix__cell">
                    <span className="lp-matrix__check">
                      <CheckIcon />
                    </span>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </Reveal>
                </li>
              ))}
            </ul>
            <Reveal className="lp-outcomes__next">
              <h3>{landingOutcomes.next.title}</h3>
              <p className="lp-outcomes__next-lead">{landingOutcomes.next.lead}</p>
              <p>{landingOutcomes.next.text}</p>
            </Reveal>
          </div>
        </section>

        {/* למי זה מתאים */}
        <section className="section section--cream lp-fit-section" id="fit" aria-labelledby="lp-fit-title">
          <div className="container">
            <div className="lp-fit">
              <h2 id="lp-fit-title" className="lp-fit__title">
                {landingFit.title}
              </h2>
              <p className="lp-fit__subtitle">{landingFit.subtitle}</p>
              <CheckList items={landingFit.conditions} />
              <ConsultLink text={landingFit.consult} source="fit" />
            </div>
          </div>
        </section>

        {/* 5. הוכחות */}
        <section className="section" id="testimonials" aria-labelledby="lp-proof-title">
          <div className="container">
            <WordReveal id="lp-proof-title" text={landingProof.title} />
            <Reveal className="lp-featured">
              <QuoteCard quote={landingProof.featured} featured />
            </Reveal>
            <div className="lp-quotes">
              {landingProof.quotes.map((quote, index) => (
                <Reveal key={quote.name} delay={index * 90}>
                  <QuoteCard quote={quote} />
                </Reveal>
              ))}
            </div>
            <ul className="lp-gallery">
              {landingProof.screenshots.map((shot, index) => (
                <li key={shot.src}>
                  <Reveal delay={index * 70}>
                    <img src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} loading="lazy" decoding="async" />
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 6. איך זה עובד */}
        <section className="section" id="process" aria-labelledby="lp-process-title">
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

        {/* 7. המחשבון */}
        <section className="section section--cream lp-calc-section" id="calculator" aria-labelledby="lp-calc-title">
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

        {/* 8. מי אני */}
        <section className="section" id="about" aria-labelledby="lp-personal-title">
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
              <CheckList items={landingPersonal.facts} />
            </div>
          </div>
        </section>

        {/* 9. ההשקעה */}
        <section className="section section--cream" id="price" aria-labelledby="lp-price-title">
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

        {/* מגנט הלידים: השאלון. התשובות נשלחות ל-Airtable (עם כתובת הדף), וכפתור התוצאה מוביל לרכישת האבחון. */}
        <section className="section section--beige lp-quiz" id="quiz" aria-label={quiz.title}>
          <div className="container">
            <Quiz resultCta={<LandingCta source="landing_quiz" />} subtitle={landingQuizSubtitle} />
          </div>
        </section>

        {/* 10. שאלות נפוצות */}
        <section className="section" id="faq" aria-labelledby="lp-faq-title">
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

        {/* 11. CTA סופי */}
        <section className="final-cta lp-final" id="final-cta" aria-labelledby="lp-final-title">
          <div className="container">
            <h2 id="lp-final-title">{landingFinal.title}</h2>
            <p className="final-cta__text">{landingFinal.text}</p>
            <CtaBlock source="landing_final" onDark />
          </div>
        </section>
      </main>

      {/* 12. פוטר */}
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
