# Saish Khade Portfolio

A responsive, frontend-only portfolio built with Angular 22 and Tailwind CSS v4. The home page presents Saish's frontend experience, skills, projects, education, and contact details. Its hero includes an interactive UI preview that demonstrates responsive layouts and light/dark themes.

🌐 **Live URL**: [https://saish-eportfolio.netlify.app/](https://saish-eportfolio.netlify.app/)

## Run locally

Use a supported Node.js version from `package.json`'s `engines` field. Install dependencies once, then start the development server:

```bash
npm install
npm start
```

Open `http://127.0.0.1:4200`. Create a production build with:

```bash
npm run build
```

## Project structure

- `src/app/sections/` contains the independently editable page sections, including the hero playground.
- `src/app/content/` contains typed profile, skills, experience, project, and contact data.
- `src/app/shared/` contains reusable icons and project cards.
- `src/app/pages/` contains the home, project detail, and not-found pages.

For component details and editing guidance, see [FEATURES.md](FEATURES.md). Build and verification notes are in [TRACKER.md](TRACKER.md).
