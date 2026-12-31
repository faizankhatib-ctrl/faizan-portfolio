# Faizan Khatib — Developer Portfolio

Personal portfolio site built with React, Vite, and Tailwind CSS.

## Stack & architecture

- **React 19 + Vite** — component-based SPA with smooth section scrolling (`#hero`, `#projects`, `#experience`, `#about`, `#skills`, `#education`, `#credentials`, `#contact`)
- **Tailwind CSS 4** (via `@tailwindcss/vite`) for styling, alongside Framer Motion animations
- **Content as data** — profile, projects, internships, skills, education, publications, and certifications live in [`src/data/content.js`](src/data/content.js)
- **oxlint** for linting

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Outputs a static `dist/` folder deployable to Vercel, Netlify, or GitHub Pages.

## Lint

```bash
npm run lint
```
