import type { CSSProperties, ReactNode } from "react";

// המחשות קטנות לכל תחנה במסילה: מסכי מערכת מדומים שנבנים מול העיניים כשהתחנה פעילה.
// כל אלמנט עם rs-in נכנס בתורו לפי --d (מספר הצעד באנימציה).
// השמות והמספרים הם דוגמה בלבד.

const d = (step: number) => ({ ["--d" as string]: step }) as CSSProperties;

function In({ step, className = "", children }: { step: number; className?: string; children: ReactNode }) {
  return (
    <div className={`rs-in ${className}`} style={d(step)}>
      {children}
    </div>
  );
}

const Check = () => (
  <svg className="rs-check" viewBox="0 0 16 16" aria-hidden="true">
    <path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* 1. מאגר אחד: פניות מכל הערוצים נאספות לטבלה אחת */
function SceneInbox() {
  const channels = ["וואטסאפ", "טופס באתר", "אינסטגרם", "שיחה שלא נענתה"];
  const rows = [
    { name: "נועה כ.", src: "אינסטגרם" },
    { name: "דניאל ש.", src: "טופס באתר" },
    { name: "מיכל א.", src: "וואטסאפ" },
    { name: "יואב ר.", src: "שיחה" },
  ];
  return (
    <div className="rs rs-inbox">
      <div className="rs-inbox__channels">
        {channels.map((c, i) => (
          <In key={c} step={i} className="rs-chip">
            {c}
          </In>
        ))}
      </div>
      <In step={4} className="rs-inbox__funnel">
        <span />
      </In>
      <In step={5} className="rs-table">
        <div className="rs-table__head">
          <span>מאגר המתעניינים</span>
          <span className="rs-pill rs-pill--gold">4 חדשים היום</span>
        </div>
        {rows.map((r, i) => (
          <In key={r.name} step={6 + i} className="rs-table__row">
            <span className="rs-avatar">{r.name[0]}</span>
            <span className="rs-table__name">{r.name}</span>
            <span className="rs-tag">{r.src}</span>
            <span className="rs-pill">חדש</span>
          </In>
        ))}
      </In>
    </div>
  );
}

/* 2. מענה מיידי: הודעה נכנסת בלילה, ותשובה יוצאת באותה דקה */
export function SceneReply() {
  return (
    <div className="rs rs-chat">
      <In step={0} className="rs-chat__head">
        <span className="rs-avatar">נ</span>
        <span>
          <b>נועה כהן</b>
          <small>פנייה חדשה · 21:47</small>
        </span>
      </In>
      <In step={1} className="rs-bubble rs-bubble--in">
        היי, ראיתי את הפוסט שלך. אשמח לשמוע פרטים
        <time>21:47</time>
      </In>
      <In step={2} className="rs-typing">
        <span />
        <span />
        <span />
      </In>
      <In step={3} className="rs-bubble rs-bubble--out">
        היי נועה, תודה שפנית! קיבלנו את הפרטים ונחזור אלייך מחר עד 10:00. בינתיים, מה הכי חשוב לך?
        <time>
          21:47 <Check />
        </time>
      </In>
      <In step={5} className="rs-badge">
        <span className="rs-badge__dot" />
        נשלח תוך 4 שניות, גם בשעה שאתם לא ליד הטלפון
      </In>
    </div>
  );
}

/* 3. פולואפים: רצף שנשלח לבד, ונעצר ברגע שיש תשובה */
export function SceneFollow() {
  const steps = [
    { day: "יום 1", title: "הודעת המשך", state: "נשלח" },
    { day: "יום 3", title: "סיפור של לקוחה", state: "נשלח" },
    { day: "יום 6", title: "שאלה אחת קצרה", state: "נועה ענתה!", hot: true },
    { day: "יום 10", title: "הודעת סגירה", state: "לא נדרש", off: true },
  ];
  return (
    <div className="rs rs-follow">
      <In step={0} className="rs-card__title">
        רצף מעקב · נועה כהן
      </In>
      <ol className="rs-timeline">
        {steps.map((s, i) => (
          <li key={s.day}>
            <In step={1 + i * 1.3} className={`rs-timeline__item${s.hot ? " is-hot" : ""}${s.off ? " is-off" : ""}`}>
              <span className="rs-timeline__day">{s.day}</span>
              <span className="rs-timeline__title">{s.title}</span>
              <span className="rs-timeline__state">
                {!s.off && <Check />}
                {s.state}
              </span>
            </In>
          </li>
        ))}
      </ol>
      <In step={7} className="rs-badge">
        <span className="rs-badge__dot" />
        הרצף נעצר לבד, והשיחה עוברת אליכם
      </In>
    </div>
  );
}

/* 4. תשלום: קישור, תשלום, חשבונית. בלי לרדוף */
export function ScenePay() {
  return (
    <div className="rs rs-pay">
      <In step={0} className="rs-paycard">
        <small>קישור לתשלום</small>
        <b>פגישת ייעוץ · שעה</b>
        <span className="rs-paycard__sum">₪1,200</span>
        <span className="rs-paycard__btn">לתשלום מאובטח</span>
      </In>
      <In step={2} className="rs-status">
        <span className="rs-status__icon">
          <Check />
        </span>
        התשלום התקבל
        <time>10:14</time>
      </In>
      <In step={3} className="rs-status">
        <span className="rs-status__icon">
          <Check />
        </span>
        חשבונית מס קבלה #1042 נשלחה ללקוחה
        <time>10:14</time>
      </In>
      <In step={4} className="rs-status">
        <span className="rs-status__icon">
          <Check />
        </span>
        הסטטוס במאגר עודכן ל"שילמה"
        <time>10:14</time>
      </In>
    </div>
  );
}

/* 5. אחרי הרכישה: כל מה שהלקוחה צריכה, ברגע שהיא צריכה */
function SceneWelcome() {
  const items = ["קישור קבוע לזום", "מה להכין למפגש", "טופס היכרות קצר", "הקבלה, למקרה שתחפשי"];
  return (
    <div className="rs rs-welcome">
      <In step={0} className="rs-mail">
        <div className="rs-mail__head">
          <span className="rs-avatar rs-avatar--gold">ל</span>
          <span>
            <b>ברוכה הבאה, נועה!</b>
            <small>נשלח 2 דקות אחרי הרכישה</small>
          </span>
        </div>
        <p>שמחה שהצטרפת. כאן מחכה לך כל מה שצריך כדי להגיע מוכנה:</p>
        <ul>
          {items.map((t, i) => (
            <In key={t} step={1.5 + i} className="rs-mail__item">
              <Check />
              {t}
            </In>
          ))}
        </ul>
      </In>
    </div>
  );
}

/* 6. תזכורות: הפגישה ביומן, תזכורת ואישור הגעה */
function SceneRemind() {
  return (
    <div className="rs rs-remind">
      <In step={0} className="rs-event">
        <span className="rs-event__date">
          <small>שלישי</small>
          <b>14</b>
        </span>
        <span>
          <b>פגישת אבחון · נועה כהן</b>
          <small>10:00 עד 11:00 · זום</small>
        </span>
      </In>
      <In step={1.5} className="rs-bubble rs-bubble--out">
        היי נועה, מזכירה שנפגשות מחר ב-10:00. מגיעה?
        <span className="rs-choices">
          <span className="is-picked">מגיעה</span>
          <span>צריכה לשנות</span>
        </span>
      </In>
      <In step={3} className="rs-status">
        <span className="rs-status__icon">
          <Check />
        </span>
        נועה אישרה הגעה
        <time>יום לפני</time>
      </In>
      <In step={4} className="rs-status">
        <span className="rs-status__icon">
          <Check />
        </span>
        קישור לזום נשלח
        <time>שעה לפני</time>
      </In>
    </div>
  );
}

/* 7. דשבורד: תמונת מצב אחת לכל הדרך */
function SceneDashboard() {
  const kpis = [
    { label: "פניות החודש", value: "48" },
    { label: "זמן מענה", value: "4 שנ׳" },
    { label: "הפכו ללקוחות", value: "31%" },
  ];
  const bars = [34, 46, 41, 58, 66, 82];
  const months = ["יול׳", "אוג׳", "ספט׳", "אוק׳", "נוב׳", "דצמ׳"];
  return (
    <div className="rs rs-dash">
      <div className="rs-dash__kpis">
        {kpis.map((k, i) => (
          <In key={k.label} step={i} className="rs-kpi">
            <small>{k.label}</small>
            <b>{k.value}</b>
          </In>
        ))}
      </div>
      <In step={3} className="rs-chart">
        <div className="rs-chart__head">
          <span>לקוחות חדשים</span>
          <span className="rs-pill rs-pill--gold">+141%</span>
        </div>
        <div className="rs-chart__bars">
          {bars.map((h, i) => (
            <span key={months[i]} className="rs-chart__bar" style={{ ["--h" as string]: `${h}%`, ...d(4 + i * 0.5) }}>
              <i />
              <small>{months[i]}</small>
            </span>
          ))}
        </div>
      </In>
    </div>
  );
}

export const RAIL_SCENES = [SceneInbox, SceneReply, SceneFollow, ScenePay, SceneWelcome, SceneRemind, SceneDashboard];
