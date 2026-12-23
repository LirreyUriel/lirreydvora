import { useEffect, useRef, useState, type ReactNode } from "react";
import { landingBuild } from "@/content/landing";
import { RAIL_SCENES } from "@/components/landing/RailScenes";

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
    <div ref={ref} className={`lp-cards7__screen${on ? " is-on" : ""}`} aria-hidden="true">
      {children}
    </div>
  );
}

// "מה אני בונה לכם": כרטיס לכל תחנה, בגלילה לצדדים כמו ההמלצות. בכל כרטיס המחשה, כותרת ומשפט.
// בנייד מחליקים עם האצבע; במחשב יש גם חצים.
export function BuildCards() {
  const listRef = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const updateEdge = () => {
    const list = listRef.current;
    if (!list) return;
    // בעברית scrollLeft שלילי, לכן מודדים את המרחק מההתחלה בערך מוחלט.
    const position = Math.abs(list.scrollLeft);
    const max = list.scrollWidth - list.clientWidth;
    const next = { start: position < 8, end: position > max - 8 };
    setEdge((prev) => (prev.start === next.start && prev.end === next.end ? prev : next));
  };

  const move = (direction: 1 | -1) => {
    const list = listRef.current;
    const card = list?.children[0] as HTMLElement | undefined;
    if (!list || !card) return;
    const gap = parseFloat(getComputedStyle(list).columnGap) || 0;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // הכיוון קדימה הוא שמאלה.
    list.scrollBy({ left: -direction * (card.offsetWidth + gap), behavior: calm ? "auto" : "smooth" });
  };

  return (
    <>
      <ul className="lp-cards7" ref={listRef} onScroll={updateEdge} aria-label={landingBuild.carouselLabel} tabIndex={0}>
        {landingBuild.cards.map((card, index) => {
          const Scene = RAIL_SCENES[index];
          return (
            <li key={card.title} className="lp-cards7__card">
              <Screen>
                <Scene />
              </Screen>
              <div className="lp-cards7__copy">
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </div>
            </li>
          );
        })}
      </ul>
      <div className="lp-cards7__nav">
        <button type="button" onClick={() => move(-1)} disabled={edge.start} aria-label={landingBuild.prev}>
          <span aria-hidden="true">→</span>
        </button>
        <button type="button" onClick={() => move(1)} disabled={edge.end} aria-label={landingBuild.next}>
          <span aria-hidden="true">←</span>
        </button>
      </div>
      <p className="lp-cards7__note">{landingBuild.note}</p>
    </>
  );
}
