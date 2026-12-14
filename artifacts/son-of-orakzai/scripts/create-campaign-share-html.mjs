import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(here, "..");
const distRoot = path.join(projectRoot, "dist", "public");
const sourcePath = path.join(distRoot, "index.html");
const routeDir = path.join(distRoot, "emergency-medical-treatment");
const routePath = path.join(routeDir, "index.html");

const canonicalUrl = "https://www.orakzai.org/emergency-medical-treatment";
const shareImage = "https://www.orakzai.org/campaign/IMG-20261201-WA0124.jpg";
const title = "Help Two Injured Girls Receive Urgent Medical Treatment";
const description = "Support an emergency medical treatment appeal for two young girls. PKR 42,000 of the PKR 450,000+ target has been verified. View the campaign details and ways to help.";
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "DonateAction",
  name: title,
  url: canonicalUrl,
  description,
  image: shareImage,
  recipient: {
    "@type": "Organization",
    name: "Orakzai Foundation",
    url: "https://www.orakzai.org/",
  },
};

let html = await readFile(sourcePath, "utf8");
const replacements = [
  [/<title>[^<]*<\/title>/i, `<title>${title} | Orakzai Foundation</title>`],
  [/<meta name="description"[^>]*>/i, `<meta name="description" content="${description}">`],
  [/<meta name="keywords"[^>]*>/i, `<meta name="keywords" content="urgent medical treatment, emergency medical appeal, help injured girls, humanitarian donation Pakistan, Orakzai Foundation, transparent fundraising">`],
  [/<meta name="robots"[^>]*>/i, `<meta name="robots" content="index, follow">`],
  [/<link rel="canonical"[^>]*>/i, `<link rel="canonical" href="${canonicalUrl}">`],
  [/<meta property="og:type"[^>]*>/i, `<meta property="og:type" content="website">`],
  [/<meta property="og:url"[^>]*>/i, `<meta property="og:url" content="${canonicalUrl}">`],
  [/<meta property="og:title"[^>]*>/i, `<meta property="og:title" content="${title}">`],
  [/<meta property="og:description"[^>]*>/i, `<meta property="og:description" content="${description}">`],
  [/<meta property="og:image"[^>]*>/i, `<meta property="og:image" content="${shareImage}">`],
  [/<meta property="og:image:width"[^>]*>/i, `<meta property="og:image:width" content="1280">`],
  [/<meta property="og:image:height"[^>]*>/i, `<meta property="og:image:height" content="561">`],
  [/<meta property="og:site_name"[^>]*>/i, `<meta property="og:site_name" content="Orakzai Foundation">`],
  [/<meta name="twitter:card"[^>]*>/i, `<meta name="twitter:card" content="summary_large_image">`],
  [/<meta name="twitter:url"[^>]*>/i, `<meta name="twitter:url" content="${canonicalUrl}">`],
  [/<meta name="twitter:title"[^>]*>/i, `<meta name="twitter:title" content="${title}">`],
  [/<meta name="twitter:description"[^>]*>/i, `<meta name="twitter:description" content="${description}">`],
  [/<meta name="twitter:image"[^>]*>/i, `<meta name="twitter:image" content="${shareImage}">`],
];
for (const [pattern, replacement] of replacements) {
  html = html.replace(pattern, replacement);
}

html = html.replace(
  /<script type="application\/ld\+json">[\s\S]*?<\/script>/i,
  `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`,
);
html = html.replace(
  /<div id="root"><\/div>/i,
  `<div id="root"></div><noscript><main><h1>${title}</h1><p>${description}</p><p>Fundraising target: PKR 450,000+. Verified funds received: PKR 42,000.</p><p>Visit this page in a JavaScript-enabled browser to view the full campaign story, organizer-provided photo gallery, supporting-document policy, payment channels, and donation confirmation form.</p></main></noscript>`,
);

await mkdir(routeDir, { recursive: true });
await writeFile(routePath, html);
console.log(`Created ${path.relative(projectRoot, routePath)}`);
