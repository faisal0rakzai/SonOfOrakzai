import { useEffect, useRef } from "react";
import { MotionConfig, motion, useInView } from "framer-motion";
import { MainLayout } from "@/components/layout/main-layout";
import { Link } from "wouter";
import {
  Target, Eye, ShieldCheck, Coins, Landmark, Zap,
  ArrowRight, CheckCircle2, Globe, BookOpen, HeartHandshake,
} from "lucide-react";
import { MISSION_VISION_SEO, SITE_ORIGIN } from "@/seo";

const BRAND_GREEN = "#76B900";
const DEEP_GREEN = "#050505";
const INK = "#F4F8F3";
const MUTED = "#9AAEA0";
const PALE_GREEN = "#050505";
const LINE = "rgba(255,255,255,0.14)";

function Reveal({
  children, delay = 0, className = "",
}: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-70px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay, duration: 0.65, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function BrandRule({ className = "" }: { className?: string }) {
  return <div className={`h-px w-24 ${className}`} style={{ background: `linear-gradient(90deg, transparent, ${BRAND_GREEN}, transparent)` }} aria-hidden="true" />;
}

function SectionKicker({ icon: Icon, label, light = false }: { icon: React.ComponentType<{ className?: string }>; label: string; light?: boolean }) {
  return (
    <div className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em]" style={{ color: light ? "#B9E978" : BRAND_GREEN }}>
      <Icon className="h-4 w-4" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}

const MANDATES = [
  {
    id: "mission",
    icon: Target,
    label: "Our Mission",
    headline: "What We Do",
    accent: BRAND_GREEN,
    body: "To establish a sovereign digital sanctuary and global humanitarian platform that protects vulnerable individuals, funds higher education, delivers pro-bono legal aid, and provides interest-free economic grants across borders.",
    bullets: [
      "Pro-bono legal protection for the displaced",
      "Interest-free micro-grants & economic uplift",
      "Fully funded higher-education scholarships",
      "Cross-border humanitarian relief operations",
    ],
  },
  {
    id: "vision",
    icon: Eye,
    label: "Our Vision 2030",
    headline: "Where We're Going",
    accent: "#B9E978",
    body: "To build a fully interconnected, self-sustaining global diaspora ecosystem where every family has access to justice, healthcare, quality education, and clean infrastructure — regardless of geographic location.",
    bullets: [
      "Universal access to justice & legal counsel",
      "Integrated healthcare across 12+ nations",
      "Quality education pipelines for every child",
      "Clean water & sustainable infrastructure",
    ],
  },
];

function MandateCard({ card, index }: { card: typeof MANDATES[number]; index: number }) {
  const Icon = card.icon;
  return (
    <Reveal delay={index * 0.1} className="h-full">
      <article className="group relative flex h-full flex-col overflow-hidden rounded-[2px] border border-white/15 bg-[#0A0A0A] p-7 shadow-[0_24px_60px_rgba(0,0,0,0.38)] transition-transform duration-500 hover:-translate-y-1 md:p-10">
        <div className="absolute inset-x-0 top-0 h-1" style={{ background: card.accent }} aria-hidden="true" />
        <div className="mb-8 flex items-start justify-between gap-5">
          <div className="flex h-14 w-14 items-center justify-center rounded-full border" style={{ borderColor: `${card.accent}66`, backgroundColor: `${card.accent}15` }}>
            <Icon className="h-6 w-6" style={{ color: card.accent }} aria-hidden="true" />
          </div>
          <span className="pt-1 text-[10px] font-bold uppercase tracking-[0.22em] text-white/40">0{index + 1}</span>
        </div>
        <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em]" style={{ color: card.accent }}>{card.label}</p>
        <h3 className="mb-5 text-3xl font-medium tracking-[-0.035em] text-white md:text-4xl" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>{card.headline}</h3>
        <div className="mb-6 h-px w-full" style={{ background: `linear-gradient(90deg, ${card.accent}88, transparent)` }} aria-hidden="true" />
        <p className="flex-1 text-sm leading-7 text-white/70 md:text-base">{card.body}</p>
        <ul className="mt-8 space-y-3 border-t border-white/10 pt-6">
          {card.bullets.map((bullet) => (
            <li key={bullet} className="flex items-start gap-3 text-sm leading-6 text-white/75">
              <CheckCircle2 className="mt-1 h-4 w-4 shrink-0" style={{ color: card.accent }} aria-hidden="true" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      </article>
    </Reveal>
  );
}

const PILLARS = [
  {
    icon: ShieldCheck,
    number: "01",
    title: "Sovereign Integrity",
    color: BRAND_GREEN,
    description:
      "Uncompromising transparency, equity, and protection of community rights — every decision anchored in institutional accountability and zero tolerance for corruption.",
    tags: ["Transparency", "Equity", "Rights"],
  },
  {
    icon: Coins,
    number: "02",
    title: "Economic Self-Reliance",
    color: "#557F00",
    description:
      "Riba-free micro-grants and innovation pathways to eradicate poverty — empowering families with the capital and skills to build lasting financial independence.",
    tags: ["Interest-Free Grants", "Innovation", "Poverty Eradication"],
  },
  {
    icon: Landmark,
    number: "03",
    title: "Cultural Preservation",
    color: "#456B55",
    description:
      "Honoring ancestral heritage, unity, and tribal honor on the world stage — ensuring that identity, language, and tradition survive across generations and borders.",
    tags: ["Heritage", "Unity", "Identity"],
  },
  {
    icon: Zap,
    number: "04",
    title: "Rapid Crisis Intervention",
    color: "#9A5A16",
    description:
      "Unwavering commitment to emergency relief and human safety — a standing rapid-response framework that deploys within hours when communities face displacement or disaster.",
    tags: ["Emergency Relief", "Rapid Response", "Human Safety"],
  },
];

function PillarCard({ pillar, index }: { pillar: typeof PILLARS[number]; index: number }) {
  const Icon = pillar.icon;
  return (
    <Reveal delay={index * 0.08} className="h-full">
      <article className="group relative flex h-full flex-col border-t-2 bg-[#0A0A0A] pt-6 transition-transform duration-500 hover:-translate-y-1" style={{ borderColor: pillar.color }}>
        <div className="mb-8 flex items-start justify-between">
          <div className="flex h-12 w-12 items-center justify-center rounded-full" style={{ backgroundColor: `${pillar.color}14`, color: pillar.color }}>
            <Icon className="h-5 w-5" aria-hidden="true" />
          </div>
          <span className="text-4xl font-medium tracking-[-0.08em] text-white/10" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>{pillar.number}</span>
        </div>
        <h3 className="mb-3 text-2xl font-medium tracking-[-0.03em]" style={{ color: INK, fontFamily: "'Playfair Display', Georgia, serif" }}>{pillar.title}</h3>
        <p className="flex-1 text-sm leading-7" style={{ color: MUTED }}>{pillar.description}</p>
        <div className="mt-7 flex flex-wrap gap-2 border-t pt-5" style={{ borderColor: LINE }}>
          {pillar.tags.map((tag) => <span key={tag} className="rounded-full border px-3 py-1 text-[10px] font-bold uppercase tracking-[0.1em]" style={{ borderColor: `${pillar.color}45`, color: pillar.color }}>{tag}</span>)}
        </div>
      </article>
    </Reveal>
  );
}

const STATS = [
  { icon: Globe, value: "12+", label: "Countries Reached" },
  { icon: BookOpen, value: "500+", label: "Scholarships Granted" },
  { icon: HeartHandshake, value: "10,000+", label: "Families Supported" },
  { icon: Coins, value: "PKR 50M+", label: "Grants Disbursed" },
];

function StatBar() {
  return (
    <div className="grid grid-cols-2 border-y border-white/15 md:grid-cols-4 md:divide-x md:divide-white/15">
      {STATS.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <Reveal key={stat.label} delay={index * 0.08} className="border-b border-white/10 px-4 py-7 text-center last:border-b-0 even:border-l md:border-b-0 md:px-7 md:py-9 md:even:border-l-0">
            <Icon className="mx-auto mb-4 h-5 w-5 text-[#B9E978]" aria-hidden="true" />
            <span className="block text-3xl font-medium tracking-[-0.04em] text-white md:text-4xl" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>{stat.value}</span>
            <span className="mt-2 block text-[10px] font-bold uppercase tracking-[0.15em] text-white/50">{stat.label}</span>
          </Reveal>
        );
      })}
    </div>
  );
}

const MILESTONES = [
  { year: "2022", label: "Platform Founded", detail: "Digital sanctuary launched; first diaspora network activated." },
  { year: "2024", label: "Legal Aid Wing", detail: "Pro-bono legal framework operational across 5 jurisdictions." },
  { year: "2026", label: "Education Fund", detail: "100+ scholarships disbursed; mentorship pipeline established." },
  { year: "2028", label: "Healthcare Corridors", detail: "Mobile clinic networks across Orakzai district and diaspora hubs." },
  { year: "2030", label: "Vision Complete", detail: "Fully self-sustaining global diaspora ecosystem — no family left behind." },
];

function MilestoneRow({ milestone, index, total }: { milestone: typeof MILESTONES[number]; index: number; total: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const isLast = index === total - 1;
  return (
    <motion.div ref={ref} initial={{ opacity: 0, x: -18 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: index * 0.08, duration: 0.55 }} className="grid grid-cols-[52px_1fr] gap-5 md:grid-cols-[76px_1fr] md:gap-7">
      <div className="relative flex justify-center">
        {!isLast && <div className="absolute top-12 h-[calc(100%+1rem)] w-px bg-[#76B900]/35" aria-hidden="true" />}
        <div className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border-2" style={{ backgroundColor: isLast ? BRAND_GREEN : DEEP_GREEN, borderColor: isLast ? BRAND_GREEN : `${BRAND_GREEN}66` }}>
          {isLast ? <Eye className="h-4 w-4 text-[#001B0D]" aria-hidden="true" /> : <span className="h-2 w-2 rounded-full bg-[#76B900]" aria-hidden="true" />}
        </div>
      </div>
      <div className="pb-9">
        <div className="mb-2 flex flex-wrap items-center gap-3">
          <span className="text-xs font-bold tracking-[0.16em] text-[#B9E978]">{milestone.year}</span>
          <h3 className="text-lg font-medium text-white md:text-xl" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>{milestone.label}</h3>
        </div>
        <p className="text-sm leading-7 text-white/60">{milestone.detail}</p>
      </div>
    </motion.div>
  );
}

export default function MissionVision() {
  useEffect(() => {
    document.title = MISSION_VISION_SEO.title;
    const setMeta = (name: string, content: string, prop = false) => {
      const sel = prop ? `meta[property="${name}"]` : `meta[name="${name}"]`;
      let el = document.querySelector(sel) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement("meta");
        prop ? el.setAttribute("property", name) : el.setAttribute("name", name);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };
    setMeta("description", MISSION_VISION_SEO.description);
    setMeta("keywords", MISSION_VISION_SEO.keywords.join(", "));
    setMeta("og:title", MISSION_VISION_SEO.title, true);
    setMeta("og:description", MISSION_VISION_SEO.description, true);
    setMeta("og:url", `${SITE_ORIGIN}/mission-vision`, true);
    setMeta("og:image", MISSION_VISION_SEO.socialImage, true);
    setMeta("og:image:alt", MISSION_VISION_SEO.socialImageAlt, true);
    setMeta("twitter:title", MISSION_VISION_SEO.title);
    setMeta("twitter:description", MISSION_VISION_SEO.description);
    setMeta("twitter:url", `${SITE_ORIGIN}/mission-vision`);
    setMeta("twitter:image", MISSION_VISION_SEO.socialImage);
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = `${SITE_ORIGIN}/mission-vision`;
    return () => { document.title = "Orakzai Foundation — Digital Embassy"; };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <MainLayout>
        <div className="min-h-screen bg-[#050505] text-white" style={{ color: INK }}>
          <header className="relative overflow-hidden bg-[#050505] text-white">
            <div className="absolute inset-0 opacity-30" style={{ background: "radial-gradient(circle at 78% 24%, rgba(118,185,0,0.35), transparent 28%), radial-gradient(circle at 12% 100%, rgba(118,185,0,0.18), transparent 30%)" }} aria-hidden="true" />
            <div className="relative mx-auto max-w-7xl px-5 pb-20 pt-20 sm:px-10 md:pb-28 md:pt-28 lg:px-16">
              <div className="grid items-end gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-24">
                <div>
                  <div className="mb-8 flex items-center gap-4 text-[10px] font-bold uppercase tracking-[0.25em] text-[#B9E978]"><span className="h-px w-10 bg-[#76B900]" aria-hidden="true" />Purpose • Direction • Impact</div>
                  <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }} className="max-w-4xl text-5xl font-medium leading-[0.98] tracking-[-0.06em] sm:text-6xl lg:text-8xl" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Our Mission &amp; Vision</motion.h1>
                  <BrandRule className="my-8" />
                  <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, duration: 0.6 }} className="max-w-2xl text-base leading-8 text-white/70 md:text-xl">Guiding our global community towards systemic dignity, economic self-reliance, and borderless solidarity.</motion.p>
                  <nav className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-white/45" aria-label="Breadcrumb"><Link href="/" className="transition-colors hover:text-white">Home</Link><span aria-hidden="true">/</span><span className="text-[#B9E978]">Mission &amp; Vision</span></nav>
                  <nav className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[10px] font-bold uppercase tracking-[0.14em] text-white/45" aria-label="Related foundation pages">
                    <Link href="/" className="transition-colors hover:text-[#B9E978]">Home</Link>
                    <Link href="/about" className="transition-colors hover:text-[#B9E978]">About</Link>
                    <Link href="/about" className="transition-colors hover:text-[#B9E978]">Our Story</Link>
                    <Link href="/services" className="transition-colors hover:text-[#B9E978]">Programs</Link>
                    <Link href="/team" className="transition-colors hover:text-[#B9E978]">Leadership</Link>
                  </nav>
                </div>
                <div className="hidden lg:block" aria-hidden="true">
                  <div className="relative ml-auto flex aspect-square max-w-[360px] items-center justify-center rounded-full border border-[#76B900]/35">
                    <div className="absolute inset-8 rounded-full border border-white/10" />
                    <div className="absolute inset-20 rounded-full border border-[#76B900]/20" />
                    <span className="relative text-[10rem] font-medium leading-none tracking-[-0.1em] text-[#76B900]/20" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>2030</span>
                  </div>
                </div>
              </div>
            </div>
          </header>

          <main>
            <section className="bg-[#050505] px-5 pb-24 text-white sm:px-10 md:pb-32 lg:px-16" aria-labelledby="dual-mandate-title">
              <div className="mx-auto max-w-7xl">
                <Reveal className="mb-10 max-w-2xl">
                  <SectionKicker icon={Target} label="Core Mandate" light />
                  <h2 id="dual-mandate-title" className="mt-5 text-4xl font-medium tracking-[-0.04em] md:text-6xl" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>The Dual Mandate</h2>
                  <BrandRule className="mt-7" />
                  <p className="mt-6 text-sm leading-7 text-white/60 md:text-base">Two declarations — one of present action, one of future horizon — that together define every decision Orakzai Foundation makes.</p>
                </Reveal>
                <div className="grid gap-5 lg:grid-cols-2 lg:gap-7">{MANDATES.map((card, index) => <MandateCard key={card.id} card={card} index={index} />)}</div>
              </div>
            </section>

            <section className="bg-[#050505] px-5 pb-24 text-white sm:px-10 md:pb-28 lg:px-16" aria-labelledby="impact-stats-title">
              <div className="mx-auto max-w-7xl border-t border-white/15 pt-8">
                <h2 id="impact-stats-title" className="sr-only">Real-World Impact</h2>
                <StatBar />
              </div>
            </section>

            <section className="bg-[#050505] px-5 py-24 sm:px-10 md:py-32 lg:px-16" aria-labelledby="pillars-title">
              <div className="mx-auto max-w-7xl">
                <Reveal className="mb-14 grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
                  <div><SectionKicker icon={ShieldCheck} label="Core Institutional Values" /><h2 id="pillars-title" className="mt-5 text-4xl font-medium leading-tight tracking-[-0.05em] md:text-6xl" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Four Pillars of Conduct</h2></div>
                  <div className="max-w-xl lg:justify-self-end"><BrandRule /><p className="mt-6 text-base leading-8" style={{ color: MUTED }}>The values that govern how we act — non-negotiable commitments that underpin every program, decision, and partnership.</p></div>
                </Reveal>
                <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">{PILLARS.map((pillar, index) => <PillarCard key={pillar.title} pillar={pillar} index={index} />)}</div>
              </div>
            </section>

            <section className="bg-[#050505] px-5 py-24 sm:px-10 md:py-32 lg:px-16" aria-labelledby="roadmap-title">
              <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
                <Reveal>
                  <SectionKicker icon={Eye} label="Vision 2030 Roadmap" />
                  <h2 id="roadmap-title" className="mt-5 text-4xl font-medium leading-tight tracking-[-0.05em] md:text-6xl" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>The Path Forward</h2>
                  <BrandRule className="my-7" />
                  <p className="max-w-md text-base leading-8" style={{ color: MUTED }}>Concrete milestones on the journey from today's platform to a fully self-sustaining global diaspora ecosystem.</p>
                </Reveal>
                <div className="border-t border-white/15 pt-8">{MILESTONES.map((milestone, index) => <MilestoneRow key={milestone.year} milestone={milestone} index={index} total={MILESTONES.length} />)}</div>
              </div>
            </section>

            <section className="bg-[#050505] px-5 py-24 sm:px-10 md:py-32 lg:px-16" aria-labelledby="commitment-title">
              <div className="mx-auto max-w-5xl">
                <Reveal>
                  <div className="relative overflow-hidden bg-[#050505] px-6 py-14 text-center text-white shadow-[0_25px_80px_rgba(0,0,0,0.5)] sm:px-12 md:py-20">
                    <div className="absolute inset-0 opacity-30" style={{ background: "radial-gradient(circle at 50% 0%, rgba(118,185,0,0.5), transparent 48%)" }} aria-hidden="true" />
                    <div className="relative">
                      <div className="mb-5 text-6xl font-medium leading-none text-[#76B900]/40 select-none" style={{ fontFamily: "'Playfair Display', Georgia, serif" }} aria-hidden="true">&quot;</div>
                      <h2 id="commitment-title" className="sr-only">Founding Principle</h2>
                      <p className="mx-auto mb-6 max-w-3xl text-2xl font-medium leading-relaxed tracking-[-0.02em] md:text-4xl" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>If the mountains could no longer hold us together,<br className="hidden md:block" /> we would build something that could.</p>
                      <BrandRule className="mx-auto mb-5" />
                      <p className="mb-10 text-[10px] font-bold uppercase tracking-[0.2em] text-white/45">— Founding Principle, Orakzai Foundation</p>
                      <div className="flex flex-col justify-center gap-3 sm:flex-row">
                        <Link href="/join" className="inline-flex min-h-12 items-center justify-center gap-2 bg-[#76B900] px-7 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#001B0D] transition-colors hover:bg-[#B9E978] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">Become a Member <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
                        <Link href="/donate" className="inline-flex min-h-12 items-center justify-center gap-2 border border-[#76B900]/60 px-7 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#B9E978] transition-colors hover:border-[#B9E978] hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">Support the Mission</Link>
                      </div>
                    </div>
                  </div>
                </Reveal>
              </div>
            </section>
          </main>
        </div>
      </MainLayout>
    </MotionConfig>
  );
}
