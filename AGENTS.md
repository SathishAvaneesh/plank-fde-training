# AGENTS.md

## Project

WorkBot is an enterprise workflow platform built during Plank's AI FDE course. It grows in this
repo week by week. It is a Next.js App Router app written in TypeScript, styled with Tailwind
CSS v4, using shadcn/ui components.

## Commands

Use **pnpm** only. Don't run npm or yarn, and don't commit another lockfile.

| Command                             | What it does                                            |
| ----------------------------------- | ------------------------------------------------------- |
| `pnpm dev`                          | Start the dev server at http://localhost:3000           |
| `pnpm check`                        | ESLint, Prettier, tsc, then `next build`. CI runs this. |
| `pnpm lint`                         | ESLint                                                  |
| `pnpm format`                       | Format every file with Prettier                         |
| `pnpm typecheck`                    | Generate Next.js types, then `tsc --noEmit`             |
| `pnpm build`                        | Production build                                        |
| `pnpm dlx shadcn@latest add <name>` | Add a shadcn/ui component                               |

`pnpm check` must pass before every commit. CI runs it on pushes to `main` and on pull requests.

## Conventions every change must follow

**Where files go**

- `src/app/`: routes only (`page.tsx`, `layout.tsx`, `route.ts`, `loading.tsx`, `error.tsx`).
  Keep these files thin and move logic out to `src/lib/` or `src/components/`.
- `src/components/ui/`: shadcn/ui components. Add them with the shadcn CLI, not by hand. You may
  edit them afterwards; they are our code.
- `src/components/`: the app's own components, in kebab-case files (`workflow-list.tsx`).
- `src/lib/`: shared non-UI code such as data access, helpers and types.
- `public/`: static assets served as-is.
- Import through the `@/` alias (`@/components/ui/button`), not long relative paths.

**Server Components by default**

A Server Component renders on the server and sends no JavaScript to the browser. Every component
is one unless it starts with `"use client"`. Add `"use client"` only when a component needs state,
effects, event handlers or browser APIs, and put it on the smallest leaf component that needs
it, never on a page or layout. Fetch data in Server Components, not in client-side effects.

**One module reads `process.env`**

Only `src/lib/config.ts` may read `process.env`. Everything else imports the typed `config` object
from it. Variables Vercel sets (`VERCEL_*`) get a local fallback. Variables we must set ourselves
are validated there and fail loudly if missing, and are documented in `.env.example`. Secrets
never get the `NEXT_PUBLIC_` prefix, because Next.js inlines those into browser JavaScript.

**Commits**

Keep commits small, each doing one thing, with honest messages. Course verification reads them.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
