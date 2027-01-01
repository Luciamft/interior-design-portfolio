# Lucía Martín de Fuentes

A warm, editorial portfolio for Lucía Martín de Fuentes, built with Vite, React, TypeScript, Tailwind CSS, Framer Motion and Lucide React.

## Local development

```bash
npm install
npm run dev
```

Create a production build with:

```bash
npm run build
npm run preview
```

## Content

Project, service and gallery content lives in `src/data`. The current concept imagery is a curated placeholder set and should be replaced with Lucía's own optimized photography before launch. Update the email and Instagram links in the UI components when the final contact details are available.

## GitHub Pages

The workflow in `.github/workflows/deploy.yml` builds and deploys `dist` whenever `main` is pushed. In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**.

The Vite base path is relative (`./`), so the build works both on a project page and on a custom domain.
