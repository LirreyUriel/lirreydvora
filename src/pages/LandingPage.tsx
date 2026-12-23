import { GlassBackdrop } from "@/components/GlassBackdrop";
import { Reveal } from "@/components/Reveal";
import { WordReveal } from "@/components/WordReveal";
import { LeadDialog } from "@/components/funnel/LeadForm";
import { Rich } from "@/components/landing/Rich";
import { BuildCards } from "@/components/landing/BuildCards";
import { OfferSection } from "@/components/landing/OfferSection";
import { ProofWall } from "@/components/landing/ProofWall";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { PrimaryCta } from "@/components/site/PrimaryCta";
import {
  landingBuild,
  landingHero,
  landingPersonal,
  landingProof,
  landingSteps,
  SHOW_DIAGNOSIS_OFFER,
} from "@/content/landing";
import { useScrollAnimations } from "@/components/landing/useScrollAnimations";
import "@/styles/landing.css";
import "@/styles/funnel.css";

// 23.12: עמוד עם פעולה אחת, השארת פרטים. הכפתורים (בהירו, בהדר ובסוף העמוד) פותחים את הטופס בחלון (LeadDialog).
// הסקשנים לפי הרשימה של לירי: פתיחה, איך זה יכול להיראות, מי אני, המלצות, מה קורה אחרי שמשאירים פרטים.
// המדריך, המאסטרקלאס וההצלחות נשארים באוויר בקישור ישיר, בלי קישורים אליהם מכאן.
export function LandingPage() {
  useScrollAnimations();

  return (
    <div className="lp glass-page">
      <GlassBackdrop />
      <SiteHeader minimal />

      <main id="main">
        <section className="lp-hero" id="top" aria-labelledby="lp-title">
          <div className="lp-hero__glow" aria-hidden="true" />
          <div className="container lp-hero__inner">
            <h1 id="lp-title" className="lp-hero__title">
              {landingHero.titleLines.map((line) => (
                <span key={line} className="lp-hero__row">
                  {line}{" "}
                </span>
              ))}
            </h1>
            <p className="lp-hero__lead">
              <Rich text={landingHero.subtitle} />
            </p>
            <div className="lp-hero__actions">
              <PrimaryCta source="landing_hero" />
            </div>
          </div>
        </section>

        <section className="section" id="build" aria-labelledby="lp-build-title">
          <div className="container">
            <WordReveal id="lp-build-title" text={landingBuild.title} />
            <BuildCards />
          </div>
        </section>

        <section className="section" id="about" aria-labelledby="lp-about-title">
          <div className="container">
            <WordReveal id="lp-about-title" text={landingPersonal.title} />
          </div>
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
              {landingPersonal.paragraphs.map((text) => (
                <p key={text} className="lp-personal__text">
                  {text}
                </p>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="testimonials" aria-labelledby="lp-proof-title">
          <div className="container">
            <WordReveal id="lp-proof-title" text={landingProof.title} />
            <ProofWall />
          </div>
        </section>

        {/* 17.12: סקשן אבחון יעילות עסקית מוסתר, ראו SHOW_DIAGNOSIS_OFFER ב-src/content/landing.ts */}
        {SHOW_DIAGNOSIS_OFFER ? (
          <section className="section section--cream" id="price" aria-labelledby="lp-price-title">
            <div className="container">
              <OfferSection titleId="lp-price-title" ctaSource="landing_price" />
            </div>
          </section>
        ) : null}

        <section className="section section--cream" id="how" aria-labelledby="lp-how-title">
          <div className="container">
            <WordReveal id="lp-how-title" text={landingSteps.title} />
            <ol className="fn-mc__rail lp-steps">
              {landingSteps.steps.map((step, index) => (
                <li key={step.title} className="fn-mc__stop">
                  <span className="fn-mc__stop-num" aria-hidden="true">
                    {index + 1}
                  </span>
                  <div className="fn-mc__stop-card">
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="lp-end-cta">
              <PrimaryCta source="landing_end" />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter minimal />

      <LeadDialog />
    </div>
  );
}
