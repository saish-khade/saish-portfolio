import { Project } from './models';

export const projects: Project[] = [
  {
    slug: 'jio-cloudxp',
    title: 'Jio CloudXP',
    category: 'Enterprise platform',
    summary: 'A unified workspace for provisioning, automating and monitoring hybrid and multi-cloud infrastructure.',
    artwork: 'art/cloud-platform.svg',
    artworkAlt: 'Original isometric illustration of connected cloud infrastructure layers.',
    tags: ['Angular', 'NestJS', 'Spring Boot', 'Oracle DB'],
    sections: [
      {
        heading: 'The problem',
        paragraphs: ['Cloud operators need to move between provisioning, automation and usage monitoring across hybrid and multi-cloud environments. Each workflow has different data, but people need familiar controls and a consistent view of their resources.'],
      },
      {
        heading: 'My contribution',
        paragraphs: ['I built reusable Angular UI for provisioning and resource management, implemented automation workflows, and developed dashboards for cloud usage and subscriptions. I also helped modernize enterprise modules to the JDS 2.0 design system.', 'On the integration side, I developed NestJS backend-for-frontend (BFF) APIs and connected the Angular screens to Java/Spring Boot services through REST. Oracle DB supported the underlying relational data.'],
      },
      {
        heading: 'Technical decisions',
        paragraphs: ['Shared Angular components gave multiple screens the same form and navigation behavior. The BFF provided a place to adapt service data for each screen, keeping service-specific details out of UI components.', 'Angular 12 is the production frontend. Migration to Angular 22 is in progress, so both the existing workflows and their reusable components matter when planning changes.'],
      },
      {
        heading: 'Outcomes',
        paragraphs: ['The unified portal brings cloud provisioning, automation and usage insights into one place. Teams can reuse common UI across workflows and follow the same JDS 2.0 interaction patterns when adding a screen.'],
      },
    ],
  },
  {
    slug: 'food-delivery',
    title: 'Full-Stack Food Delivery Application',
    category: 'Full-stack application',
    summary: 'A React storefront backed by a NestJS API, with authenticated requests and a continuously loading food catalog.',
    artwork: 'art/food-delivery.svg',
    artworkAlt: 'Original exploded-view illustration of a burger, drawn in copper and warm orange.',
    tags: ['React / Vite', 'Redux Toolkit', 'NestJS', 'PostgreSQL'],
    sections: [
      {
        heading: 'The problem',
        paragraphs: ['A food catalog needs to stay responsive as more items arrive. The interface also needs a consistent way to keep browsing state and request protected data from the server.'],
      },
      {
        heading: 'My contribution',
        paragraphs: ['I built a React storefront with Vite and Redux Toolkit, and developed the NestJS REST API in the same monorepo. I modeled the relational data in PostgreSQL using TypeORM and implemented JWT authentication for protected requests.'],
      },
      {
        heading: 'Technical decisions',
        paragraphs: ['Redux Toolkit keeps shared client state predictable as users browse. Memoization lets the UI reuse derived results when their inputs stay the same. Infinite scrolling loads another group of items as the visitor moves through the catalog.', 'The frontend sends REST requests to NestJS. Protected requests carry a JWT for the API to validate. The backend uses TypeORM to read and write PostgreSQL records, keeping database access on the server.'],
      },
      {
        heading: 'Outcomes',
        paragraphs: ['The completed flow connects catalog browsing to persisted relational data and authenticated API access. I can trace a request from a React interaction through NestJS to PostgreSQL, and explain how incremental loading and memoization affect the browsing experience.'],
      },
    ],
  },
];
