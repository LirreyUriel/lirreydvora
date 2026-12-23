import { useEffect } from "react";
import { newSubmissionId } from "@/calculator/session";
import { CommunityForm, FormPrivacy } from "@/components/funnel/CommunityForm";
import { FormDialog, useFormDialog } from "@/components/funnel/FormDialog";
import { LEAD_HASH, START_PATH } from "@/config";
import { LEAD_FIELDS, leadForm } from "@/content/funnel";
import { saveSiteLead } from "@/funnel/community";

// השארת פרטים (שם וטלפון). הליד נשלח כבר כאן, ואז עוברים לשאלון ב-/start.
// lead_id מחבר בין השליחה הזו לתשובות השאלון.
function LeadFields() {
  return (
    <CommunityForm
      source="lead"
      fields={LEAD_FIELDS}
      submitLabel={leadForm.submit}
      showOptin={false}
      redirectTo={START_PATH}
      extra={() => ({ lead_id: newSubmissionId() })}
      onSent={(payload) => saveSiteLead({ lead_id: String(payload.lead_id), name: payload.name, phone: payload.phone })}
    />
  );
}

// בתוך העמוד (/intro).
export function LeadForm() {
  return (
    <div className="lead">
      <div className="fn-card">
        <h2 className="fn-card__title fn-card__title--center">{leadForm.title}</h2>
        <LeadFields />
      </div>
      <FormPrivacy className="fn-form-privacy" />
    </div>
  );
}

// בחלון, בעמוד הראשי. נפתח כשהכתובת מקבלת #lead: מכל כפתור בעמוד, וגם למי שמגיע מעמוד אחר עם הקישור.
// בסגירה ה-# נמחק, כדי שלחיצה נוספת תפתח שוב.
export function LeadDialog() {
  const dialog = useFormDialog();
  const { ref, open } = dialog;

  useEffect(() => {
    const sync = () => {
      if (location.hash === LEAD_HASH && !ref.current?.open) open();
    };
    const element = ref.current;
    const clear = () => history.replaceState(null, "", location.pathname + location.search);
    sync();
    window.addEventListener("hashchange", sync);
    element?.addEventListener("close", clear);
    return () => {
      window.removeEventListener("hashchange", sync);
      element?.removeEventListener("close", clear);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <FormDialog dialogRef={ref} onClose={dialog.close} titleId="lead-dialog-title" title={leadForm.title} closeLabel={leadForm.close} centerTitle>
      <LeadFields />
    </FormDialog>
  );
}
