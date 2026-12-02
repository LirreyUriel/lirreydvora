import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { BeforeAfterSection } from "@/components/BeforeAfterSection";
import { PresenceBand } from "@/components/PresenceBand";
import { About } from "@/components/About";
import { LeadForm } from "@/components/LeadForm";
import { Outcomes } from "@/components/Outcomes";
import { StorySection } from "@/components/StorySection";
import { HowItWorks } from "@/components/HowItWorks";
import { ProjectsTeaser } from "@/components/ProjectsTeaser";
import { FaqSection } from "@/components/Faq";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";
import { ConsentBanner } from "@/components/ConsentBanner";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { ScrollProgress } from "@/components/ScrollProgress";
import { ArticlesPage } from "@/pages/ArticlesPage";
import { ArticlePage } from "@/pages/ArticlePage";
import { LandingApp } from "@/LandingApp";
import { resolveRoute, routeMeta, type Route } from "@/routes";
import { usePageSetup } from "@/usePageSetup";
import { useEffect } from "react";

// כל הדפים. ב-build הוא מרנדר מראש את כולם (entry-server.tsx); בדפדפן הוא נטען רק בדפים שאינם דף הנחיתה (main.tsx).
export default function App({ path }: { path: string }) {
  const route = resolveRoute(path);
  if (route.kind === "landing") return <LandingApp />;
  return <Site route={route} path={path} />;
}

function Site({ route, path }: { route: Exclude<Route, { kind: "landing" }>; path: string }) {
  usePageSetup(
    route.kind === "article"
      ? { page_type: "article", article_slug: route.article.slug, article_title: route.article.title }
      : { page_type: route.kind === "articles" ? "projects" : "home" },
  );

  // ב-build הכותרת כבר נכתבת לכל דף; כאן זה בשביל סביבת הפיתוח.
  useEffect(() => {
    const meta = routeMeta(resolveRoute(path));
    if (meta) document.title = meta.title;
  }, [path]);

  return (
    <>
      <ScrollProgress />
      <a className="skip-link" href="#main">
        דילוג לתוכן
      </a>
      <Header solid={route.kind !== "home"} active={route.kind === "articles" || route.kind === "article" ? "articles" : undefined} />
      <main id="main">
        {route.kind === "home" ? (
          <>
            <Hero />
            <Outcomes />
            <StorySection />
            <HowItWorks />
            <ProjectsTeaser />
            <BeforeAfterSection />
            <PresenceBand />
            <About />
            <LeadForm />
            <FaqSection />
            <FinalCTA />
          </>
        ) : route.kind === "articles" ? (
          <ArticlesPage />
        ) : (
          <ArticlePage article={route.article} />
        )}
      </main>
      <Footer />
      <ConsentBanner />
      <FloatingWhatsApp />
    </>
  );
}
