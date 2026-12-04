import type { Metadata } from "next";
import { PageShell } from "@/components/layout/PageShell";
import { RESUME } from "@/constants/resume";
import { ResumeSection } from "@/features/resume";

export const metadata: Metadata = { title: "Resume" };

export default function ResumePage() {
  const { pdfSrc, experience, skills, education } = RESUME;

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
          <ol className="space-y-5">
            {experience.map(({ role, organization, dates, highlights }) => (
              <li key={`${organization}-${role}`}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="font-bold">{role}</h3>
                  <span className="text-xs font-bold">{dates}</span>
                </div>
                <p className="text-sm opacity-80">{organization}</p>
                <ul className="mt-2 space-y-1 text-sm">
                  {highlights.map((highlight) => (
                    <li key={highlight}>▶ {highlight}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </ResumeSection>

        <div className="grid gap-8">
          <ResumeSection title="Moveset">
            <ul className="grid grid-cols-2 gap-2 text-sm">
              {skills.map((skill) => (
                <li key={skill} className="border-2 border-poke-ink bg-poke-yellow/40 px-2 py-1">
                  {skill}
                </li>
              ))}
            </ul>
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
        </div>
      </div>
    </PageShell>
  );
}
