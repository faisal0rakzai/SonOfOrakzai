import { useEffect } from "react";
import { useLocation } from "wouter";
import { getRouteSeo, normalizePath, SITE_NAME, SITE_ORIGIN, SOCIAL_IMAGE } from "./seo";

function ensureMeta(name: string, content: string, property = false) {
  const selector = property ? `meta[property="${name}"]` : `meta[name="${name}"]`;
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(property ? "property" : "name", name);
    document.head.appendChild(element);
  }
  element.content = content;
}

function applyRouteMetadata(path: string) {
  const normalizedPath = normalizePath(path);
  const route = getRouteSeo(normalizedPath);
  const canonicalUrl = `${SITE_ORIGIN}${normalizedPath === "/" ? "/" : normalizedPath}`;
  const robots = route.indexable ? "index, follow" : "noindex, follow";

  document.title = route.title;
  ensureMeta("description", route.description);
  ensureMeta("keywords", route.keywords?.join(", ") ?? "");
  ensureMeta("robots", robots);
  ensureMeta("og:type", "website", true);
  ensureMeta("og:title", route.title, true);
  ensureMeta("og:description", route.description, true);
  ensureMeta("og:url", canonicalUrl, true);
  ensureMeta("og:site_name", SITE_NAME, true);
  ensureMeta("og:image", SOCIAL_IMAGE, true);
  ensureMeta("og:image:alt", "Orakzai Foundation logo on a dark green background", true);
  ensureMeta("twitter:card", "summary_large_image");
  ensureMeta("twitter:title", route.title);
  ensureMeta("twitter:description", route.description);
  ensureMeta("twitter:url", canonicalUrl);
  ensureMeta("twitter:image", SOCIAL_IMAGE);
  ensureMeta("twitter:image:alt", "Orakzai Foundation logo on a dark green background");

  let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement("link");
    canonical.rel = "canonical";
    document.head.appendChild(canonical);
  }
  canonical.href = canonicalUrl;
}

export function RouteSeoHead() {
  const [location] = useLocation();
  useEffect(() => {
    applyRouteMetadata(location);
  }, [location]);
  return null;
}
