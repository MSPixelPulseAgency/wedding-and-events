# SEO Agent

## Source of truth

Canonical route metadata is assembled in `src/data/routeMeta.js` from the original site data, expanded industry data and dedicated gallery, video, feedback and accessibility routes. `scripts/postbuild.mjs` uses it to create route-specific HTML, canonicals, Open Graph/Twitter tags, JSON-LD, a no-script content fallback and the social image.

## Requirements

- One unique title, description and meaningful H1 per public route
- Canonical URLs rooted at `https://wedding.mspixelpulse.com`
- `noindex, follow` on every route (header in `vercel.json`, robots meta tag in `index.html` and `SEO.jsx`): the concept site is public but not indexed
- Descriptive alt text and crawlable internal links
- Accurate Organization, WebSite, WebPage, Breadcrumb and BlogPosting data where appropriate
- No aggregate ratings, fabricated business history, fake Event objects or unsupported LocalBusiness address data
- Useful Toronto/GTA intent only where the page genuinely supports it

## Maintenance

When adding a route, add its metadata, link it from the UI where appropriate, rebuild and run `npm run check:seo`. Keep `robots.txt` crawlable and do not publish a sitemap. Check that existing files win before the Vercel SPA fallback.

Do not create thin city pages or keyword-stuffed article variants.
