import { PageTitle } from "./Blocks";

export type LegalSection = { title: string; clauses: string[] };

type Props = { title: string; intro: string; sections: LegalSection[]; outro?: string };

export default function LegalPage({ title, intro, sections, outro }: Props) {
  return (
    <>
      <PageTitle>{title}</PageTitle>
      <article className="container-page max-w-3xl py-10 leading-relaxed">
        <p>{intro}</p>
        {sections.map((section, i) => (
          <section key={section.title} className="mt-8">
            <h2 className="text-lg font-semibold text-ink">{section.title}</h2>
            {section.clauses.map((clause, j) => (
              <p key={clause} className="mt-3">
                {i + 1}.{j + 1} {clause}
              </p>
            ))}
          </section>
        ))}
        {outro && <p className="mt-8">{outro}</p>}
      </article>
    </>
  );
}
