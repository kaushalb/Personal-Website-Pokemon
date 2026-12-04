export interface ResumePosition {
  role: string;
  /** Client the work was done for, when the employer is a consultancy. */
  client?: string;
  highlights: readonly string[];
}

export interface ResumeExperience {
  organization: string;
  /** Overall title at the organization, when it differs from the per-client roles. */
  title?: string;
  dates: string;
  positions: readonly ResumePosition[];
}

export interface ResumeSkillGroup {
  category: string;
  items: readonly string[];
}

export interface ResumeEducation {
  degree: string;
  school: string;
  dates: string;
}

export interface ResumeCertification {
  name: string;
  date: string;
}

export interface ResumeContent {
  /** Path under /public for the downloadable PDF. */
  pdfSrc: string;
  experience: readonly ResumeExperience[];
  skills: readonly ResumeSkillGroup[];
  education: readonly ResumeEducation[];
  certifications: readonly ResumeCertification[];
}
