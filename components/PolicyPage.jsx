import { business } from "@/lib/site-content";

export function PolicyPage({ eyebrow, title, intro, sections }) {
  return (
    <main className="pageMain legalPage">
      <section className="shell legalHero">
        <p className="sectionEyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p>{intro}</p>
      </section>

      <section className="shell legalCard">
        <div className="legalMeta">
          <div>
            <span>Business</span>
            <strong>{business.primaryName}</strong>
          </div>
          <div>
            <span>Email</span>
            <strong>{business.email}</strong>
          </div>
          <div>
            <span>Phone</span>
            <strong>{business.primaryPhone}</strong>
          </div>
          <div>
            <span>Last updated</span>
            <strong>April 15, 2026</strong>
          </div>
        </div>

        <div className="legalSections">
          {sections.map((section) => (
            <section key={section.title} className="legalSection">
              <h2>{section.title}</h2>
              {section.points.map((point) => (
                <p key={point}>{point}</p>
              ))}
            </section>
          ))}
        </div>
      </section>
    </main>
  );
}
