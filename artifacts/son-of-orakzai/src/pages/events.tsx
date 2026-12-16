import { useMemo, useState } from "react";
import { Link } from "wouter";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  Clock3,
  Globe2,
  GraduationCap,
  Handshake,
  HeartHandshake,
  Info,
  Mail,
  MapPin,
  Search,
  UsersRound,
} from "lucide-react";
import { MainLayout } from "@/components/layout/main-layout";

const SITE_ORIGIN = "https://www.orakzai.org";

const eventCategories = [
  "Global Diaspora Summits",
  "Community Conferences",
  "Education & Youth Forums",
  "Humanitarian & Development Conferences",
  "Community Workshops",
  "Women Empowerment Events",
  "Cultural & Networking Gatherings",
] as const;

type EventCategory = (typeof eventCategories)[number];
type ArchiveFilter = "All categories" | EventCategory;

type EarlierListing = {
  date: string;
  dateTime: string;
  title: string;
  location: string;
  originalType: string;
  categories: EventCategory[];
};

// These are schedule listings previously published on the site, not confirmed event outcomes.
const earlierListings: EarlierListing[] = [
  {
    date: "October 15, 2026",
    dateTime: "2026-10-15",
    title: "Healthcare Infrastructure Conference",
    location: "Islamabad, Pakistan",
    originalType: "Conference",
    categories: ["Humanitarian & Development Conferences"],
  },
  {
    date: "September 20, 2026",
    dateTime: "2026-09-20",
    title: "Online Membership Town Hall — Q3 2026",
    location: "Virtual",
    originalType: "Town hall",
    categories: ["Community Conferences"],
  },
  {
    date: "September 3, 2026",
    dateTime: "2026-09-03",
    title: "Youth Leadership & Entrepreneurship Workshop",
    location: "Peshawar, Khyber Pakhtunkhwa",
    originalType: "Workshop",
    categories: ["Community Workshops", "Education & Youth Forums"],
  },
  {
    date: "August 12, 2026",
    dateTime: "2026-08-12",
    title: "Orakzai Global Diaspora Summit 2026",
    location: "Dubai, UAE",
    originalType: "Summit",
    categories: ["Global Diaspora Summits"],
  },
  {
    date: "June 2026",
    dateTime: "2026-06",
    title: "Scholarship Awards Ceremony 2026",
    location: "Kohat, Khyber Pakhtunkhwa",
    originalType: "Ceremony",
    categories: ["Education & Youth Forums"],
  },
  {
    date: "April 2026",
    dateTime: "2026-04",
    title: "Spring Fundraising Gala — UK Chapter",
    location: "London, UK",
    originalType: "Gathering",
    categories: ["Cultural & Networking Gatherings"],
  },
  {
    date: "February 2026",
    dateTime: "2026-02",
    title: "Women Empowerment Forum",
    location: "Peshawar, Khyber Pakhtunkhwa",
    originalType: "Forum",
    categories: ["Women Empowerment Events"],
  },
];

const topicCards = [
  {
    title: "Global diaspora summits",
    detail: "Dialogue and connection across the Orakzai diaspora.",
    icon: Globe2,
  },
  {
    title: "Community conferences",
    detail: "Forums for shared priorities, information, and participation.",
    icon: UsersRound,
  },
  {
    title: "Education & youth forums",
    detail: "Learning, youth leadership, and education-focused gatherings.",
    icon: GraduationCap,
  },
  {
    title: "Humanitarian & development conferences",
    detail: "Discussion of community wellbeing and development priorities.",
    icon: HeartHandshake,
  },
  {
    title: "Community workshops",
    detail: "Practical, topic-led sessions for community members.",
    icon: BookOpen,
  },
  {
    title: "Women empowerment events",
    detail: "Gatherings focused on women’s participation and opportunity.",
    icon: Handshake,
  },
  {
    title: "Cultural & networking gatherings",
    detail: "Opportunities for community connection and cultural exchange.",
    icon: CalendarDays,
  },
];

function Eyebrow({ children }: { children: string }) {
  return (
    <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9AD642]">
      {children}
    </p>
  );
}

export default function Events() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] =
    useState<ArchiveFilter>("All categories");

  const filteredListings = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    return earlierListings.filter((listing) => {
      const matchesCategory =
        activeFilter === "All categories" ||
        listing.categories.includes(activeFilter);
      const searchableText = [
        listing.title,
        listing.date,
        listing.location,
        listing.originalType,
        ...listing.categories,
      ]
        .join(" ")
        .toLowerCase();
      return (
        matchesCategory &&
        (!normalizedQuery || searchableText.includes(normalizedQuery))
      );
    });
  }, [activeFilter, searchQuery]);

  const eventsJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${SITE_ORIGIN}/events#webpage`,
        url: `${SITE_ORIGIN}/events`,
        name: "Global Events & Summits | Orakzai Foundation",
        description:
          "Explore Orakzai Foundation events, global diaspora summits, community conferences, workshops and development forums.",
        inLanguage: "en",
        isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
        publisher: { "@id": `${SITE_ORIGIN}/#organization` },
        about: { "@id": `${SITE_ORIGIN}/#organization` },
        breadcrumb: { "@id": `${SITE_ORIGIN}/events#breadcrumb` },
        keywords:
          "Orakzai Foundation Events, Global Diaspora Summits, Orakzai Community Events, Community Development Conferences, Global Community Summits, Diaspora Networking Events, Khyber Pakhtunkhwa Community Events, Humanitarian Conferences, Youth Development Forums, Community Workshops",
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${SITE_ORIGIN}/events#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${SITE_ORIGIN}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Global Events & Summits",
            item: `${SITE_ORIGIN}/events`,
          },
        ],
      },
    ],
  };

  return (
    <MainLayout>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(eventsJsonLd) }}
      />
      <div className="min-h-screen bg-[#050505] text-white">
        <section className="relative isolate overflow-hidden border-b border-white/10 bg-[#050505]">
          <div
            className="pointer-events-none absolute inset-0 -z-10"
            aria-hidden="true"
            style={{
              background:
                "radial-gradient(ellipse at 78% 12%, rgba(118,185,0,.16), transparent 34%), radial-gradient(ellipse at 10% 100%, rgba(118,185,0,.07), transparent 38%)",
            }}
          />
          <div className="mx-auto max-w-7xl px-5 pb-14 pt-10 sm:px-8 sm:pb-20 sm:pt-14 lg:px-10 lg:pb-24">
            <nav
              className="mb-12 flex items-center gap-2 text-xs text-white/45"
              aria-label="Breadcrumb"
            >
              <Link
                href="/"
                className="transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#76B900]"
              >
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-white/75" aria-current="page">
                Events
              </span>
            </nav>

            <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-end">
              <div className="max-w-4xl">
                <Eyebrow>Orakzai Foundation · Events &amp; forums</Eyebrow>
                <h1
                  className="max-w-4xl text-4xl font-medium leading-[1.04] tracking-[-0.045em] sm:text-6xl lg:text-7xl"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  Global Events{" "}
                  <span className="text-[#9AD642]">&amp; Summits</span>
                </h1>
                <p className="mt-6 max-w-2xl text-base leading-7 text-white/60 sm:text-lg sm:leading-8">
                  Bringing communities together through dialogue, collaboration
                  and opportunities for development.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href="#archive"
                    className="inline-flex min-h-12 items-center justify-center gap-2 bg-[#76B900] px-5 py-3 text-sm font-semibold text-black transition-colors hover:bg-[#91d21e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    Browse event listings{" "}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href="mailto:info@orakzai.org?subject=Event%20collaboration%20inquiry"
                    className="inline-flex min-h-12 items-center justify-center gap-2 border border-white/20 px-5 py-3 text-sm font-medium text-white/80 transition-colors hover:border-white/50 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#76B900]"
                  >
                    Propose a collaboration{" "}
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <aside
                className="border border-white/10 bg-[#111111] p-5 sm:p-6"
                aria-label="Upcoming schedule status"
              >
                <div className="flex items-center gap-2 text-[#9AD642]">
                  <CalendarDays className="h-4 w-4" aria-hidden="true" />
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em]">
                    Event schedule
                  </p>
                </div>
                <h2 className="mt-4 text-lg font-semibold text-white">
                  No confirmed upcoming events
                </h2>
                <p className="mt-2 text-xs leading-5 text-white/50">
                  New event details and participation links will appear here
                  when confirmed.
                </p>
                <p className="mt-4 border-t border-white/10 pt-4 text-[11px] text-white/40">
                  The dates in the current archive have passed.
                </p>
              </aside>
            </div>

            <nav
              className="mt-14 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/10 pt-5 text-xs text-white/50"
              aria-label="Events page sections"
            >
              <a className="hover:text-white" href="#upcoming">
                Upcoming events
              </a>
              <a className="hover:text-white" href="#categories">
                Event categories
              </a>
              <a className="hover:text-white" href="#archive">
                Earlier listings
              </a>
              <a className="hover:text-white" href="#partners">
                Partnership inquiries
              </a>
            </nav>
          </div>
        </section>

        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20 lg:px-10">
          <section id="upcoming" className="scroll-mt-24">
            <div className="grid gap-8 border-b border-white/10 pb-12 md:grid-cols-[1fr_320px] md:items-end">
              <div>
                <Eyebrow>Confirmed schedule</Eyebrow>
                <h2
                  className="text-3xl font-medium tracking-tight sm:text-4xl"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  Upcoming events
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-white/50">
                  No future event with a confirmed date, location, and
                  participation details is currently published.
                </p>
              </div>
              <div className="flex items-start gap-3 border border-white/10 bg-[#111111] p-4">
                <Info
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#9AD642]"
                  aria-hidden="true"
                />
                <p className="text-xs leading-5 text-white/50">
                  Registration is not open for any event listed on this page. No
                  registration button is shown without a working registration
                  destination.
                </p>
              </div>
            </div>
            <div className="mt-6 border border-dashed border-white/15 bg-[#111111] px-5 py-8 sm:px-7 sm:py-10">
              <p className="text-sm font-medium text-white/75">
                There are no confirmed upcoming events to display.
              </p>
              <p className="mt-2 max-w-2xl text-xs leading-5 text-white/45">
                Event listings will be added when the Foundation publishes
                confirmed dates and details. The archive below keeps earlier
                schedule listings separate from confirmed event outcomes.
              </p>
            </div>
          </section>

          <section id="categories" className="mt-16 scroll-mt-24 sm:mt-20">
            <div className="max-w-3xl">
              <Eyebrow>Event themes</Eyebrow>
              <h2
                className="text-3xl font-medium tracking-tight sm:text-4xl"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Areas for future gatherings
              </h2>
              <p className="mt-3 text-sm leading-6 text-white/50">
                These are event categories, not a list of scheduled programmes.
                Each published event will include its own confirmed information
                when available.
              </p>
            </div>
            <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {topicCards.map((topic) => {
                const Icon = topic.icon;
                return (
                  <article
                    key={topic.title}
                    className="min-h-32 border border-white/10 bg-[#111111] p-5 transition-colors hover:border-[#76B900]/35"
                  >
                    <Icon
                      className="h-5 w-5 text-[#9AD642]"
                      aria-hidden="true"
                    />
                    <h3 className="mt-4 text-sm font-semibold text-white">
                      {topic.title}
                    </h3>
                    <p className="mt-2 text-xs leading-5 text-white/45">
                      {topic.detail}
                    </p>
                  </article>
                );
              })}
            </div>
          </section>

          <section
            id="archive"
            className="mt-16 scroll-mt-24 border-t border-white/10 pt-14 sm:mt-20 sm:pt-16"
          >
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <Eyebrow>Schedule archive</Eyebrow>
                <h2
                  className="text-3xl font-medium tracking-tight sm:text-4xl"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  Earlier event listings
                </h2>
                <p className="mt-3 max-w-3xl text-sm leading-6 text-white/50">
                  These titles, dates, and locations were previously published
                  on this page. Their scheduled dates have passed, but no
                  completion reports, event photographs, or outcome summaries
                  are published here. They are retained as listings, not
                  presented as confirmed completed events.
                </p>
              </div>
              <span className="shrink-0 text-xs text-white/40">
                {earlierListings.length} earlier listings
              </span>
            </div>

            <div className="mt-6 flex flex-col gap-4">
              <div
                className="flex flex-wrap gap-2"
                role="group"
                aria-label="Filter earlier event listings by category"
              >
                <button
                  type="button"
                  onClick={() => setActiveFilter("All categories")}
                  aria-pressed={activeFilter === "All categories"}
                  className={`min-h-10 border px-3 py-2 text-xs transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#76B900] ${activeFilter === "All categories" ? "border-[#76B900]/70 bg-[#76B900]/10 text-[#B9E978]" : "border-white/10 bg-[#111111] text-white/55 hover:border-white/25 hover:text-white"}`}
                >
                  All categories
                </button>
                {eventCategories.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveFilter(category)}
                    aria-pressed={activeFilter === category}
                    className={`min-h-10 border px-3 py-2 text-xs transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#76B900] ${activeFilter === category ? "border-[#76B900]/70 bg-[#76B900]/10 text-[#B9E978]" : "border-white/10 bg-[#111111] text-white/55 hover:border-white/25 hover:text-white"}`}
                  >
                    {category}
                  </button>
                ))}
              </div>
              <label className="relative block w-full md:max-w-sm md:self-end">
                <span className="sr-only">Search earlier event listings</span>
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/35"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Search title, date or location"
                  className="min-h-11 w-full border border-white/10 bg-[#111111] py-2 pl-10 pr-3 text-sm text-white placeholder:text-white/30 focus:border-[#76B900]/70 focus:outline-none"
                />
              </label>
            </div>

            <div className="mt-5 space-y-3" aria-live="polite">
              {filteredListings.map((listing) => (
                <article
                  key={listing.title}
                  className="border border-white/10 bg-[#111111] p-5 sm:p-6"
                >
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                    <div>
                      <div className="mb-3 flex flex-wrap items-center gap-2">
                        <span className="border border-[#76B900]/30 bg-[#76B900]/10 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#B9E978]">
                          {listing.originalType} listing
                        </span>
                        <span className="text-[10px] font-medium uppercase tracking-[0.12em] text-white/40">
                          Outcome not reported
                        </span>
                      </div>
                      <h3 className="text-lg font-semibold leading-snug text-white sm:text-xl">
                        {listing.title}
                      </h3>
                      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-white/45">
                        <time
                          className="inline-flex items-center gap-1.5"
                          dateTime={listing.dateTime}
                        >
                          <CalendarDays
                            className="h-3.5 w-3.5 text-[#9AD642]"
                            aria-hidden="true"
                          />{" "}
                          Listed date: {listing.date}
                        </time>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin
                            className="h-3.5 w-3.5 text-[#9AD642]"
                            aria-hidden="true"
                          />{" "}
                          Listed location: {listing.location}
                        </span>
                      </div>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.12em] text-white/35">
                      <Clock3 className="h-3.5 w-3.5" aria-hidden="true" /> Past
                      scheduled date
                    </span>
                  </div>
                  <ul
                    className="mt-4 flex flex-wrap gap-2"
                    aria-label="Event categories"
                  >
                    {listing.categories.map((category) => (
                      <li
                        key={category}
                        className="border border-white/10 px-2 py-1 text-[10px] text-white/45"
                      >
                        {category}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
              {filteredListings.length === 0 && (
                <p className="border border-dashed border-white/15 bg-[#111111] px-5 py-8 text-sm text-white/50">
                  No earlier listings match this search or category.
                </p>
              )}
            </div>
            <p className="mt-4 text-xs leading-5 text-white/35">
              No event-specific registration links or event photographs are
              currently published on this page.
            </p>
          </section>

          <section
            id="partners"
            className="mt-16 scroll-mt-24 border border-white/10 bg-[#111111] p-6 sm:mt-20 sm:p-8"
            aria-labelledby="partner-heading"
          >
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="max-w-2xl">
                <Eyebrow>Partnership &amp; event collaboration</Eyebrow>
                <h2
                  id="partner-heading"
                  className="text-2xl font-medium sm:text-3xl"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  Bring a community gathering forward
                </h2>
                <p className="mt-3 text-sm leading-6 text-white/50">
                  Institutions, community organizations, and prospective event
                  partners can contact the Foundation through its published
                  general email.
                </p>
              </div>
              <a
                href="mailto:info@orakzai.org?subject=Event%20partnership%20inquiry"
                className="inline-flex min-h-11 items-center justify-center gap-2 border border-[#76B900]/50 px-4 py-3 text-sm font-semibold text-[#B9E978] transition-colors hover:bg-[#76B900]/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Mail className="h-4 w-4" aria-hidden="true" /> info@orakzai.org
              </a>
            </div>
          </section>

          <nav
            className="mt-14 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/10 pt-6 text-xs"
            aria-label="Related Orakzai Foundation pages"
          >
            <Link
              href="/services"
              className="text-white/50 transition-colors hover:text-[#B9E978]"
            >
              Services{" "}
              <ArrowUpRight
                className="ml-1 inline h-3 w-3"
                aria-hidden="true"
              />
            </Link>
            <Link
              href="/community"
              className="text-white/50 transition-colors hover:text-[#B9E978]"
            >
              Community{" "}
              <ArrowUpRight
                className="ml-1 inline h-3 w-3"
                aria-hidden="true"
              />
            </Link>
            <Link
              href="/team"
              className="text-white/50 transition-colors hover:text-[#B9E978]"
            >
              Leadership{" "}
              <ArrowUpRight
                className="ml-1 inline h-3 w-3"
                aria-hidden="true"
              />
            </Link>
            <Link
              href="/latest-news"
              className="text-white/50 transition-colors hover:text-[#B9E978]"
            >
              News{" "}
              <ArrowUpRight
                className="ml-1 inline h-3 w-3"
                aria-hidden="true"
              />
            </Link>
          </nav>
        </div>
      </div>
    </MainLayout>
  );
}
