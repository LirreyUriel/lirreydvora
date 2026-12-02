import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { landingStations } from "@/content/landing";
import { TrainIllustration } from "@/components/landing/TrainIllustration";

const stations = landingStations.stations;
const LAST = stations.length - 1;

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));

// הרכבת עוצרת רגע קצר בכל תחנה: בכל מקטע גלילה היא עומדת, נוסעת, ועוצרת בבאה.
const HOLD = 0.12;
function stopAndGo(progress: number) {
  const raw = clamp(progress) * LAST;
  const index = Math.min(Math.floor(raw), LAST - 1);
  const t = clamp((raw - index - HOLD) / (1 - 2 * HOLD));
  return index + t * t * (3 - 2 * t);
}

// הגלילה קובעת יעד, והרכבת גולשת אליו ברכות במקום לקפוץ עם כל סיבוב של גלגלת העכבר.
// קבוע הזמן במילישניות (לפי זמן ולא לפי פריימים, כך שזה מרגיש אותו דבר במסך 60Hz וב-120Hz).
const GLIDE_MS = 140;

// "איך עולים על המסילה": הבמה ננעצת למסך (sticky) והגלילה מסיעה את הרכבת לאורך המסילה,
// עם עצירה בכל תחנה. המשפט של התחנה צף מעל הרכבת בזמן שהיא עומדת בה.
export function StationsRail({ header }: { header?: ReactNode }) {
  const baseId = useId();
  const [active, setActive] = useState(0);
  const rideRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const ride = rideRef.current;
    const track = trackRef.current;
    if (!ride || !track) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let target = 0;
    let current = -1;
    let lastActive = -1;
    let lastTime = 0;

    const readTarget = () => {
      const rect = ride.getBoundingClientRect();
      const stage = ride.firstElementChild as HTMLElement;
      const travel = rect.height - stage.offsetHeight;
      target = travel > 0 ? clamp(-rect.top / travel) : 0;
    };

    const render = () => {
      const pos = stopAndGo(current);
      track.style.setProperty("--lp-pos", pos.toFixed(4));
      const nextActive = Math.round(pos);
      if (nextActive !== lastActive) {
        lastActive = nextActive;
        setActive(nextActive);
      }
    };

    const tick = (now: number) => {
      frame = 0;
      const dt = lastTime ? Math.min(now - lastTime, 100) : 16;
      lastTime = now;
      const diff = target - current;
      const moving = Math.abs(diff) > 0.0004 && !reduce;
      current = moving ? current + diff * (1 - Math.exp(-dt / GLIDE_MS)) : target;
      if (!moving) lastTime = 0;
      track.classList.toggle("is-moving", moving);
      render();
      if (moving) frame = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      readTarget();
      if (!frame) frame = requestAnimationFrame(tick);
    };

    readTarget();
    current = target;
    render();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  // לחיצה על תחנה גוללת את הדף לנקודה שבה הרכבת עומדת בה.
  const goTo = (index: number, focus = false) => {
    const ride = rideRef.current;
    const next = clamp(index, 0, LAST);
    if (focus) tabsRef.current[next]?.focus({ preventScroll: true });
    if (!ride) return;
    const stage = ride.firstElementChild as HTMLElement;
    const travel = ride.offsetHeight - stage.offsetHeight;
    const rideTop = ride.getBoundingClientRect().top + window.scrollY;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: rideTop + (next / LAST) * travel + 1, behavior: reduce ? "auto" : "smooth" });
  };

  // ב-RTL חץ שמאלה מתקדם לתחנה הבאה.
  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const keys: Record<string, number> = {
      ArrowLeft: active + 1,
      ArrowRight: active - 1,
      Home: 0,
      End: LAST,
    };
    if (!(event.key in keys)) return;
    event.preventDefault();
    goTo(keys[event.key], true);
  };

  return (
    <div className="lp-ride" ref={rideRef} style={{ ["--lp-stops" as string]: stations.length }}>
      <div className="lp-ride__stage">
        {header}

        <div className="lp-track" ref={trackRef}>
          {/* המשפט של כל תחנה צף מעל הרכבת כשהיא מגיעה אליה, ונמוג כשהיא ממשיכה */}
          <div className="lp-float">
            {stations.map((text, index) => (
              <p
                key={text}
                className="lp-float__item"
                style={{ ["--i" as string]: index }}
                aria-hidden={index !== active}
                aria-live={index === active ? "polite" : undefined}
              >
                {text}
              </p>
            ))}
          </div>

          <div className="lp-track__rail">
            <div className="lp-track__scene" aria-hidden="true">
              <span className="lp-track__rails" />
              <span className="lp-track__progress" />
              <span className="lp-track__rider">
                <TrainIllustration className="lp-train" />
              </span>
            </div>
            <div className="lp-track__stops" role="tablist" aria-label={landingStations.title}>
              {stations.map((text, index) => (
                <button
                  key={text}
                  ref={(node) => {
                    tabsRef.current[index] = node;
                  }}
                  type="button"
                  role="tab"
                  id={`${baseId}-tab-${index}`}
                  aria-selected={index === active}
                  aria-label={`${landingStations.stationLabel} ${index + 1}: ${text}`}
                  tabIndex={index === active ? 0 : -1}
                  className={`lp-track__stop${index === active ? " is-active" : ""}${index < active ? " is-done" : ""}`}
                  onClick={() => goTo(index)}
                  onKeyDown={onKeyDown}
                >
                  <span className="lp-track__num">{index + 1}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
