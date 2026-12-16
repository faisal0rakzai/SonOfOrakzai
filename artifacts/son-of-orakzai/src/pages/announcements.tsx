import { useMemo, useState } from "react";
import { Link, useRoute } from "wouter";
import {
  ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Bell, CalendarDays,
  CheckCircle2, ChevronDown, ChevronRight, CircleDot, ExternalLink,
  FileText, Mail, Search, ShieldCheck, SlidersHorizontal,
} from "lucide-react";
import { MainLayout } from "@/components/layout/main-layout";
import { announcementCategories, announcements, type AnnouncementCategory, type AnnouncementRecord } from "@/lib/announcement-data";

const SITE_ORIGIN = "https://www.orakzai.org";
const PAGE_SIZE = 4;
const categoryShort: Record<AnnouncementCategory, string> = {
  "Leadership & Governance": "Governance",
  "Programme Announcements": "Programmes",
  "Organizational Notices": "Organization",
  "Humanitarian Updates": "Humanitarian",
  "Community Information": "Community",
  "Important Public Alerts": "Public alert",
};

function formatDate(dateTime: string) {
  return new Date(`${dateTime}T12:00:00Z`).toLocaleDateString("en", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
}
function pathFor(item: AnnouncementRecord) { return `/announcements/${item.slug}`; }
function Badge({ children }: { children: string }) {
  return <span className="inline-flex items-center border border-[#76B900]/30 bg-[#76B900]/[0.08] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[.13em] text-[#a8dc61]">{children}</span>;
}
function Breadcrumbs({ detail }: { detail?: string }) {
  return <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-white/40"><Link href="/" className="transition hover:text-white">Home</Link><span aria-hidden="true">/</span><Link href="/announcements" className="transition hover:text-white">Announcements</Link>{detail && <><span aria-hidden="true">/</span><span aria-current="page" className="max-w-[220px] truncate text-white/65">{detail}</span></>}</nav>;
}
function buildListingJsonLd() {
  const url = `${SITE_ORIGIN}/announcements`;
  return { "@context": "https://schema.org", "@graph": [
    { "@type": "Organization", "@id": `${SITE_ORIGIN}/#organization`, name: "Orakzai Foundation", url: `${SITE_ORIGIN}/` },
    { "@type": "WebPage", "@id": `${url}#webpage`, url, name: "Official Announcements | Orakzai Foundation", description: "Read official Orakzai Foundation announcements, leadership updates, governance notices, programme information and important public communications.", isPartOf: { "@id": `${SITE_ORIGIN}/#website` }, about: { "@id": `${SITE_ORIGIN}/#organization` }, breadcrumb: { "@id": `${url}#breadcrumb` } },
    { "@type": "BreadcrumbList", "@id": `${url}#breadcrumb`, itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: `${SITE_ORIGIN}/` }, { "@type": "ListItem", position: 2, name: "Official Announcements", item: url }] },
  ] };
}
function buildArticleJsonLd(item: AnnouncementRecord) {
  const url = `${SITE_ORIGIN}${pathFor(item)}`;
  return { "@context": "https://schema.org", "@graph": [
    { "@type": "Organization", "@id": `${SITE_ORIGIN}/#organization`, name: "Orakzai Foundation", url: `${SITE_ORIGIN}/` },
    { "@type": "WebPage", "@id": `${url}#webpage`, url, name: `${item.title} | Orakzai Foundation`, description: item.body, datePublished: item.dateTime, dateModified: item.dateTime, isPartOf: { "@id": `${SITE_ORIGIN}/#website` }, about: { "@id": `${SITE_ORIGIN}/#organization` }, breadcrumb: { "@id": `${url}#breadcrumb` }, mainEntity: { "@id": `${url}#article` } },
    { "@type": "Article", "@id": `${url}#article`, headline: item.title, description: item.body, datePublished: item.dateTime, dateModified: item.dateTime, articleSection: categoryShort[item.category], mainEntityOfPage: { "@id": `${url}#webpage` }, publisher: { "@id": `${SITE_ORIGIN}/#organization` } },
    { "@type": "BreadcrumbList", "@id": `${url}#breadcrumb`, itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: `${SITE_ORIGIN}/` }, { "@type": "ListItem", position: 2, name: "Official Announcements", item: `${SITE_ORIGIN}/announcements` }, { "@type": "ListItem", position: 3, name: item.title, item: url }] },
  ] };
}
function JsonLd({ value }: { value: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(value).replaceAll("<", "\\u003c") }} />;
}
function MetaTags({ title, description, url, type = "website" }: { title: string; description: string; url: string; type?: string }) {
  return <>
    <title>{title}</title><meta name="description" content={description} /><meta name="keywords" content="Orakzai Foundation Announcements, Official Orakzai Foundation Updates, Orakzai Foundation Notices, Foundation Leadership Updates, Governance Announcements, Humanitarian Programme Notices, Official Community Updates, Organizational Statements, Public Information Notices" />
    <link rel="canonical" href={url} /><meta property="og:type" content={type} /><meta property="og:title" content={title} /><meta property="og:description" content={description} /><meta property="og:url" content={url} /><meta property="og:site_name" content="Orakzai Foundation" /><meta name="twitter:card" content="summary" /><meta name="twitter:title" content={title} /><meta name="twitter:description" content={description} />
  </>;
}
function AnnouncementDetail({ item }: { item: AnnouncementRecord }) {
  const related = announcements.filter((entry) => entry.slug !== item.slug && entry.category === item.category).slice(0, 2);
  const fallbackRelated = related.length ? related : announcements.filter((entry) => entry.slug !== item.slug).slice(0, 2);
  return <MainLayout>
    <MetaTags title={`${item.title} | Orakzai Foundation`} description={item.body} url={`${SITE_ORIGIN}${pathFor(item)}`} type="article" />
    <JsonLd value={buildArticleJsonLd(item)} />
    <article className="min-h-[70vh] bg-[#050505] text-white">
      <header className="relative overflow-hidden border-b border-white/10 bg-[#050505]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(ellipse at 80% 0%, rgba(118,185,0,.13), transparent 38%), linear-gradient(120deg, transparent 35%, rgba(255,255,255,.018) 35.1%, transparent 35.3%)" }} />
        <div className="relative mx-auto max-w-5xl px-5 pb-14 pt-10 sm:px-8 sm:pb-20 sm:pt-14 lg:px-10">
          <Breadcrumbs detail={item.title} />
          <Link href="/announcements" className="mt-10 inline-flex items-center gap-2 text-xs text-white/55 transition hover:text-[#b1df72]"><ArrowLeft className="h-4 w-4" /> All announcements</Link>
          <div className="mt-9 max-w-4xl"><Badge>{item.category}</Badge><h1 className="mt-6 text-4xl font-medium leading-[1.08] tracking-[-.04em] sm:text-5xl lg:text-6xl" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>{item.title}</h1><div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 text-xs text-white/45"><span className="inline-flex items-center gap-2"><CalendarDays className="h-4 w-4 text-[#76B900]" />Published {item.date}</span><span className="inline-flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-[#76B900]" />Official website notice</span></div></div>
        </div>
      </header>
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[minmax(0,1fr)_280px] lg:px-10">
        <div><div className="mb-7 flex items-center gap-2 border-b border-white/10 pb-5 text-[10px] font-semibold uppercase tracking-[.18em] text-white/35"><FileText className="h-4 w-4 text-[#76B900]" />Announcement record</div><p className="max-w-3xl text-lg leading-8 text-white/75 sm:text-xl sm:leading-9">{item.body}</p><div className="mt-10 border-l-2 border-[#76B900] bg-[#111111] px-5 py-4 text-sm leading-6 text-white/55"><span className="block text-xs font-semibold uppercase tracking-[.14em] text-white/75">Record information</span><span className="mt-1 block">This page preserves the published announcement text and date. No supporting document, issuing department or additional update was listed in the source record.</span></div><div className="mt-10 flex flex-wrap gap-3"><Link href="/join" className="inline-flex min-h-11 items-center gap-2 bg-[#76B900] px-4 py-3 text-sm font-semibold text-black transition hover:bg-[#91d21e]">Membership information <ArrowUpRight className="h-4 w-4" /></Link><a href="mailto:info@orakzai.org?subject=Question%20about%20an%20announcement" className="inline-flex min-h-11 items-center gap-2 border border-white/15 px-4 py-3 text-sm text-white/75 transition hover:border-white/35 hover:text-white"><Mail className="h-4 w-4" /> Public inquiry</a></div></div>
        <aside className="h-fit border border-white/10 bg-[#111111] p-5"><p className="text-[10px] font-semibold uppercase tracking-[.18em] text-white/40">Announcement details</p><dl className="mt-5 space-y-4 text-sm"><div><dt className="text-xs text-white/35">Category</dt><dd className="mt-1 text-white/80">{item.category}</dd></div><div><dt className="text-xs text-white/35">Published</dt><dd className="mt-1 text-white/80"><time dateTime={item.dateTime}>{item.date}</time></dd></div><div><dt className="text-xs text-white/35">Last updated</dt><dd className="mt-1 text-white/80">No update recorded</dd></div><div><dt className="text-xs text-white/35">Status</dt><dd className="mt-1 inline-flex items-center gap-2 text-white/80"><span className="h-1.5 w-1.5 rounded-full bg-[#76B900]" />Published</dd></div></dl></aside>
      </div>
      <section className="border-t border-white/10 bg-[#090909]"><div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:px-10"><h2 className="text-2xl font-medium tracking-tight" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Related announcements</h2><div className="mt-5 grid gap-3 sm:grid-cols-2">{fallbackRelated.map((entry) => <Link key={entry.slug} href={pathFor(entry)} className="group border border-white/10 bg-[#111111] p-5 transition hover:border-[#76B900]/50"><span className="text-[10px] uppercase tracking-[.15em] text-[#9bcf57]">{categoryShort[entry.category]} · {entry.date}</span><span className="mt-3 block font-medium leading-6 text-white/85 group-hover:text-white">{entry.title}</span><span className="mt-3 inline-flex items-center gap-1 text-xs text-white/45">Read announcement <ArrowRight className="h-3.5 w-3.5" /></span></Link>)}</div></div></section>
    </article>
  </MainLayout>;
}

function AnnouncementArchive() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All categories");
  const [page, setPage] = useState(1);
  const featured = announcements[0];
  const filtered = useMemo(() => announcements.filter((item) => {
    const matchesCategory = category === "All categories" || item.category === category;
    const text = `${item.title} ${item.body} ${item.category} ${item.sourceTag} ${item.date}`.toLowerCase();
    return matchesCategory && text.includes(search.trim().toLowerCase());
  }), [category, search]);
  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, pages);
  const visible = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);
  const updateSearch = (value: string) => { setSearch(value); setPage(1); };
  const updateCategory = (value: string) => { setCategory(value); setPage(1); };
  return <MainLayout>
    <MetaTags title="Official Announcements | Orakzai Foundation" description="Read official Orakzai Foundation announcements, leadership updates, governance notices, programme information and important public communications." url={`${SITE_ORIGIN}/announcements`} />
    <JsonLd value={buildListingJsonLd()} />
    <div className="min-h-screen bg-[#050505] text-white">
      <header className="relative isolate overflow-hidden border-b border-white/10 bg-[#050505]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10" style={{ background: "radial-gradient(ellipse at 76% 4%, rgba(118,185,0,.16), transparent 34%), radial-gradient(ellipse at 5% 90%, rgba(118,185,0,.06), transparent 34%), linear-gradient(135deg, transparent 53%, rgba(255,255,255,.018) 53.1%, transparent 53.3%)" }} />
        <div className="mx-auto max-w-7xl px-5 pb-12 pt-9 sm:px-8 sm:pb-16 sm:pt-12 lg:px-10 lg:pb-20"><Breadcrumbs />
          <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1fr)_260px] lg:items-end"><div className="max-w-4xl"><div className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[.2em] text-[#a8db65]"><ShieldCheck className="h-4 w-4" />Orakzai Foundation · Official communications</div><h1 className="mt-5 text-5xl font-medium leading-[.98] tracking-[-.055em] sm:text-6xl lg:text-7xl" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Official<br className="hidden sm:block" /> Announcements<span className="text-[#76B900]">.</span></h1><p className="mt-6 max-w-2xl text-base leading-7 text-white/55 sm:text-lg sm:leading-8">Verified communications directly from Orakzai Foundation leadership — governance updates, programme notices, and critical alerts.</p><div className="mt-8 flex flex-wrap items-center gap-4 text-xs text-white/40"><span className="inline-flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-[#76B900]" />Official website archive</span><span className="h-3 border-l border-white/15" /><span>{announcements.length} published records</span></div></div>
            <aside className="border border-white/10 bg-[#111111]/90 p-5 sm:p-6"><div className="flex items-center justify-between"><span className="text-[10px] font-semibold uppercase tracking-[.18em] text-white/40">Public alerts</span><Bell className="h-4 w-4 text-white/35" /></div><div className="mt-5 flex items-start gap-3"><span className="mt-1 inline-flex h-6 w-6 shrink-0 items-center justify-center border border-white/10 text-white/40"><CircleDot className="h-3 w-3" /></span><div><p className="text-sm font-medium text-white/75">No active alerts</p><p className="mt-1 text-xs leading-5 text-white/40">No current urgent public alert is listed. Past notices remain in the archive.</p></div></div></aside>
          </div>
          <a href="#archive" className="mt-12 inline-flex items-center gap-2 border-t border-white/10 pt-4 text-xs text-white/45 transition hover:text-white"><span>Browse the archive</span><ArrowDown className="h-3.5 w-3.5" /></a>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <section aria-labelledby="featured-heading" className="grid gap-8 border-b border-white/10 py-12 sm:py-16 lg:grid-cols-[1fr_300px] lg:gap-14 lg:py-20"><div><div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[.18em] text-[#a8db65]"><span className="h-px w-6 bg-[#76B900]" />Featured announcement</div><h2 id="featured-heading" className="sr-only">Featured announcement</h2><Link href={pathFor(featured)} className="group mt-5 block"><h3 className="max-w-4xl text-3xl font-medium leading-tight tracking-[-.035em] text-white transition group-hover:text-[#b8e17c] sm:text-4xl lg:text-5xl" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>{featured.title}</h3></Link><p className="mt-5 max-w-3xl text-sm leading-7 text-white/55 sm:text-base sm:leading-8">{featured.body}</p><div className="mt-7 flex flex-wrap items-center gap-4"><Badge>{featured.category}</Badge><span className="inline-flex items-center gap-2 text-xs text-white/40"><CalendarDays className="h-3.5 w-3.5" />{featured.date}</span><Link href={pathFor(featured)} className="inline-flex min-h-10 items-center gap-2 text-xs font-semibold text-[#a8db65] transition hover:text-white">Read announcement <ArrowRight className="h-4 w-4" /></Link></div></div><aside className="flex flex-col justify-between border border-white/10 bg-[#111111] p-5 sm:p-6"><div><div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[.16em] text-white/40"><ShieldCheck className="h-4 w-4 text-[#76B900]" />Communication record</div><p className="mt-5 text-lg leading-7 text-white/80" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>A clear, searchable record of notices published on the Foundation website.</p><p className="mt-3 text-xs leading-5 text-white/40">Supporting documents and issuer names are shown only where included in the published record.</p></div><Link href="/press-room" className="mt-8 inline-flex items-center justify-between border-t border-white/10 pt-4 text-xs text-white/55 transition hover:text-white"><span>Visit the Press Room</span><ArrowUpRight className="h-4 w-4 text-[#76B900]" /></Link></aside></section>
        <section id="archive" aria-labelledby="archive-heading" className="scroll-mt-24 py-12 sm:py-16"><div className="flex flex-col justify-between gap-5 border-b border-white/10 pb-6 md:flex-row md:items-end"><div><div className="text-[10px] font-semibold uppercase tracking-[.18em] text-[#a8db65]">Browse by date or topic</div><h2 id="archive-heading" className="mt-3 text-3xl font-medium tracking-[-.035em] sm:text-4xl" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Latest announcements</h2><p className="mt-3 max-w-xl text-sm leading-6 text-white/45">Search published titles and summaries, or narrow the archive by category.</p></div><span className="text-xs text-white/40">{filtered.length} {filtered.length === 1 ? "record" : "records"} found</span></div>
          <div className="mt-6 grid gap-3 lg:grid-cols-[minmax(220px,1fr)_minmax(0,2fr)]"><label className="relative block"><span className="sr-only">Search announcements</span><Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/35" /><input value={search} onChange={(event) => updateSearch(event.target.value)} placeholder="Search titles and keywords" className="h-12 w-full border border-white/12 bg-[#111111] pl-11 pr-4 text-sm text-white placeholder:text-white/35 outline-none transition focus:border-[#76B900]/70" /></label><label className="relative block"><SlidersHorizontal className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/35" /><select value={category} onChange={(event) => updateCategory(event.target.value)} className="h-12 w-full appearance-none border border-white/12 bg-[#111111] pl-11 pr-10 text-sm text-white/80 outline-none transition focus:border-[#76B900]/70"><option value="All categories">All categories</option>{announcementCategories.map((item) => <option key={item} value={item}>{item}</option>)}</select><ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/35" /></label></div>
          <div className="mt-6 flex flex-wrap gap-2" aria-label="Quick category filters">{["All categories", ...announcementCategories].map((item) => <button key={item} type="button" onClick={() => updateCategory(item)} aria-pressed={category === item} className={`min-h-9 border px-3 py-2 text-[11px] transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#76B900] ${category === item ? "border-[#76B900]/60 bg-[#76B900]/10 text-[#b5df79]" : "border-white/10 bg-[#111111] text-white/50 hover:border-white/25 hover:text-white/80"}`}>{item === "All categories" ? item : categoryShort[item as AnnouncementCategory]}</button>)}</div>
          <div className="mt-7 divide-y divide-white/10 border-y border-white/10">{visible.map((item, index) => <article key={item.slug} className="group grid gap-4 py-6 sm:grid-cols-[120px_minmax(0,1fr)_36px] sm:gap-7 sm:py-8"><div className="flex items-center gap-2 text-xs text-white/40 sm:block"><CalendarDays className="h-3.5 w-3.5 text-[#76B900] sm:mb-2" /><time dateTime={item.dateTime}>{item.date}</time></div><div><div className="flex flex-wrap items-center gap-2"><Badge>{categoryShort[item.category]}</Badge>{index === 0 && currentPage === 1 && category === "All categories" && !search && <span className="text-[9px] font-semibold uppercase tracking-[.15em] text-white/35">Latest listing</span>}</div><h3 className="mt-3 text-xl font-medium leading-snug tracking-[-.02em] text-white/90 transition group-hover:text-[#b8e17c] sm:text-2xl" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}><Link href={pathFor(item)}>{item.title}</Link></h3><p className="mt-2 max-w-3xl text-sm leading-6 text-white/48">{item.body}</p><Link href={pathFor(item)} className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#a8db65] hover:text-white">Read full announcement <ChevronRight className="h-3.5 w-3.5" /></Link></div><Link href={pathFor(item)} aria-label={`Read ${item.title}`} className="hidden h-9 w-9 items-center justify-center border border-white/10 text-white/45 transition hover:border-[#76B900]/50 hover:text-[#a8db65] sm:inline-flex"><ArrowUpRight className="h-4 w-4" /></Link></article>)}</div>
          {visible.length === 0 && <div className="border-b border-white/10 py-16 text-center"><Search className="mx-auto h-6 w-6 text-white/30" /><h3 className="mt-4 text-lg font-medium">No matching announcements</h3><p className="mt-2 text-sm text-white/45">Try a different keyword or select all categories.</p><button type="button" onClick={() => { updateSearch(""); updateCategory("All categories"); }} className="mt-5 text-sm text-[#a8db65] underline underline-offset-4">Clear search and filters</button></div>}
          {filtered.length > PAGE_SIZE && <nav aria-label="Announcement archive pages" className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 py-5"><p className="text-xs text-white/40">Page {currentPage} of {pages} <span className="px-1">·</span> {filtered.length} total records</p><div className="flex items-center gap-2"><button type="button" disabled={currentPage === 1} onClick={() => setPage((value) => Math.max(1, value - 1))} className="inline-flex min-h-10 items-center gap-2 border border-white/12 px-3 text-xs text-white/65 transition hover:border-white/30 disabled:cursor-not-allowed disabled:opacity-35"><ArrowLeft className="h-3.5 w-3.5" />Previous</button>{Array.from({ length: pages }, (_, index) => index + 1).map((number) => <button key={number} type="button" aria-label={`Page ${number}`} aria-current={currentPage === number ? "page" : undefined} onClick={() => setPage(number)} className={`h-10 min-w-10 border px-3 text-xs ${currentPage === number ? "border-[#76B900]/60 bg-[#76B900]/10 text-[#b5df79]" : "border-white/12 text-white/55 hover:border-white/30"}`}>{number}</button>)}<button type="button" disabled={currentPage === pages} onClick={() => setPage((value) => Math.min(pages, value + 1))} className="inline-flex min-h-10 items-center gap-2 border border-white/12 px-3 text-xs text-white/65 transition hover:border-white/30 disabled:cursor-not-allowed disabled:opacity-35">Next<ArrowRight className="h-3.5 w-3.5" /></button></div></nav>}
          <p className="mt-5 text-xs leading-5 text-white/35">Published records are presented as they appear on the Foundation website. Older items are retained in this chronological archive; no active alert is implied by an archived notice.</p>
        </section>
        <section className="mb-14 border border-white/10 bg-[#111111] sm:mb-20"><div className="grid gap-6 p-5 sm:p-8 md:grid-cols-[1fr_auto] md:items-center"><div><div className="text-[10px] font-semibold uppercase tracking-[.18em] text-[#a8db65]">Official communication</div><h2 className="mt-3 text-2xl font-medium tracking-tight sm:text-3xl" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Questions about a published notice?</h2><p className="mt-2 max-w-2xl text-sm leading-6 text-white/45">For general public inquiries, contact Orakzai Foundation through the email published on its website.</p></div><a href="mailto:info@orakzai.org" className="inline-flex min-h-12 items-center justify-center gap-2 bg-[#76B900] px-5 py-3 text-sm font-semibold text-black transition hover:bg-[#91d21e]"><Mail className="h-4 w-4" />info@orakzai.org<ExternalLink className="h-3.5 w-3.5" /></a></div><div className="flex flex-wrap gap-x-6 gap-y-3 border-t border-white/10 px-5 py-4 text-xs text-white/45 sm:px-8"><Link href="/press-room" className="hover:text-white">Press Room <ArrowUpRight className="ml-1 inline h-3 w-3" /></Link><Link href="/team" className="hover:text-white">Leadership <ArrowUpRight className="ml-1 inline h-3 w-3" /></Link><Link href="/services" className="hover:text-white">Services <ArrowUpRight className="ml-1 inline h-3 w-3" /></Link><Link href="/latest-news" className="hover:text-white">Latest News <ArrowUpRight className="ml-1 inline h-3 w-3" /></Link></div></section>
      </main>
    </div>
  </MainLayout>;
}

export default function Announcements() {
  const [match, params] = useRoute<{ slug: string }>("/announcements/:slug");
  if (match && params?.slug) {
    const item = announcements.find((entry) => entry.slug === params.slug);
    if (item) return <AnnouncementDetail item={item} />;
  }
  return <AnnouncementArchive />;
}
