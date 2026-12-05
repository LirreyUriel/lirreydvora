import { CommunityForm } from "@/components/funnel/CommunityForm";
import { FormDialog, useFormDialog } from "@/components/funnel/FormDialog";
import { GuideBook } from "@/components/funnel/GuideBook";
import { GUIDE_THANKS_PATH } from "@/config";
import { GUIDE_FIELDS, guidePage as g } from "@/content/funnel";
import { saveGuideLead } from "@/funnel/community";
import { track } from "@/analytics";

export function GuidePage() {
  const dialog = useFormDialog();

  return (
    <main id="main" className="fn">
      <section className="fn-hero" aria-labelledby="fn-title">
        <div className="container fn-guide">
          <div className="fn-guide__cover">
            <GuideBook />
          </div>
          <div className="fn-guide__copy">
            <p className="fn-eyebrow">{g.eyebrow}</p>
            <h1 id="fn-title" className="fn-hero__title">
              {g.title}
            </h1>
            <h2 className="fn-guide__inside-title">{g.insideTitle}</h2>
            <ul className="fn-checks">
              {g.inside.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          {/* הטופס נפתח בחלון, כמו בעמוד המאסטרקלאס. */}
          <div className="fn-guide__form" id="guide-form">
            <button
              type="button"
              className="btn btn--primary fn-hero__cta"
              onClick={() => {
                track("guide_cta_click", { source: "guide_page" });
                dialog.open();
              }}
            >
              <span className="btn__label">{g.cta}</span>
              <span className="btn__arrow" aria-hidden="true">
                ←
              </span>
            </button>
          </div>
        </div>
      </section>

      <FormDialog dialogRef={dialog.ref} onClose={dialog.close} titleId="fn-guide-dialog-title" title={g.formTitle} closeLabel={g.close} centerTitle>
        <CommunityForm
          source="guide"
          fields={GUIDE_FIELDS}
          submitLabel={g.submit}
          redirectTo={GUIDE_THANKS_PATH}
          optinRequired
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
      </FormDialog>
    </main>
  );
}
