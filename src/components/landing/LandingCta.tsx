import { CHECKOUT_URL, CTA_LABEL } from "@/content/landing";
import { trackCta, type CtaSource } from "@/analytics";
import { ButtonRipples, useButtonRipple } from "@/components/ButtonRipple";

type Props = {
  source: CtaSource;
  variant?: "primary" | "on-dark";
  className?: string;
};

// כפתור "אני בפנים" לעמוד הסליקה של האבחון. נשאר רק בסקשן "ההשקעה"; שאר הכפתורים בדף הם PrimaryCta.
export function LandingCta({ source, variant = "primary", className = "" }: Props) {
  const { ripples, onPointerDown, removeRipple } = useButtonRipple();

  return (
    <a
      href={CHECKOUT_URL}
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
