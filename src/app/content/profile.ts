import { NavItem, Profile } from './models';

export const profile: Profile = {
  name: 'Saish Khade',
  wordmark: 'saish.dev',
  role: 'Software Development Engineer – Frontend',
  location: 'Navi Mumbai, Maharashtra',
  experienceYears: '4.4',
  introduction: 'I build enterprise interfaces with Angular and TypeScript, and connect them to REST APIs through Node.js and NestJS.',
  aboutTitle: 'From the screen to the service.',
  about: [
    'My strongest hands-on experience is with Angular 12. I’ve also worked with Angular 16, and I’m using this portfolio to put Angular 22 into practice.',
    'I like following a feature from the design file to the data behind it. At Jio, that means shaping reusable UI with designers, tracing REST responses with backend engineers, and making complex cloud workflows easier to follow.',
  ],
  education: {
    degree: 'B.E. in Information Technology',
    college: 'Vidyalankar Institute of Technology',
    university: 'University of Mumbai',
    period: '2018–2022',
    cgpa: '9.27',
  },
  resumePath: 'resume.pdf',
};

export const navigation: NavItem[] = [
  { label: 'Work', anchor: 'projects' },
  { label: 'Experience', anchor: 'experience' },
  { label: 'Skills', anchor: 'skills' },
  { label: 'About', anchor: 'about' },
];
