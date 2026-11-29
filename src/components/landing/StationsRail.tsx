import { useEffect, useRef, useState, type CSSProperties } from "react";
import { landingStations } from "@/content/landing";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

// המסילה: 7 תחנות על קו אחד. אופקית בדסקטופ ואנכית במובייל. הקו נמתח והתחנות נחשפות כשמגיעים אליה בגלילה.
export function StationsRail() {
  const ref = useRef<HTMLOListElement>(null);
  const reduced = usePrefersReducedMotion();
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || drawn) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setDrawn(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2, rootMargin: "0px 0px -10% 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [drawn]);

  return (
    <ol ref={ref} className={`lp-rail${drawn || reduced ? " is-drawn" : ""}`}>
      {landingStations.stations.map((station, index) => (
        <li key={station.name} className="lp-station" style={{ "--i": index } as CSSProperties}>
          <span className="lp-station__marker" aria-hidden="true">
            {index + 1}
          </span>
          <div className="lp-station__body">
            <h3 className="lp-station__name">
              <span className="sr-only">{index + 1}. </span>
              {station.name}
            </h3>
            <p className="lp-station__text">{station.text}</p>
            <span className="lp-station__label">{station.label}</span>
          </div>
        </li>
      ))}
    </ol>
  );
}
