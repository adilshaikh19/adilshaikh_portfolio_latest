import { LucideIcon } from 'lucide-react';

export interface ExperienceItem {
  company: string;
  role: string;
  duration: string;
  location: string;
  description: string[];
  tech: string[];
}

export interface ProjectItem {
  title: string;
  category: string;
  description: string;
  longDescription?: string;
  features?: string[];
  tech: string[];
  links: {
    demo?: string;
    github?: string;
  };
  status?: string;
  image?: string;
  gallery?: string[];
}

export interface SkillCategory {
  title: string;
  icon: LucideIcon;
  skills: string[];
}

export interface StatItem {
  label: string;
  value: string;
  icon: LucideIcon;
}

export interface NavLink {
  name: string;
  href: string;
}