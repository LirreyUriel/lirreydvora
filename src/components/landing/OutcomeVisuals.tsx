import type { ReactNode } from "react";
import type { OutcomeVisual, landingOutcomes } from "@/content/landing";

type Item = (typeof landingOutcomes.items)[number];

const icons: Record<OutcomeVisual, ReactNode> = {
  // מסלול עם נקודות חיבור
  rail: (
    <>
      <circle cx="6" cy="18.5" r="2.2" />
      <circle cx="18" cy="5.5" r="2.2" />
      <path d="M6 16.3V12a3.5 3.5 0 0 1 3.5-3.5h6.3" />
    </>
  ),
  // משפך
  alert: <path d="M4 5h16l-6 7.5V19l-4 2v-8.5L4 5z" />,
  // מטרה
  pills: (
    <>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="12" cy="12" r="0.8" />
    </>
  ),
  // רשימת פעולות
  checklist: (
    <>
      <path d="m4 7 1.6 1.6L8.5 5.6" />
      <path d="m4 15 1.6 1.6 2.9-3" />
      <path d="M11 7h9M11 15h9" />
    </>
  ),
};

// אייקון ייעודי לכל תוצר, בריבוע עם רקע ירוק בהיר.
export function OutcomeIcon({ visual }: { visual: OutcomeVisual }) {
  return (
    <span className="lp-bento__icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        {icons[visual]}
      </svg>
    </span>
  );
}

// המחשה קטנה של התוצר בתחתית הכרטיס. דקורטיבית בלבד, לכן מוסתרת מקוראי מסך.
export function OutcomeVisualBox({ item }: { item: Item }) {
  if (item.visual === "rail") {
    return (
      <ol className="lp-mini-rail" aria-hidden="true">
        {[1, 2, 3, 4, 5, 6, 7].map((n) => (
          <li key={n}>{n}</li>
        ))}
      </ol>
    );
  }
  if (item.visual === "alert" && item.alert) {
    return (
      <span className="lp-mini-alert" aria-hidden="true">
        <span className="lp-mini-alert__dot" />
        {item.alert}
      </span>
    );
  }
  if (item.visual === "pills" && item.pills) {
    return (
      <span className="lp-mini-pills" aria-hidden="true">
        {item.pills.map((pill) => (
          <span key={pill}>{pill}</span>
        ))}
      </span>
    );
  }
  if (item.visual === "checklist" && item.checklist) {
    return (
      <ul className="lp-mini-checks" aria-hidden="true">
        {item.checklist.map((line) => (
          <li key={line}>
            <span>✓</span>
            {line}
          </li>
        ))}
      </ul>
    );
  }
  return null;
}
