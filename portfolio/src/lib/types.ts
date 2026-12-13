export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  id: string;
  title: string;
  tag: string;
  summary: string;
  stack: string[];
  focus: string;
  highlights?: { title: string; detail: string }[];
  github?: string;
  live?: string;
  links?: ProjectLink[];
  caseStudy?: { label: string; body: string }[];
  placeholders?: string[];
  problem: string;
  architecture: string;
  evaluation: string;
  featured?: boolean;
  status?: "live" | "research" | "building";
  statusLabel?: string;
};

export type ExperienceRole = {
  title: string;
  company: string;
  period: string;
  location: string;
  summary?: string;
  bullets: string[];
};

export type SkillGroup = {
  title: string;
  items: string[];
};

export type CredentialKind = "certification" | "course" | "internship";

export type Credential = {
  id: string;
  title: string;
  issuer: string;
  org: string;
  date?: string;
  kind: CredentialKind;
  category: string;
  topics?: string[];
  credentialId?: string;
  verifyUrl?: string;
  logo: string;
  logoInvert?: boolean;
  logoOnLight?: boolean;
  note?: string;
};

export type CredentialGroup = {
  org: string;
  logo: string;
  logoInvert?: boolean;
  logoOnLight?: boolean;
  items: Credential[];
};
