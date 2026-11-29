import { Fragment } from "react";

// מציג טקסט עם **מודגש** ו-==הדגשה בזהב==, כפי שהם מסומנים ב-src/content/landing.ts.
export function Rich({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|==[^=]+==)/g).filter(Boolean);
  return (
    <>
      {parts.map((part, index) => {
        if (part.startsWith("**")) return <strong key={index}>{part.slice(2, -2)}</strong>;
        if (part.startsWith("==")) return <mark key={index} className="lp-accent">{part.slice(2, -2)}</mark>;
        return <Fragment key={index}>{part}</Fragment>;
      })}
    </>
  );
}
