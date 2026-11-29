import { CHECKOUT_URL, CTA_LABEL } from "@/content/landing";
import { trackCta, type CtaSource } from "@/analytics";
import { ButtonRipples, useButtonRipple } from "@/components/ButtonRipple";
import { OPEN_CHECKOUT_EVENT } from "@/components/landing/CheckoutModal";

type Props = {
  source: CtaSource;
  variant?: "primary" | "on-dark";
  className?: string;
};

// כל כפתורי הפעולה בדף האבחון זהים: פותחים את חלון סיכום ההזמנה (CheckoutModal).
// בלי JavaScript הקישור עדיין מוביל ישר לעמוד התשלום.
export function LandingCta({ source, variant = "primary", className = "" }: Props) {
  const { ripples, onPointerDown, removeRipple } = useButtonRipple();

  return (
    <a
      href={CHECKOUT_URL}
      aria-haspopup="dialog"
      className={`btn btn--${variant} ${className}`.trim()}
      onPointerDown={onPointerDown}
      onClick={(event) => {
        trackCta(source);
        event.preventDefault();
        window.dispatchEvent(new Event(OPEN_CHECKOUT_EVENT));
      }}
    >
      <ButtonRipples ripples={ripples} onDone={removeRipple} />
      <span className="btn__label">{CTA_LABEL}</span>
      <span className="btn__arrow" aria-hidden="true">
        ←
      </span>
    </a>
  );
}
