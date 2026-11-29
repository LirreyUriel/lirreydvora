import { useEffect, useState } from "react";

type Item = { id: string; label: string };

// תפריט גלילה בצד המסך (רק במחשב, לפי ה-CSS): נקודה לכל שלב בדף, השלב הנוכחי מסומן,
// הקו מתמלא ככל שגוללים, ולחיצה על שלב קופצת אליו.
export function SideNav({ label, items }: { label: string; items: Item[] }) {
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.4;
      let current = 0;
      items.forEach((item, index) => {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= line) current = index;
      });
      setActive(current);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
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
  }, [items]);

  return (
    <nav className="lp-sidenav" aria-label={label}>
      <span className="lp-sidenav__track" aria-hidden="true">
        <span className="lp-sidenav__fill" style={{ transform: `scaleY(${progress})` }} />
      </span>
      <ol>
        {items.map((item, index) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className={`lp-sidenav__link${index === active ? " is-active" : ""}${index < active ? " is-done" : ""}`}
              aria-current={index === active ? "location" : undefined}
              onClick={(event) => {
                const el = document.getElementById(item.id);
                if (!el) return;
                event.preventDefault();
                el.scrollIntoView({ behavior: "smooth", block: "start" });
                history.replaceState(null, "", `#${item.id}`);
              }}
            >
              <span className="lp-sidenav__dot" aria-hidden="true" />
              <span className="lp-sidenav__label">{item.label}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
