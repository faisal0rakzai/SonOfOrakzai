# Mission & Vision SEO implementation report

## Implementation status

The Mission & Vision page SEO changes are implemented in the existing React/Vite project and committed locally in commit `e1e9fe6d` (`Optimize mission vision page SEO`). The configured GitHub remote could not be pushed from this environment because no GitHub authentication or connector session is available. The live site therefore still needs the commit to be pushed before the new metadata can be verified publicly.

## SEO audit findings

Before the update, the live page returned HTTP 200 and was present in `sitemap.xml`, but it used a generic Mission & Vision title and description. The raw HTML contained one H1 and the shared Organization/WebSite JSON-LD, but it did not contain a page-specific WebPage and BreadcrumbList schema for this route. The page also had only a Home breadcrumb link rather than a broader set of relevant internal links.

## Completed implementation

- Set the exact SEO title to `Orakzai Foundation | Mission, Vision & Humanitarian Goals`.
- Set the exact meta description requested by the brief. It is 158 characters long.
- Added all eight requested primary keywords to the route SEO configuration and client-side metadata.
- Set the canonical URL to `https://www.orakzai.org/mission-vision`.
- Preserved one semantic H1: `Our Mission & Vision`.
- Preserved the existing H2/H3 structure, mission statements, vision statements, statistics, pillar descriptions, roadmap milestones, founding principle and CTA destinations.
- Added crawlable internal links to Home, About, Our Story, Programs and Leadership.
- Added Open Graph title, description, URL, site name, image, image dimensions, type and alt text through the shared prerender pipeline.
- Added Twitter/X summary-large-image metadata with matching title, description, URL, image and alt text.
- Added page-specific JSON-LD containing `WebPage`, `BreadcrumbList` and `ImageObject` entities.
- Connected the page to the existing Organization entity through `publisher`, `about` and the shared `@id` values.
- Kept the page indexable and included it in the XML sitemap through the existing `ROUTE_SEO` indexable route list.
- Kept robots output crawlable with `Allow: /` and the sitemap declaration.
- The page has no content images in its body. Its share image is the existing 1200×630 `og-image-v2.png`, so no new image file or unverified filename was introduced.

## Files changed

- `artifacts/son-of-orakzai/src/seo.ts`
- `artifacts/son-of-orakzai/scripts/prerender.mjs`
- `artifacts/son-of-orakzai/src/pages/mission-vision.tsx`

## Validation performed

- `node --check scripts/prerender.mjs` passed.
- `git diff --check` passed.
- Static checks passed for the exact title, description length, eight keywords, indexable route, Organization-linked WebPage schema, BreadcrumbList schema, one H1, required internal links and preserved CTAs.
- Existing content markers were checked for the mission, dual mandate, pillars, four statistics, five roadmap years and both CTA routes.
- The production Vite build could not run in this sandbox because the existing dependency tree is missing Rollup's optional native package `@rollup/rollup-linux-arm64-gnu`. Reinstalling dependencies was intentionally declined to avoid destructive dependency changes.

## Google Search Console indexing readiness

### Ready in source

The route is ready for indexing once the commit is deployed. It has a stable canonical URL, index/follow robots metadata, meaningful prerendered content, one H1, a valid heading hierarchy, Open Graph/Twitter metadata, Organization-linked structured data, a BreadcrumbList, internal links and sitemap inclusion.

### Required after deployment

1. Push local commit `e1e9fe6d` to `origin/main` or deploy the same source through the configured Vercel project.
2. Confirm `https://www.orakzai.org/mission-vision` returns HTTP 200.
3. Inspect the raw response, without JavaScript, for the requested title, description, canonical URL, OG/Twitter tags and JSON-LD IDs `organization-schema`, `website-schema` and `mission-vision-page-jsonld`.
4. Confirm `https://www.orakzai.org/sitemap.xml` contains `https://www.orakzai.org/mission-vision`.
5. In Google Search Console, use URL Inspection for the canonical URL and request indexing after the deployed response is visible.
6. Validate the JSON-LD with Google's Rich Results Test or Schema Markup Validator. WebPage and BreadcrumbList are valid structured-data targets; no unsupported NGO-registration claim or invented achievement was added.

### Current public status

The last public audit before this local commit confirmed HTTP 200, a sitemap entry and HTTP 200 for `robots.txt`. Because the GitHub push was blocked by missing authentication, the new metadata and schema are not yet confirmed on the public URL. Google Search Console readiness is therefore **source-ready, deployment-pending**.
