import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { RESUME } from "@/constants/resume";
import { ResumeSection } from "@/features/resume";

export const metadata: Metadata = { title: "Resume" };

export default function ResumePage() {
  const { pdfSrc, experience, skills, education, certifications } = RESUME;

  return (
    <PageShell title="Resume">
      <a
        href={pdfSrc}
        download
        className="mb-8 inline-block border-4 border-poke-ink bg-poke-yellow px-4 py-2 font-mono font-bold uppercase text-poke-ink shadow-[4px_4px_0_0_var(--color-poke-ink)] hover:bg-poke-yellow-dark"
      >
        ▶ Download PDF
      </a>

      <div className="grid gap-8 md:grid-cols-[1fr_18rem] md:items-start">
        <ResumeSection title="Trainer History">
          <ol className="space-y-6">
            {experience.map(({ organization, title, dates, positions }) => (
              <li key={`${organization}-${dates}`}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="font-bold">{organization}</h3>
                  <span className="text-xs font-bold">{dates}</span>
                </div>
                {title && <p className="text-sm opacity-80">{title}</p>}
                <ul className="mt-3 space-y-4">
                  {positions.map(({ role, client, highlights }) => (
                    <li key={`${client}-${role}`} className="border-l-4 border-poke-ink pl-3">
                      <h4 className="text-sm font-bold">
                        {client ? `${client} – ${role}` : role}
                      </h4>
                      <ul className="mt-1 space-y-1 text-sm">
                        {highlights.map((highlight) => (
                          <li key={highlight}>▶ {highlight}</li>
                        ))}
                      </ul>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </ResumeSection>

        <div className="grid gap-8">
          <ResumeSection title="Moveset">
            <div className="space-y-4">
              {skills.map(({ category, items }) => (
                <div key={category}>
                  <h3 className="mb-2 text-sm font-bold">{category}</h3>
                  <ul className="flex flex-wrap gap-1.5 text-xs">
                    {items.map((item) => (
                      <li key={item} className="border-2 border-poke-ink bg-poke-yellow/40 px-1.5 py-0.5">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </ResumeSection>

          <ResumeSection title="Training School">
            <ul className="space-y-3 text-sm">
              {education.map(({ degree, school, dates }) => (
                <li key={`${school}-${degree}`}>
                  <h3 className="font-bold">{degree}</h3>
                  <p className="opacity-80">{school}</p>
                  <p className="text-xs font-bold">{dates}</p>
                </li>
              ))}
            </ul>
          </ResumeSection>

          <ResumeSection title="Badges">
            <ul className="space-y-3 text-sm">
              {certifications.map(({ name, date }) => (
                <li key={name}>
                  <h3 className="font-bold">{name}</h3>
                  <p className="text-xs font-bold">{date}</p>
                </li>
              ))}
            </ul>
          </ResumeSection>
        </div>
      </div>
    </PageShell>
  );
}
