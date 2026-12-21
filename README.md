# Two Face Mafia website

One-page artist site. Next.js, TypeScript, Tailwind. No database, keys or tracking.

- `npm install`, then `npm run dev` and open http://localhost:3300
- `npm run build` makes the production build

## Changing things

- **Releases, beats, videos, shows, bio, links:** `src/content/site.ts`
- **New release:** add it at the top of `releases` and save a square cover as `public/art/<slug>.jpg`
- **Shows:** add one to `shows` and the section and menu link appear
- **Hero photos:** replace the originals in `assets-src`, adjust the positions in `scripts/make-hero.mjs`, run `npm run images`

Sources for every fact are in `docs/SPEC.md`.
