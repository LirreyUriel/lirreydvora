import { useEffect, useId, useState } from "react";
import { PRIMARY_CTA, whatsappMessageUrl } from "@/config";
import { trackWhatsApp } from "@/analytics";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { siteNav } from "@/content/funnel";
import { floatingWhatsApp } from "@/content/site";
import { trackPrimaryCta } from "@/funnel/tracking";
import "@/styles/funnel.css";

// minimal: רק לוגו (ובעמוד הראשי גם הכפתור), בלי תפריט ובלי וואטסאפ, כדי שהפעולה היחידה תהיה השארת פרטים.
// ההדר של העמוד הראשי ושל העמודים החדשים: לוגו, תפריט, וכפתור ראשי בולט בצד.
// במובייל התפריט נפתח מכפתור, והכפתור הראשי נשאר גלוי ליד הלוגו.
export function SiteHeader({ current, minimal = false, cta = true }: { current?: string; minimal?: boolean; cta?: boolean }) {
  const [open, setOpen] = useState(false);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`sh${open ? " is-open" : ""}${minimal ? " sh--minimal" : ""}`}>
      <div className="sh__inner">
        <a href="/" className="brand sh__brand">
          <img
            src="/images/logo-84.webp"
            srcSet="/images/logo-84.webp 2x, /images/logo-128.webp 3x"
            alt=""
            width={42}
            height={39}
            className="brand__mark"
          />
          <span className="brand__name">לירי דבורה</span>
        </a>

        {!minimal ? (
          <nav className="sh__nav" id={menuId} aria-label={siteNav.label}>
          <ul>
            {siteNav.items.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  aria-current={current === item.href ? "page" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        ) : null}

        {/* אייקון וואטסאפ מימין לכפתור הראשי */}
        {!minimal ? (
          <a
          href={whatsappMessageUrl(floatingWhatsApp.message)}
          className="sh__wa"
          target="_blank"
          rel="noopener noreferrer"
          aria-label={floatingWhatsApp.label}
          title={floatingWhatsApp.label}
          onClick={() => trackWhatsApp("header")}
        >
          <WhatsAppIcon />
        </a>
        ) : null}

        {cta ? (
          <a
          href={PRIMARY_CTA.href}
          className="btn btn--primary sh__cta"
          onClick={() => trackPrimaryCta("header")}
        >
          <span className="btn__label">{PRIMARY_CTA.headerLabel}</span>
        </a>
        ) : null}

        {!minimal ? (
          <button
          type="button"
          className="sh__toggle"
          aria-expanded={open}
          aria-controls={menuId}
          aria-label={open ? siteNav.close : siteNav.menu}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sh__bars" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </button>
        ) : null}
      </div>
    </header>
  );
}
