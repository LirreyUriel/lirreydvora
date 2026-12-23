import { useEffect, useId, useRef, useState, type CSSProperties, type FormEvent } from "react";
import { captureUtm, type Utm } from "@/calculator/session";
import { formText as t } from "@/content/funnel";
import { NotConfiguredError, sendCommunity } from "@/funnel/community";
import {
  EMPTY_VALUES,
  OPTIN_TEXT,
  buildCommunityPayload,
  firstInvalid,
  type CommunityPayload,
  type FieldName,
  type FieldSpec,
  type FieldValues,
} from "@/funnel/payload";
import { trackFormFailed, trackFormSubmit, type FormSource } from "@/funnel/tracking";

type Props = {
  source: Exclude<FormSource, "guide-thanks">;
  fields: FieldSpec[];
  submitLabel: string;
  // אחרי שליחה מוצלחת: הודעה במקום הטופס, או מעבר לעמוד אחר.
  successMessage?: string;
  // מחרוזת, או פונקציה שבונה את הכתובת מהפרטים שנשלחו (למשל מילוי מראש של השם והמייל ביומן).
  redirectTo?: string | ((payload: CommunityPayload) => string);
  // שדות נוספים ל-payload לפי העמוד (business_field ו-main_pain נלקחים מהטופס עצמו).
  extra?: () => Record<string, unknown>;
  onSent?: (payload: CommunityPayload) => void;
  className?: string;
  // תיבת הקהילה חובה (מדריך, מאסטרקלאס): בלי סימון הטופס לא נשלח, ונפתח חלון עם optinMessage.
  optinRequired?: boolean;
  optinMessage?: string;
  // בלי תיבת הקהילה בכלל (השארת פרטים). אז גם optin_text נשלח ריק.
  showOptin?: boolean;
};

// שדות שנכתבים במשפטים: תיבת טקסט ברוחב מלא. המספר הוא גובה התיבה בשורות.
const LONG_FIELDS: Partial<Record<FieldName, number>> = { business_field: 2, main_pain: 4 };

type Status = "idle" | "sending" | "failed" | "sent";

// רכיב הטופס המשותף לכל העמודים, עם תיבת הקהילה היחידה (לא מסומנת מראש; חובה רק עם optinRequired).
export function CommunityForm({ source, fields, submitLabel, successMessage, redirectTo, extra, onSent, className = "", optinRequired = false, optinMessage = t.optinRequired, showOptin = true }: Props) {
  const id = useId();
  const [values, setValues] = useState<FieldValues>({ ...EMPTY_VALUES });
  const [optin, setOptin] = useState(false);
  const [optinError, setOptinError] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [error, setError] = useState<FieldName | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const utm = useRef<Utm>({});
  const optinAlert = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    utm.current = captureUtm();
  }, []);

  const update = (name: FieldName, value: string) => {
    setValues((current) => ({ ...current, [name]: value }));
    if (error === name) setError(null);
  };

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (status === "sending") return;
    const problem = firstInvalid(fields, values);
    if (problem) {
      setError(problem);
      document.getElementById(`${id}-${problem}`)?.focus();
      return;
    }
    setError(null);
    if (optinRequired && !optin) {
      setOptinError(true);
      optinAlert.current?.showModal();
      return;
    }
    setStatus("sending");

    const fromForm: Record<string, unknown> = {};
    for (const { name } of fields) {
      if (name === "business_field" || name === "main_pain") fromForm[name] = values[name].trim();
    }
    const payload = buildCommunityPayload({
      source,
      values,
      optin,
      utm: utm.current,
      page: location.pathname,
      extra: { ...(showOptin ? {} : { optin_text: "" }), ...fromForm, ...extra?.() },
    });

    // שדה המלכודת מולא: כנראה בוט. לא שולחים, ומתנהגים כמו אחרי שליחה.
    if (honeypot) {
      setStatus("sent");
      return;
    }

    try {
      await sendCommunity(payload);
      trackFormSubmit(source);
      onSent?.(payload);
      if (redirectTo) {
        location.assign(typeof redirectTo === "function" ? redirectTo(payload) : redirectTo);
        return;
      }
      setStatus("sent");
    } catch (failure) {
      trackFormFailed(source, failure instanceof NotConfiguredError ? "not_configured" : "network");
      setStatus("failed");
    }
  };

  // שדות קצרים מסודרים בזוגות. textarea תמיד ברוחב מלא, וכשמספר השדות הקצרים אי-זוגי, האחרון מקבל שורה משלו.
  const short = fields.filter((field) => !LONG_FIELDS[field.name]);
  const lastAlone = short.length % 2 === 1 ? short.at(-1)?.name : undefined;

  if (status === "sent" && successMessage) {
    return (
      <div className={`cf cf--sent ${className}`.trim()} role="status">
        {/* כרטיס כניסה זהוב עם ניצוץ, טבעת זוהרת וקונפטי שמתפזר. */}
        <span className="cf__badge" aria-hidden="true">
          <span className="cf__badge-ring" />
          <span className="cf__confetti">
            {Array.from({ length: 10 }, (_, i) => (
              <i key={i} style={{ "--i": i } as CSSProperties} />
            ))}
          </span>
          <svg className="cf__ticket" viewBox="0 0 24 24" width="48" height="48">
            <defs>
              <linearGradient id="cf-ticket-gold" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#f3dc9b" />
                <stop offset="1" stopColor="#d9a83f" />
              </linearGradient>
            </defs>
            <path
              d="M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2.4a2.6 2.6 0 0 0 0 5.2V17a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2.4a2.6 2.6 0 0 0 0-5.2Z"
              fill="url(#cf-ticket-gold)"
            />
            <path d="M15.5 6.5v11" stroke="#172522" strokeOpacity=".35" strokeWidth="1" strokeDasharray="1.4 1.4" />
            <path className="cf__spark" d="M9.5 8.2l.95 2.6 2.6.95-2.6.95-.95 2.6-.95-2.6-2.6-.95 2.6-.95Z" fill="#172522" />
          </svg>
        </span>
        <p className="cf__success">{successMessage}</p>
      </div>
    );
  }

  return (
    <form className={`cf ${className}`.trim()} onSubmit={onSubmit} noValidate>
      <div className="cf__grid">
        {fields.map(({ name, required }) => {
          const inputId = `${id}-${name}`;
          const errorId = `${inputId}-error`;
          const common = {
            id: inputId,
            name,
            required,
            "aria-required": required,
            "aria-invalid": error === name,
            "aria-describedby": error === name ? errorId : undefined,
            value: values[name],
          };
          return (
            <div className={`cf__field${LONG_FIELDS[name] || name === lastAlone ? " cf__field--wide" : ""}`} key={name}>
              <label htmlFor={inputId}>
                {t.labels[name]}
                {required ? null : <span className="cf__optional"> {t.optional}</span>}
              </label>
              {LONG_FIELDS[name] ? (
                <textarea {...common} rows={LONG_FIELDS[name]} onChange={(event) => update(name, event.target.value)} />
              ) : (
                <input
                  {...common}
                  type={name === "email" ? "email" : name === "phone" ? "tel" : "text"}
                  inputMode={name === "email" ? "email" : name === "phone" ? "tel" : undefined}
                  dir={name === "email" || name === "phone" ? "ltr" : undefined}
                  autoComplete={name === "name" ? "name" : name === "email" ? "email" : "tel"}
                  onChange={(event) => update(name, event.target.value)}
                />
              )}
              {error === name ? (
                <p className="cf__error" id={errorId} role="alert">
                  {t.errors[name]}
                </p>
              ) : null}
            </div>
          );
        })}
      </div>

      {showOptin ? (
      <div className="cf__optin">
        <input
          id={`${id}-optin`}
          type="checkbox"
          checked={optin}
          required={optinRequired}
          aria-required={optinRequired}
          aria-invalid={optinError}
          aria-describedby={optinError ? `${id}-optin-error` : undefined}
          onChange={(event) => {
            setOptin(event.target.checked);
            if (event.target.checked) setOptinError(false);
          }}
        />
        <label htmlFor={`${id}-optin`}>{OPTIN_TEXT}</label>
      </div>
      ) : null}
      {optinError ? (
        <p className="cf__error cf__optin-error" id={`${id}-optin-error`}>
          {optinMessage}
        </p>
      ) : null}

      {/* חלון קטן כשמנסים לשלוח בלי לסמן את התיבה. בסגירה הפוקוס עובר לתיבה. */}
      <dialog
        ref={optinAlert}
        className="cf__alert"
        role="alertdialog"
        aria-labelledby={`${id}-optin-alert`}
        onClose={() => document.getElementById(`${id}-optin`)?.focus()}
        onClick={(event) => {
          if (event.target === event.currentTarget) optinAlert.current?.close();
        }}
      >
        <div className="cf__alert-card">
          <p id={`${id}-optin-alert`} className="cf__alert-text">
            {optinMessage}
          </p>
          <button type="button" className="btn btn--primary cf__alert-ok" onClick={() => optinAlert.current?.close()}>
            <span className="btn__label">{t.optinOk}</span>
          </button>
        </div>
      </dialog>

      <div className="cf__trap" aria-hidden="true">
        <label htmlFor={`${id}-website`}>Website</label>
        <input
          id={`${id}-website`}
          name="website_hp"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(event) => setHoneypot(event.target.value)}
        />
      </div>

      {status === "failed" ? (
        <p className="cf__failed" role="alert">
          {t.failed}
        </p>
      ) : null}

      <div className="cf__footer">
        <button type="submit" className="btn btn--primary cf__submit" disabled={status === "sending"} aria-busy={status === "sending"}>
          {status === "sending" ? <span className="btn__spinner" aria-hidden="true" /> : null}
          <span className="btn__label">{status === "sending" ? t.sending : submitLabel}</span>
          {status === "sending" ? null : (
            <span className="btn__arrow" aria-hidden="true">
              ←
            </span>
          )}
        </button>

      </div>
    </form>
  );
}

// שורת הפרטיות מוצגת מחוץ לכרטיס הטופס: כל עמוד שם אותה מתחת לכרטיס.
export function FormPrivacy({ className = "" }: { className?: string }) {
  return (
    <p className={`cf__privacy ${className}`.trim()}>
      {t.privacyBefore}
      <a href={t.privacyPath} target="_blank" rel="noopener">
        {t.privacyLink}
      </a>
    </p>
  );
}
