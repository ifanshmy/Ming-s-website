# Ming Hui — portfolio

Personal portfolio of **Wong Ming Hui**, Mechanical & Manufacturing Engineering student at UKM.
A pastel travel-journal redesign ("Moment Made Mine") of her Wix site, built as a fast static site for Netlify.

- **Stack:** Next.js 16 (App Router, static export) · TypeScript · Tailwind CSS 4 · MDX · Lenis + GSAP ScrollTrigger + Motion
- **Signature moment:** pastel contour lines behind the hero that swell toward the cursor (2D canvas, paused off-screen, frozen for reduced motion)
- **Pages** (mirroring the original Wix site, with every photo in its original section):
  home (hero, our projects slideshow, about, highlights, course projects, my thoughts, through my eyes, contact),
  the Things Sentral projects page `/work/snapwatt/`, 3 course-project pages, a journal post, 404
- **Extras:** EN / BM / 中文 switch (strings in `src/content/site.ts`, rendered by `<T>` in `src/lib/i18n.tsx`), generated ambient music with an on/off button (`src/lib/ambient.ts`), custom sparkle + camera cursor (`src/components/Cursor.tsx`)

## Edit the content

| What | Where |
| --- | --- |
| Name, bio, stats, links, highlights, travel photos, projects | `src/content/site.ts` |
| Case-study text | `src/content/work/<slug>.mdx` |
| Journal posts | `src/content/journal/<slug>.mdx` (and add it to `journal.posts` + `src/content/journal/index.ts`) |
| Colours and fonts | tokens at the top of `src/app/globals.css` (+ `site.og` for the share image) |
| Photos | `public/photos` — rebuild with `python3 scripts/optimize-photos.py <originals-folder>` after editing `scripts/photo-map.tsv` |

Search for `TODO` to find copy that still needs confirming.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in ./out
npm test           # Playwright + axe: 6 widths x every page, menu, form, lightbox
```

## Deploy on Netlify

1. Netlify → **Add new site → Import an existing project → GitHub** → pick this repo.
2. Netlify reads `netlify.toml` (build `npm run build`, publish `out`). Click **Deploy**.
3. **Forms:** in *Site configuration → Forms*, enable form detection, then redeploy. Messages from the contact form appear under *Forms → contact* (turn on email notifications there).
4. Put the live URL in `site.url` in `src/content/site.ts` so share links and the sitemap are correct.
