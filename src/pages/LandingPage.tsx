import { GlassBackdrop } from "@/components/GlassBackdrop";
import { Reveal } from "@/components/Reveal";
import { WordReveal } from "@/components/WordReveal";
import { Rich } from "@/components/landing/Rich";
import { OfferSection } from "@/components/landing/OfferSection";
import { CallSection } from "@/components/landing/CallSection";
import { StationsRail } from "@/components/landing/StationsRail";
import { StickyCta } from "@/components/landing/StickyCta";
import { ProofWall } from "@/components/landing/ProofWall";
import { SideNav } from "@/components/landing/SideNav";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { PrimaryCta } from "@/components/site/PrimaryCta";
import { GuideBook } from "@/components/funnel/GuideBook";
import { GUIDE_BENEFITS, GUIDE_BENEFITS_TITLE, homeGuide, homeMasterclass } from "@/content/funnel";
import { track } from "@/analytics";
import type { PrimaryCtaSource } from "@/funnel/tracking";
import {
  CTA_DETAILS,
  landingNav,
  landingHero,
  landingPersonal,
  landingProof,
  landingStations,
  SHOW_DIAGNOSIS_OFFER,
} from "@/content/landing";
import { useScrollAnimations } from "@/components/landing/useScrollAnimations";
import "@/styles/landing.css";

// הכפתור הראשי (PRIMARY_CTA), ומתחתיו השורה על דצמבר בעיצוב מודגש.
function CtaBlock({ source, onDark = false, spots = true }: { source: PrimaryCtaSource; onDark?: boolean; spots?: boolean }) {
  return (
    <div className="lp-cta-block">
      <PrimaryCta source={source} variant={onDark ? "on-dark" : "primary"} />
      {spots ? (
        <p className={`lp-spots${onDark ? " lp-spots--on-dark" : ""}`}>
          <span className="lp-spots__dot" aria-hidden="true" />
          <span>{CTA_DETAILS}</span>
        </p>
      ) : null}
    </div>
  );
}

export function LandingPage() {
  useScrollAnimations();

  return (
    <div className="lp glass-page">
      <GlassBackdrop />
      <SiteHeader />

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

        {/* 4. מי אני (17.12: הועבר מעל המדריך) */}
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
        </section>

        {/* 7. מה קורה בשיחה איתי. (17.12: סקשן אבחון יעילות עסקית מוסתר, ראו SHOW_DIAGNOSIS_OFFER ב-src/content/landing.ts) */}
        <section className="section section--cream" id="price" aria-labelledby="lp-price-title">
          <div className="container">
            {SHOW_DIAGNOSIS_OFFER ? (
              <OfferSection titleId="lp-price-title" ctaSource="landing_price" />
            ) : (
              <CallSection titleId="lp-price-title" />
            )}
          </div>
        </section>

        {/* 4.5 המדריך החינמי */}
        <section className="section lp-guide" id="free" aria-labelledby="lp-guide-title">
          <div className="container lp-guide__inner">
            <Reveal className="lp-guide__cover">
              <a href={homeGuide.href} tabIndex={-1} aria-hidden="true" onClick={() => track("guide_cta_click", { source: "home_guide_cover" })}>
                <GuideBook />
              </a>
            </Reveal>
            <div className="lp-guide__copy">
              <p className="fn-eyebrow">{homeGuide.eyebrow}</p>
              <h2 id="lp-guide-title" className="lp-guide__title">
                {homeGuide.title}
              </h2>
              <p className="fn-guide__subtitle">{homeGuide.subtitle}</p>
              <p className="lp-guide__text">{homeGuide.text}</p>
              <h3 className="fn-guide__inside-title">{GUIDE_BENEFITS_TITLE}</h3>
              <ul className="fn-checks">
                {GUIDE_BENEFITS.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <a className="btn btn--primary lp-guide__cta" href={homeGuide.href} onClick={() => track("guide_cta_click", { source: "home_guide" })}>
                <span className="btn__label">{homeGuide.cta}</span>
                <span className="btn__arrow" aria-hidden="true">
                  ←
                </span>
              </a>
            </div>
          </div>
        </section>

        {/* 7.5 הוכחות: קרוסלת צילומי מסך (מעל "מי אני") */}
        <section className="section" id="testimonials" aria-labelledby="lp-proof-title">
          <div className="container">
            <WordReveal id="lp-proof-title" text={landingProof.title} />
            <ProofWall />
            <div className="lp-section-cta">
              <CtaBlock source="landing_proof" />
            </div>
          </div>
        </section>

        {/* 7.8 איך עולים על המסילה (17.12: אחרי ההמלצות) */}
        <section className="section section--cream lp-stations" id="stations" aria-labelledby="lp-stations-title">
          <div className="container">
            <StationsRail
              header={<WordReveal id="lp-stations-title" text={landingStations.title} className="measure-wide" />}
            />
          </div>
        </section>

        {/* 8.5 המאסטרקלאס הבא */}
        <section className="section lp-mc" id="masterclass" aria-labelledby="lp-mc-title">
          <div className="container">
            <Reveal className="lp-mc__band">
              <h2 id="lp-mc-title" className="lp-mc__title">
                {homeMasterclass.title}
              </h2>
              <p className="lp-mc__text">{homeMasterclass.text}</p>
              <a className="btn btn--primary lp-mc__cta" href={homeMasterclass.href} onClick={() => track("masterclass_cta_click", { source: "home_masterclass" })}>
                <span className="btn__label">{homeMasterclass.cta}</span>
                <span className="btn__arrow" aria-hidden="true">
                  ←
                </span>
              </a>
            </Reveal>
          </div>
        </section>

      </main>

      {/* 10. פוטר */}
      <SiteFooter />

      <StickyCta />
      <SideNav label={landingNav.label} items={landingNav.items} />
    </div>
  );
}
