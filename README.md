# bhopstudio.com

Marketing site for bhopstudio — AI automation & website design.

Next.js 16 (App Router) · TypeScript · plain CSS custom properties · no UI framework.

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
| `content/site.ts` | **All copy.** Edit text here, never in components. |
| `app/globals.css` | The whole design system — tokens at the top. |
| `app/page.tsx` | Page structure / section order. |
| `app/actions.ts` | Contact form server action (validation + sending). |
| `components/RunPanel.tsx` | The looping automation demo in the hero. |
| `app/icon.svg` | Favicon (the caret). |

---

## ⚠️ Claims that need your sign-off

`content/site.ts` marks these with `SIGN-OFF:` comments. Nothing on the site is
invented proof — there are no fake clients, testimonials or counts — but these
statements are about *you* and need confirming before launch:

- **"Years hands-on with AI"** — from what you told me. Adjust if you'd rather state a number.
- **"available for work"** (nav status) — change when you're booked up.
- **"Fixed quote agreed before work starts — no hourly surprises"** — only keep if you'll hold to it.
- **"Free, and no pitch at the end"** (discovery call) — same.
- **"Your accounts, your code, no lock-in"** — same.
- **`~6 hrs/week` in the hero demo** — labelled "illustrative example" on the page. Change or remove if you'd rather not imply a figure.
- **Footer** — add a company number / registered address if you have one.

---

## Enabling the contact form

Until a key is set, the form validates properly and then tells visitors to email
`raf@bhopstudio.com` directly. It never silently drops a message.

### Stage 1 — working in ~5 minutes, no DNS changes

1. Sign up at **[resend.com](https://resend.com)** — free tier is 3,000 emails/month.
   **Sign up using `raf@bhopstudio.com`.** This matters: without a verified
   domain, Resend's shared sender can only deliver to the address on the account.
2. Create an API key: **API Keys → Create**.
3. Add it to Vercel: **Project → Settings → Environment Variables**
   - Name: `RESEND_API_KEY`
   - Value: the key
   - Apply to Production, Preview and Development.
4. Redeploy. The form now sends.

For local testing, put the same key in a `.env.local` file (see `.env.example`).

### Stage 2 — send from your own domain (optional, do it later)

Nicer sender address and better deliverability.

1. In Resend: **Domains → Add Domain** → enter **`send.bhopstudio.com`**
   (the subdomain, *not* `bhopstudio.com`).
2. Resend shows a set of DNS records. Add them in **Squarespace → Settings →
   Domains → bhopstudio.com → DNS Settings**, copying Resend's values exactly.
3. Once verified, add one more Vercel environment variable:
   `CONTACT_FROM=bhopstudio <hello@send.bhopstudio.com>`

> ⚠️ **Use the `send.` subdomain, not the root domain.** Your Google Workspace
> email runs off `bhopstudio.com`'s root `MX` and `SPF` records. Verifying the
> subdomain adds records under `send.bhopstudio.com` only and cannot disturb
> them. Verifying the *root* domain would ask you to change SPF at the root,
> which risks breaking your email. Never delete or edit the existing
> `MX → smtp.google.com` record or the `v=spf1 include:_spf.google.com` TXT record.

---

## Deploying

### 1. Vercel

1. [vercel.com/new](https://vercel.com/new) → import `Realm9758/bhopstudio`.
2. Framework preset is detected automatically. No build settings to change.
3. Add `RESEND_API_KEY` (above) before or after the first deploy.
4. Deploy. You get a `*.vercel.app` URL immediately.

### 2. Point the domain at it

The domain is registered at **Squarespace**, DNS served by Squarespace
nameservers, and there's currently a Squarespace "Coming Soon" page on it.
You do **not** need to transfer the domain — just change two records.

1. In Vercel: **Project → Settings → Domains** → add `bhopstudio.com` and
   `www.bhopstudio.com`. Vercel shows you the exact record values.
2. In **Squarespace → Settings → Domains → bhopstudio.com → DNS Settings**:
   - Replace the four `A` records for `@` with the single `A` record Vercel gives you.
   - Point the `www` `CNAME` at the Vercel target instead of `ext-sq.squarespace.com`.
3. Wait for propagation (usually minutes).

> ⚠️ **Only touch the `A` and `www CNAME` records.** Leave `MX`, `SPF`/`TXT`
> and any Google verification records exactly as they are, or email breaks.

Verify afterwards:

```bash
dig +short A bhopstudio.com          # should show Vercel's IP
dig +short MX bhopstudio.com         # must STILL show smtp.google.com
```

### Transferring the registrar (optional)

The domain was registered 2026-07-22, so ICANN's 60-day transfer lock lifts
around **2026-09-20**. After that you could move it to Cloudflare Registrar for
cheaper renewals. Purely a cost decision — nothing about the site requires it.

If you ever move nameservers to Cloudflare, **recreate the MX and SPF records
there first**, and set the website records to **DNS only (grey cloud)**, not
Proxied — proxying in front of Vercel causes redirect loops.

---

## Notes

- The site is fully static apart from the contact form's server action.
- Scroll reveals are guarded behind a `.js` class set before first paint, so a
  JS failure leaves content visible rather than blank.
- The hero demo uses fixed timings (no `Math.random`/`Date.now`) to avoid
  hydration mismatches, and renders complete and still under
  `prefers-reduced-motion`.
- The contact form has a honeypot field and length caps on every input.
