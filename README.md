# Vansh Mehta — Portfolio

A responsive React portfolio built with Vite, Tailwind CSS, and React Router. Project content and skill groups live in `src/data/` so they can be updated independently from the page components.

## Run locally

Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. Production build and preview commands:

```bash
npm run build
npm run preview
```

## Customize

- Edit project content and detail copy in `src/data/projects.js`.
- Edit skill groups in `src/data/skills.js`.
- Replace `src/assets/hero.png` with a preferred portrait.
- Update the sample GitHub, LinkedIn, and email links in `src/pages/Home.jsx` and repository links in `src/pages/ProjectDetails.jsx`.
- The contact form currently provides a local confirmation only; connect its submit handler to a mail service or backend to deliver messages.
