# Repository Instructions

- This repository contains a Next.js App Router TypeScript application.
- Keep OpenAI calls in server-side routes only; never expose `OPENAI_API_KEY` to client components.
- Prefer small, typed React components and clear Tailwind utility classes.
- Keep prompt-engineering rules centralized in `lib/hybrid-system-prompt.ts`.
- Run `npm run typecheck` or `npm run build` after code changes when dependencies are available.
