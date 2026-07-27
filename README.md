Portfolio site — Next.js (App Router) + Tailwind CSS, deployed on Vercel.

Today's scope is the template/skeleton: the five-section "track listing" structure and all four interactions (intro gate, hero piano nav, sticky/expanding header, waveform scroll indicator) are wired up with placeholder copy. Real case studies, songs, and copy get added via the content files below.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Content

- `content/case-studies/*.md` — one file per case study. Frontmatter: `title`, `tags` (`growth` / `product` / `ecom`), `summary`. Body is markdown, rendered under the summary. The **growth** section shows studies tagged `growth` or `ecom`; the **product** section shows studies tagged `product`.
- `content/tracks.json` — array of `{ title, link, genre }` for the music/b-side section (originals, covers, videos).

## Design tokens

Colors and fonts live in `theme/tokens.ts` (colors) and `tailwind.config.ts` (colors + font families), not hardcoded in components — nudge the palette or type choices there.

- `ink` / `ink-soft` / `stone` / `signal` / `signal-dim` / `text-secondary-on-dark` — see `theme/tokens.ts` for hex values and intended usage.
- Fonts: Fraunces (display), Inter (body), JetBrains Mono (data/tags/timecodes), loaded via `next/font/google` in `app/layout.tsx`.

## Placeholders to replace later

- `download cv →` link (`components/OverviewContent.tsx`) points at `https://www.google.com` until a real CV is hosted.
- Overview bio, connect socials, and hero metric line are placeholder copy.
- Case study markdown files and `tracks.json` entries are all placeholder content.

## Deploy

Deploys on [Vercel](https://vercel.com/new) with zero config.
