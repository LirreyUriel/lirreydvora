import { CONSULT_URL } from "@/content/landing";
import { track } from "@/analytics";

// קישור משני למי שמתלבטים אם העסק שלהם מתאים: פותח את היומן לשיחת התאמה קצרה.
export function ConsultLink({ text, source }: { text: string; source: string }) {
  return (
    <a
      href={CONSULT_URL}
      target="_blank"
      rel="noopener"
      className="lp-consult"
      onClick={() => track("consult_click", { source })}
    >
      {text}
    </a>
  );
}
