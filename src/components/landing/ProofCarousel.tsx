import { useEffect, useRef, useState } from "react";
import { landingProof } from "@/content/landing";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

const AUTOPLAY_MS = 4500;

// קרוסלת צילומי מסך (גוגל ווואטסאפ לסירוגין) שזזה לצדדים.
// גלילה אופקית עם snap, חצים, וזזה לבד כל כמה שניות. עוצרת בריחוף, בפוקוס, ואצל מי שביקשו פחות תנועה.
export function ProofCarousel() {
  const trackRef = useRef<HTMLUListElement>(null);
  const reduced = usePrefersReducedMotion();
  const [paused, setPaused] = useState(false);

  // גלילה בצעד של כרטיס אחד. ב-RTL הגלילה היא לכיוון שמאל (scrollLeft שלילי).
  const step = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector<HTMLElement>("li");
    const gap = parseFloat(getComputedStyle(track).columnGap || "0");
    const amount = (card?.offsetWidth ?? track.clientWidth) + gap;
    const maxScroll = track.scrollWidth - track.clientWidth;
    const atEnd = Math.abs(track.scrollLeft) >= maxScroll - 4;
    if (direction === 1 && atEnd) {
      track.scrollTo({ left: 0, behavior: reduced ? "auto" : "smooth" });
      return;
    }
    track.scrollBy({ left: -direction * amount, behavior: reduced ? "auto" : "smooth" });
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
        {landingProof.screenshots.map((shot, index) => (
          <li
            key={shot.src}
            className="lp-carousel__slide"
            aria-roledescription="slide"
            aria-label={`${index + 1} / ${landingProof.screenshots.length}`}
          >
            <img src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} loading="lazy" decoding="async" />
          </li>
        ))}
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
