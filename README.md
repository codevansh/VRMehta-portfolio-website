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
- Update the sample GitHub and LinkedIn links in `src/pages/Home.jsx` and repository links in `src/pages/ProjectDetails.jsx`.
- Replace `public/resume.pdf` with a newer PDF to update the resume download; keep the same filename so the portfolio link continues to work.
- The contact email link opens your email app, and the contact form opens a prefilled email for you to send.
