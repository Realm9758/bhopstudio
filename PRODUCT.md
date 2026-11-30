# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Mac users who met one of the apps first.** They searched for a MacUpdater replacement, saw Floodtide on a list, or were sent a link, and they come to bhopstudio.com to see who makes it and whether that person is serious. Their job: decide the maker is trustworthy enough to install software from, then get to the app.
- **Search engines.** The homepage holds whatever authority bhopstudio.com has. Every product lives at a path on this domain (bhopstudio.com/floodtide) so it inherits that authority through the homepage's links.

## Product Purpose

bhopstudio.com is the home of a small studio that makes Mac apps. It is a single landing page, not a site: it says what bhopstudio is, shows the apps, and hands each visitor to the app's own page. Success is a visitor who arrives cold, understands in seconds that this is a Mac app maker, and clicks through to an app.

The page lists two apps, each on its own shelf: Floodtide, then Redock (added 30 November 2026). More can join; every app is another shelf on the same unit, not a redesign.

## Positioning

A small studio making Mac apps, talking as "we" (changed from first person singular on 30 November 2026 at the owner's request). The apps are small, careful utilities that explain themselves plainly. Floodtide is the proof: it reads each app's own update source (Sparkle feeds, Homebrew, GitHub Releases) instead of a hand-kept database, which is the thing that killed MacUpdater.

## Operating Context

- Visitors arrive on a Mac more often than not, frequently from the Floodtide page, a Homebrew listing, an alternatives list or a search result.
- Each app has its own full site at a path on this domain, served by a separate Vercel deployment through a rewrite. The landing page links out to it; it never duplicates the app's sales page.

## Capabilities and Constraints

- Next.js 16 App Router, TypeScript, plain CSS. Vercel project `bhopstudio`, deploys on push to `main` of github.com/Realm9758/bhopstudio.
- The ZONES rewrites in `next.config.ts` (/redock, /ironclad, /floodtide) and the /uptide to /floodtide redirects must keep working. Ironclad stays reachable at its path but is not listed on the page.
- The `vibecoded-verification` meta tag in the root layout must stay (Ironclad's domain proof).
- robots.ts and the sitemap keep declaring each product's own sitemap.
- One page. No services, no contact form. The old AI automation and websites offer is retired.
- Copy is en-GB. No em dashes anywhere, in copy, comments or commit messages.
- Floodtide facts that may be stated: Mac app updater and MacUpdater replacement; checks apps through Sparkle, Homebrew and GitHub, then updates the ones you choose; keeps a backup you can restore; £10.99 once for 3 Macs, including all 1.x updates; 14-day free trial, no card or account needed; no subscription required; runs on macOS 13 Ventura or later, Apple silicon and Intel; current version 1.2.11 (September 2026). Sources: price, seats and trial in `lib/commercial.json` in the Floodtide repo; requirements, trial terms, backups and the 1.x promise in the hero of `site/app/page.tsx` there.

## Brand Commitments

- Name is written lowercase: **bhopstudio**. The caret (^) is the mark: the wordmark is bhop^studio and the favicon is a caret.
- First person plural. The page speaks as "we"; the leaflet is signed by Raf and contact is raf@bhopstudio.com, shown as a plain email link.
- Each app's own identity (Floodtide's blue icon and nautical chart site, Redock's graphite and blue icon) belongs to that app. The studio page shows the icon and screenshots as the app's, without adopting its palette as the studio's.

## Evidence on Hand

- Floodtide app icon: `floodtide-icon-1024.png`, `floodtide-icon-512.png` in the Floodtide site's `public/`.
- Real screenshots: `floodtide-updates.jpg` (1400x880, Updates page), `floodtide-allapps.jpg` (1100x696).
- A short screen recording: `floodtide-pass.mp4` with `floodtide-pass-poster.jpg`.
- Redock facts that may be stated: a window manager for the Mac; snaps windows by keyboard shortcut or by dragging to a screen edge; saves a layout across displays and restores it when the same displays reconnect (Pro); clipboard history; free to use, with a 14-day trial of everything in Pro, no card or account; £4.99 once for 3 Macs, all future updates; runs on macOS 13 or later, Apple silicon and Intel. Source: `PRODUCT.md` and the hero in the Redock site repo (window-snap-pro-site).
- Redock app icon from the app's asset catalogue; `redock-snapping.webp` is a real capture of the Snapping settings in Redock 1.9.4.
- No testimonials, press quotes, customer counts or download figures are confirmed for this page. Do not invent or quote any.

## Product Principles

1. The apps are the content. The studio exists to present them, never to upstage them.
2. Say what is true and nothing more; plain sentences over promises.
3. One page that scales from one app to many without changing shape.
4. Every link that matters points at a product path on this domain.
