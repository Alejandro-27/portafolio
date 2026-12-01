# AGENTS.md

v0-generated personal portfolio. Next.js 16 App Router + React 19, TypeScript, Tailwind v4, shadcn/ui ("new-york"). Single page, no backend/DB/CMS and no test suite.

## Commands

- `pnpm dev` / `pnpm build` / `pnpm start` are the only scripts.
- No test, typecheck, or format script. Use `npx tsc --noEmit` for a type check; `pnpm build` does not catch type errors (see config quirks).
- `pnpm lint` is broken: the `eslint .` script exists but ESLint is not a dependency and there is no ESLint config. Do not claim lint passes.

## Config quirks

- `next.config.mjs`: `typescript.ignoreBuildErrors: true` (builds pass with type errors) and `images.unoptimized: true`. Images are plain `<img>` tags with remote URLs (GitHub avatar), so no `remotePatterns` config is needed.
- Tailwind v4 CSS-first: no `tailwind.config.js`; the theme is OKLCH CSS variables in `app/globals.css` under `@theme inline`. `styles/globals.css` is unused — layout imports `app/globals.css`. Dark mode is a `.dark` class managed by next-themes; prefer the CSS variables over hardcoded palette classes.
- `@/*` maps to the repo root (tsconfig `paths`). `pnpm-workspace.yaml` only sets `allowBuilds: sharp: true` — this is not a monorepo.
- `next-env.d.ts` imports generated `./.next/dev/types/routes.d.ts`; on a fresh clone with no `.next`, run `pnpm dev` or `pnpm build` once before `tsc --noEmit`.
- `tsconfig.tsbuildinfo` is tracked despite `incremental: true`; delete it if typecheck results look stale.
- Fonts come from `next/font/google` (Inter + Geist Mono) and are downloaded at build time — offline builds may fail.

## Where to edit

- `app/page.tsx` composes the page from six sections in `components/` (navbar, hero, tech-stack, infrastructure, projects, cta). All copy lives in `lib/i18n.ts` (ES/EN dictionaries); components read it through `useLanguage()` from `components/language-provider.tsx`. There is no CMS or API at runtime.
- The language provider defaults to Spanish, persists the choice in `localStorage` under `lang`, and syncs `<html lang>`. It does not change `<title>` (Next re-applies the static metadata), so the tab title stays Spanish.
- Project descriptions in `components/projects-section.tsx` are GitHub's own text and are not translated.
- Project cards in `components/projects-section.tsx` are a 2026-11-30 snapshot of `https://api.github.com/users/Alejandro-27/repos`: real names, languages, descriptions, stars and demo URLs. Refresh from that endpoint; do not invent features or entries. Forks, the profile repo and this portfolio repo are intentionally excluded.
- Nav links are hash anchors; keep section `id`s in sync: `#inicio`, `#stack`, `#infraestructura`, `#proyectos`, `#contacto`.
- `components/ui/*` are shadcn-generated primitives; edit top-level `components/*` for site content. Root layout wraps the app in `components/theme-provider.tsx`; `cn()` is in `lib/utils.ts`.
- Ignore the unused shadcn leftovers `components/ui/use-mobile.tsx`, `components/ui/use-toast.ts`, and `components/ui/toaster.tsx` — the live hooks are `hooks/use-mobile.ts` and `hooks/use-toast.ts`; `components/ui/sonner.tsx` is also not mounted.
- Mobile nav is a native `<dialog>` drawer in `components/navbar.tsx`, styled via `.mobile-drawer` in `app/globals.css`. Escape, focus restore and the top layer come from the dialog; the body scroll lock is manual in `openMenu`/`handleClose`.
- The hero gradient in `components/hero-section.tsx` comes from `--hero-gradient` / `--hero-glow` in `app/globals.css`; both themes define them. Keep hero text on theme tokens (`text-foreground`, `text-muted-foreground`) so light mode applies to the whole page.
- The hero CTAs (GitHub / GitLab) live in `components/hero-section.tsx`; they are full width on mobile and `min-w-[11rem]` on `sm+`. Icons use the Button's built-in `gap-2`, so do not add `mr-*` to them.

## Style

- Default UI copy is Spanish and English is a full translation; both live in `lib/i18n.ts`. When adding text, add it to both dictionaries (`en` is typed against `es`, so a missing key fails `tsc`).
