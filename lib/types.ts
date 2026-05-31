export type TemplateId = "classic" | "modern" | "developer";

export type PersonalInfo = {
  name: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  portfolio: string;
  linkedin: string;
  github: string;
};

export type EducationItem = {
  id: string;
  school: string;
  degree: string;
  year: string;
  details: string;
};

export type ExperienceItem = {
  id: string;
  role: string;
  company: string;
  period: string;
  bullets: string;
};

export type ProjectItem = {
  id: string;
  name: string;
  tech: string;
  link: string;
  description: string;
};

export type CertificationItem = {
  id: string;
  name: string;
  issuer: string;
  year: string;
};

export type ResumeData = {
  personalInfo: PersonalInfo;
  summary: string;
  education: EducationItem[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  skills: string[];
  certifications: CertificationItem[];
  achievements: string;
  languages: string;
};

export type ResumeScore = {
  total: number;
  completeness: number;
  impact: number;
  ats: number;
  formatting: number;
  suggestions: string[];
};
