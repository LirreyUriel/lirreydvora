import { useEffect, useId, useRef } from "react";
import { CHECKOUT_URL, CTA_DETAILS, landingCheckout as t, landingOffer } from "@/content/landing";
import { track } from "@/analytics";

// האירוע שכל כפתור "אני בפנים" שולח כדי לפתוח את החלון.
export const OPEN_CHECKOUT_EVENT = "lp:checkout";

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false">
      <path d="m5 12.5 4.2 4.2L19 7" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// חלון צף: כותרת וסיכום ההזמנה, ומתחתם כפתור שממשיך לעמוד התשלום של Grow בחלון חדש.
export function CheckoutModal() {
  const id = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const open = () => {
      const dialog = dialogRef.current;
      if (dialog && !dialog.open) dialog.showModal();
    };
    window.addEventListener(OPEN_CHECKOUT_EVENT, open);
    return () => window.removeEventListener(OPEN_CHECKOUT_EVENT, open);
  }, []);

  const close = () => dialogRef.current?.close();

  return (
    <dialog
      ref={dialogRef}
      className="lp-dialog lp-checkout"
      aria-labelledby={`${id}-title`}
      // לחיצה על הרקע מסביב לחלון סוגרת אותו.
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <button type="button" className="lp-dialog__close" onClick={close} aria-label={t.close}>
        <span aria-hidden="true">×</span>
      </button>

      <h2 id={`${id}-title`} className="lp-checkout__title">
        {t.title}
      </h2>
      <p className="lp-checkout__price">{landingOffer.price}</p>

      <p className="lp-checkout__summary-title">{t.summaryTitle}</p>
      <ul className="lp-checkout__list">
        {landingOffer.items.map((item) => (
          <li key={item.title}>
            <span className="lp-checkout__check">
              <CheckIcon />
            </span>
            <span>{item.title}</span>
          </li>
        ))}
      </ul>

      <p className="lp-spots lp-checkout__spots">
        <span className="lp-spots__dot" aria-hidden="true" />
        <span>{CTA_DETAILS}</span>
      </p>

      <a
        href={CHECKOUT_URL}
        target="_blank"
        rel="noopener"
        className="btn btn--primary lp-checkout__continue"
        onClick={() => {
          track("checkout_continue");
          close();
        }}
      >
        <span className="btn__label">{t.continue}</span>
        <span className="btn__arrow" aria-hidden="true">
          ←
        </span>
      </a>
      <p className="lp-checkout__note">{t.note}</p>
    </dialog>
  );
}
