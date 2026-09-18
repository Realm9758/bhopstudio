# bhopstudio.com

One page: I make Mac apps. The page is a shop shelf, and each app is a printed
box standing on it. Today there is one box, Floodtide.

Next.js 16 (App Router) · TypeScript · plain CSS · no UI framework.

---

## Running locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Where things live

| Path | What |
|---|---|
| `content/site.ts` | **All copy**, including each app's box, price label and back panel. Edit text here, never in the components. |
| `components/Shelf.tsx` | The shelving unit and the 3D box: drag it, tap it, or use the button to turn it over. |
| `app/page.tsx` | Page order: the shelf, the Read Me First leaflet, the footer. |
| `app/globals.css` | The whole look, materials at the top. |
| `scripts/make-textures.py` | Renders the pegboard, panel, steel and carton textures into `public/tex/`. |
| `PRODUCT.md` | What the page may and may not claim. |
| `next.config.ts` | The product zones (/floodtide, /redock, /ironclad) and the /uptide redirect. |

## Adding an app

1. Add an entry to `apps` in `content/site.ts` (name, icon in `public/`, price, back panel).
2. Add its path to `ZONES` in `next.config.ts`, or the link is a 404.
3. The page renders `apps[0]` on the shelf today; a second box needs `Shelf` to map over `apps`.

## Keeping it true

The Floodtide facts on the box and the price strip (price, trial, requirements)
are copied from the Floodtide site. When they change there, change them in
`content/site.ts`. No reviews, counts or customers appear on this page unless
they are real.

## Regenerating the textures

```bash
python3 scripts/make-textures.py
cd public/tex && for f in *.png; do cwebp -q 92 "$f" -o "${f%.png}.webp"; done && rm *.png
```

## Deploying

Vercel project `bhopstudio`. A push to `main` deploys. The domain is registered
at Squarespace with DNS there: only the `A` and `www` records point at Vercel.
Leave `MX`, `SPF` and the Google verification records alone or email breaks.
