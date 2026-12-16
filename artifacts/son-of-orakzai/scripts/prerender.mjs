import { readFile, mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import React from "react";
import { renderToString } from "react-dom/server";
import { createServer } from "vite";

const root = process.cwd();
const output = path.resolve(root, "dist/public");
const server = await createServer({
  configFile: path.resolve(root, "vite.config.ts"),
  mode: "production",
  appType: "custom",
  server: { middlewareMode: true },
});
const esc = (value) => String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");

try {
  const [{ default: App }, seo] = await Promise.all([
    server.ssrLoadModule("/src/App.tsx"),
    server.ssrLoadModule("/src/seo.ts"),
  ]);
  const template = await readFile(path.join(output, "index.html"), "utf8");
  const sitemapRoutes = seo.getIndexableRoutes();

  function insertMeta(html, attribute, name, content) {
    const escapedName = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const pattern = new RegExp(`<meta\\s+[^>]*${attribute}=["']${escapedName}["'][^>]*>`, "i");
    const replacement = `<meta ${attribute}="${esc(name)}" content="${esc(content)}" />`;
    if (pattern.test(html)) return html.replace(pattern, replacement);
    return html.replace("</head>", `    ${replacement}\n  </head>`);
  }

  function withRouteMetadata(html, route) {
    const canonical = `${seo.SITE_ORIGIN}${route.path === "/" ? "/" : route.path}`;
    html = html.replace(/<title>[^<]*<\/title>/i, `<title>${esc(route.title)}</title>`);
    const values = [
      ["name", "description", route.description],
      ["name", "robots", route.indexable ? "index, follow" : "noindex, follow"],
      ["name", "keywords", route.keywords?.join(", ") ?? "Orakzai Foundation, community development, education, humanitarian support"],
      ["property", "og:type", "website"],
      ["property", "og:title", route.title],
      ["property", "og:description", route.description],
      ["property", "og:url", canonical],
      ["property", "og:site_name", seo.SITE_NAME],
      ["property", "og:image", route.socialImage ?? seo.SOCIAL_IMAGE],
      ["property", "og:image:secure_url", route.socialImage ?? seo.SOCIAL_IMAGE],
      ["property", "og:image:alt", route.socialImageAlt ?? "Orakzai Foundation logo on a dark green background"],
      ["property", "og:image:width", String(route.socialImageWidth ?? 1200)],
      ["property", "og:image:height", String(route.socialImageHeight ?? 630)],
      ["property", "og:image:type", route.socialImageType ?? "image/png"],
      ["name", "twitter:card", "summary_large_image"],
      ["name", "twitter:title", route.title],
      ["name", "twitter:description", route.description],
      ["name", "twitter:url", canonical],
      ["name", "twitter:image", route.socialImage ?? seo.SOCIAL_IMAGE],
      ["name", "twitter:image:alt", route.socialImageAlt ?? "Orakzai Foundation logo on a dark green background"],
    ];
    for (const [attribute, name, content] of values) html = insertMeta(html, attribute, name, content);
    html = html.replace(/<link\s+rel=["']canonical["']\s+href=["'][^"']*["']\s*\/>/i, `<link rel="canonical" href="${esc(canonical)}" />`);
    const org = JSON.stringify(seo.buildOrganizationJsonLd()).replaceAll("<", "\\u003c");
    const website = JSON.stringify(seo.buildWebsiteJsonLd()).replaceAll("<", "\\u003c");
    const story = route.path === "/about" ? JSON.stringify(seo.buildOurStoryJsonLd()).replaceAll("<", "\\u003c") : null;
    const missionVision = route.path === "/mission-vision" ? JSON.stringify(seo.buildMissionVisionJsonLd()).replaceAll("<", "\\u003c") : null;
    const impactReports = route.path === "/impact-reports" ? JSON.stringify(seo.buildImpactReportsJsonLd()).replaceAll("<", "\\u003c") : null;
    const fieldOperations = route.path === "/field-operations" ? JSON.stringify(seo.buildFieldOperationsJsonLd()).replaceAll("<", "\\u003c") : null;
    const service = seo.buildServiceJsonLd(route);
    const serviceSchema = service ? JSON.stringify(service).replaceAll("<", "\\u003c") : null;
    const storyScript = story ? `\n    <script type="application/ld+json" id="story-page-jsonld">${story}</script>` : "";
    const missionVisionScript = missionVision ? `\n    <script type="application/ld+json" id="mission-vision-page-jsonld">${missionVision}</script>` : "";
    const impactReportsScript = impactReports ? `\n    <script type="application/ld+json" id="impact-reports-page-jsonld">${impactReports}</script>` : "";
    const fieldOperationsScript = fieldOperations ? `\n    <script type="application/ld+json" id="field-operations-page-jsonld">${fieldOperations}</script>` : "";
    const serviceScript = serviceSchema ? `\n    <script type="application/ld+json" id="service-page-jsonld">${serviceSchema}</script>` : "";
    const newsArticle = seo.buildNewsArticleJsonLd(route);
    const newsArticleSchema = newsArticle ? JSON.stringify(newsArticle).replaceAll("<", "\\u003c") : null;
    const newsArticleScript = newsArticleSchema ? `\n    <script type="application/ld+json" id="news-article-jsonld">${newsArticleSchema}</script>` : "";
    const profile = route.path === "/team/mariahussain" ? JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Person",
      "@id": `${canonical}#person`,
      name: "Maria Hussain",
      jobTitle: "Chief Executive Officer (CEO)",
      description: route.description,
      image: `${seo.SITE_ORIGIN}/team/maria-hussain.jpg`,
      url: canonical,
      worksFor: { "@id": `${seo.SITE_ORIGIN}/#organization`, "@type": "Organization", name: seo.SITE_NAME, url: `${seo.SITE_ORIGIN}/` },
    }).replaceAll("<", "\\u003c") : null;
    const profileScript = profile ? `\n    <script type="application/ld+json" id="profile-jsonld">${profile}</script>` : "";
    const schemas = `<script type="application/ld+json" id="organization-schema">${org}</script>\n    <script type="application/ld+json" id="website-schema">${website}</script>${storyScript}${missionVisionScript}${impactReportsScript}${fieldOperationsScript}${serviceScript}${newsArticleScript}${profileScript}`;
    html = html.replace(/<script\s+type=["']application\/ld\+json["'][\s\S]*?<\/script>\s*<script\s+type=["']application\/ld\+json["'][\s\S]*?<\/script>/i, schemas);
    return html;
  }

  for (const route of seo.ROUTE_SEO) {
    const appMarkup = renderToString(React.createElement(App, { ssrPath: route.path }));
    const rendered = withRouteMetadata(template.replace('<div id="root"></div>', `<div id="root">${appMarkup}</div>`), route);
    const relative = route.path === "/" ? "index.html" : `${route.path.slice(1)}/index.html`;
    const destination = path.join(output, relative);
    await mkdir(path.dirname(destination), { recursive: true });
    await writeFile(destination, rendered);
    console.log(`prerender ${route.path} ${Buffer.byteLength(rendered)} bytes`);
  }

  const urls = sitemapRoutes.map((route) => `  <url><loc>${esc(`${seo.SITE_ORIGIN}${route.path === "/" ? "/" : route.path}`)}</loc></url>`).join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  await writeFile(path.join(output, "sitemap.xml"), xml);
  await writeFile(path.join(output, "robots.txt"), `User-agent: *\nAllow: /\nDisallow: /dashboard\nDisallow: /verify/\nSitemap: ${seo.SITE_ORIGIN}/sitemap.xml\n`);

  const notFound = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,follow"><title>Page Not Found | Orakzai Foundation</title><meta name="description" content="The requested page could not be found."><link rel="canonical" href="${seo.SITE_ORIGIN}/404"></head><body><main><h1>Page not found</h1><p>The requested page could not be found.</p><a href="/">Return to Orakzai Foundation home</a></main></body></html>`;
  await writeFile(path.join(output, "404.html"), notFound);
  console.log(`generated XML sitemap with ${sitemapRoutes.length} URLs, robots.txt and 404.html`);
} finally {
  await server.close();
}
