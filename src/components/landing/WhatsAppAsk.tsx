import { whatsappUrl } from "@/config";
import { WHATSAPP_ASK } from "@/content/landing";
import { track } from "@/analytics";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

// מלבן לבן עם אייקון וואטסאפ: שאלה למי שמתלבטים, וקישור לשאול את לירי בוואטסאפ.
export function WhatsAppAsk({ question, source }: { question: string; source: string }) {
  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="lp-wa-ask"
      onClick={() => track("whatsapp_click", { source: `landing_${source}` })}
    >
      <span className="lp-wa-ask__icon">
        <WhatsAppIcon />
      </span>
      <span className="lp-wa-ask__text">
        <span className="lp-wa-ask__question">{question}</span>
        <span className="lp-wa-ask__link">{WHATSAPP_ASK} ←</span>
      </span>
    </a>
  );
}
