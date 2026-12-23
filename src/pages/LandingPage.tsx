import { GlassBackdrop } from "@/components/GlassBackdrop";
import { Reveal } from "@/components/Reveal";
import { WordReveal } from "@/components/WordReveal";
import { LeadForm } from "@/components/funnel/LeadForm";
import { Rich } from "@/components/landing/Rich";
import { OfferSection } from "@/components/landing/OfferSection";
import { StationsRail } from "@/components/landing/StationsRail";
import { StickyCta } from "@/components/landing/StickyCta";
import { ProofWall } from "@/components/landing/ProofWall";
import { SideNav } from "@/components/landing/SideNav";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { PrimaryCta } from "@/components/site/PrimaryCta";
import {
  landingBridges,
  landingFears,
  landingHero,
  landingNav,
  landingPersonal,
  landingProof,
  landingStations,
  landingSteps,
  SHOW_DIAGNOSIS_OFFER,
} from "@/content/landing";
import { useScrollAnimations } from "@/components/landing/useScrollAnimations";
import "@/styles/landing.css";
import "@/styles/funnel.css";

function Cards({ items }: { items: { title: string; text: string }[] }) {
  return (
    <Reveal className="lp-duo">
      {items.map((item) => (
        <div key={item.title} className="fn-card">
          <h3 className="fn-card__title">{item.title}</h3>
          <p>{item.text}</p>
        </div>
      ))}
    </Reveal>
  );
}

// 23.12: עמוד עם פעולה אחת, השארת פרטים. כל הכפתורים מובילים לטופס שבראש העמוד (#lead).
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
              {landingHero.title}
            </h1>
            <p className="lp-hero__lead">
              <Rich text={landingHero.subtitle} />
            </p>
            <div className="lp-hero__form" id="lead">
              <LeadForm />
            </div>
          </div>
        </section>

        <section className="section" id="bridges" aria-labelledby="lp-bridges-title">
          <div className="container">
            <WordReveal id="lp-bridges-title" text={landingBridges.title} />
            <Cards items={landingBridges.items} />
            <p className="lp-duo__closing">{landingBridges.closing}</p>
          </div>
        </section>

        <section className="section" id="testimonials" aria-labelledby="lp-proof-title">
          <div className="container">
            <WordReveal id="lp-proof-title" text={landingProof.title} />
            <ProofWall />
            <div className="lp-section-cta">
              <PrimaryCta source="landing_proof" />
            </div>
          </div>
        </section>

        <section className="section section--cream lp-stations" id="stations" aria-labelledby="lp-stations-title">
          <div className="container">
            <StationsRail
              header={<WordReveal id="lp-stations-title" text={landingStations.title} className="measure-wide" />}
            />
          </div>
        </section>

        <section className="section" id="fears" aria-labelledby="lp-fears-title">
          <div className="container">
            <WordReveal id="lp-fears-title" text={landingFears.title} />
            <Cards items={landingFears.items} />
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
          </div>
        </section>

        <section className="section" id="about" aria-label="מי אני">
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
              <p className="lp-personal__text">{landingPersonal.text}</p>
            </div>
          </div>
          <div className="container lp-section-cta" id="final">
            <PrimaryCta source="landing_final" />
          </div>
        </section>
      </main>

      <SiteFooter minimal />

      <StickyCta />
      <SideNav label={landingNav.label} items={landingNav.items} />
    </div>
  );
}
