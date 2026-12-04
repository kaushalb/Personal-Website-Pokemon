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
      dates: "[TODO: add start date] – Present",
      highlights: [
        "[TODO: add key project or responsibility]",
        "[TODO: add metric]",
      ],
    },
  ],
  skills: ["[TODO: add skills]"],
  education: [
    {
      degree: "[TODO: add degree] Computer Science",
      school: "Georgia Institute of Technology",
      dates: "In progress",
    },
  ],
};
