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
      {/* רווח אמיתי בין המילים, כדי שקוראי מסך והעתקה יקבלו טקסט תקין. ב-flex הוא לא מוצג, והריווח נשאר מה-gap. */}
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
