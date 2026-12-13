import { useEffect } from "react";
import { Link } from "wouter";
import { MainLayout } from "@/components/layout/main-layout";
import { ArrowLeft, CalendarDays, Mail } from "lucide-react";

const GOLD = "#D4AF37";
const PAGE_TITLE = "Orakzai Foundation appoints Maria Hussain CEO | Orakzai Foundation";
const PAGE_DESCRIPTION =
  "Orakzai Foundation appoints Maria Hussain chief executive officer, with responsibility for executive direction, organizational coordination and strategic development.";
const PAGE_URL = "https://www.orakzai.org/press-room/maria-hussain-appointed-ceo";

export default function PressReleaseMariaHussainCEO() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = PAGE_TITLE;

    const snapshots: Array<{ element: HTMLMetaElement; previous: string | null; created: boolean }> = [];
    const setMeta = (attribute: "name" | "property", key: string, value: string) => {
      let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
      const created = !element;
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attribute, key);
        document.head.appendChild(element);
      }
      snapshots.push({ element, previous: element.getAttribute("content"), created });
      element.setAttribute("content", value);
    };

    setMeta("name", "description", PAGE_DESCRIPTION);
    setMeta("name", "keywords", "Orakzai Foundation, Maria Hussain, CEO, press release");
    setMeta("property", "og:type", "article");
    setMeta("property", "og:title", PAGE_TITLE);
    setMeta("property", "og:description", PAGE_DESCRIPTION);
    setMeta("property", "og:url", PAGE_URL);
    setMeta("property", "og:site_name", "Orakzai Foundation");
    setMeta("name", "twitter:card", "summary");
    setMeta("name", "twitter:title", PAGE_TITLE);
    setMeta("name", "twitter:description", PAGE_DESCRIPTION);

    const canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    const createdCanonical = !canonical;
    const canonicalElement = canonical ?? document.createElement("link");
    const previousCanonical = canonicalElement.getAttribute("href");
    if (createdCanonical) {
      canonicalElement.setAttribute("rel", "canonical");
      document.head.appendChild(canonicalElement);
    }
    canonicalElement.setAttribute("href", PAGE_URL);

    const schema = document.createElement("script");
    schema.id = "maria-ceo-press-release-jsonld";
    schema.type = "application/ld+json";
    schema.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "NewsArticle",
      headline: "Orakzai Foundation appoints Maria Hussain CEO",
      description: PAGE_DESCRIPTION,
      datePublished: "2026-12-13",
      articleSection: "Press Release",
      mainEntityOfPage: PAGE_URL,
      author: { "@type": "Organization", name: "Orakzai Foundation", url: "https://www.orakzai.org" },
      publisher: { "@type": "Organization", name: "Orakzai Foundation", url: "https://www.orakzai.org" },
    });
    document.head.appendChild(schema);

    return () => {
      document.title = previousTitle;
      snapshots.reverse().forEach(({ element, previous, created }) => {
        if (created) element.remove();
        else if (previous !== null) element.setAttribute("content", previous);
      });
      if (createdCanonical) canonicalElement.remove();
      else if (previousCanonical !== null) canonicalElement.setAttribute("href", previousCanonical);
      schema.remove();
    };
  }, []);

  return (
    <MainLayout>
      <main className="min-h-screen py-14 sm:py-20" style={{ background: "#011a10" }}>
        <article className="container mx-auto max-w-3xl px-5 sm:px-6">
          <Link
            href="/press-room"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest transition-opacity hover:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400 rounded"
            style={{ color: GOLD }}
          >
            <ArrowLeft className="h-4 w-4" /> Press Room
          </Link>

          <header className="mt-10 border-b pb-8" style={{ borderColor: `${GOLD}33` }}>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] mb-4" style={{ color: GOLD }}>
              For Immediate Release
            </p>
            <div className="flex items-center gap-2 text-xs text-white/45 mb-4">
              <CalendarDays className="h-3.5 w-3.5" />
              <time dateTime="2026-12-13">Dec. 13, 2026</time>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-white" style={{ fontFamily: "'Playfair Display', serif" }}>
              Orakzai Foundation appoints Maria Hussain CEO
            </h1>
          </header>

          <div className="space-y-6 py-8 text-sm sm:text-base leading-relaxed text-white/75">
            <p>
              <strong className="text-white">ISLAMABAD, Pakistan — Dec. 13, 2026</strong> — Orakzai Foundation has appointed Maria Hussain as chief executive officer, with responsibility for the Foundation’s executive direction, organizational coordination and strategic development.
            </p>
            <p>
              The Foundation said the appointment supports its effort to strengthen its organizational structure and advance community-focused humanitarian work.
            </p>
            <p>
              Its stated priorities include education; humanitarian assistance and community support; healthcare and public well-being; legal awareness and advocacy; economic empowerment; clean water and sustainable community development; and engagement with the global Orakzai diaspora.
            </p>
          </div>

          <section className="border-t pt-7" style={{ borderColor: `${GOLD}33` }}>
            <h2 className="text-xl font-bold text-white mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
              About Orakzai Foundation
            </h2>
            <p className="text-sm leading-relaxed text-white/65">
              Orakzai Foundation is an independent community and humanitarian initiative focused on education, humanitarian support, community development, advocacy and opportunities for underserved communities in Pakistan and the global diaspora. It says it aims to build a connected, empowered and resilient community through collaboration, shared responsibility and sustainable development.
            </p>
          </section>

          <section className="mt-8 rounded-xl p-5" style={{ background: "rgba(212,175,55,0.05)", border: `1px solid ${GOLD}33` }}>
            <h2 className="text-[11px] font-bold uppercase tracking-[0.18em] mb-3" style={{ color: GOLD }}>
              Media contact
            </h2>
            <p className="text-sm text-white/75">Orakzai Foundation</p>
            <a href="mailto:press@orakzai.org" className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-white hover:opacity-80">
              <Mail className="h-4 w-4" style={{ color: GOLD }} /> press@orakzai.org
            </a>
            <p className="mt-2 text-sm text-white/60">https://www.orakzai.org</p>
          </section>
        </article>
      </main>
    </MainLayout>
  );
}
