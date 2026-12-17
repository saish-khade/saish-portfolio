import { Experience } from './models';

export const experience: Experience = {
  company: 'Reliance Jio',
  period: '2022–present',
  location: 'Navi Mumbai',
  highlights: [
    'Architected and developed enterprise-grade dashboards and reusable component libraries in Angular and TypeScript for Jio CloudXP, streamlining complex multi-cloud infrastructure provisioning and monitoring.',
    'Spearheaded the UI modernization and migration of legacy enterprise modules to JDS 2.0 design system standards, establishing consistent interaction patterns across hybrid cloud operational workflows.',
    'Developed robust Backend-for-Frontend (BFF) APIs in NestJS, seamlessly connecting Angular client applications to Java/Spring Boot microservices and Oracle DB backends via REST.',
    'Collaborated closely with UX designers, backend engineers, and product managers across 5+ cross-functional Agile teams to deliver high-availability cloud automation and subscription tools.',
    'Optimized frontend rendering performance, state management, and component reusability, significantly improving operational efficiency and user experience for cloud administrators.',
  ],
  metrics: [
    { value: '40', label: 'Enterprise screens' },
    { value: '150', label: 'Reusable components' },
    { value: '20', label: 'Modules modernized to JDS 2.0' },
    { value: '200', label: 'REST APIs integrated' },
  ],
};
