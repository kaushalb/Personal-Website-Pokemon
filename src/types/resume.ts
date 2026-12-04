export interface ResumeExperience {
  role: string;
  organization: string;
  dates: string;
  highlights: readonly string[];
}

export interface ResumeEducation {
  degree: string;
  school: string;
  dates: string;
}

export interface ResumeContent {
  /** Path under /public for the downloadable PDF. */
  pdfSrc: string;
  experience: readonly ResumeExperience[];
  skills: readonly string[];
  education: readonly ResumeEducation[];
}
