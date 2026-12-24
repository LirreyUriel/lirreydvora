import { trackContact } from "@/analytics";
import { InstagramIcon } from "@/components/InstagramIcon";
import { INSTAGRAM_URL } from "@/config";
import { siteContact } from "@/content/funnel";

const links = [
  {
    label: "Facebook",
    slug: "facebook",
    href: "https://www.facebook.com/profile.php?id=61594102064433",
    path: "M24 12.07C24 5.41 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.04V9.41c0-3.02 1.8-4.7 4.54-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.5c-1.5 0-1.96.93-1.96 1.89v2.26h3.33l-.53 3.5h-2.8V24C19.62 23.1 24 18.1 24 12.07z",
  },
  {
    label: "X",
    slug: "x",
    href: "https://x.com/lirreydvora",
    path: "M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.67l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64z",
  },
  {
    label: "LinkedIn",
    slug: "linkedin",
    href: "https://www.linkedin.com/in/lirrey-dvora-517258306/",
    path: "M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z",
  },
  {
    label: "YouTube",
    slug: "youtube",
    href: "https://www.youtube.com/channel/UC-2d8UubCp0_s2ZEueLx4Ww/",
    path: "M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81zM9.55 15.57V8.43L15.82 12l-6.27 3.57z",
  },
];

export function SocialLinks({ instagramOnly = false }: { instagramOnly?: boolean }) {
  return (
    <ul className="social-links">
      <li>
        <a
          className="social-links__instagram"
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={siteContact.instagram}
          onClick={() => trackContact("instagram", "footer")}
        >
          <InstagramIcon size={18} />
        </a>
      </li>
      {(instagramOnly ? [] : links).map((l) => (
        <li key={l.label}>
          <a className={`social-links__${l.slug}`} href={l.href} target="_blank" rel="noopener noreferrer" aria-label={l.label}>
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="currentColor">
              <path d={l.path} />
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
