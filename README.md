# portfolio

Personal portfolio for Heytor Victor ([heytor.dev](https://heytor.dev)).

## Requirements

- Node.js 22+

If the local `.next` directory is unwritable, run with `NEXT_DIST_DIR=.next-build` for
both `npm run build` and `npm run start` (the two must match).

## Scripts

- `npm run dev` — local development
- `npm run build` — production build
- `npm run start` — serve the production build. The app uses
  `output: "standalone"` (see `next.config.mjs`), so `next start` doesn't work;
  `npm run start` runs `scripts/start-standalone.mjs`, which copies the
  `public/` and `<distDir>/static` assets next to the standalone `server.js`
  (the same assets the Dockerfile copies for the container image) and starts
  it. Always run `npm run build` first.
- `npm run lint` — ESLint (next/core-web-vitals)
- `npm test` — Vitest unit/component/architecture tests
- `npm run resume` — rebuild `resume/resume.tex` and `public/resume.pdf`
  from the JSON files. Commit both with the content change. CI recompiles
  with pinned Tectonic 0.17.0 and fails if either file drifted. The first
  run downloads the binary into gitignored `.tools/`.

## Docker

`docker compose up --build` builds the production image from `Dockerfile` and
serves it on <http://localhost:3000>. There is no source bind-mount, so the
container always runs the image that was built, matching production.
