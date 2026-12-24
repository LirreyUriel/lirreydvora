import { Logo } from "@/components/Logo";
import { SocialLinks } from "@/components/SocialLinks";
import { trackContact } from "@/analytics";
import { openConsentSettings } from "@/components/ConsentBanner";
import { EMAIL, PHONE_DISPLAY, phoneUrl, PRIVACY_PATH } from "@/config";
import { privacy } from "@/content/site";
import { SIGNATURE, siteContact, siteFooterLinks } from "@/content/funnel";

// הפוטר של העמוד הראשי ושל העמודים החדשים: חתימה, טלפון ומייל, רשתות, קישורים למדריך ולמאסטרקלאס, ומדידה ופרטיות.
// minimal: מהרשתות רק אינסטגרם, ובלי קישורים לעמודים אחרים, רק מדיניות הפרטיות (העמוד הראשי, השאלון והתודה).
export function SiteFooter({ minimal = false }: { minimal?: boolean }) {
  const links = minimal ? siteFooterLinks.filter((link) => link.href === PRIVACY_PATH) : siteFooterLinks;
  return (
    <footer className="site-footer lp-footer" id="footer">
      <div className="container site-footer__brand">
        <Logo href="/" inverted compact />
        <p>{SIGNATURE}</p>
        <address className="site-footer__contact">
          <a href={phoneUrl} aria-label={`${siteContact.phone} ${PHONE_DISPLAY}`} onClick={() => trackContact("phone", "footer")}>
            <bdi dir="ltr">{PHONE_DISPLAY}</bdi>
          </a>
          <a href={`mailto:${EMAIL}`} aria-label={`${siteContact.email} ${EMAIL}`} onClick={() => trackContact("email", "footer")}>
            <bdi dir="ltr">{EMAIL}</bdi>
          </a>
        </address>
        <SocialLinks instagramOnly={minimal} />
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
