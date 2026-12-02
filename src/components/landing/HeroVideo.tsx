import { useEffect, useRef, useState } from "react";
import { track } from "@/analytics";

// סרטון ה-VSL בהירו, מעל הכפתור: מסגרת 16:9 שמתחילה לנגן אוטומטית בלי קול
// (דפדפנים מאפשרים הפעלה אוטומטית רק בהשתקה). לחיצה על "הפעלת קול" מחזירה להתחלה עם קול ופקדים.
// מי שביקש להפחית תנועה לא מקבל הפעלה אוטומטית, ורואה את כפתור ה-Play.
export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [mode, setMode] = useState<"idle" | "muted" | "sound">("idle");

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    video.muted = true;
    video
      .play()
      .then(() => {
        setMode("muted");
        track("vsl_autoplay", { source: "landing_hero" });
      })
      .catch(() => setMode("idle"));
  }, []);

  const playWithSound = () => {
    const video = ref.current;
    if (!video) return;
    video.muted = false;
    video.currentTime = 0;
    setMode("sound");
    track("vsl_play", { source: "landing_hero" });
    void video.play();
  };

  return (
    <div className="lp-vsl">
      <video
        ref={ref}
        className="lp-vsl__video"
        src="/videos/vsl-v5.mp4"
        poster="/images/vsl-cover-3.jpg"
        preload="metadata"
        muted
        playsInline
        loop={mode === "muted"}
        controls={mode === "sound"}
        width={1280}
        height={720}
        onEnded={() => track("vsl_complete", { source: "landing_hero" })}
      />
      {mode === "idle" ? (
        <button type="button" className="lp-vsl__play" onClick={playWithSound} aria-label="הפעלת הסרטון">
          <span className="lp-vsl__play-circle" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="30" height="30" focusable="false">
              <path d="M8 5.5v13l10.5-6.5z" fill="currentColor" />
            </svg>
          </span>
        </button>
      ) : null}
      {mode === "muted" ? (
        <button type="button" className="lp-vsl__unmute" onClick={playWithSound}>
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false">
            <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" />
            <path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <span>לחצו להפעלת קול</span>
        </button>
      ) : null}
    </div>
  );
}
