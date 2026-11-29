import { useId, useState } from "react";
import { landingCalculator as c } from "@/content/landing";

const format = new Intl.NumberFormat("he-IL", { maximumFractionDigits: 0 });

// הופך את מה שהוקלד למספר שלם וחיובי. שדה ריק או לא תקין נחשב 0.
function toNumber(value: string) {
  const n = Number(value.replace(/[^\d.]/g, ""));
  return Number.isFinite(n) && n > 0 ? Math.round(n) : 0;
}

export function monthlyLoss(customerValue: number, lostLeads: number) {
  return customerValue * lostLeads;
}

// מחשבון "כמה עולה להשאיר": שווי לקוח × מתעניינים שהולכים לאיבוד בחודש. עם ברירות המחדל: 6,000 ₪ / 72,000 ₪.
export function Calculator() {
  const id = useId();
  const [value, setValue] = useState(String(c.valueDefault));
  const [leads, setLeads] = useState(String(c.leadsDefault));

  const month = monthlyLoss(toNumber(value), toNumber(leads));
  const year = month * 12;

  return (
    <div className="lp-calc">
      <div className="lp-calc__fields">
        <div className="lp-calc__field">
          <label htmlFor={`${id}-value`}>{c.valueLabel}</label>
          <input
            id={`${id}-value`}
            type="number"
            inputMode="numeric"
            min={0}
            step={100}
            value={value}
            onChange={(event) => setValue(event.target.value)}
          />
        </div>
        <div className="lp-calc__field">
          <label htmlFor={`${id}-leads`}>{c.leadsLabel}</label>
          <input
            id={`${id}-leads`}
            type="number"
            inputMode="numeric"
            min={0}
            step={1}
            value={leads}
            onChange={(event) => setLeads(event.target.value)}
          />
        </div>
      </div>

      <output className="lp-calc__result" htmlFor={`${id}-value ${id}-leads`} aria-live="polite" aria-atomic="true">
        <span className="lp-calc__figure">
          <strong>
            <span dir="ltr">{format.format(month)}</span> ₪
          </strong>{" "}
          <span>{c.perMonth}</span>
        </span>
        <span className="lp-calc__sep" aria-hidden="true">
          |
        </span>
        <span className="lp-calc__figure">
          <strong>
            <span dir="ltr">{format.format(year)}</span> ₪
          </strong>{" "}
          <span>{c.perYear}</span>
        </span>
      </output>
    </div>
  );
}
