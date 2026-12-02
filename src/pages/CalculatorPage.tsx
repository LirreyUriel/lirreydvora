import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { CALCULATOR_THANKS_PATH, CALCULATOR_WEBHOOK_URL, PRIVACY_PATH } from "@/config";
import { calculatorPage as c } from "@/content/calculator";
import { CLOSE_RATE, RANGES, clamp, estimate, qualifies, type CalculatorInputs } from "@/calculator/estimate";
import { captureUtm, newSubmissionId, saveSubmission, type Utm } from "@/calculator/session";
import { buildPayload, type CalculatorPayload } from "@/calculator/payload";
import { track } from "@/analytics";

const format = new Intl.NumberFormat("he-IL", { maximumFractionDigits: 0 });
type Key = keyof CalculatorInputs;
const KEYS: Key[] = ["inquiries", "value", "stuck"];

type Field = "name" | "email" | "phone";
type FormError = "" | Field | "consent";
type Status = "idle" | "sending" | "failed";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function firstError(values: Record<Field, string>, consent: boolean): FormError {
  if (!values.name.trim()) return "name";
  if (!EMAIL.test(values.email.trim())) return "email";
  const digits = values.phone.replace(/\D/g, "").length;
  if (digits < 9 || digits > 12) return "phone";
  if (!consent) return "consent";
  return "";
}

function isLocalHost() {
  return /^(localhost|127\.0\.0\.1|\[::1\]|.+\.localhost)$/.test(location.hostname);
}

// המפתחות והערכים לפי חוזה הנתונים, אבל כטופס (application/x-www-form-urlencoded) ולא כ-JSON:
// ה-webhook של Airtable לא מחזיר כותרות CORS, אז דפדפן לא יכול לשלוח לו application/json,
// ו-text/plain נדחה (נבדק 2.12.2026). טופס הוא הסוג היחיד שעובר בלי בדיקה מקדימה, כמו בשאר הטפסים באתר.
// המספרים מגיעים ל-Airtable כטקסט ("60"), ושדות מספר בטבלה ממירים אותם.
// no-cors לא מאפשר לקרוא תשובה, אז "נשלח" אומר שהבקשה יצאה. כישלון רשת עדיין נתפס.
// בפיתוח מקומי לא שולחים: כל בקשה ל-webhook מלמדת את Airtable מבנה, ובאוטומציה פעילה יוצרת ליד ושולחת מייל.
async function sendLead(payload: CalculatorPayload) {
  if (isLocalHost()) {
    console.info("[calculator] local dev, simulated send:", payload);
    return;
  }
  if (!CALCULATOR_WEBHOOK_URL) throw new Error("calculator webhook not configured");
  await fetch(CALCULATOR_WEBHOOK_URL, {
    method: "POST",
    mode: "no-cors",
    body: new URLSearchParams(Object.entries(payload).map(([key, value]) => [key, String(value)])),
    keepalive: true,
  });
}

function Money({ value }: { value: number }) {
  return (
    <>
      <span dir="ltr">{format.format(value)}</span> ₪
    </>
  );
}

export function CalculatorPage() {
  const id = useId();
  const [inputs, setInputs] = useState<CalculatorInputs>({
    inquiries: RANGES.inquiries.default,
    value: RANGES.value.default,
    stuck: RANGES.stuck.default,
  });
  // מה שמוקלד בשדה המספר. נחתך לטווח רק ביציאה מהשדה, כדי שאפשר יהיה להקליד בחופשיות.
  const [drafts, setDrafts] = useState<Record<Key, string>>({
    inquiries: String(RANGES.inquiries.default),
    value: String(RANGES.value.default),
    stuck: String(RANGES.stuck.default),
  });
  const [closeRate, setCloseRate] = useState(Math.round(CLOSE_RATE * 100));
  const [values, setValues] = useState<Record<Field, string>>({ name: "", email: "", phone: "" });
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [error, setError] = useState<FormError>("");
  const [status, setStatus] = useState<Status>("idle");
  const utm = useRef<Utm>({});
  const touched = useRef(false);
  const formStarted = useRef(false);

  useEffect(() => {
    utm.current = captureUtm();
  }, []);

  const { monthly, yearly } = estimate(inputs, closeRate / 100);

  const setValue = (key: Key, raw: number) => {
    const next = clamp(key, raw);
    setInputs((current) => ({ ...current, [key]: next }));
    setDrafts((current) => ({ ...current, [key]: String(next) }));
    if (!touched.current) {
      touched.current = true;
      track("calculator_interact", { field: key });
    }
  };

  const typeDraft = (key: Key, raw: string) => {
    setDrafts((current) => ({ ...current, [key]: raw }));
    const n = Number(raw.replace(/[^\d]/g, ""));
    // תוך כדי הקלדה, התוצאה מתעדכנת רק כשהמספר כבר בטווח.
    if (raw && n >= RANGES[key].min && n <= RANGES[key].max) setInputs((current) => ({ ...current, [key]: n }));
  };

  const onFormFocus = () => {
    if (formStarted.current) return;
    formStarted.current = true;
    track("calculator_form_start", { monthly_estimate: monthly });
  };

  const update = (field: Field, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    if (error === field) setError("");
  };

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (status === "sending") return;
    const problem = firstError(values, consent);
    if (problem) {
      setError(problem);
      track("calculator_form_error", { field: problem });
      document.getElementById(`${id}-${problem}`)?.focus();
      return;
    }
    const qualified = qualifies(inputs);
    const submissionId = newSubmissionId();
    setError("");
    setStatus("sending");
    try {
      await sendLead(
        buildPayload({
          contact: values,
          inputs,
          closeRatePercent: closeRate,
          estimate: { monthly, yearly },
          consent,
          // שדה המלכודת לבוטים. מילוי אוטומטי של הדפדפן יכול למלא אותו גם אצל אדם אמיתי,
          // אז הליד נשלח בכל מקרה, מסומן, והאוטומציה ב-Airtable יכולה לסנן.
          botSuspected: Boolean(honeypot),
          utm: utm.current,
          pageUrl: location.href,
        }),
      );
      track("calculator_form_sent", { qualified: qualified ? 1 : 0, monthly_estimate: monthly });
      saveSubmission({ id: submissionId, qualified });
      location.assign(CALCULATOR_THANKS_PATH);
    } catch (failure) {
      track("calculator_form_send_failed", { reason: failure instanceof Error ? failure.message : "unknown" });
      setStatus("failed");
    }
  };

  const fieldError = (field: FormError) => (error === field ? c.form.errors[field as keyof typeof c.form.errors] : "");

  return (
    <main id="main" className="calc">
      <section className="calc-hero">
        <h1 className="calc-hero__title">{c.title}</h1>
        <p className="calc-hero__sub">{c.subtitle}</p>
      </section>

      <section className="calc-card" aria-label={c.title}>
        {KEYS.map((key) => {
          const field = c.fields[key];
          const range = RANGES[key];
          const hintId = field.hint ? `${id}-${key}-hint` : undefined;
          return (
            <div className="calc-field" key={key}>
              <label className="calc-field__label" htmlFor={`${id}-${key}-n`}>
                {field.label}
              </label>
              <div className="calc-field__row">
                <input
                  className="calc-field__range"
                  type="range"
                  min={range.min}
                  max={range.max}
                  step={range.step}
                  value={inputs[key]}
                  aria-label={field.label}
                  aria-describedby={hintId}
                  aria-valuetext={`${format.format(inputs[key])} ${field.unit}`}
                  style={{ "--fill": `${((inputs[key] - range.min) / (range.max - range.min)) * 100}%` } as React.CSSProperties}
                  onChange={(event) => setValue(key, Number(event.target.value))}
                />
                <span className="calc-field__number">
                  <input
                    id={`${id}-${key}-n`}
                    type="text"
                    inputMode="numeric"
                    dir="ltr"
                    value={drafts[key]}
                    aria-describedby={hintId}
                    onChange={(event) => typeDraft(key, event.target.value)}
                    onBlur={() => setValue(key, Number(drafts[key].replace(/[^\d]/g, "")))}
                  />
                  <span className="calc-field__unit" aria-hidden="true">
                    {field.unit}
                  </span>
                </span>
              </div>
              {field.hint ? (
                <p className="calc-field__hint" id={hintId}>
                  {field.hint}
                </p>
              ) : null}
            </div>
          );
        })}

        <output className="calc-result" aria-live="polite" aria-atomic="true">
          <span className="calc-result__label">{c.resultLabel}:</span>
          <span className="calc-result__month">
            כ-<Money value={monthly} /> {c.perMonth}
          </span>
          <span className="calc-result__year">
            כ-<Money value={yearly} /> {c.perYear}
          </span>
        </output>

        <div className="calc-formula">
          <p>
            <strong>{c.formulaTitle}:</strong> {c.formula}
          </p>
          <p className="calc-formula__rate">
            <label htmlFor={`${id}-close`}>{c.closeRateLabel}:</label>{" "}
            <span className="calc-formula__rate-input">
              <input
                id={`${id}-close`}
                type="number"
                inputMode="numeric"
                min={1}
                max={100}
                dir="ltr"
                value={closeRate}
                onChange={(event) => {
                  const n = Math.round(Number(event.target.value));
                  setCloseRate(Number.isFinite(n) ? Math.min(100, Math.max(1, n)) : Math.round(CLOSE_RATE * 100));
                }}
              />
              %
            </span>{" "}
            <span className="calc-formula__note">{c.closeRateNote}</span>
          </p>
        </div>
      </section>

      <section className="calc-card calc-form" aria-labelledby={`${id}-form-title`}>
        <h2 className="calc-form__title" id={`${id}-form-title`}>
          {c.form.title}
        </h2>
        <p className="calc-form__intro">{c.form.intro}</p>
        <form onSubmit={onSubmit} onFocus={onFormFocus} noValidate>
          {(["name", "email", "phone"] as Field[]).map((field) => (
            <div className="calc-input" key={field}>
              <label htmlFor={`${id}-${field}`}>{c.form[field]}</label>
              <input
                id={`${id}-${field}`}
                name={field}
                type={field === "email" ? "email" : field === "phone" ? "tel" : "text"}
                inputMode={field === "email" ? "email" : field === "phone" ? "tel" : undefined}
                dir={field === "name" ? undefined : "ltr"}
                autoComplete={field === "name" ? "name" : field === "email" ? "email" : "tel"}
                required
                aria-required="true"
                aria-invalid={error === field}
                aria-describedby={error === field ? `${id}-${field}-error` : undefined}
                value={values[field]}
                onChange={(event) => update(field, event.target.value)}
              />
              {error === field ? (
                <p className="calc-input__error" id={`${id}-${field}-error`} role="alert">
                  {fieldError(field)}
                </p>
              ) : null}
            </div>
          ))}

          {/* הערכים של המחשבון נשלחים גם כשדות נסתרים, כך שגם טופס בלי JavaScript נושא אותם. */}
          <input type="hidden" name="inquiries" value={inputs.inquiries} />
          <input type="hidden" name="customer_value" value={inputs.value} />
          <input type="hidden" name="stuck_percent" value={inputs.stuck} />

          <div className="calc-consent">
            <input
              id={`${id}-consent`}
              type="checkbox"
              checked={consent}
              aria-invalid={error === "consent"}
              aria-describedby={error === "consent" ? `${id}-consent-error` : undefined}
              onChange={(event) => {
                setConsent(event.target.checked);
                if (error === "consent") setError("");
              }}
            />
            <label htmlFor={`${id}-consent`}>
              {c.form.consentBefore}
              <a href={PRIVACY_PATH} target="_blank" rel="noopener">
                {c.form.consentLink}
              </a>
              {c.form.consentAfter}
            </label>
          </div>
          {error === "consent" ? (
            <p className="calc-input__error" id={`${id}-consent-error`} role="alert">
              {c.form.errors.consent}
            </p>
          ) : null}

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
            <p className="calc-form__failed" role="alert">
              {c.form.failText}
            </p>
          ) : null}

          <button type="submit" className="btn btn--primary calc-form__submit" disabled={status === "sending"}>
            <span className="btn__label">{status === "sending" ? c.form.sending : c.form.submit}</span>
            <span className="btn__arrow" aria-hidden="true">
              ←
            </span>
          </button>
        </form>
      </section>
    </main>
  );
}
