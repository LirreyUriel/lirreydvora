import { useEffect, useState } from "react";
import { PrimaryCta } from "@/components/site/PrimaryCta";

// הכפתור הראשי, דביק בתחתית המסך (רק במובייל, לפי ה-CSS): מופיע אחרי שגוללים מההירו ונעלם כשמגיעים להצעה.
export function StickyCta() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("top");
    // נעלם כשמגיעים לסקשן ההצעה, שיש בו כפתור משלו.
    const final = document.getElementById("price");
    if (!hero || !final) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const pastHero = hero.getBoundingClientRect().bottom <= 0;
      const atFinal = final.getBoundingClientRect().top <= window.innerHeight;
      setVisible(pastHero && !atFinal);
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <div className={`lp-sticky${visible ? " is-visible" : ""}`} inert={!visible}>
      <PrimaryCta source="landing_sticky" />
    </div>
  );
}
