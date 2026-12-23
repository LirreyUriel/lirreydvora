import { useEffect, useRef, useState, type ReactNode } from "react";
import { landingBuild } from "@/content/landing";
import { SceneFollow, ScenePay, SceneReply } from "@/components/landing/RailScenes";

// סדר ההמחשות תואם לסדר הכרטיסים ב-landingBuild.
const SCENES = [SceneReply, SceneFollow, ScenePay];

// מציג את ההמחשה (is-on) כשהכרטיס נכנס למסך, פעם אחת.
function Screen({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setOn(true);
        observer.disconnect();
      },
      { threshold: 0.25 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`lp-build3__screen${on ? " is-on" : ""}`} aria-hidden="true">
      {children}
    </div>
  );
}

// "מה אני בונה לכם": שלושה כרטיסים, בכל אחד המחשה של המערכת, כותרת ומשפט.
export function BuildCards() {
  return (
    <>
      <ul className="lp-build3">
        {landingBuild.cards.map((card, index) => {
          const Scene = SCENES[index];
          return (
            <li key={card.title} className="lp-build3__card">
              <Screen>
                <Scene />
              </Screen>
              <div className="lp-build3__copy">
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </div>
            </li>
          );
        })}
      </ul>
      <p className="lp-build3__note">{landingBuild.note}</p>
    </>
  );
}
