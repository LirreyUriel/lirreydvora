import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ConsentBanner } from "@/components/ConsentBanner";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { GlassBackdrop } from "@/components/GlassBackdrop";
import { ScrollProgress } from "@/components/ScrollProgress";
import { ArticlesPage } from "@/pages/ArticlesPage";
import { ArticlePage } from "@/pages/ArticlePage";
import { LandingApp } from "@/LandingApp";
import { resolveRoute, routeMeta, type Route } from "@/routes";
import { usePageSetup } from "@/usePageSetup";
import { useEffect } from "react";

// עמודי הפרויקטים (/articles/ וכל מאמר). ב-build הוא מרנדר מראש את כולם (entry-server.tsx); בדפדפן הוא נטען רק בדפים שאינם דף הנחיתה (main.tsx).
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
    <div className="glass-page">
      <GlassBackdrop />
      <ScrollProgress />
      <a className="skip-link" href="#main">
        דילוג לתוכן
      </a>
      <Header solid active="articles" />
      <main id="main">
        {route.kind === "articles" ? (
          <ArticlesPage />
        ) : (
          <ArticlePage article={route.article} />
        )}
      </main>
      <Footer />
      <ConsentBanner />
      <FloatingWhatsApp />
    </div>
  );
}
