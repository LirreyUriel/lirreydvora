import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { landingStations } from "@/content/landing";
import { RAIL_SCENES } from "@/components/landing/RailScenes";

const stations = landingStations.stations;
const N = stations.length;
const pad = (n: number) => String(n).padStart(2, "0");
const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));

// "איך עולים על המסילה": הקטע ננעץ למסך (sticky), והגלילה בתוכו לא מזיזה את הדף אלא רק מחליפה תחנה.
// בצד אחד מפת המסילה עם התחנה הפעילה, ובצד השני חלון עם ההמחשה שלה. אחרי התחנה האחרונה הדף ממשיך כרגיל.
export function StationsRail({ header }: { header?: ReactNode }) {
  const [active, setActive] = useState(0);
  const rideRef = useRef<HTMLDivElement>(null);

  const measure = () => {
    const ride = rideRef.current;
    if (!ride) return null;
    const pin = ride.firstElementChild as HTMLElement;
    return { ride, travel: Math.max(1, ride.offsetHeight - pin.offsetHeight) };
  };

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const m = measure();
      if (!m) return;
      const progress = clamp(-m.ride.getBoundingClientRect().top / m.travel);
      setActive(Math.min(N - 1, Math.floor(progress * N)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  // לחיצה על תחנה גוללת לנקודה שבה היא פעילה (באמצע המקטע שלה).
  const goTo = (index: number) => {
    const m = measure();
    if (!m) return;
    const top = m.ride.getBoundingClientRect().top + window.scrollY + ((index + 0.5) / N) * m.travel;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
  };

  const current = stations[active];

  return (
    <div className="lp-tl">
      <div className="lp-tl__intro">
        {header}
        <p className="lp-lead lp-lead--muted">{landingStations.lead}</p>
      </div>

      <div className="lp-tl__ride" ref={rideRef} style={{ ["--n" as string]: N } as CSSProperties}>
        <div className="lp-tl__pin">
          <div className="lp-tl__grid">
            <div className="lp-tl__side">
              <ol
                className="lp-tl__map"
                aria-label={landingStations.title}
                style={{ ["--p" as string]: active / (N - 1) } as CSSProperties}
              >
                {stations.map((station, index) => {
                  const state = index === active ? " is-active" : index < active ? " is-done" : "";
                  return (
                    <li key={station.name} className={`lp-tl__stop${state}`}>
                      <button
                        type="button"
                        className="lp-tl__btn"
                        aria-current={index === active ? "step" : undefined}
                        onClick={() => goTo(index)}
                      >
                        <span className="lp-tl__dot" aria-hidden="true">
                          {index + 1}
                        </span>
                        <span className="lp-tl__name">
                          <span className="lp-tl__label">
                            {landingStations.stationLabel} {index + 1}:{" "}
                          </span>
                          {/* בתחנה הפעילה המשפט המלא מחליף את השם הקצר */}
                          {index === active ? (
                            <span className="lp-tl__long">{station.text}</span>
                          ) : (
                            <span className="lp-tl__short">{station.name}</span>
                          )}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>

              {/* במובייל: המשפט של התחנה הפעילה, מתחת לשורת הנקודות */}
              <div className="lp-tl__now" aria-hidden="true">
                <p key={active} className="lp-tl__now-text">
                  {current.text}
                </p>
              </div>
            </div>

            <div className="lp-tl__stage" aria-hidden="true">
              <div className="lp-tl__window">
                <div className="lp-tl__board">
                  <span className="lp-tl__board-label">{landingStations.stationLabel}</span>
                  <span className="lp-tl__board-num">
                    {stations.map((_, index) => (
                      <span key={index} className={index === active ? "is-on" : ""}>
                        {pad(index + 1)}
                      </span>
                    ))}
                  </span>
                  <span className="lp-tl__board-name">
                    {stations.map((station, index) => (
                      <span key={station.name} className={index === active ? "is-on" : ""}>
                        {station.name}
                      </span>
                    ))}
                  </span>
                </div>

                <div className="lp-tl__screens">
                  {RAIL_SCENES.map((Scene, index) => (
                    <div
                      key={index}
                      className={`lp-tl__screen${index === active ? " is-on" : ""}${index < active ? " is-past" : ""}`}
                    >
                      <Scene />
                    </div>
                  ))}
                </div>

                <div className="lp-tl__meter">
                  {stations.map((station, index) => (
                    <span key={station.name} className={index <= active ? "is-on" : ""} />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* רמז עדין שיש עוד תחנות למטה. נעלם בתחנה האחרונה */}
          <span className={`lp-tl__hint${active === N - 1 ? " is-done" : ""}`} aria-hidden="true">
            <span className="lp-tl__hint-line" />
            <span className="lp-tl__hint-dot" />
          </span>
        </div>
      </div>
    </div>
  );
}
