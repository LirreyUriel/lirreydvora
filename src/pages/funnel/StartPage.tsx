import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { captureUtm } from "@/calculator/session";
import { PRIMARY_CTA, THANKS_PATH } from "@/config";
import { START_QUESTIONS, formText, startPage as t } from "@/content/funnel";
import { NotConfiguredError, loadSiteLead, sendCommunity, type SiteLead } from "@/funnel/community";
import { buildCommunityPayload, isEmail } from "@/funnel/payload";
import { trackFormFailed, trackQuestionnaire } from "@/funnel/tracking";

// השאלון הקצר שאחרי השארת הפרטים (noindex). השם והטלפון כבר נשלחו; כאן נשלחות רק התשובות, עם אותו lead_id.
export function StartPage() {
  const id = useId();
  const form = useRef<HTMLFormElement>(null);
  const [lead, setLead] = useState<SiteLead | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [invalid, setInvalid] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "failed">("idle");

  // מי שהגיע ישירות בלי להשאיר פרטים חוזר לטופס.
  useEffect(() => {
    const saved = loadSiteLead();
    if (saved) setLead(saved);
    else location.replace(PRIMARY_CTA.href);
  }, []);

  const answer = (name: string, value: string) => {
    setAnswers((current) => ({ ...current, [name]: value }));
    if (invalid === name) setInvalid(null);
  };

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (status === "sending" || !lead) return;
    const text = (name: string) => (answers[name] ?? "").trim();
    const problem = !text("business_field")
      ? "business_field"
      : START_QUESTIONS.find((question) => !answers[question.name])?.name ?? (isEmail(text("email")) ? null : "email");
    if (problem) {
      setInvalid(problem);
      form.current?.querySelector<HTMLInputElement>(`[name="${problem}"]`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      await sendCommunity(
        buildCommunityPayload({
          source: "lead-questions",
          values: { name: lead.name, phone: lead.phone, email: text("email") },
          optin: false,
          utm: captureUtm(),
          page: location.pathname,
          extra: {
            optin_text: "",
            lead_id: lead.lead_id,
            business_field: text("business_field"),
            ...Object.fromEntries(START_QUESTIONS.map(({ name }) => [name, answers[name]])),
          },
        }),
      );
      trackQuestionnaire();
      location.assign(THANKS_PATH);
    } catch (failure) {
      trackFormFailed("lead-questions", failure instanceof NotConfiguredError ? "not_configured" : "network");
      setStatus("failed");
    }
  };

  const error = (name: string, message: string) =>
    invalid === name ? (
      <p className="cf__error" id={`${id}-${name}-error`} role="alert">
        {message}
      </p>
    ) : null;

  const input = (name: "business_field" | "email", copy: { label: string; error: string }) => (
    <div className="cf__field">
      <label htmlFor={`${id}-${name}`}>{copy.label}</label>
      <input
        id={`${id}-${name}`}
        name={name}
        type={name === "email" ? "email" : "text"}
        dir={name === "email" ? "ltr" : undefined}
        autoComplete={name === "email" ? "email" : "off"}
        required
        aria-invalid={invalid === name}
        aria-describedby={invalid === name ? `${id}-${name}-error` : undefined}
        value={answers[name] ?? ""}
        onChange={(event) => answer(name, event.target.value)}
      />
      {error(name, copy.error)}
    </div>
  );

  return (
    <main id="main" className="fn">
      <section className="fn-hero fn-hero--center" aria-labelledby="fn-title">
        <div className="container fn-narrow">
          <h1 id="fn-title" className="fn-hero__title">
            {t.title}
          </h1>
          <p className="fn-hero__subtitle">{t.subtitle}</p>
          <form ref={form} className="fn-card cf cf-questions" onSubmit={onSubmit} noValidate>
            {input("business_field", t.business)}
            {START_QUESTIONS.map(({ name, label, options }) => (
              <fieldset key={name} className="cf-choice" aria-describedby={invalid === name ? `${id}-${name}-error` : undefined}>
                <legend>{label}</legend>
                <div className="cf-choice__options">
                  {options.map((option) => (
                    <label key={option} className="cf-choice__option">
                      <input
                        type="radio"
                        name={name}
                        value={option}
                        required
                        checked={answers[name] === option}
                        onChange={() => answer(name, option)}
                      />
                      <span>{option}</span>
                    </label>
                  ))}
                </div>
                {error(name, t.choiceError)}
              </fieldset>
            ))}
            {input("email", t.email)}
            {status === "failed" ? (
              <p className="cf__failed" role="alert">
                {formText.failed}
              </p>
            ) : null}
            <div className="cf__footer">
              <button type="submit" className="btn btn--primary cf__submit" disabled={status === "sending"} aria-busy={status === "sending"}>
                <span className="btn__label">{status === "sending" ? formText.sending : t.submit}</span>
              </button>
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}
