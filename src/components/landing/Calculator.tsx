import { useId, useState } from "react";
import { WORKDAYS_PER_MONTH, landingCalculator as c } from "@/content/landing";

const format = new Intl.NumberFormat("he-IL", { maximumFractionDigits: 0 });

type FieldKey = keyof typeof c.fields;
const keys = Object.keys(c.fields) as FieldKey[];

// הופך את מה שהוקלד למספר חיובי (אפשר גם חצאים, למשל 1.5 שעות). שדה ריק או לא תקין נחשב 0.
function toNumber(value: string) {
  const n = Number(value.replace(/[^\d.]/g, ""));
  return Number.isFinite(n) && n > 0 ? n : 0;
}

function Money({ value }: { value: number }) {
  return (
    <strong>
      <span dir="ltr">{format.format(value)}</span> ₪
    </strong>
  );
}

// מחשבון "כמה כסף נשאר על הרצפה":
// הכנסה שלא מומשה = לקוחות שלא נסגרים × הכנסה מלקוח. עם ברירות המחדל: 6,000 ₪ בחודש / 72,000 ₪ בשנה.
// שווי העבודה הידנית = שעות ביום × ימי עבודה בחודש × שווי שעה. עם ברירות המחדל: 1 × 22 × 300 = 6,600 ₪ בחודש.
export function Calculator() {
  const id = useId();
  const [values, setValues] = useState<Record<FieldKey, string>>(
    () => Object.fromEntries(keys.map((key) => [key, String(c.fields[key].default)])) as Record<FieldKey, string>,
  );
  const n = (key: FieldKey) => toNumber(values[key]);

  const revenue = Math.round(n("lost") * n("value"));
  const hours = Math.round(n("hours") * WORKDAYS_PER_MONTH * n("rate"));

  return (
    <div className="lp-calc">
      <div className="lp-calc__fields">
        {keys.map((key) => (
          <div className="lp-calc__field" key={key}>
            <label htmlFor={`${id}-${key}`}>{c.fields[key].label}</label>
            <input
              id={`${id}-${key}`}
              type="number"
              inputMode="numeric"
              min={0}
              step={c.fields[key].step}
              value={values[key]}
              onChange={(event) => setValues((current) => ({ ...current, [key]: event.target.value }))}
            />
          </div>
        ))}
      </div>

      <output
        className="lp-calc__results"
        htmlFor={keys.map((key) => `${id}-${key}`).join(" ")}
        aria-live="polite"
        aria-atomic="true"
      >
        <span className="lp-calc__result">
          <span className="lp-calc__label">{c.revenueLabel}</span>
          <span className="lp-calc__figure">
            <Money value={revenue} /> <span>{c.perMonth}</span>
          </span>
          <span className="lp-calc__year">
            <Money value={revenue * 12} /> {c.perYear}
          </span>
        </span>
        <span className="lp-calc__result">
          <span className="lp-calc__label">{c.hoursLabel}</span>
          <span className="lp-calc__figure">
            <Money value={hours} /> <span>{c.perMonth}</span>
          </span>
          <span className="lp-calc__year">
            <Money value={hours * 12} /> {c.perYear}
          </span>
        </span>
        <span className="lp-calc__result lp-calc__result--total">
          <span className="lp-calc__label">{c.totalLabel}</span>
          <span className="lp-calc__figure">
            <Money value={revenue + hours} /> <span>{c.perMonth}</span>
          </span>
          <span className="lp-calc__year">
            <Money value={(revenue + hours) * 12} /> {c.perYear}
          </span>
          <span className="lp-calc__note">{c.totalNote}</span>
        </span>
      </output>
    </div>
  );
}
