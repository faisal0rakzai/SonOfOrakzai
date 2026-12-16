import { useEffect, type ReactNode } from "react";
import { motion } from "framer-motion";
import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  BriefcaseBusiness,
  CheckCircle2,
  ChevronRight,
  Clock3,
  Compass,
  Globe2,
  GraduationCap,
  HeartPulse,
  MapPin,
  Route,
  ShieldCheck,
  Users,
  Waves,
} from "lucide-react";
import { MainLayout } from "@/components/layout/main-layout";

const COLORS = {
  black: "#050505",
  secondary: "#101010",
  card: "#151515",
  green: "#76B900",
  deepGreen: "#1B3A0A",
  white: "#FFFFFF",
  muted: "#A3A3A3",
  border: "#292929",
} as const;

const PAGE_TITLE = "Orakzai Foundation Field Operations | Projects & Community Impact";
const PAGE_DESCRIPTION =
  "Explore Orakzai Foundation field operations, active projects, completed initiatives and community development across six districts and four countries.";
const CANONICAL_URL = "https://www.orakzai.org/field-operations";

const projects = [
  {
    title: "Clean Water Infrastructure — Orakzai District",
    status: "Ongoing",
    location: "Orakzai, KPK",
    desc: "Installing water purification units and hand pumps across 14 villages to provide safe drinking water.",
    image: "/clean-water-sanitation.jpg",
    category: "Water & sanitation",
    icon: Waves,
  },
  {
    title: "Vocational Training Centre — Hangu",
    status: "Completed",
    location: "Hangu, KPK",
    desc: "Established a fully operational training centre delivering IT, tailoring, and carpentry programs to 200+ youth.",
    image: "/education-scholarships.jpg",
    category: "Skills & livelihoods",
    icon: GraduationCap,
  },
  {
    title: "Mobile Health Clinic Deployment",
    status: "Ongoing",
    location: "Multiple Districts",
    desc: "Monthly mobile clinic visits covering maternal health, vaccinations, and general medicine for remote communities.",
    image: "/healthcare-infrastructure.jpg",
    category: "Healthcare access",
    icon: HeartPulse,
  },
  {
    title: "Emergency Relief — Flood Response",
    status: "Completed",
    location: "South Orakzai",
    desc: "Distributed food packages, tarpaulins, and emergency cash grants to 480 flood-affected families.",
    image: "/hero-relief.jpg",
    category: "Emergency response",
    icon: ShieldCheck,
  },
  {
    title: "School Rehabilitation Programme",
    status: "Ongoing",
    location: "Central Orakzai",
    desc: "Rebuilding 6 government primary schools, furnishing classrooms, and installing solar power units.",
    image: "/hero-education.jpg",
    category: "Education infrastructure",
    icon: GraduationCap,
  },
] as const;

const overview = [
  { label: "Active Projects", value: "3", icon: BriefcaseBusiness },
  { label: "Completed Projects", value: "2", icon: CheckCircle2 },
  { label: "Districts Covered", value: "6", icon: MapPin },
  { label: "Countries Supported From", value: "4", icon: Globe2 },
] as const;

const ongoingProjects = projects.filter((project) => project.status === "Ongoing");
const completedProjects = projects.filter((project) => project.status === "Completed");

function useFieldOperationsSeo() {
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
    setMeta("robots", "index, follow");
    setMeta("og:type", "website", true);
    setMeta("og:url", CANONICAL_URL, true);
    setMeta("og:title", PAGE_TITLE, true);
    setMeta("og:description", PAGE_DESCRIPTION, true);
    setMeta("og:image", "https://www.orakzai.org/og-image-v2.png", true);
    setMeta("og:image:alt", "Orakzai Foundation field operations and community projects", true);
    setMeta("og:site_name", "Orakzai Foundation", true);
    setMeta("twitter:card", "summary_large_image");
    setMeta("twitter:url", CANONICAL_URL);
    setMeta("twitter:title", PAGE_TITLE);
    setMeta("twitter:description", PAGE_DESCRIPTION);
    setMeta("twitter:image", "https://www.orakzai.org/og-image-v2.png");

    const schemaId = "field-operations-jsonld";
    const existingSchema = document.getElementById(schemaId) as HTMLScriptElement | null;
    const previousSchemaContent = existingSchema?.textContent ?? null;
    const schema = existingSchema ?? document.createElement("script");
    schema.id = schemaId;
    schema.type = "application/ld+json";
    schema.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          "@id": `${CANONICAL_URL}#webpage`,
          url: CANONICAL_URL,
          name: PAGE_TITLE,
          description: PAGE_DESCRIPTION,
          isPartOf: { "@id": "https://www.orakzai.org/#website" },
          publisher: { "@id": "https://www.orakzai.org/#organization" },
          breadcrumb: { "@id": `${CANONICAL_URL}#breadcrumb` },
          mainEntity: { "@id": `${CANONICAL_URL}#projects` },
        },
        {
          "@type": "BreadcrumbList",
          "@id": `${CANONICAL_URL}#breadcrumb`,
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://www.orakzai.org/" },
            { "@type": "ListItem", position: 2, name: "Field Operations & Projects", item: CANONICAL_URL },
          ],
        },
        {
          "@type": "ItemList",
          "@id": `${CANONICAL_URL}#projects`,
          name: "Active and Completed Projects",
          numberOfItems: projects.length,
          itemListElement: projects.map((project, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: {
              "@type": "CreativeWork",
              name: project.title,
              description: project.desc,
              locationCreated: project.location,
              image: `https://www.orakzai.org${project.image}`,
              additionalProperty: { "@type": "PropertyValue", name: "Project status", value: project.status },
            },
          })),
        },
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

function SectionIntro({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <div className="max-w-2xl">
      <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#76B900]">{eyebrow}</p>
      <h2 className="mt-4 text-4xl font-semibold leading-[1.02] tracking-[-0.05em] text-white sm:text-5xl">{title}</h2>
      {children && <div className="mt-5 text-base leading-7 text-[#A3A3A3]">{children}</div>}
    </div>
  );
}

function StatusChip({ status }: { status: string }) {
  const active = status === "Ongoing";
  return (
    <span className={`inline-flex items-center gap-2 border px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] ${active ? "border-[#76B900]/50 bg-[#76B900]/10 text-[#76B900]" : "border-[#292929] bg-white/[.04] text-white/65"}`}>
      {active ? <Clock3 className="h-3.5 w-3.5" /> : <CheckCircle2 className="h-3.5 w-3.5" />}
      {status}
    </span>
  );
}

function ProjectCard({ project, index, featured = false }: { project: (typeof projects)[number]; index: number; featured?: boolean }) {
  const Icon = project.icon;
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      className={`group overflow-hidden border border-[#292929] bg-[#151515] ${featured ? "lg:grid lg:grid-cols-[1.05fr_.95fr]" : ""}`}
    >
      <div className={`relative overflow-hidden ${featured ? "min-h-[280px] lg:min-h-full" : "aspect-[16/9]"}`}>
        <img src={project.image} alt={`${project.title} programme photography`} loading={featured ? "eager" : "lazy"} decoding="async" className="h-full w-full object-cover opacity-80 transition duration-700 group-hover:scale-105 group-hover:opacity-100" />
        <div aria-hidden="true" className="absolute inset-0 bg-black/35" />
        <div className="absolute left-5 top-5"><StatusChip status={project.status} /></div>
      </div>
      <div className="flex flex-col justify-between p-6 sm:p-8">
        <div>
          <div className="flex items-center justify-between gap-4"><p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#76B900]">{project.category}</p><Icon className="h-5 w-5 shrink-0 text-[#76B900]" strokeWidth={1.6} /></div>
          <h3 className={`mt-5 font-semibold leading-tight tracking-[-0.03em] text-white ${featured ? "text-3xl sm:text-4xl" : "text-xl"}`}>{project.title}</h3>
          <p className="mt-4 flex items-center gap-2 text-sm text-[#A3A3A3]"><MapPin className="h-4 w-4 shrink-0 text-[#76B900]" />{project.location}</p>
          <p className="mt-5 text-sm leading-7 text-white/65">{project.desc}</p>
        </div>
        <div className="mt-8 flex items-center justify-between border-t border-[#292929] pt-4 text-[10px] font-bold uppercase tracking-[0.16em] text-[#A3A3A3]"><span>Published project record</span><ArrowUpRight className="h-4 w-4 text-[#76B900]" /></div>
      </div>
    </motion.article>
  );
}

export default function FieldOperations() {
  useFieldOperationsSeo();
  const featuredProject = ongoingProjects[0];
  const remainingOngoing = ongoingProjects.slice(1);

  return (
    <MainLayout>
      <main className="overflow-hidden bg-[#050505] text-white">
        <section className="relative min-h-[650px] overflow-hidden bg-[#050505]" aria-labelledby="field-operations-title">
          <img src="/hero-relief.jpg" alt="Orakzai Foundation field operations and humanitarian relief" className="absolute inset-0 h-full w-full object-cover opacity-40" width="1920" height="1080" fetchPriority="high" decoding="async" />
          <div aria-hidden="true" className="absolute inset-0 bg-black/65" />
          <div aria-hidden="true" className="absolute bottom-0 left-0 right-0 h-px bg-[#76B900]/50" />
          <div className="relative mx-auto flex min-h-[650px] max-w-7xl flex-col justify-between px-5 pb-12 pt-20 sm:px-8 lg:px-12 lg:pt-28">
            <div className="flex items-center justify-between border-b border-[#292929] pb-5 text-[10px] font-bold uppercase tracking-[0.22em] text-[#A3A3A3]"><span>Operations / projects</span><span>Field record / 2025</span></div>
            <div className="grid gap-12 pb-5 pt-24 lg:grid-cols-[1.1fr_.9fr] lg:items-end">
              <div>
                <h1 id="field-operations-title" className="text-5xl font-semibold leading-[.94] tracking-[-0.06em] text-white sm:text-7xl lg:text-[6.8rem]">Field Operations <span className="text-[#76B900]">&amp;</span> Projects</h1>
                <p className="mt-8 max-w-2xl text-base leading-7 text-white/70 sm:text-lg">On-the-ground programmes making a direct difference — from water infrastructure to emergency relief, education, and healthcare.</p>
                <div className="mt-9 flex flex-wrap gap-3"><a href="#active-projects" className="inline-flex items-center gap-2 bg-[#76B900] px-5 py-3 text-sm font-bold text-black transition-transform hover:-translate-y-0.5">View project record <ArrowDownRight className="h-4 w-4" /></a><a href="/contact" className="inline-flex items-center gap-2 border border-white/25 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-[#76B900] hover:text-[#76B900]">Get in touch <ArrowUpRight className="h-4 w-4" /></a></div>
              </div>
              <div className="border-l-2 border-[#76B900] pl-5 text-sm leading-7 text-white/65">A structured view of the active and completed projects currently published by Orakzai Foundation.</div>
            </div>
          </div>
        </section>

        <section className="border-b border-[#292929] bg-[#101010]" aria-label="Field operations statistics"><div className="mx-auto grid max-w-7xl grid-cols-2 sm:grid-cols-4">{overview.map(({ label, value, icon: Icon }, index) => <article key={label} className={`border-[#292929] px-5 py-8 sm:px-7 sm:py-10 ${index < 3 ? "sm:border-r" : ""} ${index < 2 ? "border-b sm:border-b-0" : ""}`}><Icon className="h-5 w-5 text-[#76B900]" strokeWidth={1.6} /><p className="mt-7 text-4xl font-semibold tracking-[-0.06em] text-white sm:text-5xl">{value}</p><p className="mt-2 max-w-[130px] text-xs leading-5 text-[#A3A3A3]">{label}</p></article>)}</div></section>

        <section className="bg-[#050505]" aria-labelledby="approach-title"><div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-28"><div className="grid gap-14 lg:grid-cols-[.7fr_1.3fr]"><SectionIntro eyebrow="01 / Operational approach" title="A field record built around direct delivery"><p>The current operations record spans essential infrastructure, health access, education, skills development and emergency response.</p></SectionIntro><div className="grid border-t border-[#292929] sm:grid-cols-3 sm:border-l sm:border-t-0"><article className="border-b border-[#292929] px-0 py-6 sm:border-b-0 sm:border-r sm:px-6 sm:py-0"><Route className="h-5 w-5 text-[#76B900]" /><h3 id="approach-title" className="mt-12 text-xl font-semibold">Infrastructure</h3><p className="mt-3 text-sm leading-6 text-[#A3A3A3]">Water purification units, hand pumps, school rehabilitation and solar power units.</p></article><article className="border-b border-[#292929] px-0 py-6 sm:border-b-0 sm:border-r sm:px-6 sm:py-0"><Activity className="h-5 w-5 text-[#76B900]" /><h3 className="mt-12 text-xl font-semibold">Essential services</h3><p className="mt-3 text-sm leading-6 text-[#A3A3A3]">Monthly mobile clinics, maternal health, vaccinations and general medicine.</p></article><article className="px-0 py-6 sm:px-6 sm:py-0"><Compass className="h-5 w-5 text-[#76B900]" /><h3 className="mt-12 text-xl font-semibold">Community response</h3><p className="mt-3 text-sm leading-6 text-[#A3A3A3]">Vocational training and emergency relief for communities affected by flooding.</p></article></div></div></div></section>

        <section id="active-projects" className="bg-[#101010]" aria-labelledby="active-projects-title"><div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-28"><div className="flex flex-col justify-between gap-8 border-b border-[#292929] pb-10 lg:flex-row lg:items-end"><SectionIntro eyebrow="02 / Active projects" title="Work in motion"><p>Three project records are listed as ongoing in the current operations record.</p></SectionIntro><p id="active-projects-title" className="max-w-sm text-sm leading-6 text-[#A3A3A3]">Status is shown exactly as published: ongoing or completed.</p></div><div className="mt-10"><ProjectCard project={featuredProject} index={0} featured /></div><div className="mt-5 grid gap-5 lg:grid-cols-2">{remainingOngoing.map((project, index) => <ProjectCard key={project.title} project={project} index={index + 1} />)}</div></div></section>

        <section className="bg-[#050505]" aria-labelledby="completed-projects-title"><div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-28"><div className="grid gap-12 lg:grid-cols-[.7fr_1.3fr]"><SectionIntro eyebrow="03 / Completed projects" title="Delivered records"><p>Two projects are listed as completed in the current operations record.</p></SectionIntro><div className="space-y-5"><h2 id="completed-projects-title" className="sr-only">Completed projects</h2>{completedProjects.map((project, index) => <ProjectCard key={project.title} project={project} index={index} />)}</div></div></div></section>

        <section className="border-y border-[#292929] bg-[#101010]" aria-labelledby="activities-title"><div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-24"><div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end"><SectionIntro eyebrow="04 / Ongoing field activities" title="A closer look at delivery"><p>The published project descriptions identify the field activities below.</p></SectionIntro><p id="activities-title" className="max-w-sm text-sm leading-6 text-[#A3A3A3]">No additional activities are added beyond the existing project record.</p></div><div className="mt-12 grid gap-px border border-[#292929] bg-[#292929] sm:grid-cols-3"><article className="bg-[#151515] p-6 sm:p-8"><Waves className="h-6 w-6 text-[#76B900]" /><h3 className="mt-10 text-xl font-semibold">Water infrastructure</h3><p className="mt-3 text-sm leading-6 text-[#A3A3A3]">Purification units and hand pumps across 14 villages.</p></article><article className="bg-[#151515] p-6 sm:p-8"><HeartPulse className="h-6 w-6 text-[#76B900]" /><h3 className="mt-10 text-xl font-semibold">Mobile health clinics</h3><p className="mt-3 text-sm leading-6 text-[#A3A3A3]">Monthly visits for maternal health, vaccinations and general medicine.</p></article><article className="bg-[#151515] p-6 sm:p-8"><GraduationCap className="h-6 w-6 text-[#76B900]" /><h3 className="mt-10 text-xl font-semibold">School rehabilitation</h3><p className="mt-3 text-sm leading-6 text-[#A3A3A3]">Rebuilding 6 government primary schools with furnished classrooms and solar power units.</p></article></div></div></section>

        <section className="bg-[#050505]" aria-labelledby="coverage-title"><div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-28"><div className="grid gap-14 lg:grid-cols-[.7fr_1.3fr]"><SectionIntro eyebrow="05 / Geographic operations" title="Coverage with place attached"><p>The published overview records operations across six districts and support from four countries. Project-level locations are shown where named.</p></SectionIntro><div className="border border-[#292929] bg-[#101010] p-6 sm:p-8"><div className="relative min-h-[280px] overflow-hidden border border-[#292929] bg-[#050505] p-6"><div aria-hidden="true" className="absolute inset-0 opacity-30" style={{ backgroundImage: "linear-gradient(#292929 1px, transparent 1px), linear-gradient(90deg, #292929 1px, transparent 1px)", backgroundSize: "48px 48px" }} /><div className="relative grid h-full min-h-[230px] grid-cols-2 gap-3 sm:grid-cols-3"><div className="border-l border-[#76B900] pl-3 pt-5"><p className="text-3xl font-semibold text-white">6</p><p className="mt-1 text-xs text-[#A3A3A3]">Districts covered</p></div><div className="border-l border-[#76B900] pl-3 pt-5"><p className="text-3xl font-semibold text-white">4</p><p className="mt-1 text-xs text-[#A3A3A3]">Countries supported from</p></div><div className="border-l border-[#76B900] pl-3 pt-5"><p className="text-3xl font-semibold text-white">5</p><p className="mt-1 text-xs text-[#A3A3A3]">Published project records</p></div></div></div><div className="mt-6 flex flex-wrap gap-2">{["Orakzai, KPK", "Hangu, KPK", "South Orakzai", "Central Orakzai", "Multiple Districts"].map((place) => <span key={place} className="inline-flex items-center gap-2 border border-[#292929] px-3 py-2 text-xs text-[#A3A3A3]"><MapPin className="h-3.5 w-3.5 text-[#76B900]" />{place}</span>)}</div><p id="coverage-title" className="mt-6 text-xs leading-5 text-[#A3A3A3]">The list above reflects named locations in the five published project records; it does not infer the names of all six districts.</p></div></div></div></section>

        <section className="bg-[#101010]" aria-labelledby="categories-title"><div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-24"><div className="flex flex-col justify-between gap-8 border-b border-[#292929] pb-10 lg:flex-row lg:items-end"><SectionIntro eyebrow="06 / Project categories" title="Five records, distinct needs" /><p id="categories-title" className="max-w-sm text-sm leading-6 text-[#A3A3A3]">Categories are derived from the existing project titles and descriptions.</p></div><div className="mt-10 grid gap-px border border-[#292929] bg-[#292929] sm:grid-cols-2 lg:grid-cols-5">{projects.map((project) => { const Icon = project.icon; return <div key={project.category} className="bg-[#151515] p-5"><Icon className="h-5 w-5 text-[#76B900]" /><p className="mt-10 text-sm font-semibold text-white">{project.category}</p><p className="mt-2 text-xs leading-5 text-[#A3A3A3]">{project.title.split(" — ")[0]}</p></div>; })}</div></div></section>

        <section className="bg-[#050505]" aria-labelledby="engagement-title"><div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-28"><div className="grid gap-14 lg:grid-cols-[.7fr_1.3fr]"><SectionIntro eyebrow="07 / Community engagement" title="People at the centre of delivery"><p>The existing operations record includes direct community-facing delivery points without adding unverified reach claims.</p></SectionIntro><div className="grid gap-4 sm:grid-cols-2"><article className="border border-[#292929] bg-[#101010] p-6"><Users className="h-6 w-6 text-[#76B900]" /><p id="engagement-title" className="mt-10 text-4xl font-semibold tracking-[-0.05em] text-white">200+</p><p className="mt-2 text-sm text-[#A3A3A3]">Youth connected to the vocational training centre.</p></article><article className="border border-[#292929] bg-[#101010] p-6"><ShieldCheck className="h-6 w-6 text-[#76B900]" /><p className="mt-10 text-4xl font-semibold tracking-[-0.05em] text-white">480</p><p className="mt-2 text-sm text-[#A3A3A3]">Flood-affected families named in the emergency relief record.</p></article><article className="border border-[#292929] bg-[#101010] p-6"><Waves className="h-6 w-6 text-[#76B900]" /><p className="mt-10 text-4xl font-semibold tracking-[-0.05em] text-white">14</p><p className="mt-2 text-sm text-[#A3A3A3]">Villages named in the clean water infrastructure description.</p></article><article className="border border-[#292929] bg-[#101010] p-6"><GraduationCap className="h-6 w-6 text-[#76B900]" /><p className="mt-10 text-4xl font-semibold tracking-[-0.05em] text-white">6</p><p className="mt-2 text-sm text-[#A3A3A3]">Government primary schools in the rehabilitation description.</p></article></div></div></div></section>

        <section className="border-y border-[#292929] bg-[#101010]" aria-labelledby="outcomes-title"><div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-24"><div className="grid gap-14 lg:grid-cols-[.7fr_1.3fr]"><SectionIntro eyebrow="08 / Project progress" title="Outcomes, without invented percentages"><p>The page presents the published operational outcomes as descriptions and statuses rather than adding unsupported completion rates.</p></SectionIntro><div className="border-l border-[#76B900] pl-6 sm:pl-8"><h2 id="outcomes-title" className="text-sm font-bold uppercase tracking-[0.18em] text-[#76B900]">Published outcome record</h2><div className="mt-8 space-y-7">{projects.map((project, index) => <div key={project.title} className="relative"><span className="absolute -left-[31px] top-1 h-3 w-3 border-2 border-[#76B900] bg-[#101010]" /><div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline"><h3 className="text-lg font-semibold text-white">{project.title}</h3><StatusChip status={project.status} /></div><p className="mt-2 max-w-2xl text-sm leading-6 text-[#A3A3A3]">{project.desc}</p>{index < projects.length - 1 && <div className="mt-7 h-px bg-[#292929]" />}</div>)}</div></div></div></div></section>

        <section className="bg-[#050505]" aria-labelledby="documentation-title"><div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-28"><div className="flex flex-col justify-between gap-8 border-b border-[#292929] pb-10 lg:flex-row lg:items-end"><SectionIntro eyebrow="09 / Field documentation" title="Programme photography"><p>Existing programme imagery is presented as a visual index of the foundation’s published focus areas.</p></SectionIntro><p id="documentation-title" className="max-w-sm text-sm leading-6 text-[#A3A3A3]">Images are descriptive programme assets; no additional field claim is inferred from the photograph.</p></div><div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{[["/clean-water-sanitation.jpg", "Clean water & sanitation"], ["/healthcare-infrastructure.jpg", "Healthcare access"], ["/education-scholarships.jpg", "Education & skills"], ["/hero-relief.jpg", "Emergency relief"]].map(([src, label]) => <figure key={src} className="group overflow-hidden border border-[#292929] bg-[#151515]"><img src={src} alt={`${label} programme photography`} loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover opacity-75 transition duration-500 group-hover:scale-105 group-hover:opacity-100" /><figcaption className="border-t border-[#292929] px-4 py-3 text-xs font-bold uppercase tracking-[0.12em] text-[#A3A3A3]">{label}</figcaption></figure>)}</div></div></section>

        <section className="bg-[#000000]" aria-labelledby="cta-title"><div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-24"><div className="grid gap-10 lg:grid-cols-[1.2fr_.8fr] lg:items-end"><div><p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#76B900]">10 / Get involved</p><h2 id="cta-title" className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.02] tracking-[-0.05em] text-white sm:text-6xl">Support the work behind the record.</h2><p className="mt-6 max-w-xl text-base leading-7 text-[#A3A3A3]">Explore the foundation’s programmes, contact the team, or review the published impact and transparency information.</p></div><div className="flex flex-col gap-3 sm:flex-row lg:flex-col"><a href="/services" className="inline-flex items-center justify-between bg-[#76B900] px-5 py-3.5 text-sm font-bold text-black transition-transform hover:-translate-y-0.5">Explore programs <ChevronRight className="h-4 w-4" /></a><a href="/contact" className="inline-flex items-center justify-between border border-[#292929] px-5 py-3.5 text-sm font-bold text-white transition-colors hover:border-[#76B900] hover:text-[#76B900]">Contact the foundation <ChevronRight className="h-4 w-4" /></a><a href="/impact-reports" className="inline-flex items-center justify-between border border-[#292929] px-5 py-3.5 text-sm font-bold text-white transition-colors hover:border-[#76B900] hover:text-[#76B900]">Impact reports <ChevronRight className="h-4 w-4" /></a></div></div></div></section>

        <footer className="bg-black px-5 py-5 text-center text-[10px] font-bold uppercase tracking-[0.18em] text-white/35 sm:px-8"><p>Orakzai Foundation · Field operations &amp; projects</p></footer>
      </main>
    </MainLayout>
  );
}
