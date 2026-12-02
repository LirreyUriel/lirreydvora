import { useEffect, useState } from "react";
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
import { HeroVideo } from "@/components/landing/HeroVideo";
import { WhatsAppAsk } from "@/components/landing/WhatsAppAsk";
import { ProofWall } from "@/components/landing/ProofWall";
import { SideNav } from "@/components/landing/SideNav";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { CALCULATOR_PATH, whatsappUrl } from "@/config";
import { track } from "@/analytics";
import { privacy } from "@/content/site";
import { SocialLinks } from "@/components/SocialLinks";
import {
  CTA_DETAILS,
  landingCalculator,
  landingFaq,
  landingFit,
  landingFooter,
  landingNav,
  landingHero,
  landingOffer,
  landingPersonal,
  landingProblem,
  landingProof,
  landingStations,
  landingTagline,
  WHATSAPP_ASK,
} from "@/content/landing";
import { useScrollAnimations } from "@/components/landing/useScrollAnimations";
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

// ההצעה: כרטיס עם כל מה שיוצא איתכם מהתהליך (V, כותרת מודגשת והסבר), ומתחתיו המחיר והכפתור.
function OfferCard() {
  return (
    <div className="lp-included">
      <h3 className="lp-included__title">{landingOffer.product}</h3>
      <p className="lp-included__intro">{landingOffer.intro}</p>
      <ul className="lp-included__list">
        {landingOffer.items.map((row) => (
          <li key={row.title}>
            <span className="lp-included__check">
              <CheckIcon />
            </span>
            <p className="lp-included__body">
              <strong>{row.title}</strong> – {row.text}
            </p>
          </li>
        ))}
      </ul>
      <div className="lp-included__price">
        <PriceDeadline />
        <LandingCta source="landing_price" />
        <p className="lp-spots">
          <span className="lp-spots__dot" aria-hidden="true" />
          <span>{CTA_DETAILS}</span>
        </p>
      </div>
    </div>
  );
}

// המחיר עם הדחיפות: תגית "עד 31/12 · נשארו X ימים" מעל, ושורה קצרה עם המחיר הבא מתחת.
// הספירה מחושבת רק בדפדפן (הדף עובר prerender). אחרי התאריך מוצג רק המחיר.
function PriceDeadline() {
  const { endsAt, badge, daysLeft, rise, nextPrice } = landingOffer.priceDeadline;
  const [days, setDays] = useState<number | null>(null);

  useEffect(() => {
    const ms = new Date(endsAt).getTime() - Date.now();
    setDays(ms > 0 ? Math.ceil(ms / 86_400_000) : 0);
  }, [endsAt]);

  if (days === 0) return <p className="lp-price__amount">{landingOffer.price}</p>;

  return (
    <>
      <p className="lp-deadline__badge">
        <span className="lp-spots__dot" aria-hidden="true" />
        {badge}
        {days ? <span className="lp-deadline__days"> · {daysLeft(days)}</span> : null}
      </p>
      <p className="lp-price__amount">{landingOffer.price}</p>
      <p className="lp-deadline__rise">
        {rise} <strong>{nextPrice}</strong>
      </p>
    </>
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
  useScrollAnimations();

  return (
    <div className="lp">
      <div className="lp-bg" aria-hidden="true">
        <span className="lp-bg__blob lp-bg__blob--1" />
        <span className="lp-bg__blob lp-bg__blob--2" />
        <span className="lp-bg__blob lp-bg__blob--3" />
        <span className="lp-bg__blob lp-bg__blob--4" />
        <span className="lp-bg__blob lp-bg__blob--5" />
        <span className="lp-bg__blob lp-bg__blob--6" />
        <span className="lp-bg__blob lp-bg__blob--7" />
        <span className="lp-bg__blob lp-bg__blob--8" />
      </div>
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

            <HeroVideo />

            <div className="lp-hero__actions">
              <CtaBlock source="landing_hero" />
            </div>
          </div>
        </section>

        {/* 2. הבעיה */}
        <section className="section lp-problem" id="problem" aria-labelledby="lp-problem-title">
          <div className="container lp-narrow">
            <h2 id="lp-problem-title" className="lp-problem__title">
              {landingProblem.titleLines.map((line, index) => (
                <span key={line} className={`lp-problem__line${index > 0 ? " lp-problem__line--strong" : ""}`}>
                  {index > 0 ? " " : null}
                  {line}
                </span>
              ))}
            </h2>
            <Reveal>
              {landingProblem.intro.map((line) => (
                <p key={line} className="lp-lead">
                  <Rich text={line} />
                </p>
              ))}
              <ul className="lp-pain-boxes">
                {landingProblem.pains.map((pain) => (
                  <li key={pain} className="lp-pain-box">
                    {pain}
                  </li>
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
          </div>
        </section>

        {/* 4. הוכחות: קרוסלת צילומי מסך */}
        <section className="section" id="testimonials" aria-labelledby="lp-proof-title">
          <div className="container">
            <WordReveal id="lp-proof-title" text={landingProof.title} />
            <ProofWall />
            <div className="lp-section-cta">
              <CtaBlock source="landing_proof" />
            </div>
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
            <div className="lp-guide-link">
              <p>{landingCalculator.guide.text}</p>
              <a
                className="btn btn--outline"
                href={CALCULATOR_PATH}
                onClick={() => track("calculator_link_click", { source: "landing_calculator" })}
              >
                <span className="btn__label">{landingCalculator.guide.cta}</span>
                <span className="btn__arrow" aria-hidden="true">
                  ←
                </span>
              </a>
            </div>
          </div>
        </section>

        {/* 6. למי זה מתאים */}
        <section className="section lp-fit-section" id="fit" aria-labelledby="lp-fit-title">
          <div className="container">
            <div className="lp-fit">
              <WordReveal id="lp-fit-title" text={landingFit.title} />
              <p className="lp-fit__subtitle">{landingFit.subtitle}</p>
              <CheckRows items={landingFit.conditions} />
              <WhatsAppAsk question={landingFit.consult} source="fit" />
            </div>
          </div>
        </section>

        {/* 7. ההשקעה: מה כלול, המחיר והכפתור */}
        <section className="section section--cream" id="price" aria-labelledby="lp-price-title">
          <div className="container">
            <WordReveal id="lp-price-title" text={landingOffer.title} />
            <p className="lp-lead lp-offer__lead">{landingOffer.lead}</p>
            <Reveal className="lp-offer">
              <OfferCard />
            </Reveal>
            <Reveal className="lp-build">
              <h3 className="lp-build__title">{landingOffer.build.title}</h3>
              <p className="lp-build__highlight">{landingOffer.build.highlight}</p>
              <p className="lp-build__text">{landingOffer.build.text}</p>
            </Reveal>
            <WhatsAppAsk question={landingOffer.consult} source="price" />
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
              <CheckRows items={landingPersonal.highlights} />
              <p className="lp-join">{landingPersonal.join}</p>
            </div>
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
              <div className="lp-section-cta">
                <CtaBlock source="landing_faq" />
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="lp-wa-link"
                  onClick={() => track("whatsapp_click", { source: "landing_faq" })}
                >
                  <WhatsAppIcon />
                  <span>{WHATSAPP_ASK}</span>
                </a>
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* 10. פוטר */}
      <footer className="site-footer lp-footer" id="footer">
        <div className="container site-footer__brand">
          <Logo href="/#top" inverted compact />
          <p>{landingFooter.signature}</p>
          <SocialLinks />
          <div className="lp-footer__meta">
            <a className="lp-footer__projects" href={landingFooter.projects.href}>
              {landingFooter.projects.label}
            </a>
            <details className="site-footer__privacy">
              <summary>{privacy.summary}</summary>
              <p>{privacy.note}</p>
              <button type="button" className="site-footer__consent" onClick={openConsentSettings}>
                {privacy.settings}
              </button>
            </details>
          </div>
        </div>
      </footer>

      <StickyCta />
      <SideNav label={landingNav.label} items={landingNav.items} />
    </div>
  );
}
