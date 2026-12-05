import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "@/App";
import { LandingApp } from "@/LandingApp";
import { CalculatorApp } from "@/CalculatorApp";
import { FunnelApp } from "@/FunnelApp";
import { calculatorPath, funnelPath, isLandingPath } from "@/landingPath";

// בזמן build העמוד מרונדר ל-HTML סטטי, כדי שגוגל וזחלני AI שלא מריצים JavaScript יראו את כל התוכן.
export { llmsFull, prerenderPaths, resolveRoute, routeMeta, sitemap } from "@/routes";

// אותו עץ רכיבים שהדפדפן מחבר אליו ב-main.tsx, כדי שה-hydration (וגם המזהים של useId) יתאימו בדיוק.
export function render(path = "/") {
  const calcPath = calculatorPath(path);
  const funnel = funnelPath(path);
  const page = isLandingPath(path) ? (
    <LandingApp />
  ) : funnel ? (
    <FunnelApp path={funnel} />
  ) : calcPath ? (
    <CalculatorApp path={calcPath} />
  ) : (
    <App path={path} />
  );
  return renderToString(<StrictMode>{page}</StrictMode>);
}

export { calculatorMeta } from "@/content/calculatorMeta";
export { funnelMeta } from "@/content/funnel";
