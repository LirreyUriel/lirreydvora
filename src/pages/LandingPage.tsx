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
import { WELLNESS_PATH } from "@/config";
import { privacy } from "@/content/site";
import {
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
  type Testimonial,
} from "@/content/landing";
import type { CSSProperties } from "react";
import "@/styles/landing.css";

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false">
      <path d="m5 12.5 4.2 4.2L19 7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function QuoteCard({ quote, compact = false }: { quote: Testimonial; compact?: boolean }) {
  return (
    <figure className={`lp-quote${compact ? " lp-quote--compact" : ""}`}>
      <span className="lp-quote__mark" aria-hidden="true">
        ”
      </span>
      <blockquote>
        <p>{quote.text}</p>
      </blockquote>
      <figcaption>{quote.name}</figcaption>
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
        {/* 1. הירו */}
        <section className="lp-hero" id="top" aria-labelledby="lp-title">
          <div className="lp-hero__glow" aria-hidden="true" />
          <div className="container lp-hero__inner">
            <div className="lp-hero__copy">
            <h1 id="lp-title" className="lp-hero__title">
              {landingHero.title}
            </h1>
            <p className="lp-hero__subtitle">
              <Rich text={landingHero.subtitle} />
            </p>
            <p className="lp-hero__question">{landingHero.question}</p>
            <p className="lp-hero__text">{landingHero.text}</p>
            <div className="lp-hero__actions">
              <div className="lp-cta-block">
                <LandingCta source="landing_hero">{landingHero.cta}</LandingCta>
                <p className="lp-micro">{landingHero.microcopy}</p>
              </div>
              <a href="#calculator" className="lp-hero__secondary">
                {landingHero.calculatorLink}
              </a>
            </div>
            <ol className="lp-hero__rail" aria-hidden="true">
              {landingStations.stations.map((station, index) => (
                <li key={station.name} style={{ "--i": index } as CSSProperties} />
              ))}
            </ol>
            </div>
            {/* בדסקטופ: מפת המסילה ליד ההירו, עם שמות שבע התחנות. דקורטיבי בלבד, התחנות עצמן מופיעות בסקשן 3. */}
            <ol className="lp-hero__map" aria-hidden="true">
              {landingStations.stations.map((station, index) => (
                <li key={station.name} style={{ "--i": index } as CSSProperties}>
                  <span className="lp-hero__map-dot">{index + 1}</span>
                  <span>{station.name}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 2. הבעיה */}
        <section className="section lp-problem" aria-labelledby="lp-problem-title">
          <div className="container lp-narrow">
            <WordReveal id="lp-problem-title" text={landingProblem.title} />
            <Reveal>
              <div className="lp-prose">
                {landingProblem.paragraphs.map((p) => (
                  <p key={p}>
                    <Rich text={p} />
                  </p>
                ))}
              </div>
            </Reveal>
            <Reveal>
              <p className="lp-callout">{landingProblem.callout}</p>
            </Reveal>
          </div>
        </section>

        {/* 3. שבע תחנות */}
        <section className="section section--cream lp-stations" id="stations" aria-labelledby="lp-stations-title">
          <div className="container">
            <WordReveal id="lp-stations-title" text={landingStations.title} className="measure-wide" />
            <div className="lp-prose lp-prose--intro">
              {landingStations.intro.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <StationsRail />

            <h3 className="lp-subhead">{landingStations.checksTitle}</h3>
            <ul className="lp-checks">
              {landingStations.checks.map((check, index) => (
                <li key={check}>
                  <Reveal delay={index * 90} className="lp-card lp-checks__card">
                    <span className="lp-checks__num" aria-hidden="true">
                      {index + 1}
                    </span>
                    <p>{check}</p>
                  </Reveal>
                </li>
              ))}
            </ul>
            <Reveal>
              <p className="lp-callout">{landingStations.callout}</p>
            </Reveal>
          </div>
        </section>

        {/* 4. מה יוצא לך */}
        <section className="section lp-outcomes" aria-labelledby="lp-outcomes-title">
          <div className="container">
            <WordReveal id="lp-outcomes-title" text={landingOutcomes.title} />
            <p className="section__intro">{landingOutcomes.intro}</p>
            <ul className="lp-outcomes__grid">
              {landingOutcomes.items.map((item, index) => (
                <li key={item.number}>
                  <Reveal delay={index * 70} className="lp-card lp-outcome">
                    <span className="lp-outcome__num" aria-hidden="true">
                      {item.number}
                    </span>
                    <h3>
                      <span className="sr-only">{item.number}. </span>
                      {item.title}
                    </h3>
                    <p>{item.text}</p>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <div className="lp-band">
          <Reveal className="container">
            <p className="lp-band__text">{landingOutcomes.band}</p>
          </Reveal>
        </div>

        {/* 5. איך זה עובד */}
        <section className="section section--cream" id="process" aria-labelledby="lp-process-title">
          <div className="container">
            <WordReveal id="lp-process-title" text={landingProcess.title} />
            <ol className="lp-timeline">
              {landingProcess.steps.map((step, index) => (
                <li key={step.label} className="lp-timeline__step" style={{ "--i": index } as CSSProperties}>
                  <Reveal delay={index * 90}>
                    <span className="lp-timeline__marker" aria-hidden="true">
                      {index + 1}
                    </span>
                    <span className="lp-timeline__label">{step.label}</span>
                    <h3>{step.title}</h3>
                    {step.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 6. מחשבון */}
        <section className="section lp-calc-section" id="calculator" aria-labelledby="lp-calc-title">
          <div className="container lp-narrow">
            <WordReveal id="lp-calc-title" text={landingCalculator.title} />
            <div className="lp-prose">
              {landingCalculator.intro.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <Reveal>
              <Calculator />
            </Reveal>
            <div className="lp-prose">
              {landingCalculator.after.map((p) => (
                <p key={p}>
                  <Rich text={p} />
                </p>
              ))}
            </div>
            <div className="section-cta">
              <LandingCta source="landing_mid">{landingHero.cta}</LandingCta>
            </div>
          </div>
        </section>

        {/* 7. סקשן אישי */}
        <section className="section section--cream" id="about" aria-labelledby="lp-personal-title">
          <div className="container lp-personal">
            <Reveal className="lp-personal__photo">
              <img
                src={landingPersonal.photo.src}
                srcSet={`${landingPersonal.photo.srcSmall} 480w, ${landingPersonal.photo.src} 800w`}
                sizes="(max-width: 767px) 100vw, 360px"
                alt={landingPersonal.photo.alt}
                width={800}
                height={800}
                loading="lazy"
                decoding="async"
              />
            </Reveal>
            <div className="lp-personal__copy">
              <WordReveal id="lp-personal-title" text={landingPersonal.title} />
              <div className="lp-prose">
                {landingPersonal.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                <p className="lp-statement">{landingPersonal.highlight}</p>
                {landingPersonal.after.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 8. הוכחות חברתיות */}
        <section className="section" id="testimonials" aria-labelledby="lp-proof-title">
          <div className="container">
            {/* TODO: כותרת הסקשן ממתינה לאישור */}
            <WordReveal id="lp-proof-title" text={landingProof.title} />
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

        {/* 9. למי מתאים */}
        <section className="section section--cream" id="fit" aria-labelledby="lp-fit-title">
          <div className="container lp-narrow">
            <WordReveal id="lp-fit-title" text={landingFit.title} />
            <div className="lp-prose">
              {landingFit.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <ul className="lp-checklist">
              {landingFit.conditions.map((condition, index) => (
                <li key={condition}>
                  <Reveal delay={index * 80} className="lp-checklist__item">
                    <span className="lp-checklist__icon">
                      <CheckIcon />
                    </span>
                    <span>{condition}</span>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 10. ההשקעה */}
        <section className="section" id="price" aria-labelledby="lp-price-title">
          <div className="container">
            <WordReveal id="lp-price-title" text={landingPrice.title} className="lp-center" />
            <div className="lp-price">
              <Reveal className="lp-price__card">
                <h3 className="lp-price__product">{landingPrice.product}</h3>
                <p className="lp-price__amount">{landingPrice.price}</p>
                <p className="lp-price__includes-title">{landingPrice.includesTitle}</p>
                <ul className="lp-price__list">
                  {landingPrice.includes.map((item) => (
                    <li key={item}>
                      <span className="lp-checklist__icon">
                        <CheckIcon />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <LandingCta source="landing_price" className="lp-price__cta">
                  {landingHero.cta}
                </LandingCta>
              </Reveal>
              <Reveal delay={120} className="lp-price__offset">
                <h3>{landingPrice.offsetTitle}</h3>
                {landingPrice.offset.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </Reveal>
            </div>
            <Reveal className="lp-after-price">
              <QuoteCard quote={landingProof.afterPrice} compact />
            </Reveal>
          </div>
        </section>

        {/* 11. CTA סופי */}
        <section className="final-cta lp-final" id="final-cta" aria-labelledby="lp-final-title">
          <div className="container">
            <h2 id="lp-final-title">{landingFinal.title}</h2>
            <p className="final-cta__text">{landingFinal.text}</p>
            <LandingCta source="landing_final" variant="on-dark">
              {landingFinal.cta}
            </LandingCta>
            <p className="lp-micro lp-micro--on-dark">{landingFinal.microcopy}</p>
          </div>
        </section>

        {/* 12. שאלות נפוצות */}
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
      </main>

      {/* 13. פוטר */}
      <footer className="site-footer lp-footer" id="footer">
        <div className="container site-footer__brand">
          <Logo href="/#top" inverted compact />
          <p>{landingFooter.signature}</p>
          <p className="lp-footer__links">
            <a href={WELLNESS_PATH}>{landingFooter.wellnessLink}</a>
          </p>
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
