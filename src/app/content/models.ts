export interface Profile {
  name: string;
  wordmark: string;
  role: string;
  location: string;
  experienceYears: string;
  introduction: string;
  aboutTitle: string;
  about: string[];
  education: { degree: string; college: string; university: string; period: string; cgpa: string };
  resumePath?: string;
}

export interface Contact {
  label: string;
  text: string;
  href: string;
}

export interface Experience {
  company: string;
  period: string;
  location: string;
  highlights: string[];
  metrics: { value: string; label: string }[];
}

export interface Project {
  slug: string;
  title: string;
  category: string;
  summary: string;
  artwork: string;
  artworkAlt: string;
  tags: string[];
  sections: { heading: string; paragraphs: string[] }[];
  verifiedLink?: { label: string; url: string };
}

export interface SkillGroup {
  name: string;
  icon: 'code' | 'server' | 'tool';
  skills: string[];
}

export interface NavItem {
  label: string;
  anchor: string;
}
