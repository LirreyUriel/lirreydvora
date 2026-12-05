import { useRef } from "react";
import { CommunityForm, FormPrivacy } from "@/components/funnel/CommunityForm";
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
            <span className="fn-mc__title-line">{m.titleLine}</span>
          </h1>
          <div className="fn-mc__intro">
            {m.intro.map((text) => (
              <p key={text} className="fn-hero__subtitle">
                {text}
              </p>
            ))}
          </div>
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
          <div className="fn-mc__text">
            {m.build.map((text) => (
              <p key={text} className="fn-lead">
                {text}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="fn-section fn-section--cream" aria-labelledby="fn-mc-get">
        <div className="container fn-narrow">
          <h2 id="fn-mc-get" className="fn-section__title">
            {m.getTitle}
          </h2>
          <ul className="fn-checks fn-mc__get">
            {m.get.map((item) => (
              <li key={item.title}>
                <strong>{item.title}</strong> – {item.text}
              </li>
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
            <p className="fn-mc__promise-condition">{m.promiseDetail}</p>
            <p className="fn-mc__promise-goal">{m.promiseGoal}</p>
          </div>
        </div>
      </section>

      <section className="fn-section fn-section--cream" aria-labelledby="fn-mc-next">
        <div className="container fn-narrow">
          <h2 id="fn-mc-next" className="fn-section__title">
            {m.nextTitle}
          </h2>
          <div className="fn-mc__text">
            {m.next.map((text) => (
              <p key={text} className="fn-lead">
                {text}
              </p>
            ))}
          </div>
          <div className="fn-mc__offer">
            <span className="fn-mc__badge">{m.nextBadge}</span>
            <p className="fn-mc__offer-text">{m.nextOffer}</p>
            <p className="fn-mc__offer-note">{m.nextOfferNote}</p>
          </div>
        </div>
      </section>

      <section className="fn-section" aria-labelledby="fn-mc-steps">
        <div className="container">
          <h2 id="fn-mc-steps" className="fn-section__title">
            {m.stepsTitle}
          </h2>
          <ol className="fn-blocks fn-mc__steps">
            {m.steps.map((step, index) => (
              <li key={step.title} className="fn-block">
                <span className="fn-block__num" aria-hidden="true">
                  {index + 1}
                </span>
                <h3>{step.title}</h3>
                {step.text.map((text) => (
                  <p key={text}>{text}</p>
                ))}
                {step.note ? <p className="fn-mc__step-note">{step.note}</p> : null}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="fn-section fn-section--cream" aria-labelledby="fn-mc-audience">
        <div className="container fn-narrow">
          <h2 id="fn-mc-audience" className="fn-section__title">
            {m.audienceTitle}
          </h2>
          <div className="fn-mc__text">
            {m.audience.map((text) => (
              <p key={text} className="fn-lead">
                {text}
              </p>
            ))}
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
