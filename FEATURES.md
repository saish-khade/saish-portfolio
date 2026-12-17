# Portfolio features and editing guide

## Home page

The home page is composed from standalone section components in `src/app/sections/`. Each section owns its template and styles, while repeatable portfolio data lives in typed files under `src/app/content/`.

| Section | Component | Content source |
| --- | --- | --- |
| Hero | `sections/hero/` | `content/profile.ts`, `content/experience.ts` |
| About | `sections/about/` | `content/profile.ts` |
| Skills | `sections/skills/` | `content/skills.ts` |
| Experience | `sections/experience/` | `content/experience.ts` |
| Projects | `sections/projects/` | `content/projects.ts` |
| Education | `sections/education/` | `content/profile.ts` |
| Contact | `sections/contact/` | `content/contact.ts` |

The header and footer are separate sections as well. Reusable icons and project cards are in `src/app/shared/`.

## Interactive frontend playground

The hero's playground is a generic studio dashboard preview, so its visual is not tied to a particular employer or project. Skill tags call out HTML, CSS, JavaScript, Angular, and React.

- Desktop, Tablet, and Mobile controls switch layout states in the preview.
- Light/Dark switches the preview's design tokens.
- The live status line reflects the selected size and theme.
- Angular signals hold the selected size and theme in `sections/hero/hero.ts`.
- The preview artwork is decorative; the actual controls remain semantic buttons with accessible names and pressed states.

To adjust its appearance, edit `sections/hero/hero.html` and `sections/hero/hero.css`. To change the available sizes or state behavior, edit `sections/hero/hero.ts`.

## Updating portfolio content

Edit the relevant typed file in `src/app/content/` to update profile copy, skills, experience, projects, or contact information. The section components consume these values, keeping content separate from presentation. Project detail routes use the project records and shared project card.

## Commands

```bash
npm start
npm run build
```
