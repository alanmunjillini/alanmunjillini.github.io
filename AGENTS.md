# AGENTS.md

Instructions for future AI coding agents working on this portfolio.

## Architecture Conventions

- Use the Next.js App Router. Keep route-level files in `app/` small and declarative.
- Keep portfolio content in `data/portfolio.ts` unless the content needs runtime behavior.
- Place page sections in `components/site/` and reusable primitives in `components/ui/`.
- Preserve static export compatibility. Do not introduce server actions, route handlers, dynamic server rendering, or image optimization that requires a Next server.
- Keep GitHub Pages support intact. `next.config.ts` owns `output: "export"`, `trailingSlash`, `images.unoptimized`, and `basePath` handling.

## Coding Style

- TypeScript must remain strict. Prefer explicit domain types for content structures.
- Use Tailwind utilities and the existing `cn()` helper for class composition.
- Follow the current component style: small components, clear props, accessible labels, and minimal comments.
- Add comments only for architectural decisions or non-obvious behavior.
- Do not create giant files. If a component grows past roughly 180-220 lines, split it by responsibility.

## Component Organization

- `components/site/` is for portfolio-specific sections such as hero, timeline, projects, skills, and contact.
- `components/ui/` is for reusable shadcn/ui-style primitives such as buttons, badges, cards, inputs, and dialogs.
- Keep animation wrappers reusable where possible, for example `MotionSection`.
- Do not duplicate content arrays inside components. Add or update data in `data/portfolio.ts`.

## Animation Guidelines

- Use Framer Motion for entrance, hover, filtering, and small atmospheric animations.
- Keep animations subtle and professional. Favor small transforms, opacity, blur, and staggered reveals.
- Always respect reduced motion. Global CSS already includes a reduced-motion fallback; avoid adding animations that bypass it.
- Do not add distracting effects that compete with readability.

## Responsiveness Requirements

- Every section must work from 320px mobile widths through large desktop.
- Navigation must remain usable on mobile and desktop.
- Avoid fixed-width text blocks that overflow. Use responsive grids, wrapping, and max-widths.
- Test key changes at mobile and desktop sizes before handing off.

## Reusable Component Rules

- Reach for existing UI primitives before creating new one-off controls.
- If a style pattern appears in three places, consider a reusable component.
- Keep primitives generic. Portfolio-specific wording and layouts belong in `components/site/`.
- Avoid nested cards and decorative wrappers that make the interface feel bulky.

## Accessibility Requirements

- Interactive elements need accessible names.
- External links should use `target="_blank"` with `rel="noreferrer"`.
- Maintain visible focus states through the existing button and link styles.
- Preserve semantic headings and section IDs for keyboard and screen-reader navigation.
- Keep contrast strong in both dark and light modes.

## Performance Requirements

- Preserve static export and avoid client-side dependencies unless they materially improve the experience.
- Use client components only when interactivity or animation requires them.
- Avoid large images, unbounded canvas effects, and excessive animation loops.
- Keep public assets optimized and reference them through the configured base path when needed.

## Deployment Requirements

- Before delivery, run `npm run typecheck`, `npm run lint`, and `npm run build` when dependencies are available.
- The GitHub Actions workflow must continue uploading `./out` with `actions/upload-pages-artifact`.
- If this becomes a project page instead of `*.github.io`, do not hard-code the repo name in source files; use `NEXT_PUBLIC_BASE_PATH`.
