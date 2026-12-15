import { Link } from "wouter";
import { MainLayout } from "@/components/layout/main-layout";
import { getIndexableRoutes } from "@/seo";

export default function SiteMap() {
  const groups = new Map<string, ReturnType<typeof getIndexableRoutes>>();
  for (const route of getIndexableRoutes()) {
    const items = groups.get(route.section) ?? [];
    items.push(route);
    groups.set(route.section, items);
  }

  return (
    <MainLayout>
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-24">
        <header className="mb-12 max-w-3xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#D4AF37]">Explore the website</p>
          <h1 className="text-4xl font-semibold text-[#F5F2E8] sm:text-5xl" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Site map</h1>
          <p className="mt-5 text-base leading-7 text-white/65">Browse the main public pages of Orakzai Foundation.</p>
        </header>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {[...groups.entries()].map(([section, routes]) => (
            <section key={section} aria-labelledby={`sitemap-${section.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}>
              <h2 id={`sitemap-${section.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`} className="mb-4 border-b border-[#D4AF37]/25 pb-3 text-lg font-semibold text-[#F5F2E8]">{section}</h2>
              <ul className="space-y-3">
                {routes.map((route) => (
                  <li key={route.path}>
                    <Link href={route.path} className="text-sm leading-6 text-white/70 underline decoration-[#D4AF37]/35 underline-offset-4 hover:text-[#D4AF37] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]">
                      {route.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </MainLayout>
  );
}
