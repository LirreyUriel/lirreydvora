import { Logo } from "@/components/Logo";
import { SocialLinks } from "@/components/SocialLinks";
import { openConsentSettings } from "@/components/ConsentBanner";
import { privacy } from "@/content/site";
import { SIGNATURE, siteFooterLinks } from "@/content/funnel";

// הפוטר של העמוד הראשי ושל העמודים החדשים: חתימה, רשתות, קישורים למדריך ולמאסטרקלאס, ומדידה ופרטיות.
export function SiteFooter() {
  return (
    <footer className="site-footer lp-footer" id="footer">
      <div className="container site-footer__brand">
        <Logo href="/" inverted compact />
        <p>{SIGNATURE}</p>
        <SocialLinks />
        <div className="lp-footer__meta">
          {siteFooterLinks.map((link) => (
            <a key={link.href} className="lp-footer__projects" href={link.href}>
              {link.label}
            </a>
          ))}
          <details className="site-footer__privacy">
            <summary>{privacy.summary}</summary>
            <p>{privacy.note}</p>
            <button type="button" className="site-footer__consent" onClick={openConsentSettings}>
              {privacy.settings}
            </button>
          </details>
        </div>
      </div>
    </footer>
  );
}
