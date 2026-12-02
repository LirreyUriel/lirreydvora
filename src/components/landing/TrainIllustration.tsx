import { useId } from "react";

// רכבת נוסעים עירונית, מבט צד, פונה שמאלה (כיוון הנסיעה ב-RTL).
// אילוסטרציה וקטורית: גוף כסוף בגרדיאנט, חרטום אווירודינמי בירוק כהה, פס זהב, חלונות מבריקים.
// החרטום נמצא ב-x=0, כך שהקצה השמאלי של ה-SVG הוא נקודת העגינה בתחנה.
const CARS = [
  { x: 206, w: 152, door: 282 },
  { x: 364, w: 152, door: 440 },
];

export function TrainIllustration({ className }: { className?: string }) {
  const raw = useId().replace(/:/g, "");
  const id = (name: string) => `${raw}-${name}`;
  const url = (name: string) => `url(#${id(name)})`;

  const loco = "M200 14 H96 C66 14 40 25 22 42 C10 53 3 63 3 70 C3 77 8 83 18 83 H200 Z";
  const carPath = (x: number, w: number, rear = false) =>
    rear
      ? `M${x} 14 H${x + w - 16} C${x + w - 6} 14 ${x + w} 22 ${x + w} 32 V76 C${x + w} 80 ${x + w - 3} 83 ${x + w - 8} 83 H${x} Z`
      : `M${x} 14 H${x + w} V83 H${x} Z`;

  return (
    <svg className={className} viewBox="0 0 520 98" width="520" height="98" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={id("silver")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fdfdfb" />
          <stop offset="0.38" stopColor="#eceee9" />
          <stop offset="0.72" stopColor="#c3c8c0" />
          <stop offset="1" stopColor="#8f978d" />
        </linearGradient>
        <linearGradient id={id("cap")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4a6b5a" />
          <stop offset="0.45" stopColor="#2c4439" />
          <stop offset="1" stopColor="#14201d" />
        </linearGradient>
        <linearGradient id={id("capShine")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="0.55" stopColor="#ffffff" stopOpacity="0.22" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={id("glass")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3b5a50" />
          <stop offset="0.5" stopColor="#1b2b27" />
          <stop offset="1" stopColor="#0c1412" />
        </linearGradient>
        <linearGradient id={id("glassShine")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={id("gold")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f2d58c" />
          <stop offset="0.5" stopColor="#d9a83f" />
          <stop offset="1" stopColor="#a87b22" />
        </linearGradient>
        <linearGradient id={id("skirt")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7c837a" />
          <stop offset="1" stopColor="#3f4540" />
        </linearGradient>
        <radialGradient id={id("lamp")} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fffbe8" />
          <stop offset="0.35" stopColor="#ffe9a8" stopOpacity="0.9" />
          <stop offset="1" stopColor="#ffe9a8" stopOpacity="0" />
        </radialGradient>
        <filter id={id("blur")} x="-10%" y="-200%" width="120%" height="500%">
          <feGaussianBlur stdDeviation="2.5" />
        </filter>
        <clipPath id={id("skirtBand")}>
          <rect x="0" y="74" width="520" height="10" />
        </clipPath>
        <clipPath id={id("locoClip")}>
          <path d={loco} />
        </clipPath>
      </defs>

      {/* צל רך על המסילה */}
      <ellipse cx="262" cy="94" rx="262" ry="3" fill="#0f1a17" opacity="0.28" filter={url("blur")} />

      {/* בוגים וגלגלים, רובם מוסתרים מאחורי החצאית */}
      {[42, 160, 236, 330, 394, 488].map((cx) => (
        <g key={cx}>
          <rect x={cx - 22} y="78" width="44" height="9" rx="3" fill="#2a302c" />
          {[cx - 12, cx + 12].map((wx) => (
            <g key={wx}>
              <circle cx={wx} cy="87" r="6.5" fill="#262b28" />
              <circle cx={wx} cy="87" r="3.4" fill="#8d948b" />
              <circle cx={wx} cy="87" r="1.3" fill="#262b28" />
            </g>
          ))}
        </g>
      ))}

      {/* מפוחי חיבור בין הקרונות */}
      <rect x="199" y="22" width="9" height="52" rx="2" fill="#3a413c" />
      <rect x="357" y="22" width="9" height="52" rx="2" fill="#3a413c" />

      {/* קרונות */}
      {CARS.map((car, index) => {
        const rear = index === CARS.length - 1;
        const d = carPath(car.x, car.w, rear);
        const winEnd = car.x + car.w - (rear ? 18 : 10);
        return (
          <g key={car.x}>
            <path d={d} fill={url("silver")} />
            <path d={d} fill={url("skirt")} clipPath={url("skirtBand")} />
            {/* רצועת חלונות כהה עם עמודים */}
            <rect x={car.x + 8} y="25" width={winEnd - car.x - 8} height="21" rx="4" fill={url("glass")} />
            {Array.from({ length: 5 }, (_, i) => car.x + 8 + ((winEnd - car.x - 8) / 5) * (i + 1)).map((px) =>
              px < winEnd - 2 ? <rect key={px} x={px - 1.2} y="25" width="2.4" height="21" fill="#9aa298" opacity="0.55" /> : null,
            )}
            <path d={`M${car.x + 10} 26 H${car.x + 60} L${car.x + 44} 45 H${car.x + 10} Z`} fill={url("glassShine")} opacity="0.5" />
            {/* דלת */}
            <rect x={car.door - 12} y="20" width="24" height="54" rx="3" fill={url("silver")} />
            <rect x={car.door - 11} y="20" width="22" height="54" rx="3" fill="none" stroke="#8b9289" strokeWidth="1.2" />
            <rect x={car.door - 8} y="25" width="16" height="22" rx="2.5" fill={url("glass")} />
            <line x1={car.door} y1="20" x2={car.door} y2="74" stroke="#8b9289" strokeWidth="1" />
            {/* פס זהב */}
            <rect x={car.x} y="58" width={car.w - (rear ? 3 : 0)} height="4" fill={url("gold")} />
            {/* קו אור בגג */}
            <rect x={car.x + 2} y="15.5" width={car.w - (rear ? 20 : 4)} height="1.6" rx="0.8" fill="#ffffff" opacity="0.9" />
          </g>
        );
      })}

      {/* פנטוגרף על הקרון הראשון */}
      <g stroke="#4a524c" strokeWidth="1.6" fill="none" strokeLinecap="round">
        <rect x="262" y="10" width="40" height="4" rx="1.5" fill="#5d665f" stroke="none" />
        <path d="M270 10 L284 2 L298 10" />
        <path d="M276 2 H292" strokeWidth="2" />
      </g>

      {/* קטר */}
      <g clipPath={url("locoClip")}>
        <path d={loco} fill={url("silver")} />
        {/* כיפת החרטום בירוק */}
        <path d="M0 0 H184 C162 28 140 60 116 98 H0 Z" fill={url("cap")} />
        <path d="M0 0 H184 C162 28 140 60 116 98 H0 Z" fill={url("capShine")} />
        <rect x="0" y="74" width="200" height="10" fill={url("skirt")} />
        <rect x="0" y="58" width="200" height="4" fill={url("gold")} />
        {/* חלונות צד בקטר */}
        <rect x="150" y="25" width="42" height="21" rx="4" fill={url("glass")} />
        <path d="M152 26 H178 L168 45 H152 Z" fill={url("glassShine")} opacity="0.5" />
      </g>
      {/* שמשה קדמית */}
      <path d="M104 19 H94 C68 20 47 30 32 43 C29 46 31 48 35 48 H92 C99 48 104 44 106 38 Z" fill={url("glass")} />
      <path d="M96 21 C74 22 56 30 43 41 L58 41 C68 32 82 25 100 22 Z" fill={url("glassShine")} opacity="0.75" />
      {/* קו מתאר עדין לחרטום וקו אור עליון */}
      <path d="M200 15.5 H96 C70 15.5 46 25 28 41" fill="none" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="1.4" />
      {/* פנס קדמי */}
      <ellipse cx="11" cy="66" rx="5" ry="2.6" fill="#fffbe8" />
      <ellipse className="lp-train__beam" cx="6" cy="66" rx="16" ry="9" fill={url("lamp")} />
    </svg>
  );
}
