import { Logo } from "@/components/Logo";
import { SocialLinks } from "@/components/SocialLinks";
import { openConsentSettings } from "@/components/ConsentBanner";
import { PRIVACY_PATH } from "@/config";
import { privacy } from "@/content/site";
import { SIGNATURE, siteFooterLinks } from "@/content/funnel";

// הפוטר של העמוד הראשי ושל העמודים החדשים: חתימה, רשתות, קישורים למדריך ולמאסטרקלאס, ומדידה ופרטיות.
// minimal: בלי רשתות ובלי קישורים לעמודים אחרים, רק מדיניות הפרטיות (העמוד הראשי, השאלון והתודה).
export function SiteFooter({ minimal = false }: { minimal?: boolean }) {
  const links = minimal ? siteFooterLinks.filter((link) => link.href === PRIVACY_PATH) : siteFooterLinks;
  return (
    <footer className="site-footer lp-footer" id="footer">
      <div className="container site-footer__brand">
        <Logo href="/" inverted compact />
        <p>{SIGNATURE}</p>
        {minimal ? null : <SocialLinks />}
        <div className="lp-footer__meta">
          {links.map((link) => (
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
