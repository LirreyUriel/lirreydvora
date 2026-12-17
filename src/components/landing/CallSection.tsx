import { Reveal } from "@/components/Reveal";
import { WordReveal } from "@/components/WordReveal";
import { PrimaryCta } from "@/components/site/PrimaryCta";
import { landingCall } from "@/content/landing";

// סקשן "מה קורה בשיחה איתי" בעמוד הראשי (#price). מחליף מ-17.12 את סקשן האבחון (OfferSection), שמוסתר ונשמר.
export function CallSection({ titleId }: { titleId: string }) {
  return (
    <>
      <WordReveal id={titleId} text={landingCall.title} />
      <p className="lp-lead lp-offer__lead">{landingCall.lead}</p>
      <Reveal className="lp-call">
        <ul className="fn-checks lp-call__points">
          {landingCall.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
        <p className="lp-call__offer">{landingCall.offer}</p>
        <PrimaryCta source="landing_price" className="lp-call__cta" />
      </Reveal>
    </>
  );
}
