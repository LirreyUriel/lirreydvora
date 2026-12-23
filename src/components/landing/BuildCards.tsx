import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { landingBuild } from "@/content/landing";
import { RAIL_SCENES } from "@/components/landing/RailScenes";

const cards = landingBuild.cards;
const COUNT = cards.length;

// בדפדפן מוצגים שלושה עותקים של הכרטיסים, והתצוגה נשארת תמיד סביב העותק האמצעי. כך הגלילה לא נגמרת.
const COPIES = [0, 1, 2];
const MIDDLE = 1;
// כמה זמן אחרי שהגלילה נעצרה מחזירים לעותק האמצעי.
const SETTLE_MS = 140;

const useBrowserLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

// "מה תקבלו?": כרטיס לכל תחנה, בגלילה אינסופית לצדדים. בכל כרטיס המחשה, כותרת ומשפט.
// בנייד מחליקים עם האצבע; במחשב יש גם חצים.
export function BuildCards() {
  const listRef = useRef<HTMLUListElement>(null);
  const settle = useRef<number | undefined>(undefined);
  // ה-HTML המוכן מראש כולל עותק אחד. העותקים הנוספים נוצרים רק בדפדפן.
  const [looped, setLooped] = useState(false);
  // כרטיסים שההמחשה שלהם כבר הוצגה. משותף לכל העותקים, כדי שהמעבר ביניהם לא ייראה.
  const [seen, setSeen] = useState<ReadonlySet<number>>(new Set());

  // המרחק בין כרטיס לאותו כרטיס בעותק הבא.
  const loopWidth = useCallback(() => {
    const items = listRef.current?.children;
    if (!items || items.length <= COUNT) return 0;
    return Math.abs(items[COUNT].getBoundingClientRect().left - items[0].getBoundingClientRect().left);
  }, []);

  // בעברית scrollLeft שלילי, לכן מודדים את המרחק מההתחלה בערך מוחלט.
  const recenter = useCallback(() => {
    const list = listRef.current;
    const width = loopWidth();
    if (!list || !width) return;
    const position = Math.abs(list.scrollLeft);
    const target = (position % width) + width * MIDDLE;
    if (Math.abs(target - position) > 1) list.scrollTo({ left: -target, behavior: "instant" });
  }, [loopWidth]);

  useEffect(() => setLooped(true), []);

  useBrowserLayoutEffect(() => {
    const list = listRef.current;
    if (!looped || !list) return;
    list.scrollTo({ left: -loopWidth() * MIDDLE, behavior: "instant" });
  }, [looped, loopWidth]);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (!visible.length) return;
        visible.forEach((entry) => observer.unobserve(entry.target));
        setSeen((prev) => new Set([...prev, ...visible.map((entry) => Number((entry.target as HTMLElement).dataset.card))]));
      },
      { threshold: 0.25 },
    );
    Array.from(list.children).forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [looped]);

  useEffect(() => () => window.clearTimeout(settle.current), []);

  const onScroll = () => {
    window.clearTimeout(settle.current);
    settle.current = window.setTimeout(recenter, SETTLE_MS);
  };

  const move = (direction: 1 | -1) => {
    const list = listRef.current;
    const width = loopWidth();
    if (!list || !width) return;
    // בלחיצות מהירות הגלילה לא מספיקה להיעצר, לכן בודקים כאן אם צריך לחזור לעותק האמצעי.
    const step = width / COUNT;
    const position = Math.abs(list.scrollLeft);
    if (position < step * 2 || position > width * 2) recenter();
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // הכיוון קדימה הוא שמאלה.
    list.scrollBy({ left: -direction * step, behavior: calm ? "instant" : "smooth" });
  };

  return (
    <>
      <ul className="lp-cards7" ref={listRef} onScroll={onScroll} aria-label={landingBuild.carouselLabel} tabIndex={0}>
        {(looped ? COPIES : [MIDDLE]).map((copy) =>
          cards.map((card, index) => {
            const Scene = RAIL_SCENES[index];
            return (
              <li
                key={`${copy}-${card.title}`}
                className="lp-cards7__card"
                data-card={index}
                aria-hidden={copy === MIDDLE ? undefined : true}
              >
                <div className={`lp-cards7__screen${seen.has(index) ? " is-on" : ""}`} aria-hidden="true">
                  <Scene />
                </div>
                <div className="lp-cards7__copy">
                  <h3>{card.title}</h3>
                  <p>{card.text}</p>
                </div>
              </li>
            );
          }),
        )}
      </ul>
      <div className="lp-cards7__nav">
        <button type="button" onClick={() => move(-1)} aria-label={landingBuild.prev}>
          <span aria-hidden="true">→</span>
        </button>
        <button type="button" onClick={() => move(1)} aria-label={landingBuild.next}>
          <span aria-hidden="true">←</span>
        </button>
      </div>
      <p className="lp-cards7__note">{landingBuild.note}</p>
    </>
  );
}
