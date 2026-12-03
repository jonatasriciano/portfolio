# jonatassilveira.dev

Portfolio of Jonatas Silveira. Next.js (App Router) + TypeScript + Tailwind, statically exported.

- English at `/`, Brazilian Portuguese at `/pt`. Copy lives in `content/en.ts` and `content/pt.ts`; `pt` is typed as `Dict`, so a missing or extra key fails the build.
- Hero: `scripts/render-hero.py` builds the before/after room images from `content/masks.json`.
- Client screenshots: `npm run screenshots` (Playwright, WebP to `public/work/`).
- OG images: `npm run og -- http://localhost:3190` against a served build.
- Tests: `npm run build && npm test`.
- Optional: `public/me.jpg` (headshot, else a "JS" monogram) and `public/cv.pdf` (CV button shows only if present).
