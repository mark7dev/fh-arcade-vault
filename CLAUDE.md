# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Project

Arcade Vault: platform to play games online and compete for the highest score. The README is in Spanish.

Current state: global theme and fonts in place; `app/page.tsx` shows only the hero. No games, scoring, persistence or auth yet. `references/templates/` holds the static HTML/JSX prototypes the app must look like (excluded from ESLint).

## Workflow: Spec Driven Design

Features are built with the `/spec` and `/spec-impl` skills from [Klerith/fernando-skills](https://github.com/Klerith/fernando-skills): write the spec first, then implement from it. If the skills are not available, install them with:

```bash
npx skills@latest add Klerith/fernando-skills
```

No test framework is configured, so there is no way to run tests or a single test.

## Skills
Usa siempre /frontend-design para diseñar la interfaz de usuario.

## Architecture

Next.js 16 App Router, React 19, TypeScript (strict). `@/*` resolves to the repo root.

`next.config.ts` changes default behavior:

- `cacheComponents: true`: data fetching is dynamic by default and caching is opt-in through `use cache`, `cacheLife` and `cacheTag`. Routes prerender a static shell and stream dynamic content. The `dynamic`, `dynamicParams`, `revalidate`, `fetchCache` and `runtime` route segment configs are not supported. Client navigation keeps previous routes mounted in React `<Activity>`, so component state survives navigating away and back, and effects are cleaned up and re-run. This matters for game loops, timers and input listeners.
- `partialPrefetching: true`: links prefetch one reusable App Shell per route. Use `<Link prefetch={true}>` to also prefetch URL-specific content.
- Tailwind v4 runs through the `@tailwindcss/turbopack` loader rule, not PostCSS. There is no `tailwind.config.*`; theme tokens live in `:root` and `@theme` in `app/globals.css`.
- Preflight is deliberately not imported, so the prototypes render identically. Reuse the existing component classes (`.btn`, `.card`, `.av-*`) before writing new styles.
