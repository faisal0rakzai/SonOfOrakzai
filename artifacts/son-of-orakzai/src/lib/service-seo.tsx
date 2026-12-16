import { useEffect } from "react";

type ServiceSeoOptions = {
  slug: string;
  title: string;
  description: string;
  keywords: string;
  serviceType: string;
};

export function useServiceSeo({ slug, title, description, keywords, serviceType }: ServiceSeoOptions) {
  useEffect(() => {
    const canonical = `https://www.orakzai.org/${slug}`;
    const previousTitle = document.title;
    document.title = title;

    const setMeta = (name: string, content: string, property = false) => {
      const attr = property ? "property" : "name";
      let element = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${name}"]`);
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attr, name);
        document.head.appendChild(element);
      }
      element.content = content;
    };

    setMeta("description", description);
    setMeta("keywords", keywords);
    setMeta("robots", "index, follow");
    setMeta("og:type", "website", true);
    setMeta("og:url", canonical, true);
    setMeta("og:title", title, true);
    setMeta("og:description", description, true);
    setMeta("og:site_name", "Orakzai Foundation", true);
    setMeta("og:image", "https://www.orakzai.org/orakzai-official-icon.png", true);
    setMeta("twitter:card", "summary_large_image");
    setMeta("twitter:url", canonical);
    setMeta("twitter:title", title);
    setMeta("twitter:description", description);
    setMeta("twitter:image", "https://www.orakzai.org/orakzai-official-icon.png");

    let canonicalLink = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    const previousCanonical = canonicalLink?.href;
    if (!canonicalLink) {
      canonicalLink = document.createElement("link");
      canonicalLink.rel = "canonical";
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.href = canonical;

    const schemaId = `${slug}-service-jsonld`;
    const schema = document.createElement("script");
    schema.id = schemaId;
    schema.type = "application/ld+json";
    schema.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@graph": [
        { "@type": "Organization", "@id": "https://www.orakzai.org/#organization", name: "Orakzai Foundation", url: "https://www.orakzai.org" },
        { "@type": "Service", "@id": `${canonical}#service`, name: title.replace(" | Orakzai Foundation", ""), serviceType, description, provider: { "@id": "https://www.orakzai.org/#organization" }, areaServed: "Orakzai communities and diaspora" },
        { "@type": "WebPage", "@id": `${canonical}#webpage`, url: canonical, name: title, description, isPartOf: { "@type": "WebSite", name: "Orakzai Foundation", url: "https://www.orakzai.org" }, about: { "@id": `${canonical}#service` } },
        { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://www.orakzai.org/" }, { "@type": "ListItem", position: 2, name: "Services", item: "https://www.orakzai.org/services" }, { "@type": "ListItem", position: 3, name: title.replace(" | Orakzai Foundation", ""), item: canonical }] },
      ],
    });
    document.getElementById(schemaId)?.remove();
    document.head.appendChild(schema);

    return () => {
      document.title = previousTitle;
      document.getElementById(schemaId)?.remove();
      if (previousCanonical) canonicalLink!.href = previousCanonical;
      else canonicalLink?.remove();
    };
  }, [description, keywords, serviceType, slug, title]);
}
