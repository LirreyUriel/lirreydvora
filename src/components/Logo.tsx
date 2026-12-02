import { WELLNESS_PATH } from "@/config";

type Props = {
  // לאן הלוגו מוביל. באתר ה-Wellness הוא חוזר לראש עמוד ה-Wellness.
  href?: string;
  compact?: boolean;
  inverted?: boolean;
  mobileLine?: boolean;
};

export function Logo({ href = `${WELLNESS_PATH}#top`, compact = false, inverted = false, mobileLine = false }: Props) {
  return (
    <a href={href} className={`brand ${inverted ? "brand--inverted" : ""}`}>
      <img
        src="/images/logo-84.webp"
        srcSet="/images/logo-84.webp 2x, /images/logo-128.webp 3x"
        alt=""
        width={42}
        height={39}
        className="brand__mark"
      />
      <span className="brand__text">
        <span className="brand__name">לירי דבורה</span>
        {mobileLine ? (
          <span className="brand__mobile-line">
            <span className="brand__mobile-name">לירי דבורה</span>
            <span className="brand__mobile-sep"> | </span>
            <span>
              אוטומציות לעסקי <span dir="ltr">Wellness</span>
            </span>
          </span>
        ) : null}
        {compact ? null : (
          <span className="brand__tagline">לירי דבורה • אוטומציות לעסקי <span dir="ltr">Wellness</span></span>
        )}
      </span>
    </a>
  );
}
