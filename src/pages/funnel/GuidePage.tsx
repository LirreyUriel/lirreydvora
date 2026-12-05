import { CommunityForm } from "@/components/funnel/CommunityForm";
import { GUIDE_THANKS_PATH } from "@/config";
import { GUIDE_FIELDS, guidePage as g } from "@/content/funnel";
import { saveGuideLead } from "@/funnel/community";

export function GuidePage() {
  return (
    <main id="main" className="fn">
      <section className="fn-hero" aria-labelledby="fn-title">
        <div className="container fn-guide">
          <div className="fn-guide__cover">
            <img src={g.cover.src} width={g.cover.width} height={g.cover.height} alt={g.cover.alt} fetchPriority="high" decoding="async" />
          </div>
          <div className="fn-guide__copy">
            <p className="fn-eyebrow">{g.eyebrow}</p>
            <h1 id="fn-title" className="fn-hero__title">
              {g.title}
            </h1>
            <p className="fn-hero__subtitle">{g.subtitle}</p>
            <h2 className="fn-guide__inside-title">{g.insideTitle}</h2>
            <ul className="fn-checks">
              {g.inside.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="fn-card fn-guide__form" id="guide-form">
            <h2 className="fn-card__title">{g.formTitle}</h2>
            <CommunityForm
              source="guide"
              fields={GUIDE_FIELDS}
              submitLabel={g.submit}
              redirectTo={GUIDE_THANKS_PATH}
              onSent={(payload) =>
                saveGuideLead({
                  name: payload.name,
                  email: payload.email,
                  phone: payload.phone,
                  community_optin: payload.community_optin,
                  optin_timestamp: payload.optin_timestamp,
                })
              }
            />
          </div>
        </div>
      </section>
    </main>
  );
}
