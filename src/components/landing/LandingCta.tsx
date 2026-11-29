import type { ReactNode } from "react";
import { CTA_URL } from "@/content/landing";
import { trackCta, type CtaSource } from "@/analytics";
import { ButtonRipples, useButtonRipple } from "@/components/ButtonRipple";

type Props = {
  source: CtaSource;
  children: ReactNode;
  variant?: "primary" | "on-dark";
  className?: string;
};

// כל כפתורי הפעולה בדף האבחון מובילים ל-CTA_URL. אותו כפתור כמו באתר (btn), עם יעד אחר.
export function LandingCta({ source, children, variant = "primary", className = "" }: Props) {
  const { ripples, onPointerDown, removeRipple } = useButtonRipple();

  return (
    <a
      href={CTA_URL}
      className={`btn btn--${variant} ${className}`.trim()}
      onPointerDown={onPointerDown}
      onClick={() => trackCta(source)}
    >
      <ButtonRipples ripples={ripples} onDone={removeRipple} />
      <span className="btn__label">{children}</span>
      <span className="btn__arrow" aria-hidden="true">
        ←
      </span>
    </a>
  );
}
