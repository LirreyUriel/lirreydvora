import { privacyPolicy as p } from "@/content/calculator";

export function PrivacyPage() {
  return (
    <main id="main" className="calc calc--privacy">
      <article className="calc-card calc-privacy">
        <h1 className="calc-hero__title">{p.title}</h1>
        <p className="calc-privacy__updated">{p.updated}</p>
        {p.sections.map((section) => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            {section.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </section>
        ))}
      </article>
    </main>
  );
}
