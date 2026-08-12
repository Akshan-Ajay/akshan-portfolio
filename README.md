# Akshan Suthakaran — Portfolio

A React + Vite + Tailwind CSS + Framer Motion portfolio site.

## Run locally

```bash
npm install
npm run dev
```

Then open the printed local URL (usually http://localhost:5173).

## Build for production

```bash
npm run build
```

Output goes to `dist/`. Deploy that folder to any static host (Vercel, Netlify, GitHub Pages, etc).

## Editing content

All text content (projects, skills, timeline, contact info) lives in one place:
`src/data/content.js` — edit that file to update the site without touching components.

## Structure

```
src/
  components/   UI sections (Hero, Projects, Research, Skills, etc.)
  data/         content.js — all editable copy and data
  index.css     Tailwind directives + shared utility classes
  App.jsx       page composition
  main.jsx      React entry point
```
