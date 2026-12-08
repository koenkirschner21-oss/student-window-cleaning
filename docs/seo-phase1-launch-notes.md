# SEO — Domain prep & indexing controls

Companion to Phase 1 SEO and the custom-domain pre-launch safeguards PR.
Connecting `studentwindowclean.com` is **not** launch authorization.

## Indexing matrix (pre-launch default)

| Host | Indexable? | Mechanism |
| --- | --- | --- |
| `student-window-cleaning.vercel.app` | **No** | `*.vercel.app` permanently noindex via `shouldIndexHostname()` |
| Any Vercel preview (`*.vercel.app`) | **No** | Same app policy + Vercel SSO / platform noindex |
| `studentwindowclean.com` | **No** until launch | `site.publicIndexingAuthorized === false` (default) |
| `www.studentwindowclean.com` | **No** until launch | Same flag; 301 → apex; never indexed as a distinct host |

HTML `robots` meta and `X-Robots-Tag` use the **same** helper so they cannot diverge for a given request host.

`VERCEL_ENV=production` is **not** used to decide indexing.
Attaching a custom domain does **not** enable indexing.

`robots.txt` continues to `Allow: /` so crawlers can fetch pages and observe `noindex`.

## Canonical configuration

| Setting | Value |
| --- | --- |
| `site.url` | `https://studentwindowclean.com` (apex canonical) |
| `site.publicIndexingAuthorized` | `false` (pre-launch) |
| www strategy | 301 redirect to apex in `src/proxy.ts` |
| metadataBase / sitemap / OG / JSON-LD | Driven by `site.url` / `absoluteUrl()` |

Canonical URLs may already name the permanent domain while robots still say `noindex, follow`. That is intentional pre-launch prep — preferred host is declared without inviting indexing.

## Verify pre-launch noindex (all four host classes)

With a local production server (`npm run build && npm run start`):

```bash
for host in \
  student-window-cleaning.vercel.app \
  student-window-cleaning-git-preview.vercel.app \
  studentwindowclean.com \
  www.studentwindowclean.com
do
  echo "=== $host ==="
  curl -sI -H "Host: $host" http://127.0.0.1:3000/ | rg -i 'HTTP/|x-robots|location'
done
```

Expect `x-robots-tag: noindex, follow` on apex/vercel hosts; www should `301` to `https://studentwindowclean.com/` (still non-indexable destination while the flag is false).

Also confirm HTML:

```bash
curl -s -H "Host: studentwindowclean.com" http://127.0.0.1:3000/ \
  | rg -i 'name="robots"|rel="canonical"|studentwindowclean'
```

Expect `noindex, follow` and canonical/OG URLs on `https://studentwindowclean.com`.

## Authorize public indexing (Koen only — do not do this yet)

1. Finish GoDaddy DNS so Vercel shows the domain as valid (apex + www).
2. Confirm HTTPS on both hosts and www → apex redirect in production.
3. Flip **one** explicit switch in `src/lib/site.ts`:
   ```ts
   publicIndexingAuthorized: true,
   ```
4. Deploy to production after approval.
5. Confirm apex HTML robots = `index, follow` and `X-Robots-Tag: index, follow`.
6. Confirm `*.vercel.app` aliases still return `noindex, follow`.
7. Submit sitemap in Search Console for the permanent domain.
8. Add 301s from former Wix URLs; optionally 301 vercel.app → permanent domain.
9. Update Google Business Profile + Facebook website fields.

## Outstanding launch decisions

- Cleaning-plan discount amounts (`$50` / `$100`)
- Gutter-guard product specifications / micro-mesh claims
- Review rating totals vs GBP live counts
- Final Privacy / Terms legal copy
- Production quote email (Resend) configuration
- Whether to 301 the vercel.app host after launch
- GoDaddy DNS cutover timing (Vercel currently Invalid Configuration)
