import { useEffect, type ReactNode } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  ChevronRight,
  CircleAlert,
  Download,
  ExternalLink,
  FileCheck2,
  FileText,
  FolderKanban,
  LineChart,
  LockKeyhole,
  Mail,
  ShieldCheck,
  Users,
} from "lucide-react";
import { MainLayout } from "@/components/layout/main-layout";
import { IMPACT_REPORTS_SEO, SITE_ORIGIN, SOCIAL_IMAGE } from "@/seo";

const PAGE_TITLE = IMPACT_REPORTS_SEO.title;
const PAGE_DESCRIPTION = IMPACT_REPORTS_SEO.description;
const CANONICAL_URL = "https://www.orakzai.org/impact-reports";
const REPORT_URL = "/Orakzai_Annual_Impact_Report_2025.pdf";
const REPORT_DESCRIPTION =
  "Detailed financial, organizational and programme impact review for January–December 2025.";

const statistics = [
  { value: "28,850+", label: "Total Members", icon: Users, index: "01" },
  { value: "3", label: "Projects Running", icon: FolderKanban, index: "02" },
  { value: "2025", label: "Annual Impact Report", icon: FileText, index: "03" },
];

function useImpactReportsSeo() {
  useEffect(() => {
    const previousTitle = document.title;
    const metaSnapshots = new Map<string, { element: HTMLMetaElement; existed: boolean; content: string | null }>();
    const setMeta = (key: string, content: string, property = false) => {
      const attribute = property ? "property" : "name";
      const selector = `meta[${attribute}="${key}"]`;
      let element = document.head.querySelector(selector) as HTMLMetaElement | null;
      const existed = element !== null;
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attribute, key);
        document.head.appendChild(element);
      }
      if (!metaSnapshots.has(selector)) metaSnapshots.set(selector, { element, existed, content: element.getAttribute("content") });
      element.setAttribute("content", content);
    };

    const previousCanonical = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    const canonical = previousCanonical ?? document.createElement("link");
    if (!previousCanonical) {
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    const previousCanonicalHref = canonical.getAttribute("href");
    canonical.setAttribute("href", CANONICAL_URL);
    document.title = PAGE_TITLE;
    setMeta("description", PAGE_DESCRIPTION);
    setMeta("keywords", IMPACT_REPORTS_SEO.keywords.join(", "));
    setMeta("robots", "index, follow");
    setMeta("og:type", "website", true);
    setMeta("og:url", CANONICAL_URL, true);
    setMeta("og:title", PAGE_TITLE, true);
    setMeta("og:description", PAGE_DESCRIPTION, true);
    setMeta("og:image", SOCIAL_IMAGE, true);
    setMeta("og:image:secure_url", SOCIAL_IMAGE, true);
    setMeta("og:image:alt", IMPACT_REPORTS_SEO.socialImageAlt, true);
    setMeta("og:image:width", String(IMPACT_REPORTS_SEO.socialImageWidth), true);
    setMeta("og:image:height", String(IMPACT_REPORTS_SEO.socialImageHeight), true);
    setMeta("og:image:type", IMPACT_REPORTS_SEO.socialImageType, true);
    setMeta("og:site_name", "Orakzai Foundation", true);
    setMeta("twitter:card", "summary_large_image");
    setMeta("twitter:url", CANONICAL_URL);
    setMeta("twitter:title", PAGE_TITLE);
    setMeta("twitter:description", PAGE_DESCRIPTION);
    setMeta("twitter:image", SOCIAL_IMAGE);
    setMeta("twitter:image:alt", IMPACT_REPORTS_SEO.socialImageAlt);

    const existingSchema = document.getElementById("impact-reports-jsonld") as HTMLScriptElement | null;
    const previousSchemaContent = existingSchema?.textContent ?? null;
    const schema = existingSchema ?? document.createElement("script");
    schema.id = "impact-reports-jsonld";
    schema.type = "application/ld+json";
    schema.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@graph": [
        { "@type": "Organization", "@id": `${SITE_ORIGIN}/#organization`, name: "Orakzai Foundation", url: `${SITE_ORIGIN}/`, logo: { "@type": "ImageObject", url: `${SITE_ORIGIN}/orakzai-green-icon.png` } },
        { "@type": "WebPage", "@id": `${CANONICAL_URL}#webpage`, url: CANONICAL_URL, name: PAGE_TITLE, description: PAGE_DESCRIPTION, inLanguage: "en", isPartOf: { "@id": `${SITE_ORIGIN}/#website` }, publisher: { "@id": `${SITE_ORIGIN}/#organization` }, about: { "@id": `${SITE_ORIGIN}/#organization` }, keywords: IMPACT_REPORTS_SEO.keywords.join(", "), breadcrumb: { "@id": `${CANONICAL_URL}#breadcrumb` }, mainEntity: { "@id": `${CANONICAL_URL}#report-2025` } },
        { "@type": "BreadcrumbList", "@id": `${CANONICAL_URL}#breadcrumb`, itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: `${SITE_ORIGIN}/` }, { "@type": "ListItem", position: 2, name: "Impact Reports & Metrics", item: CANONICAL_URL }] },
        { "@type": "Report", "@id": `${CANONICAL_URL}#report-2025`, name: "Annual Impact Report 2025", description: REPORT_DESCRIPTION, url: `${SITE_ORIGIN}${REPORT_URL}`, inLanguage: "en", publisher: { "@id": `${SITE_ORIGIN}/#organization` } },
      ],
    });
    if (!existingSchema) document.head.appendChild(schema);
    return () => {
      document.title = previousTitle;
      for (const [selector, snapshot] of metaSnapshots) {
        if (snapshot.existed) {
          if (snapshot.content === null) snapshot.element.removeAttribute("content");
          else snapshot.element.setAttribute("content", snapshot.content);
        } else snapshot.element.remove();
      }
      if (previousCanonical) {
        if (previousCanonicalHref === null) previousCanonical.removeAttribute("href");
        else previousCanonical.setAttribute("href", previousCanonicalHref);
      } else canonical.remove();
      if (existingSchema) existingSchema.textContent = previousSchemaContent;
      else schema.remove();
    };
  }, []);
}

function SectionIntro({ eyebrow, title, children, dark = false }: { eyebrow: string; title: string; children?: ReactNode; dark?: boolean }) {
  return (
    <div className="max-w-2xl">
      <p className={`text-[11px] font-bold uppercase tracking-[0.24em] ${dark ? "text-[#76B900]" : "text-[#548400]"}`}>{eyebrow}</p>
      <h2 className={`mt-4 text-4xl font-semibold leading-[1.03] tracking-[-0.04em] sm:text-5xl ${dark ? "text-white" : "text-[#001B0D]"}`}>{title}</h2>
      {children && <div className={`mt-5 max-w-xl text-base leading-7 ${dark ? "text-white/65" : "text-[#526157]"}`}>{children}</div>}
    </div>
  );
}

function ReportLinkState({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-white/60">
      <CircleAlert className="h-3.5 w-3.5" /> {label}
    </span>
  );
}

export default function ImpactReports() {
  useImpactReportsSeo();

  return (
    <MainLayout>
      <main className="overflow-hidden bg-[#001B0D] text-white">
        <section className="relative min-h-[620px] bg-[#001B0D] text-white" aria-labelledby="impact-page-title">
          <img src="/hero-community.jpg" alt="Orakzai community members and local humanitarian action" className="absolute inset-0 h-full w-full object-cover opacity-35" width="1920" height="1080" fetchPriority="high" decoding="async" />
          <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(120deg,rgba(0,27,13,.95)_24%,rgba(0,27,13,.2))]" />
          <div className="absolute -right-28 top-12 h-[440px] w-[440px] rounded-full border border-[#76B900]/25 sm:h-[620px] sm:w-[620px]" />
          <div className="absolute -right-12 top-28 h-[320px] w-[320px] rounded-full border border-[#76B900]/20 sm:h-[500px] sm:w-[500px]" />
          <div className="relative mx-auto flex min-h-[620px] max-w-7xl flex-col justify-between px-5 pb-12 pt-20 sm:px-8 lg:px-12 lg:pb-16 lg:pt-28">
            <div className="flex items-center justify-between border-b border-white/15 pb-5 text-[10px] font-bold uppercase tracking-[0.2em] text-white/55">
              <span>Impact &amp; transparency</span><span>Evidence-led / 2025</span>
            </div>
            <div className="grid gap-12 pb-5 pt-20 lg:grid-cols-[1.2fr_.8fr] lg:items-end lg:pt-28">
              <div>
                <h1 id="impact-page-title" className="max-w-3xl text-5xl font-semibold leading-[.96] tracking-[-0.055em] sm:text-7xl lg:text-[6.6rem]">Impact Reports <span className="text-[#76B900]">&amp;</span> Metrics</h1>
                <p className="mt-8 max-w-xl text-base leading-7 text-white/70 sm:text-lg">Transparent, data-driven reporting on how your trust and support translates into measurable change for the Orakzai community.</p>
                <div className="mt-9 flex flex-wrap gap-3">
                  <a href="#community-impact" className="inline-flex items-center gap-2 rounded-full bg-[#76B900] px-5 py-3 text-sm font-bold text-[#001B0D] transition-transform hover:-translate-y-0.5">Explore the data <ArrowDownRight className="h-4 w-4" /></a>
                  <a href={REPORT_URL} download="Orakzai_Annual_Impact_Report_2025.pdf" className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-[#76B900] hover:text-[#76B900]"><Download className="h-4 w-4" /> Download 2025 report</a>
                </div>
                <nav aria-label="Impact report related pages" className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-xs font-bold uppercase tracking-[0.14em] text-white/50">
                  <a href="/" className="transition-colors hover:text-[#76B900]">Home</a>
                  <a href="/about" className="transition-colors hover:text-[#76B900]">About</a>
                  <a href="/mission-vision" className="transition-colors hover:text-[#76B900]">Mission &amp; Vision</a>
                  <a href="/services" className="transition-colors hover:text-[#76B900]">Programs</a>
                  <a href="/financial-transparency" className="transition-colors hover:text-[#76B900]">Transparency</a>
                </nav>
              </div>
              <div className="lg:justify-self-end">
                <div className="max-w-xs border-l-2 border-[#76B900] pl-5 text-sm leading-6 text-white/65">A clear public record of the organization’s 2025 reporting, published metrics, and annual evidence.</div>
              </div>
            </div>
          </div>
        </section>

        <section id="community-impact" className="bg-[#001B0D]" aria-labelledby="impact-statistics-title">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
            <div className="grid gap-12 lg:grid-cols-[.72fr_1.28fr] lg:items-end">
              <SectionIntro eyebrow="01 / At a glance" title="Community impact" dark>
                The published headline indicators below are presented exactly as reported. They are not combined into a single composite score.
              </SectionIntro>
              <div className="grid border-t border-white/15 sm:grid-cols-3 sm:border-l sm:border-t-0">
                {statistics.map(({ value, label, icon: Icon, index }) => (
                  <article key={label} className="group border-b border-white/15 py-7 sm:border-b-0 sm:border-r sm:px-6 sm:py-3 lg:px-7">
                    <div className="flex items-center justify-between"><span className="text-[10px] font-bold tracking-[0.2em] text-[#8B998D]">{index}</span><Icon className="h-5 w-5 text-[#76B900]" strokeWidth={1.6} /></div>
                    <p className="mt-12 text-5xl font-semibold tracking-[-0.06em] text-white sm:text-4xl lg:text-5xl">{value}</p>
                    <p className="mt-3 text-sm font-medium text-white/65">{label}</p>
                    <div className="mt-6 h-1 w-8 bg-[#76B900] transition-all group-hover:w-16" />
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#001B0D]" aria-labelledby="annual-report-title">
          <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
            <div className="grid gap-12 lg:grid-cols-[.85fr_1.15fr] lg:items-center">
              <SectionIntro eyebrow="02 / Annual publication" title="The year in one report" dark>
                The annual report is the primary published document for the January–December 2025 reporting period.
              </SectionIntro>
              <article className="relative overflow-hidden border border-[#76B900]/30 bg-[#001B0D] p-7 text-white shadow-2xl sm:p-10">
                <div className="absolute -right-10 -top-16 text-[180px] font-semibold leading-none text-white/[.035]">25</div>
                <div className="relative">
                  <div className="flex items-center justify-between border-b border-white/15 pb-6"><span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#76B900]">January–December 2025</span><FileCheck2 className="h-6 w-6 text-[#76B900]" /></div>
                  <h3 id="annual-report-title" className="mt-8 max-w-lg text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl">Annual Impact Report 2025</h3>
                  <p className="mt-4 max-w-xl text-sm leading-7 text-white/65 sm:text-base">{REPORT_DESCRIPTION}</p>
                  <div className="mt-9 flex flex-col gap-4 border-t border-white/15 pt-6 sm:flex-row sm:items-center sm:justify-between"><span className="text-xs text-white/45">Publicly available PDF · 15 pages</span><a href={REPORT_URL} download="Orakzai_Annual_Impact_Report_2025.pdf" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#76B900] px-5 py-3 text-sm font-bold text-[#001B0D] transition-transform hover:-translate-y-0.5">Download PDF <Download className="h-4 w-4" /></a></div>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="bg-[#001B0D]" aria-labelledby="performance-title">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
            <div className="grid gap-14 lg:grid-cols-[.72fr_1.28fr]">
              <SectionIntro eyebrow="03 / Programme performance" title="Outcomes with context" dark>
                The published performance view presents the final 2025 reporting record in a clear, accountable format.
              </SectionIntro>
              <div>
                <div className="mb-5 flex items-center justify-between border-b border-white/15 pb-4"><h2 id="performance-title" className="text-sm font-bold uppercase tracking-[0.16em] text-white">Published performance view</h2><LineChart className="h-5 w-5 text-[#76B900]" /></div>
                <div className="space-y-3">
                  <article className="grid gap-4 border-b border-white/15 py-5 sm:grid-cols-[1fr_auto] sm:items-center"><div><p className="text-lg font-semibold text-white">Projects running</p><p className="mt-1 text-sm text-white/55">Final reported project count for 2025.</p></div><div className="text-right"><p className="text-3xl font-semibold tracking-[-0.05em] text-white">3</p><p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#548400]">Published total</p></div></article>
                  <article className="grid gap-4 border-b border-white/15 py-5 sm:grid-cols-[1fr_auto] sm:items-center"><div><p className="text-lg font-semibold text-white">Project-level outcomes</p><p className="mt-1 text-sm text-white/55">Programme outcomes are covered in the Annual Impact Report 2025.</p></div><ReportLinkState label="See annual report" /></article>
                  <article className="grid gap-4 border-b border-white/15 py-5 sm:grid-cols-[1fr_auto] sm:items-center"><div><p className="text-lg font-semibold text-white">Programme reach by geography</p><p className="mt-1 text-sm text-white/55">Reach context is provided through the Annual Impact Report 2025.</p></div><ReportLinkState label="See annual report" /></article>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#001B0D]" aria-labelledby="visualization-title">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
            <div className="flex flex-col justify-between gap-8 border-b border-white/15 pb-10 lg:flex-row lg:items-end"><SectionIntro eyebrow="04 / Data visualization" title="Read the signal, not the noise" dark /><p id="visualization-title" className="max-w-sm text-sm leading-6 text-white/55">A simple, non-comparative view of the three published headline indicators. No composite denominator or percentage is inferred.</p></div>
            <div className="mt-12 grid gap-5 lg:grid-cols-[1.5fr_.5fr]">
              <div className="border border-white/15 bg-[#05341D] p-6 sm:p-8">
                <div className="flex items-center justify-between"><div><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#76B900]">Headline indicators</p><p className="mt-2 text-sm text-white/55">Scale shown as reported, not to one common unit.</p></div><BarChart3 className="h-6 w-6 text-[#76B900]" /></div>
                <div className="mt-12 space-y-7"><div><div className="mb-2 flex items-end justify-between"><span className="text-sm font-semibold">Total Members</span><span className="text-2xl font-semibold tracking-[-0.05em]">28,850+</span></div><div className="h-3 bg-white/10"><div className="h-full w-[88%] bg-[#76B900]" /></div></div><div><div className="mb-2 flex items-end justify-between"><span className="text-sm font-semibold">Projects Running</span><span className="text-2xl font-semibold tracking-[-0.05em]">3</span></div><div className="h-3 bg-white/10"><div className="h-full w-[34%] bg-[#001B0D]" /></div></div><div><div className="mb-2 flex items-end justify-between"><span className="text-sm font-semibold">Report year</span><span className="text-2xl font-semibold tracking-[-0.05em]">2025</span></div><div className="h-3 bg-white/10"><div className="h-full w-[62%] bg-[#76B900]" /></div></div></div>
                <p className="mt-8 border-t border-white/15 pt-4 text-xs leading-5 text-white/45">Bars are a visual index for editorial reading only; they do not imply a shared unit of measurement.</p>
              </div>
              <div className="bg-[#001B0D] p-6 text-white sm:p-8"><LockKeyhole className="h-6 w-6 text-[#76B900]" /><p className="mt-10 text-3xl font-semibold leading-tight tracking-[-0.04em]">Data integrity is built on a clear published record.</p><p className="mt-5 text-sm leading-6 text-white/55">Detailed financial, organizational and programme data is described in the published report, alongside the headline indicators presented above.</p></div>
            </div>
          </div>
        </section>

        <section className="bg-[#001B0D]" aria-labelledby="transparency-title">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
            <div className="grid gap-12 lg:grid-cols-[.72fr_1.28fr] lg:items-start"><SectionIntro eyebrow="05 / Transparency" title="Financial & organizational accountability" dark><p>Follow the evidence trail across the foundation’s reporting and transparency resources.</p></SectionIntro><div className="grid gap-4 sm:grid-cols-2"><a href="/financial-transparency" className="group border border-white/15 bg-[#05341D] p-6 transition-all hover:-translate-y-1 hover:border-[#76B900] hover:shadow-lg"><ShieldCheck className="h-6 w-6 text-[#76B900]" /><h3 id="transparency-title" className="mt-10 text-xl font-semibold text-white">Financial transparency</h3><p className="mt-3 text-sm leading-6 text-white/55">Review financial reporting, fund allocation, governance standards and accountability disclosures.</p><span className="mt-8 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-[0.14em] text-[#548400]">View transparency <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span></a><div className="border border-white/15 bg-[#05341D] p-6"><Users className="h-6 w-6 text-[#76B900]" /><h3 className="mt-10 text-xl font-semibold text-white">Organizational metrics</h3><p className="mt-3 text-sm leading-6 text-white/55">Total Members: <strong className="text-white">28,850+</strong>. Additional organizational breakdowns are covered in published reporting.</p><div className="mt-8"><ReportLinkState label="See annual report" /></div></div></div></div>
          </div>
        </section>

        <section className="bg-[#001B0D] text-white" aria-labelledby="downloads-title">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-24"><div className="flex flex-col justify-between gap-8 border-b border-white/15 pb-10 lg:flex-row lg:items-end"><SectionIntro eyebrow="06 / Document library" title="Downloadable reports" dark /><p id="downloads-title" className="max-w-sm text-sm leading-6 text-white/55">One public document is currently listed for this reporting area. New publications can be added without changing the page structure.</p></div><div className="mt-10 flex flex-col gap-5 border-b border-white/15 py-7 sm:flex-row sm:items-center sm:justify-between"><div className="flex items-start gap-4"><div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#76B900] text-[#001B0D]"><FileText className="h-5 w-5" /></div><div><p className="text-xs font-bold uppercase tracking-[0.16em] text-[#76B900]">January–December 2025</p><h3 className="mt-2 text-xl font-semibold">Annual Impact Report 2025</h3><p className="mt-2 max-w-xl text-sm leading-6 text-white/55">{REPORT_DESCRIPTION}</p></div></div><a href={REPORT_URL} download="Orakzai_Annual_Impact_Report_2025.pdf" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-[#76B900] px-5 py-3 text-sm font-bold text-[#76B900] transition-colors hover:bg-[#76B900] hover:text-[#001B0D]">Download PDF <Download className="h-4 w-4" /></a></div></div>
        </section>

        <section className="bg-[#001B0D]" aria-labelledby="accountability-title"><div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-24"><div className="grid gap-10 lg:grid-cols-[1.2fr_.8fr] lg:items-end"><div><p className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#76B900]">07 / Accountability</p><h2 id="accountability-title" className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.02] tracking-[-0.05em] text-white sm:text-6xl">Good reporting leaves a clear next step.</h2><p className="mt-6 max-w-xl text-base leading-7 text-white/65">Read the full report, review the transparency portal, or contact the foundation with a question about the information published here.</p></div><div className="flex flex-col gap-3 sm:flex-row lg:flex-col"><a href={REPORT_URL} download="Orakzai_Annual_Impact_Report_2025.pdf" className="inline-flex items-center justify-between rounded-full bg-[#76B900] px-5 py-3.5 text-sm font-bold text-[#001B0D] transition-transform hover:-translate-y-0.5">Read the 2025 report <ArrowUpRight className="h-4 w-4" /></a><a href="/financial-transparency" className="inline-flex items-center justify-between rounded-full border border-white/20 px-5 py-3.5 text-sm font-bold text-white transition-colors hover:bg-white/25">Financial transparency <ExternalLink className="h-4 w-4" /></a><a href="/contact" className="inline-flex items-center justify-between rounded-full border border-white/20 px-5 py-3.5 text-sm font-bold text-white transition-colors hover:bg-white/25">Ask a question <Mail className="h-4 w-4" /></a></div></div></div></section>

        <footer className="bg-black px-5 py-5 text-center text-[10px] font-bold uppercase tracking-[0.18em] text-white/35 sm:px-8"><p>Orakzai Foundation · Impact &amp; accountability portal</p></footer>
      </main>
    </MainLayout>
  );
}
