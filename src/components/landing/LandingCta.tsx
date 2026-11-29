import { CTA_LABEL, CTA_URL } from "@/content/landing";
import { trackCta, type CtaSource } from "@/analytics";
import { ButtonRipples, useButtonRipple } from "@/components/ButtonRipple";

type Props = {
  source: CtaSource;
  variant?: "primary" | "on-dark";
  className?: string;
};

// כל כפתורי הפעולה בדף האבחון זהים: אותו טקסט ואותו יעד (יומן קביעת שיחת ההתאמה), בלשונית חדשה.
export function LandingCta({ source, variant = "primary", className = "" }: Props) {
  const { ripples, onPointerDown, removeRipple } = useButtonRipple();

  return (
    <a
      href={CTA_URL}
      target="_blank"
      rel="noopener"
      className={`btn btn--${variant} ${className}`.trim()}
      onPointerDown={onPointerDown}
      onClick={() => trackCta(source)}
    >
      <ButtonRipples ripples={ripples} onDone={removeRipple} />
      <span className="btn__label">{CTA_LABEL}</span>
      <span className="btn__arrow" aria-hidden="true">
        ←
      </span>
    </a>
  );
}
