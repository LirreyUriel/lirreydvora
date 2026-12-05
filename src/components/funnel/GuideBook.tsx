import { GUIDE_SUBTITLE, GUIDE_TITLE } from "@/content/funnel";

// כריכת המדריך כספר תלת-ממדי (CSS בלבד): כריכה ירוקה כהה עם זהב, שדרה בצד הכריכה (ספר עברי נכרך מימין) ודפים בצד השני.
export function GuideBook({ className = "" }: { className?: string }) {
  return (
    <div className={`gbook ${className}`.trim()} role="img" aria-label={`כריכת המדריך: ${GUIDE_TITLE}. ${GUIDE_SUBTITLE}`}>
      <div className="gbook__inner">
        <div className="gbook__pages" aria-hidden="true" />
        <div className="gbook__cover" aria-hidden="true">
          <span className="gbook__spine" />
          <img className="gbook__logo" src="/images/logo-84.webp" alt="" width={42} height={39} />
          <span className="gbook__eyebrow">{GUIDE_SUBTITLE}</span>
          <span className="gbook__title">{GUIDE_TITLE}</span>
          <span className="gbook__rail">
            <span />
            <span />
            <span />
            <span />
          </span>
          <span className="gbook__author">לירי דבורה</span>
        </div>
      </div>
    </div>
  );
}
