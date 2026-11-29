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
import { privacy } from "@/content/site";
import {
  CTA_DETAILS,
  landingCalculator,
  landingFaq,
  landingFinal,
  landingFit,
  landingFooter,
  landingHero,
  landingOffer,
  landingPersonal,
  landingProblem,
  landingProcess,
  landingProof,
  landingStations,
  landingTagline,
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

// כפתור הפעולה, ומתחתיו השורה על דצמבר בעיצוב מודגש.
function CtaBlock({
  source,
  onDark = false,
  spots = true,
}: {
  source: Parameters<typeof LandingCta>[0]["source"];
  onDark?: boolean;
  spots?: boolean;
}) {
  return (
    <div className="lp-cta-block">
      <LandingCta source={source} variant={onDark ? "on-dark" : "primary"} />
      {spots ? (
        <p className={`lp-spots${onDark ? " lp-spots--on-dark" : ""}`}>
          <span className="lp-spots__dot" aria-hidden="true" />
          <span>{CTA_DETAILS}</span>
        </p>
      ) : null}
    </div>
  );
}

// ההצעה: כרטיס בסגנון "מה כלול". כל מה שמקבלים מופיע כשורה עם V, כותרת מודגשת, הסבר ותווית (כלול / אופציונלי),
// ומתחת לשורות המחיר והכפתור.
function OfferCard() {
  const rows = [
    ...landingOffer.items.map((item) => ({ ...item, tag: landingOffer.included, optional: false })),
    { ...landingOffer.next, tag: landingOffer.optional, optional: true },
  ];
  return (
    <div className="lp-included">
      <h3 className="lp-included__title">{landingOffer.product}</h3>
      <p className="lp-included__intro">{landingOffer.intro}</p>
      <ul className="lp-included__list">
        {rows.map((row) => (
          <li key={row.title} className={row.optional ? "is-optional" : undefined}>
            <span className="lp-included__check">
              <CheckIcon />
            </span>
            <p className="lp-included__body">
              <strong>{row.title}</strong>
              {row.text ? ` ${row.text}` : null}
            </p>
            <span className="lp-included__tag">{row.tag}</span>
          </li>
        ))}
      </ul>
      <div className="lp-included__price">
        <p className="lp-price__amount">{landingOffer.price}</p>
        <CtaBlock source="landing_price" />
        <ConsultLink text={landingOffer.consult} source="price" />
      </div>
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
  return (
    <div className="lp">
      <header className="lp-top">
        <div className="lp-top__inner">
          <Logo href="/#top" compact />
          <span className="lp-top__tagline">{landingTagline}</span>
        </div>
      </header>

      <main id="main">
        {/* 1. הירו */}
        <section className="lp-hero" id="top" aria-labelledby="lp-title">
          <div className="lp-hero__glow" aria-hidden="true" />
          <div className="container lp-hero__inner">
            <h1 id="lp-title" className="lp-hero__title">
              {landingHero.title}
            </h1>
            <p className="lp-hero__subtitle">
              {landingHero.subtitleLines.map((line, index) => (
                <span key={line} className="lp-hero__line">
                  {index > 0 ? " " : null}
                  <Rich text={line} />
                </span>
              ))}
            </p>

            <div className="lp-hero__actions">
              <CtaBlock source="landing_hero" />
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

        {/* 3. איך עולים על המסילה */}
        <section className="section section--cream lp-stations" id="stations" aria-labelledby="lp-stations-title">
          <div className="container">
            <WordReveal id="lp-stations-title" text={landingStations.title} className="measure-wide" />
            <p className="lp-lead lp-lead--muted">{landingStations.intro}</p>
            <StationsRail />

            <div className="lp-process">
              <h3 id="lp-process-title" className="lp-process__title">
                {landingProcess.title}
              </h3>
              <ol className="lp-timeline">
                {landingProcess.steps.map((step, index) => (
                  <li key={step.title} className="lp-timeline__step" style={{ "--i": index } as CSSProperties}>
                    <Reveal delay={index * 90}>
                      <span className="lp-timeline__marker" aria-hidden="true">
                        {index + 1}
                      </span>
                      <h4>
                        <span className="sr-only">{index + 1}. </span>
                        {step.title}
                      </h4>
                      <p>{step.text}</p>
                    </Reveal>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* 4. הוכחות: קרוסלת צילומי מסך */}
        <section className="section" id="testimonials" aria-labelledby="lp-proof-title">
          <div className="container">
            <WordReveal id="lp-proof-title" text={landingProof.title} />
            <ProofCarousel />
          </div>
        </section>

        {/* 5. המחשבון */}
        <section className="section section--cream lp-calc-section" id="calculator" aria-labelledby="lp-calc-title">
          <div className="container lp-narrow">
            <WordReveal id="lp-calc-title" text={landingCalculator.title} />
            <p className="lp-lead lp-lead--muted">{landingCalculator.intro}</p>
            <Reveal>
              <Calculator />
            </Reveal>
            <p className="lp-statement lp-calc__after">{landingCalculator.after}</p>
            <div className="section-cta">
              <CtaBlock source="landing_mid" spots={false} />
            </div>
          </div>
        </section>

        {/* 6. מי אני */}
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
              <CheckRows items={landingPersonal.facts} />
            </div>
          </div>
        </section>

        {/* 7. למי זה מתאים */}
        <section className="section section--cream lp-fit-section" id="fit" aria-labelledby="lp-fit-title">
          <div className="container">
            <div className="lp-fit">
              <WordReveal id="lp-fit-title" text={landingFit.title} />
              <p className="lp-fit__subtitle">{landingFit.subtitle}</p>
              <CheckRows items={landingFit.conditions} />
              <ConsultForm linkText={landingFit.consult} source="fit" />
            </div>
          </div>
        </section>

        {/* 8. ההשקעה: מה כלול, המחיר והכפתור */}
        <section className="section" id="price" aria-labelledby="lp-price-title">
          <div className="container">
            <WordReveal id="lp-price-title" text={landingOffer.title} />
            <Reveal className="lp-offer">
              <OfferCard />
            </Reveal>
            <Reveal className="lp-build">
              <span className="lp-build__badge">{landingOffer.build.badge}</span>
              <h3 className="lp-build__title">{landingOffer.build.title}</h3>
              <p className="lp-build__text">{landingOffer.build.text}</p>
              <p className="lp-build__price">
                <s className="lp-build__old">{landingOffer.build.oldPrice}</s>
                <span className="lp-build__free">{landingOffer.build.free}</span>
              </p>
            </Reveal>
          </div>
        </section>

        {/* 9. שאלות נפוצות */}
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

        {/* 10. CTA סופי */}
        <section className="final-cta lp-final" id="final-cta" aria-labelledby="lp-final-title">
          <div className="container">
            <h2 id="lp-final-title">{landingFinal.title}</h2>
            <p className="final-cta__text">{landingFinal.text}</p>
            <CtaBlock source="landing_final" onDark spots={false} />
          </div>
        </section>
      </main>

      {/* 11. פוטר */}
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
