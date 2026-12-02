import { landingProof } from "@/content/landing";

const shots = landingProof.screenshots;

// זווית והזזה קטנה לכל צילום, כדי שהקיר ייראה כמו צילומי מסך שפוזרו על שולחן.
const TILTS = [-3, 2.5, -1.5, 3, -2.5, 1.5, -2, 2.5, -1];
const SHIFTS = [0, 14, -8, 6, -12, 10, -4, 12, -6];

// קיר המלצות: צילומי המסך עצמם (גוגל ווואטסאפ לסירוגין), בלי מסגרת לבנה, מוטים ומפוזרים.
// בדסקטופ קולאז' בעמודות; במובייל רצועה שגוללים לצדדים, כדי שהדף לא יתארך.
// ריחוף או פוקוס מיישרים את הצילום ומקרבים אותו.
export function ProofWall() {
  return (
    <ul className="lp-wall" aria-label={landingProof.carouselLabel} tabIndex={0}>
      {shots.map((shot, index) => (
        <li
          key={shot.src}
          className="lp-wall__item"
          style={
            {
              "--tilt": `${TILTS[index % TILTS.length]}deg`,
              "--shift": `${SHIFTS[index % SHIFTS.length]}px`,
              "--ratio": shot.width / shot.height,
            } as React.CSSProperties
          }
        >
          <img src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} loading="lazy" decoding="async" />
        </li>
      ))}
    </ul>
  );
}
