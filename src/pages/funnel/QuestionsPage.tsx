import { useEffect, useState } from "react";
import { newSubmissionId } from "@/calculator/session";
import { CommunityForm, FormPrivacy } from "@/components/funnel/CommunityForm";
import { THANKS_PATH } from "@/config";
import { LEAD_FIELDS, QUESTIONS_FIELDS, questionsPage as t } from "@/content/funnel";
import { loadLead, type SavedLead } from "@/funnel/community";

// השלב השני של השארת הפרטים (noindex). השם והטלפון כבר אצל לירי, והתשובות נשלחות עם אותו lead_id.
// מי שמגיע ישירות, בלי ליד שמור בלשונית, ממלא כאן את כל השדות ונשלח כליד חדש רגיל.
export function QuestionsPage() {
  // undefined = לפני הטעינה בדפדפן. מציגים את שתי השאלות, כמו שרואה כמעט כל מי שמגיע לכאן.
  const [lead, setLead] = useState<SavedLead | null | undefined>(undefined);
  useEffect(() => setLead(loadLead()), []);
  const direct = lead === null;

  return (
    <main id="main" className="fn">
      <section className="fn-hero fn-hero--center" aria-labelledby="fn-title">
        <div className="container fn-narrow">
          <h1 id="fn-title" className="fn-hero__title">
            {direct ? t.directTitle : t.title}
          </h1>
          <p className="fn-hero__subtitle">{t.text}</p>
          <div className="lead">
            <div className="fn-card">
              <CommunityForm
                source={direct ? "lead" : "lead-answers"}
                fields={direct ? [...LEAD_FIELDS, ...QUESTIONS_FIELDS] : QUESTIONS_FIELDS}
                submitLabel={t.submit}
                showOptin={false}
                redirectTo={THANKS_PATH}
                extra={() => (lead ? { ...lead } : { lead_id: newSubmissionId() })}
              />
            </div>
            <FormPrivacy className="fn-form-privacy" />
          </div>
        </div>
      </section>
    </main>
  );
}
