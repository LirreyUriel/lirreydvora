import { useId, useRef, useState, type FormEvent } from "react";
import { LEAD_FORM_WEBHOOK_URL, whatsappUrl } from "@/config";
import { landingConsultForm as t } from "@/content/landing";
import { track } from "@/analytics";

type Values = { name: string; phone: string; email: string; business: string };
type Field = keyof Values;

const empty: Values = { name: "", phone: "", email: "", business: "" };

function validate(v: Values): Field | "" {
  if (!v.name.trim()) return "name";
  const digits = v.phone.replace(/\D/g, "").length;
  if (digits < 9 || digits > 12) return "phone";
  if (v.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) return "email";
  return "";
}

// קישור שפותח חלון עם טופס קצר לשיחת התאמה בטלפון.
// הטופס נשלח לאותו webhook של טופס הפנייה באתר (אוטומציה "טופס באתר ← מילאו טופס" ב-Airtable).
// השדה email חדש: כדי שיישמר, צריך למפות אותו גם באוטומציה ב-Airtable.
export function ConsultForm({ linkText, source }: { linkText: string; source: string }) {
  const id = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [values, setValues] = useState<Values>(empty);
  const [error, setError] = useState<Field | "">("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");

  const open = () => {
    track("consult_form_open", { source });
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();

  const set = (field: Field) => (event: { target: { value: string } }) => {
    setValues((current) => ({ ...current, [field]: event.target.value }));
    if (error === field) setError("");
  };

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const invalid = validate(values);
    if (invalid) {
      setError(invalid);
      document.getElementById(`${id}-${invalid}`)?.focus();
      return;
    }
    // מילוי של השדה הנסתר מסמן בוט: מציגים הצלחה בלי לשלוח.
    if (honeypot) {
      setStatus("sent");
      return;
    }
    setStatus("sending");
    try {
      // ה-webhook של Airtable חוסם JSON מהדפדפן (CORS), אבל מקבל טופס רגיל. no-cors כי אין צורך לקרוא את התשובה.
      await fetch(LEAD_FORM_WEBHOOK_URL, {
        method: "POST",
        mode: "no-cors",
        keepalive: true,
        body: new URLSearchParams({
          name: values.name.trim(),
          phone: values.phone.trim(),
          email: values.email.trim(),
          business: values.business.trim(),
          notes: "שיחת התאמה בטלפון (דף האבחון)",
          submitted_at: new Date().toISOString(),
          page_url: window.location.href,
        }),
      });
      track("consult_form_sent", { source });
      setStatus("sent");
    } catch {
      track("consult_form_failed", { source });
      setStatus("failed");
    }
  };

  const fieldProps = (field: Field) => ({
    id: `${id}-${field}`,
    value: values[field],
    onChange: set(field),
    "aria-invalid": error === field ? true : undefined,
    "aria-describedby": error === field ? `${id}-${field}-error` : undefined,
  });

  const errorFor = (field: Field) =>
    error === field ? (
      <span className="lp-form__error" id={`${id}-${field}-error`} role="alert">
        {t.errors[field as keyof typeof t.errors]}
      </span>
    ) : null;

  return (
    <>
      <button type="button" className="lp-consult" onClick={open} aria-haspopup="dialog">
        {linkText}
      </button>

      <dialog ref={dialogRef} className="lp-dialog" aria-labelledby={`${id}-title`}>
        <button type="button" className="lp-dialog__close" onClick={close} aria-label={t.close}>
          <span aria-hidden="true">×</span>
        </button>

        {status === "sent" ? (
          <div className="lp-dialog__sent" role="status">
            <h2 id={`${id}-title`}>{t.sentTitle}</h2>
            <p>{t.sentText}</p>
          </div>
        ) : (
          <form className="lp-form" onSubmit={onSubmit} noValidate>
            <h2 id={`${id}-title`}>{t.title}</h2>

            <label htmlFor={`${id}-name`}>{t.name}</label>
            <input {...fieldProps("name")} type="text" autoComplete="name" required />
            {errorFor("name")}

            <label htmlFor={`${id}-phone`}>{t.phone}</label>
            <input {...fieldProps("phone")} type="tel" inputMode="tel" autoComplete="tel" dir="ltr" required />
            {errorFor("phone")}

            <label htmlFor={`${id}-email`}>{t.email}</label>
            <input {...fieldProps("email")} type="email" autoComplete="email" dir="ltr" />
            {errorFor("email")}

            <label htmlFor={`${id}-business`}>{t.business}</label>
            <textarea {...fieldProps("business")} rows={2} />

            <div className="quiz__trap" aria-hidden="true">
              <label htmlFor={`${id}-company`}>Company</label>
              <input
                id={`${id}-company`}
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(event) => setHoneypot(event.target.value)}
              />
            </div>

            {status === "failed" ? (
              <p className="lp-form__failed" role="alert">
                {t.failed}{" "}
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  {t.whatsapp}
                </a>
              </p>
            ) : null}

            <button type="submit" className="btn btn--primary lp-form__submit" disabled={status === "sending"}>
              <span className="btn__label">{status === "sending" ? t.sending : t.submit}</span>
            </button>
          </form>
        )}
      </dialog>
    </>
  );
}
