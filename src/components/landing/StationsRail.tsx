import { useEffect, useRef, useState, type CSSProperties } from "react";
import { landingStations } from "@/content/landing";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

// המסילה: 7 תחנות זו מתחת לזו, ממורכזות, עם קטע מסילה בין תחנה לתחנה.
// הקטעים נמתחים והתחנות נחשפות כשמגיעים אליהן בגלילה.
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
      { threshold: 0.05, rootMargin: "0px 0px -10% 0px" },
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
          <h3 className="lp-station__name">
            <span className="sr-only">{index + 1}. </span>
            {station.name}
          </h3>
          <p className="lp-station__text">{station.text}</p>
        </li>
      ))}
    </ol>
  );
}
