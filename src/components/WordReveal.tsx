import { Fragment, type CSSProperties } from "react";

type Props = {
  text: string;
  id?: string;
  className?: string;
};

export function WordReveal({ text, id, className }: Props) {
  const words = text.split(/\s+/).filter(Boolean);

  return (
    <h2 id={id} className={className ? `words ${className}` : "words"}>
      {/* רווח אמיתי בין המילים. כש-.words הוא flex (באתר ה-Wellness) הרווח לא מוצג והריווח בא מה-gap;
          בדף האבחון הכותרת זורמת כטקסט רגיל, כך שהרווח נראה ונכנס גם להעתקה. */}
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          {index > 0 ? " " : null}
          <span className="word" style={{ "--i": index } as CSSProperties}>
            {word}
          </span>
        </Fragment>
      ))}
    </h2>
  );
}
