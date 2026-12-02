import { useEffect } from "react";

// אנימציות כניסה בגלילה לדף המסילה: כל אלמנט מהרשימה עולה ונחשף כשהוא נכנס למסך,
// ואחים באותה רשימה נכנסים בזה אחר זה. רק אלמנטים שעדיין מתחת למסך מוסתרים מראש,
// כך שמה שנראה בטעינה לא מהבהב, ובלי JavaScript (prerender) הכל גלוי.
const SELECTOR = [
  ".lp-hero__title",
  ".lp-hero__subtitle",
  ".lp-problem__title",
  ".lp-lead",
  ".lp-pain-box",
  ".lp-problem__closing",
  ".lp-track__vitem",
  ".lp-section-cta",
  ".lp-guide-link",
  ".lp-fit__subtitle",
  ".lp-rows li",
  ".lp-included__list li",
  ".lp-included__price",
  ".lp-personal__text",
  ".lp-join",
  ".lp-wa-ask",
  ".lp-wall__item",
  ".faq__glass-stage",
].join(",");

export function useScrollAnimations() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -6% 0px" },
    );

    const nodes = Array.from(document.querySelectorAll<HTMLElement>(`.lp main :is(${SELECTOR})`));
    nodes.forEach((node) => {
      if (node.getBoundingClientRect().top < window.innerHeight) return;
      const siblings = node.parentElement ? Array.from(node.parentElement.children) : [];
      const index = Math.min(siblings.indexOf(node), 6);
      node.style.setProperty("--lp-anim-delay", `${Math.max(index, 0) * 90}ms`);
      node.classList.add("lp-anim");
      observer.observe(node);
    });

    return () => observer.disconnect();
  }, []);
}
