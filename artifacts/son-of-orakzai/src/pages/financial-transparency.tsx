import { useEffect } from "react";
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  ClipboardCheck,
  Download,
  FileCheck2,
  FileText,
  Landmark,
  LockKeyhole,
  Scale,
  ShieldCheck,
  TriangleAlert,
} from "lucide-react";
import { MainLayout } from "@/components/layout/main-layout";

const COLORS = {
  black: "#050505",
  charcoal: "#111111",
  card: "#171717",
  green: "#76B900",
  deepGreen: "#001B0D",
  white: "#F5F7F2",
  muted: "#A9B0AA",
} as const;
const CANONICAL = "https://www.orakzai.org/financial-transparency";
const REPORT_URL = "/Orakzai_Annual_Impact_Report_2025.pdf";
const TITLE = "Orakzai Foundation Financial Transparency | Annual Report 2025";
const DESCRIPTION = "Explore Orakzai Foundation financial transparency, annual financial reporting, fund allocation, expenditure disclosures, governance and 2025 accountability report.";

const disclosures = [
  { title: "Income & funding sources", status: "Pending verified release", detail: "A verified 2025 income statement has not yet been released on this page." },
  { title: "Programme expenditure", status: "Pending verified release", detail: "Programme-level expenditure figures await an approved 2025 statement." },
  { title: "Administrative costs", status: "Pending verified release", detail: "No 2025 administrative-cost figure is displayed without a verified source." },
  { title: "Operational expenditure", status: "Evidence pending", detail: "Operational expenditure awaits verified supporting records in the published materials." },
  { title: "Financial governance", status: "Framework", detail: "The organization presents accountability as a commitment; specific approval records should be published with the underlying policy." },
  { title: "Independent audit status", status: "Evidence pending", detail: "No independently verified 2025 audit statement is asserted here." },
];

const commitments = [
  "Publish financial figures only when they are supported by organizational records.",
  "Distinguish audited, unaudited and unavailable information clearly.",
  "Keep the annual report link prominent and accessible to members and supporters.",
  "Review disclosures before publication rather than presenting estimates as facts.",
];

const reportStatuses = [
  ["Income and donations", "Evidence pending", "Bank and donor schedules required"],
  ["Programme expenditure", "Evidence pending", "General ledger by programme required"],
  ["Administration and operations", "Evidence pending", "Expense ledger and allocation policy required"],
  ["Financial position", "Evidence pending", "Assets, liabilities and fund balances required"],
  ["Audit assurance", "Evidence pending", "Signed independent audit report required"],
] as const;

const programmePortfolio = ["Humanitarian assistance", "Legal protection and migrant support", "Education and scholarships", "Healthcare initiatives", "Economic empowerment", "Water and infrastructure", "Community and diaspora engagement"];

const proposedAllocation = [
  ["Programme Delivery", 25],
  ["Education & Scholarships", 30],
  ["Healthcare & Relief", 25],
  ["Administration", 10],
  ["Operations & Outreach", 10],
] as const;

function setMeta(key: string, value: string, property = false) {
  const attribute = property ? "property" : "name";
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!tag) { tag = document.createElement("meta"); tag.setAttribute(attribute, key); document.head.appendChild(tag); }
  tag.content = value;
}

function useFinancialSeo() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = TITLE;
    setMeta("description", DESCRIPTION);
    setMeta("keywords", "Orakzai Foundation Financial Transparency, Orakzai Annual Financial Report 2025");
    setMeta("robots", "index, follow");
    setMeta("og:type", "website", true); setMeta("og:url", CANONICAL, true); setMeta("og:title", TITLE, true); setMeta("og:description", DESCRIPTION, true); setMeta("og:site_name", "Orakzai Foundation", true);
    setMeta("twitter:card", "summary", false); setMeta("twitter:url", CANONICAL); setMeta("twitter:title", TITLE); setMeta("twitter:description", DESCRIPTION);
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    const previousCanonical = canonical?.href;
    if (!canonical) { canonical = document.createElement("link"); canonical.rel = "canonical"; document.head.appendChild(canonical); }
    canonical.href = CANONICAL;
    const schema = document.createElement("script"); schema.id = "financial-transparency-jsonld"; schema.type = "application/ld+json";
    schema.textContent = JSON.stringify({ "@context": "https://schema.org", "@graph": [
      { "@type": "Organization", "@id": "https://www.orakzai.org/#organization", name: "Orakzai Foundation", url: "https://www.orakzai.org" },
      { "@type": "WebPage", "@id": `${CANONICAL}#webpage`, url: CANONICAL, name: TITLE, description: DESCRIPTION, isPartOf: { "@id": "https://www.orakzai.org/#website" } },
      { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://www.orakzai.org/" }, { "@type": "ListItem", position: 2, name: "Financial Transparency", item: CANONICAL }] },
    ] });
    document.getElementById(schema.id)?.remove(); document.head.appendChild(schema);
    return () => { document.title = previousTitle; document.getElementById(schema.id)?.remove(); if (previousCanonical) canonical!.href = previousCanonical; else canonical?.remove(); };
  }, []);
}

function StatusBadge({ children, tone = "muted" }: { children: string; tone?: "muted" | "green" | "warning" }) {
  const colors = tone === "green" ? { color: COLORS.green, background: "rgba(118,185,0,.1)", border: "rgba(118,185,0,.35)" } : tone === "warning" ? { color: "#E2C874", background: "rgba(226,200,116,.08)", border: "rgba(226,200,116,.28)" } : { color: "#C3CBC4", background: "rgba(195,203,196,.07)", border: "rgba(195,203,196,.2)" };
  return <span className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[10px] font-bold uppercase tracking-[.14em]" style={colors}>{children}</span>;
}

function SectionLabel({ children }: { children: string }) {
  return <p className="text-[10px] font-bold uppercase tracking-[.28em]" style={{ color: COLORS.green }}>{children}</p>;
}

export default function FinancialTransparency() {
  useFinancialSeo();
  return <MainLayout><main style={{ background: COLORS.black, color: COLORS.white }}>
    <section className="relative isolate overflow-hidden border-b border-white/10" aria-labelledby="financial-title">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_75%_5%,rgba(118,185,0,.18),transparent_32%),linear-gradient(135deg,#001B0D_0%,#050505_65%)]" />
      <div className="absolute right-[-4rem] top-16 -z-10 h-80 w-80 rounded-full border border-[#76B900]/10 sm:right-24" />
      <div className="absolute right-8 top-28 -z-10 h-48 w-48 rounded-full border border-[#76B900]/10 sm:right-40" />
      <div className="mx-auto max-w-7xl px-6 pb-20 pt-20 lg:px-10 lg:pb-28 lg:pt-28"><div className="grid gap-14 lg:grid-cols-[1.15fr_.85fr] lg:items-end"><div><div className="mb-8 flex items-center gap-3"><span className="h-px w-10" style={{ background: COLORS.green }} /><SectionLabel>Accountability · Trust · Transparency</SectionLabel></div><h1 id="financial-title" className="max-w-4xl text-5xl font-medium leading-[.98] tracking-[-.045em] md:text-7xl" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>A clear view of what is known — and what is not.</h1><p className="mt-8 max-w-2xl text-base leading-8 text-white/65 md:text-lg">Every contribution deserves accountability. Explore our financial reporting, fund allocation, governance standards and institutional commitments.</p><a href="#overview" className="mt-10 inline-flex items-center gap-3 text-sm font-semibold transition hover:text-[#76B900]">Read the disclosure <ArrowRight className="h-4 w-4" style={{ color: COLORS.green }} /></a></div><div className="border-l border-[#76B900]/35 pl-6 lg:mb-1"><p className="text-xs uppercase tracking-[.18em] text-white/45">Current reporting window</p><p className="mt-3 text-3xl font-medium" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>January–December 2025</p><div className="mt-6 flex items-center gap-3"><StatusBadge tone="warning">Proposed planning framework</StatusBadge></div><p className="mt-4 max-w-xs text-sm leading-6 text-white/45">Published figures are labeled by evidence status. No verified financial total is presented without a documented basis.</p></div></div></div>
    </section>

    <section id="overview" className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28" aria-labelledby="overview-title"><div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end"><div><SectionLabel>Financial overview</SectionLabel><h2 id="overview-title" className="mt-3 text-4xl font-medium tracking-[-.035em] md:text-6xl" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>The evidence at a glance.</h2></div><p className="max-w-sm text-sm leading-7 text-white/45">The available public record distinguishes planning figures from verified historical expenditure.</p></div><div className="grid gap-px overflow-hidden border border-white/10 bg-white/10 md:grid-cols-3"><div className="bg-[#171717] p-7 md:p-9"><div className="flex items-center justify-between"><ClipboardCheck className="h-5 w-5" style={{ color: COLORS.green }} /><StatusBadge tone="warning">Planning figure</StatusBadge></div><p className="mt-10 text-5xl font-medium tracking-[-.04em]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>100%</p><p className="mt-3 text-sm text-white/55">Proposed planning allocation totals</p><div className="mt-6 h-1 bg-white/10"><div className="h-full w-full" style={{ background: COLORS.green }} /></div></div><div className="bg-[#171717] p-7 md:p-9"><div className="flex items-center justify-between"><Landmark className="h-5 w-5" style={{ color: COLORS.green }} /><StatusBadge>Published record</StatusBadge></div><p className="mt-10 text-5xl font-medium tracking-[-.04em]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>2,500</p><p className="mt-3 text-sm text-white/55">Students described under Education &amp; Scholarships</p></div><div className="bg-[#171717] p-7 md:p-9"><div className="flex items-center justify-between"><BarChart3 className="h-5 w-5" style={{ color: COLORS.green }} /><StatusBadge>Published record</StatusBadge></div><p className="mt-10 text-5xl font-medium tracking-[-.04em]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>12</p><p className="mt-3 text-sm text-white/55">Healthcare initiatives described</p></div></div><p className="mt-5 text-xs leading-6 text-white/35">The 2,500 students and 12 healthcare initiatives are presented as described in the published materials. They are not financial totals.</p></section>

    <section className="border-y border-white/10 bg-[#111111]" aria-labelledby="allocation-title"><div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28"><div className="grid gap-12 lg:grid-cols-[.72fr_1.28fr] lg:gap-20"><div><SectionLabel>Expenditure &amp; resource allocation</SectionLabel><h2 id="allocation-title" className="mt-3 max-w-md text-4xl font-medium leading-tight tracking-[-.035em] md:text-6xl" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>A planning framework, not a spend report.</h2><p className="mt-6 max-w-md text-sm leading-7 text-white/50">These are proposed planning figures, not verified historical expenditure. They are not audited or actual spending figures and will be replaced with documented financial records when available.</p><div className="mt-8 flex items-start gap-3 border-l-2 border-[#76B900] pl-4"><AlertCircle className="mt-0.5 h-4 w-4 shrink-0" style={{ color: COLORS.green }} /><p className="text-xs leading-6 text-white/55">Proposed 2025 Allocation — Subject to Financial Verification</p></div></div><div className="border border-white/10 bg-[#171717] p-7 md:p-10"><div className="mb-9 flex items-end justify-between gap-4"><div><p className="text-xs uppercase tracking-[.18em] text-white/40">Allocation view</p><p className="mt-2 text-lg font-medium">January–December 2025</p></div><span className="text-3xl font-medium" style={{ color: COLORS.green, fontFamily: "'Playfair Display', Georgia, serif" }}>100%</span></div><div className="space-y-7">{proposedAllocation.map(([label, percent]) => <div key={label}><div className="mb-3 flex items-center justify-between gap-4"><span className="text-sm text-white/75">{label}</span><span className="text-sm font-semibold" style={{ color: COLORS.green }}>{percent}%</span></div><div className="h-2 overflow-hidden bg-white/10"><div className="h-full" style={{ width: `${percent}%`, background: `linear-gradient(90deg, ${COLORS.green}, #B3E566)` }} /></div></div>)}</div><div className="mt-10 grid gap-px border-t border-white/10 bg-white/10 sm:grid-cols-2"><div className="bg-[#171717] pt-7 sm:pr-7"><p className="text-2xl font-medium" style={{ color: COLORS.green }}>2,500 Students</p><p className="mt-2 text-sm text-white/50">Education &amp; Scholarships</p></div><div className="bg-[#171717] pt-7 sm:pl-7"><p className="text-2xl font-medium" style={{ color: COLORS.green }}>12 Healthcare Initiatives</p><p className="mt-2 text-sm text-white/50">Healthcare &amp; Relief</p></div></div><p className="mt-8 text-xs leading-6 text-white/35">Reporting period: January–December 2025 · Proposed planning allocation totals 100%.</p></div></div></div></section>

    <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28" aria-labelledby="portfolio-title"><div className="mb-12 max-w-2xl"><SectionLabel>Programme spending</SectionLabel><h2 id="portfolio-title" className="mt-3 text-4xl font-medium tracking-[-.035em] md:text-6xl" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>The work areas named in the public record.</h2><p className="mt-6 text-sm leading-7 text-white/50">These are programme areas described in the public record, not a claim that each area has a complete dated 2025 delivery or expenditure ledger.</p></div><div className="flex flex-wrap gap-3">{programmePortfolio.map((item, index) => <div key={item} className="group flex items-center gap-4 border border-white/10 bg-[#171717] px-5 py-4 transition hover:border-[#76B900]/50"><span className="text-xs font-semibold" style={{ color: COLORS.green }}>0{index + 1}</span><span className="text-sm text-white/75">{item}</span><ArrowUpRight className="h-4 w-4 text-white/25 transition group-hover:text-[#76B900]" /></div>)}</div></section>

    <section className="border-y border-white/10 bg-[#001B0D]" aria-labelledby="report-title"><div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24"><div className="grid items-center gap-14 lg:grid-cols-[1fr_.72fr]"><div><SectionLabel>Financial reports &amp; documents</SectionLabel><h2 id="report-title" className="mt-3 max-w-2xl text-4xl font-medium tracking-[-.035em] md:text-6xl" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>One report. Clearly labeled.</h2><p className="mt-6 max-w-xl text-base leading-8 text-white/65">Detailed financial statements, funding sources, expenditure breakdown and programme allocations for January–December 2025.</p><p className="mt-6 max-w-xl text-sm leading-7 text-white/45">The available PDF is a public-records edition prepared for transparency and learning. It explicitly states that audited statements, ledgers, registers and signed audit evidence were not supplied for independent verification.</p></div><div className="relative border border-[#76B900]/35 bg-[#111111] p-7 shadow-[0_20px_80px_rgba(0,0,0,.25)] md:p-9"><div className="absolute right-6 top-6 h-16 w-16 border-l border-t border-[#76B900]/30" /><FileText className="h-9 w-9" style={{ color: COLORS.green }} /><p className="mt-12 text-xl font-medium">Orakzai Annual Report 2025</p><div className="mt-3"><StatusBadge tone="green">Public-records edition</StatusBadge></div><a href={REPORT_URL} target="_blank" rel="noreferrer" download className="mt-9 inline-flex w-full items-center justify-center gap-3 bg-[#76B900] px-5 py-3 text-sm font-bold text-[#001B0D] transition hover:bg-white"><Download className="h-4 w-4" /> Download 2025 PDF</a><p className="mt-4 text-center text-xs text-white/35">Opens the published report · 15 pages</p></div></div></div></section>

    <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28" aria-labelledby="evidence-title"><div className="grid gap-14 lg:grid-cols-[.72fr_1.28fr] lg:gap-20"><div><SectionLabel>Income, donations &amp; evidence status</SectionLabel><h2 id="evidence-title" className="mt-3 text-4xl font-medium leading-tight tracking-[-.035em] md:text-6xl" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Honest about the gaps.</h2><p className="mt-6 text-sm leading-7 text-white/50">The report separates public statements from independently verified records. No 2025 financial total or percentage is presented here without a reporting year, monetary base and allocation method.</p></div><div className="space-y-3">{reportStatuses.map(([label, status, required]) => <div key={label} className="flex flex-col gap-4 border-b border-white/10 py-5 sm:flex-row sm:items-center sm:justify-between"><div><p className="font-medium">{label}</p><p className="mt-1 text-sm text-white/40">{required}</p></div><StatusBadge>{status}</StatusBadge></div>)}</div></div><div className="mt-14 border border-white/10 bg-[#171717] p-7 md:p-10"><div className="flex flex-col justify-between gap-5 md:flex-row md:items-start"><div><p className="text-xs uppercase tracking-[.2em] text-white/40">Disclosure register</p><h3 className="mt-2 text-2xl font-medium" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>2025 evidence status</h3></div><div className="flex items-center gap-2 text-xs text-white/45"><LockKeyhole className="h-4 w-4" style={{ color: COLORS.green }} /> Verification-first</div></div><div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{disclosures.map((item) => <article key={item.title} className="border border-white/10 bg-[#111111] p-5"><div className="flex items-start justify-between gap-3"><Landmark className="h-5 w-5" style={{ color: COLORS.green }} /><StatusBadge>{item.status}</StatusBadge></div><h3 className="mt-7 font-semibold">{item.title}</h3><p className="mt-3 text-sm leading-6 text-white/45">{item.detail}</p></article>)}</div></div></section>

    <section className="border-t border-white/10 bg-[#111111]" aria-labelledby="commitments-title"><div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24"><div className="grid gap-14 lg:grid-cols-[.72fr_1.28fr] lg:gap-20"><div><SectionLabel>Accountability &amp; governance</SectionLabel><h2 id="commitments-title" className="mt-3 text-4xl font-medium leading-tight tracking-[-.035em] md:text-6xl" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Transparency is a practice.</h2><p className="mt-6 text-sm leading-7 text-white/50">The organization presents accountability as a commitment; specific approval records should be published with the underlying policy.</p><div className="mt-8 flex items-start gap-3 border border-[#76B900]/25 bg-[#001B0D] p-5"><TriangleAlert className="mt-0.5 h-5 w-5 shrink-0" style={{ color: COLORS.green }} /><p className="text-xs leading-6 text-white/60">No independently verified 2025 audit statement is asserted here.</p></div></div><div><div className="mb-8 flex items-center gap-3"><ShieldCheck className="h-6 w-6" style={{ color: COLORS.green }} /><p className="text-sm font-semibold">Our Commitments</p></div><div className="space-y-3">{commitments.map((commitment, index) => <div key={commitment} className="flex items-start gap-4 border-b border-white/10 py-5"><span className="text-xs font-semibold" style={{ color: COLORS.green }}>0{index + 1}</span><p className="text-sm leading-7 text-white/65">{commitment}</p><CheckCircle2 className="ml-auto mt-1 h-4 w-4 shrink-0 text-white/20" /></div>)}</div><div className="mt-9 flex flex-wrap gap-5 text-sm text-white/45"><span className="inline-flex items-center gap-2"><Scale className="h-4 w-4" style={{ color: COLORS.green }} /> Evidence-led disclosure</span><a href="/impact-reports" className="inline-flex items-center gap-2 transition hover:text-white"><ArrowUpRight className="h-4 w-4" style={{ color: COLORS.green }} /> View impact reporting</a></div></div></div></div></section>

    <section className="border-t border-[#76B900]/20 bg-[#76B900] text-[#001B0D]" aria-label="Transparency commitment"><div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-6 py-14 md:flex-row md:items-end lg:px-10 lg:py-16"><div><p className="text-xs font-bold uppercase tracking-[.25em]">Transparency commitment</p><h2 className="mt-4 max-w-2xl text-4xl font-medium leading-tight tracking-[-.035em] md:text-5xl" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Trust is built by showing the work.</h2></div><a href={REPORT_URL} target="_blank" rel="noreferrer" download className="inline-flex shrink-0 items-center gap-3 border border-[#001B0D]/35 px-5 py-3 text-sm font-bold transition hover:bg-[#001B0D] hover:text-[#76B900]"><Download className="h-4 w-4" /> Download the report</a></div></section>
  </main></MainLayout>;
}
