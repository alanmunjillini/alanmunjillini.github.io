# Alan Mu Portfolio

Modern personal portfolio for Alan Mu, built with Next.js 15, TypeScript, Tailwind CSS, Framer Motion, and shadcn/ui-style components. The site uses the App Router and is configured for static export so it can deploy cleanly to GitHub Pages.

## Features

- Animated hero with typing copy, gradient systems panel, and responsive calls to action
- Floating responsive navigation with dark/light mode
- About, experience timeline, animated project cards, filterable projects, skills, and contact sections
- Static export compatible with `output: "export"`
- GitHub Pages workflow with automatic `basePath` handling for both `username.github.io` and project pages
- SEO metadata, Open Graph preview asset, reduced-motion support, and accessible controls

## Commands

```bash
npm install
npm run dev
npm run typecheck
npm run lint
npm run build
```

The static export is generated in `out/` after `npm run build`.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## GitHub Pages Deployment

1. Push this project to GitHub.
2. In the repository, open `Settings > Pages`.
3. Set `Build and deployment` to `GitHub Actions`.
4. Push to the `main` branch.
5. The workflow at `.github/workflows/deploy.yml` builds the static site and deploys `out/`.

For a user or organization site such as `alanmunjillini.github.io`, the site deploys at the domain root. For a project page, the workflow sets `NEXT_PUBLIC_BASE_PATH=/<repository-name>` and `next.config.ts` applies the matching `basePath` and `assetPrefix`.

## Customization

Most content lives in `data/portfolio.ts`. Update links, email, project details, skills, and experience there. Replace `public/resume.pdf` with the final resume when ready.

## Structure

```text
app/                  App Router entry, metadata, and global CSS
components/site/      Portfolio sections and page-level UI
components/ui/        shadcn/ui-style reusable primitives
data/                 Typed portfolio content
lib/                  Shared utilities
public/               Static assets copied into the exported site
.github/workflows/    GitHub Pages deployment
```

## Static Export Notes

This project intentionally avoids server-only features, dynamic route handlers, and optimized Next image transforms so the exported site works on GitHub Pages.
