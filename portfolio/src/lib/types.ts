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
  problem: string;
  architecture: string;
  evaluation: string;
  featured?: boolean;
  status?: "live" | "research" | "building";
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
