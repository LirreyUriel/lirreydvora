import { CALCULATOR_PATHS } from "@/landingPath";

// title ו-meta של מדיניות הפרטיות, בשביל scripts/prerender.mjs. לא נכנסת לאינדקס.
export function calculatorMeta() {
  const [privacy] = CALCULATOR_PATHS;
  return [
    {
      path: privacy,
      title: "מדיניות פרטיות | לירי דבורה",
      description: "איזה מידע נאסף באתר lirrey.com, למה הוא משמש ואיך אפשר לבקש לעיין בו או למחוק אותו.",
      image: "/og-masila.png",
      type: "website",
      noindex: true,
    },
  ];
}
