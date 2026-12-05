import { useEffect, useRef, useState } from "react";
import { PrimaryCta } from "@/components/site/PrimaryCta";
import { GUIDE_PDF_NAME, GUIDE_PDF_URL } from "@/config";
import { guideThanks as t } from "@/content/funnel";
import { loadGuideLead, saveBuckets, sendCommunity } from "@/funnel/community";
import { OPTIN_TEXT, OPTIN_VERSION, isQualified, type InquiriesBucket, type ValueBucket } from "@/funnel/payload";
import { captureUtm } from "@/calculator/session";
import { track } from "@/analytics";
import { trackFormSubmit } from "@/funnel/tracking";

// עמוד התודה של המדריך (noindex): קישור הורדה, סרטון, ושתי שאלות סינון.
// רק מי שענה "יותר מ-50" וגם "יותר מ-3,000 ₪" רואה את הכפתור הראשי. השאר מקבלים תודה וקישורים, בלי כפתור שיחה.
export function GuideThanksPage() {
  const [inquiries, setInquiries] = useState<InquiriesBucket | null>(null);
  const [value, setValue] = useState<ValueBucket | null>(null);
  const lastSent = useRef("");

  const answered = Boolean(inquiries && value);
  const qualified = isQualified(inquiries, value);

  // כשיש שתי תשובות: נשמרות ל-sessionStorage, ונשלחות (source "guide-thanks") עם הפרטים מטופס המדריך.
  // בלי פרטים מהמדריך בלשונית הזו (נכנסו ישר לעמוד) לא נשלח כלום. כישלון שליחה לא חוסם את העמוד.
  useEffect(() => {
    if (!inquiries || !value) return;
    saveBuckets(inquiries, value);
    const key = `${inquiries}|${value}`;
    if (lastSent.current === key) return;
    lastSent.current = key;
    track("guide_questions_answered", { inquiries_bucket: inquiries, value_bucket: value, qualified: qualified ? 1 : 0 });

    const lead = loadGuideLead();
    if (!lead) return;
    const utm = captureUtm();
    sendCommunity({
      ...lead,
      source: "guide-thanks",
      page: location.pathname,
      optin_text: OPTIN_TEXT,
      optin_version: OPTIN_VERSION,
      utm_source: utm.utm_source ?? "",
      utm_medium: utm.utm_medium ?? "",
      utm_campaign: utm.utm_campaign ?? "",
      utm_content: utm.utm_content ?? "",
      inquiries_bucket: inquiries,
      value_bucket: value,
    })
      .then(() => trackFormSubmit("guide-thanks"))
      .catch(() => {
        // sendCommunity כבר רשם אזהרה כשאין כתובת. התשובות עדיין שמורות ל-/intro.
      });
  }, [inquiries, value, qualified]);

  return (
    <main id="main" className="fn">
      <section className="fn-hero fn-hero--center" aria-labelledby="fn-title">
        <div className="container fn-narrow">
          <span className="cf__check fn-thanks__check" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="28" height="28">
              <path d="m5 12.5 4.2 4.2L19 7" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <h1 id="fn-title" className="fn-hero__title">
            {t.title}
          </h1>
          <p className="fn-hero__subtitle">{t.text}</p>
          {GUIDE_PDF_URL ? (
            <p className="fn-thanks__download">
              <a href={GUIDE_PDF_URL} download={GUIDE_PDF_NAME} onClick={() => track("guide_download_click")}>
                {t.download}
              </a>
            </p>
          ) : null}
        </div>
      </section>

      <section className="fn-section" aria-label={t.videoLabel}>
        <div className="container fn-narrow">
          <div className="lp-vsl fn-video">
            <video
              className="lp-vsl__video"
              src="/videos/vsl-v5.mp4"
              poster="/images/vsl-cover-3.jpg"
              controls
              playsInline
              preload="metadata"
              width={1280}
              height={720}
              aria-label={t.videoLabel}
              onPlay={() => track("vsl_play", { source: "guide_thanks" })}
            />
          </div>
        </div>
      </section>

      <section className="fn-section fn-section--cream" aria-labelledby="fn-questions">
        <div className="container fn-narrow">
          <div className="fn-card">
            <h2 id="fn-questions" className="fn-card__title">
              {t.questionsTitle}
            </h2>
            <fieldset className="fn-choice">
              <legend>{t.inquiries.legend}</legend>
              <div className="fn-choice__options">
                {t.inquiries.options.map((option) => (
                  <label key={option.value} className="fn-choice__option">
                    <input
                      type="radio"
                      name="inquiries_bucket"
                      value={option.value}
                      checked={inquiries === option.value}
                      onChange={() => setInquiries(option.value as InquiriesBucket)}
                    />
                    <span>{option.label}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <fieldset className="fn-choice">
              <legend>{t.value.legend}</legend>
              <div className="fn-choice__options">
                {t.value.options.map((option) => (
                  <label key={option.value} className="fn-choice__option">
                    <input
                      type="radio"
                      name="value_bucket"
                      value={option.value}
                      checked={value === option.value}
                      onChange={() => setValue(option.value as ValueBucket)}
                    />
                    <span>{option.label}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div aria-live="polite">
              {!answered ? null : qualified ? (
                <div className="fn-result">
                  <p>{t.qualifiedText}</p>
                  <PrimaryCta source="guide_thanks" query="?qualified=1" />
                </div>
              ) : (
                <div className="fn-result">
                  <p>{t.otherText}</p>
                  <ul className="fn-links">
                    {t.links.map((link) => (
                      <li key={link.href}>
                        <a href={link.href}>
                          {link.label} <span aria-hidden="true">←</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
