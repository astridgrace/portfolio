# Astrid Gansonre — Portfolio

Personal portfolio of **Astrid Gansonre**, fullstack web & mobile developer (Flutter, Laravel, React).

🌐 Live site: https://astridgansonre.vercel.app/

## Features

- About, resume, skills, projects and contact sections
- **English / French switch** (English by default; the choice is remembered in the browser)
- Contact form (sent through Getform)
- Responsive: tabs on desktop, single scrolling page on mobile

## Tech stack

React 18 · Tailwind CSS · Framer Motion · React Icons

## Editing the content

| What | Where |
| --- | --- |
| All texts, in both languages | `src/i18n/translations.js` |
| Projects (title, image, description, tech, link) | `src/components/projects/Projects.js` |
| Coding skills | `src/components/resume/Skills.js` |
| Photo, project images, CV | `src/assets/` |

## Run locally

```bash
npm install
npm start      # http://localhost:3000
npm run build  # production build in /build
```

## Deployment

- **Vercel** builds and publishes the site automatically on every push to `master`, and creates a preview link for each pull request.
- A **GitHub Action** (`.github/workflows/build.yml`) checks that the site builds on every push and pull request.
