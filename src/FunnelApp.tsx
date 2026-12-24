import { useEffect } from "react";
import { ConsentBanner } from "@/components/ConsentBanner";
import { GlassBackdrop } from "@/components/GlassBackdrop";
import { ScrollProgress } from "@/components/ScrollProgress";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { GuidePage } from "@/pages/funnel/GuidePage";
import { GuideThanksPage } from "@/pages/funnel/GuideThanksPage";
import { IntroPage } from "@/pages/funnel/IntroPage";
import { MasterclassPage } from "@/pages/funnel/MasterclassPage";
import { QuestionsPage } from "@/pages/funnel/QuestionsPage";
import { ThanksPage } from "@/pages/funnel/ThanksPage";
import { GUIDE_PATH, GUIDE_THANKS_PATH, INTRO_PATH, MASTERCLASS_PATH, QUESTIONS_PATH, THANKS_PATH } from "@/config";
import { funnelMeta } from "@/content/funnel";
import { captureUtm } from "@/calculator/session";
import { trackFunnelView } from "@/funnel/tracking";
import { usePageSetup } from "@/usePageSetup";
import "@/styles/landing.css";
import "@/styles/funnel.css";

const pages = {
  [GUIDE_PATH]: { page: "guide", Component: GuidePage },
  [GUIDE_THANKS_PATH]: { page: "guide_thanks", Component: GuideThanksPage },
  [INTRO_PATH]: { page: "intro", Component: IntroPage },
  [MASTERCLASS_PATH]: { page: "masterclass", Component: MasterclassPage },
  [QUESTIONS_PATH]: { page: "questions", Component: QuestionsPage },
  [THANKS_PATH]: { page: "thanks", Component: ThanksPage },
} as const;

// עמודי השארת הפרטים: בלי תפריט, בלי כפתור ובלי קישורים החוצה.
const MINIMAL: string[] = [INTRO_PATH, QUESTIONS_PATH, THANKS_PATH];

export type FunnelPath = keyof typeof pages;

// המדריך, עמוד התודה שלו, המאסטרקלאס ובדיקת ההתאמה: עם ההדר והפוטר של העמוד הראשי.
// קובץ נפרד (main.tsx), כדי שהקוד שלהם ייטען רק בעמודים האלה.
export function FunnelApp({ path }: { path: FunnelPath }) {
  const { page, Component } = pages[path];
  const minimal = MINIMAL.includes(path);
  usePageSetup({ page_type: page });

  useEffect(() => {
    captureUtm();
    trackFunnelView(page);
    // הכותרת כבר נכתבת ב-build; כאן זה בשביל סביבת הפיתוח.
    const meta = funnelMeta().find((item) => item.path === path);
    if (meta) document.title = meta.title;
  }, [page, path]);

  return (
    <div className="lp fn-shell glass-page">
      <GlassBackdrop />
      <ScrollProgress />
      <a className="skip-link" href="#main">
        דילוג לתוכן
      </a>
      <SiteHeader current={path === MASTERCLASS_PATH || path === GUIDE_PATH ? path : undefined} minimal={minimal} cta={!minimal} />
      <Component />
      <SiteFooter minimal={minimal} />
      <ConsentBanner />
    </div>
  );
}
