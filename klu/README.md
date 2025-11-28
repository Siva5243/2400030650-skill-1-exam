# KLU — Next.js sample page

This folder contains a small Next.js-style page that demonstrates a main page for "K L University" with departments, courses, and faculty.

Files
- `pages/index.jsx` — a self-contained Next.js page (default export) that renders example departments, their courses and faculty lists. It uses `styled-jsx` for local styling so it can be dropped into a Next.js app directly.

How to use
1. Copy the `pages` folder into the root of a Next.js project (so that `pages/index.jsx` exists).
2. Install Next.js dependencies if not present: `npm install next react react-dom`.
3. Run the Next.js dev server: `npm run dev` (ensure `package.json` has a `dev` script: `next dev`).

Notes
- This repository is a Vite React scaffold. The `klu/pages` directory is a stand-alone Next.js-style example and will not be automatically served by the existing Vite setup.
- If you prefer, I can adapt this to be a regular React component inside `src/` instead (for immediate preview with `npm run dev` in this project). Ask and I will convert it.
