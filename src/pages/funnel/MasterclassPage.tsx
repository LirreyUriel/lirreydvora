import { useRef } from "react";
import { CommunityForm, FormPrivacy } from "@/components/funnel/CommunityForm";
import { LiquidGlassAccordion } from "@/components/ui/liquid-glass-accordion";
import { MASTERCLASS_FIELDS, SIGNATURE, masterclassPage as m } from "@/content/funnel";
import { EVENT_DATE_TEXT, EVENT_TIME, PAYMENT_URL, PRICE_TEXT, SEATS_LEFT } from "@/masterclass.config";
import { track } from "@/analytics";

// שורת הפרטים: תאריך · שעה · מחיר. פריט ריק לא מוצג, ובלי אף פריט השורה לא מוצגת (הערכים ב-src/masterclass.config.ts).
const details = [
  EVENT_DATE_TEXT.trim(),
  EVENT_TIME.trim(),
  PRICE_TEXT.trim() ? `${PRICE_TEXT.trim()} ${m.priceSuffix}` : "",
].filter(Boolean);

const seats = SEATS_LEFT.trim();
const paymentUrl = PAYMENT_URL.trim();

const faqItems = m.faq.map((item, index) => ({
  id: `mc-q${index + 1}`,
  title: item.q,
  content: (
    <div className="faq__answer">
      <p>{item.a}</p>
    </div>
  ),
}));

function SeatButton({ onOpen, source }: { onOpen: () => void; source: string }) {
  return (
    <button
      type="button"
      className="btn btn--primary fn-hero__cta"
      onClick={() => {
        track("masterclass_seat_click", { source });
        onOpen();
      }}
    >
      <span className="btn__label">{m.cta}</span>
      <span className="btn__arrow" aria-hidden="true">
        ←
      </span>
    </button>
  );
}

export function MasterclassPage() {
  const dialog = useRef<HTMLDialogElement>(null);
  const open = () => {
    dialog.current?.showModal();
    dialog.current?.querySelector<HTMLInputElement>("input")?.focus();
  };
  const close = () => dialog.current?.close();

  return (
    <main id="main" className="fn fn-mc">
      <section className="fn-hero fn-hero--center" aria-labelledby="fn-title">
        <div className="container fn-narrow">
          <p className="fn-eyebrow">{m.eyebrow}</p>
          <h1 id="fn-title" className="fn-hero__title">
            {m.title}
          </h1>
          <p className="fn-hero__subtitle">{m.subtitle}</p>
          {details.length ? (
            <p className="fn-mc__details">
              {details.map((item, index) => (
                <span key={item}>
                  {index > 0 ? <span className="fn-mc__dot" aria-hidden="true"> · </span> : null}
                  {item}
                </span>
              ))}
            </p>
          ) : null}
          <SeatButton onOpen={open} source="hero" />
        </div>
      </section>

      <section className="fn-section" aria-labelledby="fn-mc-build">
        <div className="container fn-narrow">
          <h2 id="fn-mc-build" className="fn-section__title">
            {m.buildTitle}
          </h2>
          <p className="fn-lead">{m.build}</p>
        </div>
      </section>

      <section className="fn-section fn-section--cream" aria-labelledby="fn-mc-get">
        <div className="container fn-narrow">
          <h2 id="fn-mc-get" className="fn-section__title">
            {m.getTitle}
          </h2>
          <ul className="fn-checks fn-mc__get">
            {m.get.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="fn-section" aria-labelledby="fn-mc-promise">
        <div className="container fn-narrow">
          <div className="fn-mc__promise">
            <h2 id="fn-mc-promise" className="fn-mc__promise-title">
              {m.promiseTitle}
            </h2>
            <p className="fn-mc__promise-text">{m.promise}</p>
            <p className="fn-mc__promise-condition">{m.promiseCondition}</p>
          </div>
        </div>
      </section>

      <section className="fn-section fn-section--cream" aria-labelledby="fn-mc-steps">
        <div className="container">
          <h2 id="fn-mc-steps" className="fn-section__title">
            {m.stepsTitle}
          </h2>
          <ol className="fn-blocks fn-mc__steps">
            {m.steps.map((step, index) => (
              <li key={step} className="fn-block">
                <span className="fn-block__num" aria-hidden="true">
                  {index + 1}
                </span>
                <p>{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="fn-section" aria-labelledby="fn-mc-audience">
        <div className="container fn-narrow">
          <h2 id="fn-mc-audience" className="fn-section__title">
            {m.audienceTitle}
          </h2>
          <p className="fn-lead">{m.audience}</p>
        </div>
      </section>

      <section className="fn-section fn-section--cream" aria-labelledby="fn-mc-faq">
        <div className="container fn-narrow">
          <h2 id="fn-mc-faq" className="fn-section__title">
            {m.faqTitle}
          </h2>
          <div className="faq__glass-stage">
            <LiquidGlassAccordion items={faqItems} />
          </div>
        </div>
      </section>

      <section className="fn-section fn-mc__final" aria-label={m.finalCta}>
        <div className="container fn-narrow">
          {seats ? <p className="fn-mc__seats">{m.seatsLeft(seats)}</p> : null}
          <SeatButton onOpen={open} source="final" />
          <p className="fn-mc__signature">{SIGNATURE}</p>
        </div>
      </section>

      <dialog
        ref={dialog}
        className="fn-mc__dialog"
        aria-labelledby="fn-mc-dialog-title"
        onClick={(event) => {
          // לחיצה על הרקע מחוץ לכרטיס סוגרת.
          if (event.target === event.currentTarget) close();
        }}
      >
        <div className="fn-card fn-mc__dialog-card">
          <button type="button" className="fn-mc__close" onClick={close} aria-label={m.close}>
            ×
          </button>
          <h2 id="fn-mc-dialog-title" className="fn-card__title">
            {m.cta}
          </h2>
          <CommunityForm
            source="masterclass"
            fields={MASTERCLASS_FIELDS}
            submitLabel={m.submit}
            redirectTo={paymentUrl || undefined}
            successMessage={paymentUrl ? undefined : m.success}
            extra={() => ({ masterclass_interest: true, event_date: EVENT_DATE_TEXT, event_time: EVENT_TIME })}
          />
        </div>
        <FormPrivacy className="fn-form-privacy fn-mc__dialog-privacy" />
      </dialog>
    </main>
  );
}
