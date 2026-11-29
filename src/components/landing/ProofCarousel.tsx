import { useEffect, useRef, useState } from "react";
import { landingProof } from "@/content/landing";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const AUTOPLAY_MS = 4500;
const shots = landingProof.screenshots;
// שלושה עותקים של הרשימה: גוללים תמיד בעותק האמצעי, וכשמתקרבים לקצה קופצים בשקט לנקודה המקבילה בו.
// כך הקרוסלה לא נגמרת לאף כיוון.
const COPIES = [0, 1, 2];

// קרוסלת צילומי מסך (גוגל ווואטסאפ לסירוגין) שזזה לצדדים בלי סוף.
// חצים, גלילה ביד, וזזה לבד כל כמה שניות. עוצרת בריחוף, בפוקוס, ואצל מי שביקשו פחות תנועה.
export function ProofCarousel() {
  const trackRef = useRef<HTMLUListElement>(null);
  const reduced = usePrefersReducedMotion();
  const [paused, setPaused] = useState(false);

  // רוחב עותק אחד של הרשימה. ב-RTL scrollLeft שלילי, אז עובדים עם המרחק החיובי מתחילת הרשימה.
  const copyWidth = () => {
    const track = trackRef.current;
    return track ? track.scrollWidth / COPIES.length : 0;
  };
  const getPos = () => Math.abs(trackRef.current?.scrollLeft ?? 0);
  const setPos = (pos: number) => {
    const track = trackRef.current;
    if (!track) return;
    const rtl = getComputedStyle(track).direction === "rtl";
    track.scrollTo({ left: rtl ? -pos : pos, behavior: "auto" });
  };

  // מחזיר את הגלילה לעותק האמצעי אם היא יצאה ממנו.
  const recenter = () => {
    const width = copyWidth();
    if (!width) return;
    const pos = getPos();
    if (pos < width * 0.5) setPos(pos + width);
    else if (pos >= width * 1.5) setPos(pos - width);
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    // מתחילים בעותק האמצעי.
    setPos(copyWidth());
    let timer = 0;
    const onScroll = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(recenter, 160);
    };
    const onResize = () => recenter();
    track.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.clearTimeout(timer);
      track.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  // גלילה בצעד של כרטיס אחד.
  const step = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector<HTMLElement>("li");
    const gap = parseFloat(getComputedStyle(track).columnGap || "0");
    const amount = (card?.offsetWidth ?? track.clientWidth) + gap;
    const rtl = getComputedStyle(track).direction === "rtl";
    track.scrollBy({ left: (rtl ? -1 : 1) * direction * amount, behavior: reduced ? "auto" : "smooth" });
  };

  useEffect(() => {
    if (reduced || paused) return;
    const timer = window.setInterval(() => {
      if (document.visibilityState === "visible") step(1);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [reduced, paused]);

  return (
    <div
      className="lp-carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label={landingProof.carouselLabel}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
    >
      <ul ref={trackRef} className="lp-carousel__track" tabIndex={0}>
        {COPIES.map((copy) =>
          shots.map((shot, index) => {
            // רק העותק האמצעי גלוי לקוראי מסך; האחרים הם העתקים לגלילה בלי סוף.
            const clone = copy !== 1;
            return (
              <li
                key={`${copy}-${shot.src}`}
                className="lp-carousel__slide"
                aria-roledescription={clone ? undefined : "slide"}
                aria-label={clone ? undefined : `${index + 1} / ${shots.length}`}
                aria-hidden={clone ? true : undefined}
              >
                <img
                  src={shot.src}
                  alt={clone ? "" : shot.alt}
                  width={shot.width}
                  height={shot.height}
                  loading="lazy"
                  decoding="async"
                />
              </li>
            );
          }),
        )}
      </ul>
      <div className="lp-carousel__controls">
        <button type="button" className="lp-carousel__btn" onClick={() => step(-1)} aria-label={landingProof.prev}>
          <span aria-hidden="true">→</span>
        </button>
        <button type="button" className="lp-carousel__btn" onClick={() => step(1)} aria-label={landingProof.next}>
          <span aria-hidden="true">←</span>
        </button>
      </div>
    </div>
  );
}
