# ziyi-website 🐾

My personal website: who I am, where I've travelled, what I bake, the tiny animals I've met and the things I've built — plus **Mochi**, an LLM-powered cat who answers visitors' questions about me.

## Features

- **Draggable 3D globe** — a dotted canvas globe with paw-print pins on every city I've visited, dashed flight arcs from home, inertia when you let go.
- **Recipe index cards** — tilted cards with washi tape that flip in 3D on hover / tap.
- **Paw-print cursor trail** — little paws follow your mouse, left-right-left.
- **Mochi, the AI cat** — a chat widget backed by `/api/chat`, which calls the Anthropic API with a system prompt built *only* from `lib/profile.ts`, so it can't make things up about me. Per-IP rate limiting, input limits, and a canned-answer fallback when no API key is set.
- Scroll-reveal animations, morphing photo blob, orbiting stickers, rotating hero words, polaroid gallery.
- Responsive and respects `prefers-reduced-motion`.

## Tech

Next.js (App Router) · TypeScript · plain CSS · Canvas 2D · Anthropic API · Vercel

## Editing content

Almost everything lives in **`lib/profile.ts`** — places (with lat/lon), recipes, animal friends, projects, links and extra notes for Mochi. Anything in `[square brackets]` is a placeholder.

- Photo of me: put it at `public/me.jpg` and set `photo: "/me.jpg"`.
- Animal photos: put them in `public/friends/` and set `photo` on each friend.
- Colours and fonts: the variables at the top of `app/globals.css`.

## Run locally

```bash
npm install
cp .env.example .env.local   # add your ANTHROPIC_API_KEY (optional)
npm run dev
```

Open http://localhost:3000.

## Deploy

1. Import this repo on [Vercel](https://vercel.com/new).
2. Add `ANTHROPIC_API_KEY` under Settings → Environment Variables (optional — without it Mochi uses canned answers).
3. Deploy. The API key only ever lives on the server; the browser talks to `/api/chat`.
