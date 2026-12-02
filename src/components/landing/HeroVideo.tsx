import { useRef, useState } from "react";
import { track } from "@/analytics";

// סרטון ה-VSL בהירו, מעל הכפתור: מסגרת 16:9 עם תמונת שער וכפתור Play זהוב.
// הסרטון לא נטען עד הלחיצה (preload="none"), כדי לא להאט את טעינת הדף.
export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  const play = () => {
    setStarted(true);
    track("vsl_play", { source: "landing_hero" });
    void ref.current?.play();
  };

  return (
    <div className="lp-vsl">
      <video
        ref={ref}
        className="lp-vsl__video"
        src="/videos/vsl.mp4"
        poster="/images/vsl-cover-2.jpg"
        preload="none"
        playsInline
        controls={started}
        width={1280}
        height={720}
        onEnded={() => track("vsl_complete", { source: "landing_hero" })}
      />
      {started ? null : (
        <button type="button" className="lp-vsl__play" onClick={play} aria-label="הפעלת הסרטון">
          <span className="lp-vsl__play-circle" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="30" height="30" focusable="false">
              <path d="M8 5.5v13l10.5-6.5z" fill="currentColor" />
            </svg>
          </span>
        </button>
      )}
    </div>
  );
}
