export type SkillLevel = 'Básico' | 'Intermediário' | 'Avançado';

export interface ProfileData {
  name: string;
  role: string;
  summary: string;
  about: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  shortDescription: string;
  description: string;
  problem: string;
  role: string;
  technologies: string[];
  repositoryUrl?: string;
  demoUrl?: string;
  date: string;
  featured?: boolean;
  accent: 'violet' | 'cyan' | 'orange';
}

export interface SkillItem { name: string; category: string; level: SkillLevel; }
export interface TimelineItem { id: string; title: string; institution: string; period: string; type: 'formacao' | 'trajetoria'; }
export interface PortfolioData { profile: ProfileData; projects: ProjectItem[]; skills: SkillItem[]; timeline: TimelineItem[]; resumeUpdatedAt: string; resumeUrl?: string; }
