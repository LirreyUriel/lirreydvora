import { Logo } from "@/components/Logo";
import { CtaButton } from "@/components/CtaButton";
import { cta } from "@/content/site";
import { articlesPage } from "@/content/articles";
import { RichText } from "@/components/Ltr";
import { useScrolled } from "@/hooks/useScrolled";

type Props = {
  // בדפים בלי תמונת hero הבר מוצג תמיד על רקע בהיר.
  solid?: boolean;
  active?: "articles";
};

export function Header({ solid = false, active }: Props) {
  const scrolled = useScrolled(16) || solid;

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="site-header__inner">
        {/* בעמודי הפרויקטים הלוגו מוביל לעמוד הראשי; בעמוד ה-Wellness הוא נשאר בראש העמוד. */}
        <Logo compact mobileLine href={active === "articles" ? "/" : undefined} />
        <nav className="site-nav" aria-label="ניווט ראשי">
          <a
            href={articlesPage.path}
            className="site-nav__link"
            aria-current={active === "articles" ? "page" : undefined}
          >
            {articlesPage.title}
          </a>
        </nav>
        <CtaButton source="header" variant={scrolled ? "header" : "on-dark"}>
          <RichText text={cta.talk} />
        </CtaButton>
      </div>
    </header>
  );
}
