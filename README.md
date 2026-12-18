# Devdeep Goyal — Portfolio

A responsive, dark-theme engineering portfolio built with React, TypeScript, Vite, Tailwind CSS, Motion, React Router and Lucide React. All images, fonts and the downloadable personal resume are local assets. No backend, database, paid API or secret is needed.

## Run locally

Install Node.js 20.19+ or 22.12+ (a current LTS release is recommended). Open this folder in VS Code and use its terminal:

```bash
npm ci
npm run dev
```

Open the URL printed in the terminal (normally http://localhost:5173).

Production build:

```bash
npm run build
npm run preview
```

## Deploy on Vercel

1. Create a new GitHub repository, then upload or push the contents of this folder (the folder containing package.json).
2. In Vercel, import the GitHub repository as a new project. Choose the Vite framework preset.
3. Use `npm run build` as the build command and `dist` as the output directory. No environment variables are needed.
4. Deploy and check all three routes directly. The included vercel.json provides SPA fallback routing for project pages.

## Pages

- `/` — hero, impact metrics, expandable professional experience, personal projects, skills, certificate gallery, education and contact.
- `/projects/learnova` — architecture, interactive AI pipeline, assessment workflow, engineering decisions and links to all three repositories.
- `/projects/revalue` — Java/Spring Boot backend, seller credibility, interactive running-average calculator, architecture and Level 1 DFD.

## Customize

- `src/data.ts`: profile, contact links, experience, project summaries, technical skills, certificates and AI pipeline.
- `src/App.tsx`: sections and project case-study content.
- `src/styles.css`: color palette, typography, motion and responsive layouts.
- `public/images/`: supplied portrait and three original diagrams.
- `public/certificates/`: five certificate previews rendered from the original PDFs.
- `public/Devdeep_Goyal_Resume.pdf`: replace this file when your resume changes.

Company identities use initials instead of unverified or expiring external logo images. The seller rating calculator demonstrates the supplied running-average formula on an illustrative 1–5 scale; it does not implement the actual condition-to-score calculation. The project links are source repositories, not live project deployments.

## Before making the site public

Review all professional contributions for employer confidentiality and confirm that the resume (which contains your phone number and email), certificate images, portrait and availability statement are suitable for public viewing. Change the availability statement when your status changes. Update SEO/social sharing metadata with the actual published URL once available.

## Validation

The production build was checked with TypeScript and Vite. Browser smoke checks covered desktop and mobile navigation, both project routes, direct route reload, experience expand/collapse, certificate and diagram previews, zoom/Escape behavior, AI pipeline navigation, the running-average calculation and mobile horizontal overflow. Deployment itself has not yet been performed.
