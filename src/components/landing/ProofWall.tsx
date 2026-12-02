import { useEffect, useRef } from "react";
import { landingProof } from "@/content/landing";

const shots = landingProof.screenshots;

// זווית והזזה קטנה לכל צילום, כדי שהקיר ייראה כמו צילומי מסך שפוזרו על שולחן.
const TILTS = [-3, 2.5, -1.5, 3, -2.5, 1.5, -2, 2.5, -1];
const SHIFTS = [0, 14, -8, 6, -12, 10, -4, 12, -6];

// קיר המלצות: צילומי המסך עצמם (גוגל ווואטסאפ לסירוגין), בלי מסגרת לבנה, מוטים ומפוזרים.
// בדסקטופ קולאז' בעמודות; במובייל רצועה שגוללים לצדדים, כדי שהדף לא יתארך.
// ריחוף או פוקוס מיישרים את הצילום ומקרבים אותו.
export function ProofWall() {
  const wallRef = useRef<HTMLUListElement>(null);

  // במובייל הרצועה נפתחת כשהצילום המסומן (featured) במרכז, וצילום מכל צד מציץ מהקצוות.
  useEffect(() => {
    const wall = wallRef.current;
    const start = shots.findIndex((shot) => "featured" in shot && shot.featured);
    const item = wall?.children[start] as HTMLElement | undefined;
    if (!wall || !item || wall.scrollWidth <= wall.clientWidth) return;
    const wallBox = wall.getBoundingClientRect();
    const itemBox = item.getBoundingClientRect();
    wall.scrollLeft += itemBox.left + itemBox.width / 2 - (wallBox.left + wallBox.width / 2);
  }, []);

  return (
    <ul className="lp-wall" ref={wallRef} aria-label={landingProof.carouselLabel} tabIndex={0}>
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
