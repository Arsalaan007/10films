# Ten Films — website

Next.js (App Router) one-page site for Ten Films. Static export, no server needed.

## Run
    npm install
    npm run dev        # http://localhost:3000
    npm run build      # static site written to /out — upload anywhere

## Videos — fastest loading (480p / 720p)
Every film autoplays muted when it scrolls into view and stops when it leaves. Visitors switch 480p / 720p with the toggle (remembered per browser, 480p by default).

- **Self-hosted (fastest):** download each film from Vimeo into `raw-videos/<vimeoID>.mp4`, then run
  `bash scripts/encode-videos.sh`. It writes `public/videos/<id>-480.mp4`, `<id>-720.mp4` and `<id>.jpg`
  (H.264, faststart). Rebuild and those films are served from your own host automatically.
- **Fallback:** films without local files play from Vimeo (480p maps to Vimeo's 540p — Vimeo has no 480p).
  Vimeo only honours the quality setting on a paid Vimeo plan.

Put the site behind a CDN (Cloudflare / Vercel / Netlify) so the MP4s are cached close to visitors.

## Edit content
- `src/data/films.ts` — every film, same order as 10films.tv. Change `category` to re-sort the filters.
- `src/data/site.ts` — hero film, address, socials, awards, partner logos. Add `email` / `phone` and they appear in Contact.
- Colours: top of `src/app/globals.css`. Logo: `src/components/Logo.tsx`.
- Menu backdrop: `public/menu-bg.jpg` (generated placeholder). Replace with a Ten Films behind-the-scenes still, same filename, ~1800px wide.

Award and partner logos load from the existing 10films.tv uploads — copy them into /public before the old site goes down.
