import { newSubmissionId } from "@/calculator/session";
import { CommunityForm, FormPrivacy } from "@/components/funnel/CommunityForm";
import { START_PATH } from "@/config";
import { LEAD_FIELDS, leadForm } from "@/content/funnel";
import { saveSiteLead } from "@/funnel/community";

// השארת פרטים (שם וטלפון), בעמוד הראשי וב-/intro. הליד נשלח כבר כאן, ואז עוברים לשאלון ב-/start.
// lead_id מחבר בין השליחה הזו לתשובות השאלון.
export function LeadForm() {
  return (
    <div className="lead">
      <div className="fn-card">
        <h2 className="fn-card__title fn-card__title--center">{leadForm.title}</h2>
        <CommunityForm
          source="lead"
          fields={LEAD_FIELDS}
          submitLabel={leadForm.submit}
          showOptin={false}
          redirectTo={START_PATH}
          extra={() => ({ lead_id: newSubmissionId() })}
          onSent={(payload) => saveSiteLead({ lead_id: String(payload.lead_id), name: payload.name, phone: payload.phone })}
        />
      </div>
      <FormPrivacy className="fn-form-privacy" />
    </div>
  );
}
