import { useMemo, useState, type ReactNode } from "react";
import { Link } from "wouter";
import {
  ArrowDownToLine,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  Check,
  FileText,
  Image as ImageIcon,
  Mail,
  Search,
  ShieldCheck,
} from "lucide-react";
import { MainLayout } from "@/components/layout/main-layout";

const GREEN = "#76B900";
const SITE_ORIGIN = "https://www.orakzai.org";

type ReleaseCategory = "Press release" | "Official statement";
type PressRelease = {
  date: string;
  dateTime: string;
  title: string;
  category: ReleaseCategory;
  summary: string;
  href: string;
};

// Only releases with a live, permanent page are included in the public archive.
const pressReleases: PressRelease[] = [
  {
    date: "December 13, 2026",
    dateTime: "2026-12-13",
    title: "Orakzai Foundation appoints Maria Hussain CEO",
    category: "Press release",
    summary:
      "The Foundation announces Maria Hussain’s appointment as chief executive officer and outlines her executive responsibilities.",
    href: "/press-room/maria-hussain-appointed-ceo",
  },
];

const archiveFilters = ["All resources", "Press releases", "Official statements"] as const;
type ArchiveFilter = (typeof archiveFilters)[number];

const brandColors = [
  { label: "Obsidian", hex: "#050505" },
  { label: "Graphite", hex: "#111111" },
  { label: "Raised surface", hex: "#171717" },
  { label: "Orakzai green", hex: GREEN },
];

function SectionEyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9AD642]">
      {children}
    </p>
  );
}

export default function PressRoom() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<ArchiveFilter>("All resources");

  const filteredReleases = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    return pressReleases.filter((release) => {
      const matchesFilter =
        activeFilter === "All resources" ||
        (activeFilter === "Press releases" && release.category === "Press release") ||
        (activeFilter === "Official statements" && release.category === "Official statement");
      const matchesQuery =
        normalizedQuery.length === 0 ||
        `${release.title} ${release.summary} ${release.category} ${release.date}`
          .toLowerCase()
          .includes(normalizedQuery);
      return matchesFilter && matchesQuery;
    });
  }, [activeFilter, searchQuery]);

  const pressRoomJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_ORIGIN}/#organization`,
        name: "Orakzai Foundation",
        url: `${SITE_ORIGIN}/`,
        logo: `${SITE_ORIGIN}/orakzai-official-icon.png`,
        email: "press@orakzai.org",
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "Media inquiries",
          email: "press@orakzai.org",
          availableLanguage: ["English"],
        },
      },
      {
        "@type": "WebPage",
        "@id": `${SITE_ORIGIN}/press-room#webpage`,
        url: `${SITE_ORIGIN}/press-room`,
        name: "Press Room & Media Kit | Orakzai Foundation",
        description:
          "Official press releases, statements, brand assets, and media resources for journalists and partners.",
        inLanguage: "en",
        isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
        publisher: { "@id": `${SITE_ORIGIN}/#organization` },
        about: { "@id": `${SITE_ORIGIN}/#organization` },
        breadcrumb: { "@id": `${SITE_ORIGIN}/press-room#breadcrumb` },
        keywords:
          "Orakzai Foundation Press Room, Orakzai Foundation Media Kit, Official Press Releases, Media Resources, Organizational Statements",
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${SITE_ORIGIN}/press-room#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_ORIGIN}/` },
          {
            "@type": "ListItem",
            position: 2,
            name: "Press Room & Media Kit",
            item: `${SITE_ORIGIN}/press-room`,
          },
        ],
      },
    ],
  };

  return (
    <MainLayout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pressRoomJsonLd) }}
      />
      <div className="min-h-screen bg-[#050505] text-white">
        <section className="relative isolate overflow-hidden border-b border-white/10 bg-[#050505]">
          <div
            className="pointer-events-none absolute inset-0 -z-10"
            aria-hidden="true"
            style={{
              background:
                "radial-gradient(ellipse at 77% 8%, rgba(118,185,0,.15), transparent 36%), radial-gradient(ellipse at 5% 90%, rgba(118,185,0,.07), transparent 36%)",
            }}
          />
          <div className="mx-auto max-w-7xl px-5 pb-14 pt-10 sm:px-8 sm:pb-20 sm:pt-14 lg:px-10 lg:pb-24">
            <nav className="mb-12 flex items-center gap-2 text-xs text-white/45" aria-label="Breadcrumb">
              <Link href="/" className="transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#76B900]">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-white/75" aria-current="page">Press Room</span>
            </nav>

            <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-end">
              <div className="max-w-4xl">
                <SectionEyebrow>Orakzai Foundation · Newsroom</SectionEyebrow>
                <h1 className="max-w-4xl text-4xl font-medium leading-[1.04] tracking-[-0.045em] sm:text-6xl lg:text-7xl" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                  Press Room <span className="text-[#9AD642]">&amp; Media Kit</span>
                </h1>
                <p className="mt-6 max-w-2xl text-base leading-7 text-white/60 sm:text-lg sm:leading-8">
                  Official press releases, statements, brand assets, and media resources for journalists and partners.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href="mailto:press@orakzai.org?subject=Media%20inquiry%20%E2%80%94%20Orakzai%20Foundation"
                    className="inline-flex min-h-12 items-center justify-center gap-2 bg-[#76B900] px-5 py-3 text-sm font-semibold text-black transition-colors hover:bg-[#91d21e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" /> Contact the media desk
                  </a>
                  <a
                    href="#media-kit"
                    className="inline-flex min-h-12 items-center justify-center gap-2 border border-white/20 px-5 py-3 text-sm font-medium text-white/80 transition-colors hover:border-white/50 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#76B900]"
                  >
                    Browse media resources <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <aside className="border border-white/10 bg-[#111111] p-5 sm:p-6" aria-label="Media contact details">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40">Media contact</p>
                    <a href="mailto:press@orakzai.org" className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#9AD642] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#76B900]">
                      <Mail className="h-4 w-4 text-[#76B900]" aria-hidden="true" /> press@orakzai.org
                    </a>
                  </div>
                  <span className="mt-1 inline-flex h-8 w-8 items-center justify-center border border-[#76B900]/30 bg-[#76B900]/10 text-[#9AD642]" aria-hidden="true">
                    <ShieldCheck className="h-4 w-4" />
                  </span>
                </div>
                <p className="mt-4 border-t border-white/10 pt-4 text-xs leading-5 text-white/45">
                  For interview requests, fact-checking, or press inquiries.
                </p>
              </aside>
            </div>

            <nav className="mt-14 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/10 pt-5 text-xs text-white/50" aria-label="Press room sections">
              <a className="hover:text-white" href="#latest">Latest releases</a>
              <a className="hover:text-white" href="#statements">Statements</a>
              <a className="hover:text-white" href="#coverage">Media coverage</a>
              <a className="hover:text-white" href="#media-kit">Media kit</a>
              <a className="hover:text-white" href="#fact-sheet">Fact sheet</a>
            </nav>
          </div>
        </section>

        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20 lg:px-10">
          <section id="latest" className="scroll-mt-24">
            <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-6 md:flex-row md:items-end">
              <div>
                <SectionEyebrow>News archive</SectionEyebrow>
                <h2 className="text-3xl font-medium tracking-tight sm:text-4xl" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                  Latest press releases
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-white/50">
                  Official announcements with permanent links to the full release.
                </p>
              </div>
              <span className="text-xs text-white/40">{pressReleases.length} published release</span>
            </div>

            <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap gap-2" role="group" aria-label="Filter the press archive">
                {archiveFilters.map((filter) => (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setActiveFilter(filter)}
                    aria-pressed={activeFilter === filter}
                    className={`min-h-10 border px-3 py-2 text-xs transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#76B900] ${
                      activeFilter === filter
                        ? "border-[#76B900]/70 bg-[#76B900]/10 text-[#B9E978]"
                        : "border-white/10 bg-[#111111] text-white/55 hover:border-white/25 hover:text-white"
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>
              <label className="relative block w-full lg:max-w-xs">
                <span className="sr-only">Search the press archive</span>
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/35" aria-hidden="true" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Search releases"
                  className="min-h-11 w-full border border-white/10 bg-[#111111] py-2 pl-10 pr-3 text-sm text-white placeholder:text-white/30 focus:border-[#76B900]/70 focus:outline-none"
                />
              </label>
            </div>

            <div className="mt-5 space-y-3" aria-live="polite">
              {filteredReleases.map((release) => (
                <article key={release.href} className="group border border-white/10 bg-[#111111] transition-colors hover:border-[#76B900]/40">
                  <Link
                    href={release.href}
                    aria-label={`Read release: ${release.title}`}
                    className="flex flex-col gap-4 p-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#76B900] sm:flex-row sm:items-center sm:justify-between sm:p-6"
                  >
                    <div className="min-w-0">
                      <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-2">
                        <span className="inline-flex items-center gap-1.5 border border-[#76B900]/30 bg-[#76B900]/10 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#B9E978]">
                          <FileText className="h-3 w-3" aria-hidden="true" /> {release.category}
                        </span>
                        <time className="inline-flex items-center gap-1.5 text-xs text-white/40" dateTime={release.dateTime}>
                          <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" /> {release.date}
                        </time>
                      </div>
                      <h3 className="text-lg font-semibold leading-snug text-white transition-colors group-hover:text-[#B9E978] sm:text-xl">
                        {release.title}
                      </h3>
                      <p className="mt-2 max-w-3xl text-sm leading-6 text-white/50">{release.summary}</p>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-2 text-xs font-semibold text-[#B9E978]">
                      Read release <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </Link>
                </article>
              ))}
              {filteredReleases.length === 0 && (
                <p className="border border-dashed border-white/15 bg-[#111111] px-5 py-8 text-sm text-white/50">
                  No published items match this search or category.
                </p>
              )}
            </div>
          </section>

          <div className="my-16 grid gap-12 border-y border-white/10 py-14 lg:my-20 lg:grid-cols-2 lg:gap-16 lg:py-16">
            <section id="statements" className="scroll-mt-24">
              <SectionEyebrow>Official statements</SectionEyebrow>
              <h2 className="text-2xl font-medium tracking-tight sm:text-3xl" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                Statements from the Foundation
              </h2>
              <p className="mt-4 text-sm leading-6 text-white/55">
                No separate official statements are listed at this time. Published press releases remain available in the archive above.
              </p>
              <a href="#latest" className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-[#B9E978] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#76B900]">
                Browse the release archive <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </section>

            <section id="coverage" className="scroll-mt-24 border-t border-white/10 pt-10 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
              <SectionEyebrow>Independent coverage</SectionEyebrow>
              <h2 className="text-2xl font-medium tracking-tight sm:text-3xl" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                Media coverage
              </h2>
              <p className="mt-4 text-sm leading-6 text-white/55">
                No third-party coverage is listed here at present. When added, each entry will identify the publisher, original headline, publication date, and source link.
              </p>
            </section>
          </div>

          <section id="media-kit" className="scroll-mt-24">
            <div className="max-w-3xl">
              <SectionEyebrow>Verified files &amp; links</SectionEyebrow>
              <h2 className="text-3xl font-medium tracking-tight sm:text-4xl" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                Media kit &amp; brand assets
              </h2>
              <p className="mt-3 text-sm leading-6 text-white/50">
                Downloadable resources link to files currently published on this website. Leadership information links to the public directory.
              </p>
            </div>

            <div className="mt-7 grid gap-3 md:grid-cols-2">
              <a
                href="/orakzai-official-icon.png"
                download
                className="group flex min-h-28 items-center justify-between gap-4 border border-white/10 bg-[#111111] p-5 transition-colors hover:border-[#76B900]/45 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#76B900]"
              >
                <span className="flex min-w-0 items-center gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#76B900]/25 bg-[#76B900]/10 text-[#9AD642]">
                    <ImageIcon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-white">Official Orakzai Foundation logo</span>
                    <span className="mt-1 block text-xs text-white/40">PNG · Download</span>
                  </span>
                </span>
                <ArrowDownToLine className="h-4 w-4 shrink-0 text-[#9AD642]" aria-hidden="true" />
              </a>

              <a
                href="/Orakzai_Annual_Impact_Report_2025.pdf"
                download
                className="group flex min-h-28 items-center justify-between gap-4 border border-white/10 bg-[#111111] p-5 transition-colors hover:border-[#76B900]/45 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#76B900]"
              >
                <span className="flex min-w-0 items-center gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#76B900]/25 bg-[#76B900]/10 text-[#9AD642]">
                    <FileText className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-white">Annual Impact Report 2025</span>
                    <span className="mt-1 block text-xs text-white/40">Public-records edition · PDF</span>
                  </span>
                </span>
                <ArrowDownToLine className="h-4 w-4 shrink-0 text-[#9AD642]" aria-hidden="true" />
              </a>

              <Link
                href="/team"
                className="group flex min-h-28 items-center justify-between gap-4 border border-white/10 bg-[#111111] p-5 transition-colors hover:border-[#76B900]/45 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#76B900]"
              >
                <span className="flex min-w-0 items-center gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#76B900]/25 bg-[#76B900]/10 text-[#9AD642]">
                    <BookOpen className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-white">Leadership profiles</span>
                    <span className="mt-1 block text-xs text-white/40">Public directory · Website</span>
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#9AD642]" aria-hidden="true" />
              </Link>
            </div>
            <p className="mt-4 max-w-4xl text-xs leading-5 text-white/40">
              The 2025 report identifies itself as a public-records edition. It states that audited statements, ledgers, registers, and signed audit evidence were not supplied for independent verification.
            </p>

            <div className="mt-14 grid gap-10 border-t border-white/10 pt-12 md:grid-cols-[1fr_1fr]">
              <div>
                <SectionEyebrow>Brand reference</SectionEyebrow>
                <h3 className="text-xl font-medium text-white sm:text-2xl" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                  Color &amp; typography
                </h3>
                <p className="mt-3 text-sm leading-6 text-white/50">
                  Reference palette for this newsroom. Display headings use a serif face; interface and body text use a clean sans serif.
                </p>
                <ul className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {brandColors.map((color) => (
                    <li key={color.hex} className="border border-white/10 bg-[#111111] p-2">
                      <span className="mb-2 block h-8 border border-white/10" style={{ backgroundColor: color.hex }} aria-label={`${color.label}, ${color.hex}`} />
                      <span className="block text-[10px] text-white/65">{color.label}</span>
                      <code className="mt-1 block text-[10px] text-white/35">{color.hex}</code>
                    </li>
                  ))}
                </ul>
              </div>

              <div id="fact-sheet" className="scroll-mt-24">
                <SectionEyebrow>Organization fact sheet</SectionEyebrow>
                <h3 className="text-xl font-medium text-white sm:text-2xl" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                  About Orakzai Foundation
                </h3>
                <p className="mt-3 text-sm leading-6 text-white/55">
                  Orakzai Foundation describes itself as an independent community and humanitarian initiative focused on education, humanitarian support, community development, advocacy, and opportunities for underserved communities in Pakistan and the global diaspora.
                </p>
                <dl className="mt-5 divide-y divide-white/10 border-y border-white/10">
                  <div className="grid gap-1 py-3 sm:grid-cols-[145px_1fr] sm:gap-4">
                    <dt className="text-xs text-white/40">Published mission</dt>
                    <dd className="text-xs leading-5 text-white/70">Humanitarian support, education, legal aid, economic grants, and cross-border relief.</dd>
                  </div>
                  <div className="grid gap-1 py-3 sm:grid-cols-[145px_1fr] sm:gap-4">
                    <dt className="text-xs text-white/40">Published vision</dt>
                    <dd className="text-xs leading-5 text-white/70">A connected diaspora ecosystem with access to justice, healthcare, education, and clean infrastructure.</dd>
                  </div>
                  <div className="grid gap-1 py-3 sm:grid-cols-[145px_1fr] sm:gap-4">
                    <dt className="text-xs text-white/40">Pakistan registration</dt>
                    <dd className="inline-flex items-center gap-2 text-xs font-medium text-[#B9E978]">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" /> Pending
                    </dd>
                  </div>
                </dl>
                <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs">
                  <Link href="/about" className="text-[#B9E978] underline decoration-[#76B900]/35 underline-offset-4 hover:text-white">Organization background <ArrowUpRight className="ml-1 inline h-3 w-3" aria-hidden="true" /></Link>
                  <Link href="/mission-vision" className="text-[#B9E978] underline decoration-[#76B900]/35 underline-offset-4 hover:text-white">Mission &amp; vision <ArrowUpRight className="ml-1 inline h-3 w-3" aria-hidden="true" /></Link>
                  <Link href="/services" className="text-[#B9E978] underline decoration-[#76B900]/35 underline-offset-4 hover:text-white">Published focus areas <ArrowUpRight className="ml-1 inline h-3 w-3" aria-hidden="true" /></Link>
                </div>
              </div>
            </div>
          </section>

          <section className="mt-16 border border-white/10 bg-[#111111] p-6 sm:mt-20 sm:p-8" aria-labelledby="media-contact-heading">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <SectionEyebrow>Journalist inquiries</SectionEyebrow>
                <h2 id="media-contact-heading" className="text-2xl font-medium" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                  Contact the media desk
                </h2>
                <p className="mt-2 text-sm text-white/50">For interviews, fact-checks, and press inquiries.</p>
              </div>
              <a
                href="mailto:press@orakzai.org?subject=Media%20inquiry%20%E2%80%94%20Orakzai%20Foundation"
                className="inline-flex min-h-11 items-center justify-center gap-2 self-start border border-[#76B900]/50 px-4 py-3 text-sm font-semibold text-[#B9E978] transition-colors hover:bg-[#76B900]/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:self-auto"
              >
                <Mail className="h-4 w-4" aria-hidden="true" /> press@orakzai.org
              </a>
            </div>
          </section>
        </div>
      </div>
    </MainLayout>
  );
}
