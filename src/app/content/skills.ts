import { SkillGroup } from './models';

export const skillGroups: SkillGroup[] = [
  {
    name: 'Frontend',
    icon: 'code',
    skills: ['Angular', 'TypeScript', 'JavaScript', 'React / Vite', 'Redux Toolkit', 'HTML & CSS', 'SCSS', 'Tailwind CSS', 'Bootstrap', 'Material UI'],
  },
  {
    name: 'Backend & data',
    icon: 'server',
    skills: ['Node.js', 'NestJS', 'REST APIs', 'Spring Boot integration', 'PostgreSQL', 'Oracle DB', 'MySQL', 'TypeORM', 'JWT'],
  },
  {
    name: 'Developer tools',
    icon: 'tool',
    skills: ['Git', 'Azure DevOps', 'Figma', 'Pull requests & code review', 'AI-assisted development · Cursor, Claude, Copilot & ChatGPT'],
  },
];
