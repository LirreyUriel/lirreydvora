import { CALCULATOR_PATHS } from "@/landingPath";
import { calculatorPage } from "@/content/calculator";

// title ו-meta לעמודי המחשבון, בשביל scripts/prerender.mjs. עמוד התודה והפרטיות לא נכנסים לאינדקס.
export function calculatorMeta() {
  const [calculator, thanks, privacy] = CALCULATOR_PATHS;
  return [
    {
      path: calculator,
      title: `${calculatorPage.title} | לירי דבורה`,
      description: `${calculatorPage.subtitle} מחשבון שמעריך כמה שווים המתעניינים שלא קיבלו מענה בזמן או מעקב.`,
      image: "/og-masila.png",
      type: "website",
      noindex: false,
    },
    {
      path: thanks,
      title: "תודה | לירי דבורה",
      description: "הקובץ בדרך למייל.",
      image: "/og-masila.png",
      type: "website",
      noindex: true,
    },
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
