// החישוב של מחשבון המתעניינים (/calculator/). קוד טהור בלי React, כדי שאפשר יהיה לבדוק אותו (estimate.test.ts).

// אחוז הסגירה המשוער: כמה מהמתעניינים שנעצרו היו הופכים ללקוחות אילו קיבלו מענה ומעקב.
// מוצג בגלוי מתחת לתוצאה. אפשר לשנות כאן.
export const CLOSE_RATE = 0.2;

// הסף לשיחת היכרות: גם מספיק פניות וגם שווי לקוח מספיק.
export const THRESHOLD = { inquiries: 50, value: 3000 } as const;

export const RANGES = {
  inquiries: { min: 5, max: 300, step: 5, default: 60 },
  value: { min: 500, max: 20000, step: 500, default: 3000 },
  stuck: { min: 5, max: 60, step: 1, default: 20 },
} as const;

export type CalculatorInputs = { inquiries: number; value: number; stuck: number };

export function clamp(key: keyof typeof RANGES, value: number) {
  const { min, max } = RANGES[key];
  if (!Number.isFinite(value)) return RANGES[key].default;
  return Math.min(max, Math.max(min, Math.round(value)));
}

// פניות × אחוז שנעצר × אחוז סגירה × שווי לקוח.
// closeRate כשבר (0.2 = 20%). ברירת המחדל היא CLOSE_RATE; המבקר יכול לשנות אותו בדף.
export function estimate({ inquiries, value, stuck }: CalculatorInputs, closeRate = CLOSE_RATE) {
  const monthly = Math.round(inquiries * (stuck / 100) * closeRate * value);
  return { monthly, yearly: monthly * 12 };
}

export function qualifies({ inquiries, value }: Pick<CalculatorInputs, "inquiries" | "value">) {
  return inquiries >= THRESHOLD.inquiries && value >= THRESHOLD.value;
}
