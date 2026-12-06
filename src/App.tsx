import { ConsentBanner } from "@/components/ConsentBanner";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { GlassBackdrop } from "@/components/GlassBackdrop";
import { ScrollProgress } from "@/components/ScrollProgress";
import { ArticlesPage } from "@/pages/ArticlesPage";
import { ArticlePage } from "@/pages/ArticlePage";
import { LandingApp } from "@/LandingApp";
import { resolveRoute, routeMeta, type Route } from "@/routes";
import { usePageSetup } from "@/usePageSetup";
import { ARTICLES_PATH } from "@/config";
import { useEffect } from "react";
import "@/styles/landing.css";
import "@/styles/funnel.css";

// דף ההצלחות (/articles/ וכל מאמר), עם ההדר והפוטר של העמוד הראשי. ב-build הוא מרנדר מראש את כולם (entry-server.tsx); בדפדפן הוא נטען רק בדפים שאינם דף הנחיתה (main.tsx).
export default function App({ path }: { path: string }) {
  const route = resolveRoute(path);
  if (route.kind === "landing") return <LandingApp />;
  return <Site route={route} path={path} />;
}

function Site({ route, path }: { route: Exclude<Route, { kind: "landing" }>; path: string }) {
  usePageSetup(
    route.kind === "article"
      ? { page_type: "article", article_slug: route.article.slug, article_title: route.article.title }
      : { page_type: "projects" },
  );

  // ב-build הכותרת כבר נכתבת לכל דף; כאן זה בשביל סביבת הפיתוח.
  useEffect(() => {
    const meta = routeMeta(resolveRoute(path));
    if (meta) document.title = meta.title;
  }, [path]);

  return (
    <div className="glass-page gold-cta">
      <GlassBackdrop />
      <ScrollProgress />
      <a className="skip-link" href="#main">
        דילוג לתוכן
      </a>
      <SiteHeader current={ARTICLES_PATH} />
      <main id="main">
        {route.kind === "articles" ? (
          <ArticlesPage />
        ) : (
          <ArticlePage article={route.article} />
        )}
      </main>
      <SiteFooter />
      <ConsentBanner />
    </div>
  );
}
