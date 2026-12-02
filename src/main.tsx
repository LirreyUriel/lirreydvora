import { StrictMode, type ReactNode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "@fontsource-variable/rubik/wght.css";
import "@fontsource-variable/rubik/wght-italic.css";
import "@/styles/index.css";
import { LandingApp } from "@/LandingApp";
import { calculatorPath, isLandingPath } from "@/landingPath";
import { markScrollTimelineSupport } from "@/scrollEffects";

markScrollTimelineSupport();

const root = document.getElementById("root")!;
const path = window.location.pathname;

function mount(page: ReactNode) {
  const app = <StrictMode>{page}</StrictMode>;
  // ב-build ה-HTML כבר מרונדר מראש (scripts/prerender.mjs), אז רק מחברים אליו את React.
  if (root.hasChildNodes()) hydrateRoot(root, app);
  else createRoot(root).render(app);
}

// דף הנחיתה (רוב התנועה) מקבל רק את הקוד שלו. שאר הדפים טוענים את App המלא כקובץ נפרד.
const calcPath = calculatorPath(path);
if (isLandingPath(path)) mount(<LandingApp />);
else if (calcPath) import("@/CalculatorApp").then(({ CalculatorApp }) => mount(<CalculatorApp path={calcPath} />));
else import("@/App").then(({ default: App }) => mount(<App path={path} />));
