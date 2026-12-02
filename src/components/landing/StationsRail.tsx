import { useId, useRef, useState, type KeyboardEvent } from "react";
import { landingStations } from "@/content/landing";

const stations = landingStations.stations;

// בדסקטופ המסילה כטאבים: קו אחד עם 7 תחנות, ולוח אחד שמציג את התחנה שנבחרה.
// כך כל השיטה נכנסת בגובה של מסך אחד. מקלדת: חיצים, Home ו-End (לפי תבנית ה-tabs של WAI-ARIA).
export function StationsRail() {
  const baseId = useId();
  const [active, setActive] = useState(0);
  const tabsRef = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (index: number, focus = false) => {
    const next = (index + stations.length) % stations.length;
    setActive(next);
    if (focus) tabsRef.current[next]?.focus();
  };

  // ב-RTL חץ שמאלה מתקדם לתחנה הבאה.
  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const keys: Record<string, number> = {
      ArrowLeft: active + 1,
      ArrowRight: active - 1,
      Home: 0,
      End: stations.length - 1,
    };
    if (!(event.key in keys)) return;
    event.preventDefault();
    select(keys[event.key], true);
  };

  return (
    <>
      {/* מובייל: כל התחנות ברשימה אנכית עם קו מסילה בצד, וגוללים למטה. */}
      <ol className="lp-track__vlist" aria-label={landingStations.title}>
        {stations.map((item, index) => (
          <li key={item.name} className="lp-track__vitem">
            <span className="lp-track__num" aria-hidden="true">
              {index + 1}
            </span>
            <div className="lp-track__vbody">
              <h3 className="lp-track__name">{item.name}</h3>
              <p className="lp-track__text">{item.text}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="lp-track">
        <div className="lp-track__rail" role="tablist" aria-label={landingStations.title}>
          <span className="lp-track__line" aria-hidden="true">
            <span className="lp-track__progress" style={{ inlineSize: `${(active / (stations.length - 1)) * 100}%` }} />
          </span>
          {stations.map((item, index) => (
            <button
              key={item.name}
              ref={(node) => {
                tabsRef.current[index] = node;
              }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${index}`}
              aria-selected={index === active}
              aria-controls={`${baseId}-panel-${index}`}
              tabIndex={index === active ? 0 : -1}
              className={`lp-track__stop${index === active ? " is-active" : ""}${index < active ? " is-done" : ""}`}
              onClick={() => select(index)}
              onKeyDown={onKeyDown}
            >
              <span className="lp-track__num">{index + 1}</span>
              <span className="lp-track__label">{item.name}</span>
            </button>
          ))}
        </div>

        {stations.map((item, index) => (
          <div
            key={item.name}
            className="lp-track__panel"
            role="tabpanel"
            id={`${baseId}-panel-${index}`}
            aria-labelledby={`${baseId}-tab-${index}`}
            tabIndex={0}
            hidden={index !== active}
          >
            <p className="lp-track__kicker">
              {landingStations.stationLabel} {index + 1} / {stations.length}
            </p>
            <h3 className="lp-track__name">{item.name}</h3>
            <p className="lp-track__text">{item.text}</p>
            <div className="lp-track__nav">
              <button type="button" className="lp-carousel__btn" onClick={() => select(active - 1)} aria-label={landingStations.prev}>
                <span aria-hidden="true">→</span>
              </button>
              <button type="button" className="lp-carousel__btn" onClick={() => select(active + 1)} aria-label={landingStations.next}>
                <span aria-hidden="true">←</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
