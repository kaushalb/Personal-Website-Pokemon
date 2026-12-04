import type { ResumeContent } from "@/types/resume";

/**
 * All Resume content lives here. Replace the placeholders with real content,
 * and keep public/resume.pdf in sync with what is shown on the page.
 */
export const RESUME: ResumeContent = {
  pdfSrc: "/resume.pdf",
  experience: [
    {
      role: "Senior Technical Consultant",
      organization: "Credera",
      dates: "Start – Present",
      highlights: [
        "Placeholder: a key project or responsibility.",
        "Placeholder: a measurable result you delivered.",
      ],
    },
  ],
  skills: ["TypeScript", "React", "Next.js", "Placeholder skill"],
  education: [
    {
      degree: "M.S. Computer Science",
      school: "Georgia Institute of Technology",
      dates: "In progress",
    },
  ],
};
