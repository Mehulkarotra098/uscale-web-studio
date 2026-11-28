# SEO, AEO, GEO and launch

## Keep what ranks

- Every old URL keeps working at the same address, trailing slash included. Titles, metas and
  canonicals stay unless a change is logged in `docs/seo-changes.md`.
- Redirect old platform URLs (WordPress `/tag/`, `/author/`, `*/feed/`, `/page/n/`) to their nearest
  new home; on Vercel with `trailingSlash`, use `:slug/` patterns.
- Don't change something that already works just to fit a keyword. Decide as the SEO specialist and
  say why afterwards.
- Thin pages on a weak domain don't rank: no mass category or city pages without real substance.

## Build it in

- One H1 per page; headings never skip levels.
- Title case and keyword-led page titles; meta descriptions under 160 characters.
- A JSON-LD graph from one data file:
  - Organization / LocalBusiness / ProfessionalService, Person for the founder, WebSite, WebPage, BreadcrumbList
  - FAQPage only for visible FAQs
  - ImageObject with licence fields, Product only with real data
  - Never an invented rating
- `sitemap.xml`, `robots.txt` allowing AI crawlers, `llms.txt` (and `llms-full.txt`) summarising the
  business, an RSS feed where there's a blog.
- Every block that became a visual keeps its words in the markup.
- OG image per page; the share preview shows the real logo.
- Lighthouse SEO 100 on the review link.
- Vercel Web Analytics or GA4. The GA tag goes only on the real domain, never on previews or local
  builds: test loads inflated the numbers once.

## Consent

- The cookie question only where the law needs it: EU/EEA, UK, Switzerland, Quebec (by time zone,
  plus Consent Mode region defaults). Elsewhere, analytics counts with a "Change cookie choice" link
  in the footer and on /privacy. Global Privacy Control means off everywhere.
- Re-check before India's DPDP consent duties start (around 2027).

## Before launch

- The preview stays `noindex` (an `X-Robots-Tag` header in `vercel.json`) until launch.
- Unconfirmed facts are blocked. Forms reach a real inbox (or WhatsApp), and the numbers open the right chat.
- "Designed by U Scale" in the footer, beside the copyright line, linking to https://uscale.in/
  (new tab, `rel="noopener"`, followed).
- The image licence page exists if images carry a WebStatement.

## Going live

- **Production deploys, merges and DNS are the owner's actions.** Prepare the exact steps; ask before
  anything production-facing, every time.
- Vercel DNS on GoDaddy: an `A @` record pointing at Vercel, a `CNAME www` at the project's
  vercel-dns host (GoDaddy rejects a trailing dot on A values and needs one on CNAME values), and
  www → apex 308. Keep the old A record written down as the rollback.
- After launch:
  - verify every page returns 200, with analytics, old URLs, http→https, and forms
  - submit the sitemap in Search Console and push IndexNow
  - give the owner a short list of URLs to "Request indexing" (new pages and home first)
  - recheck the index in about a week
- Search Console shows Enhancements only once Google crawls the real verified domain. Never use the
  Removals tool on live pages.
- Each production push adds a deployment; prune old ones now and then (the Hobby plan has limits).
