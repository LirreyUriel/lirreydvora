import { PRIMARY_CTA } from "@/config";
import { ButtonRipples, useButtonRipple } from "@/components/ButtonRipple";
import { trackPrimaryCta, type PrimaryCtaSource } from "@/funnel/tracking";

type Props = {
  source: PrimaryCtaSource;
  variant?: "primary" | "on-dark" | "header";
  className?: string;
  // תוספת לכתובת, למשל "?qualified=1" מעמוד התודה של המדריך.
  query?: string;
  // טקסט אחר לכפתור מסוים. ברירת המחדל היא PRIMARY_CTA.label.
  label?: string;
};

// הכפתור הראשי של האתר. היעד מגיע רק מ-PRIMARY_CTA (src/config.ts), וגם הטקסט, אלא אם נשלח label.
export function PrimaryCta({ source, variant = "primary", className = "", query = "", label = PRIMARY_CTA.label }: Props) {
  const { ripples, onPointerDown, removeRipple } = useButtonRipple();

  return (
    <a
      href={`${PRIMARY_CTA.href}${query}`}
      className={`btn btn--${variant} ${className}`.trim()}
      onPointerDown={onPointerDown}
      onClick={() => trackPrimaryCta(source)}
    >
      <ButtonRipples ripples={ripples} onDone={removeRipple} />
      <span className="btn__label">{label}</span>
      <span className="btn__arrow" aria-hidden="true">
        ←
      </span>
    </a>
  );
}
