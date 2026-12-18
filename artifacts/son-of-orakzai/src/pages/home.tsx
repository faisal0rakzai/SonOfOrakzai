import { Link } from 'wouter';
import {
  ArrowUpRight,
  ArrowDown,
  Globe2,
  HandHeart,
  HeartHandshake,
  ShieldCheck,
  Users,
  GraduationCap,
  Stethoscope,
  Scale,
  Sparkles,
  Droplets,
} from 'lucide-react';
import { MainLayout } from '@/components/layout/main-layout';

const GREEN = '#76B900';
const FOREST = '#002B18';
const GRAPHITE = '#111315';
const LIGHT = '#F5F7F4';

const priorities = [
  { number: '01', title: 'Humanitarian assistance', desc: 'Practical support that protects dignity and helps families navigate crisis and recovery.', href: '/social-welfare-relief', image: '/hero-relief.jpg', Icon: HandHeart },
  { number: '02', title: 'Education & opportunity', desc: 'Scholarships, mentorship and pathways that help people shape their own future.', href: '/education-scholarships', image: '/hero-education.webp', Icon: GraduationCap },
  { number: '03', title: 'Healthcare & wellbeing', desc: 'Improving access to care, prevention and essential community infrastructure.', href: '/healthcare-infrastructure', image: '/healthcare-infrastructure.webp', Icon: Stethoscope },
  { number: '04', title: 'Human rights & protection', desc: 'Representation, advocacy and practical protection for communities and families.', href: '/rights-representation', image: '/rights-representation.webp', Icon: Scale },
  { number: '05', title: 'Women & youth empowerment', desc: 'Skills, confidence and opportunity for women, young people and local leaders.', href: '/women-empowerment-artisans', image: '/women-empowerment.webp', Icon: Sparkles },
  { number: '06', title: 'Sustainable community development', desc: 'Long-term solutions for livelihoods, clean water, connection and shared progress.', href: '/clean-water-sanitation', image: '/global-diaspora.webp', Icon: Droplets },
];

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return <p className={`mb-5 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] ${light ? 'text-white/65' : 'text-[#14532D]'}`}><span className={`h-px w-8 ${light ? 'bg-white/45' : 'bg-[#76B900]'}`} aria-hidden="true" />{children}</p>;
}

function ArrowLink({ href, children, light = false }: { href: string; children: React.ReactNode; light?: boolean }) {
  return <Link href={href} className={`group inline-flex items-center gap-3 border-b pb-2 text-sm font-bold transition-colors ${light ? 'border-white/35 text-white hover:border-white' : 'border-[#76B900]/70 text-[#14532D] hover:border-[#76B900]'}`}>{children}<ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" /></Link>;
}

function PriorityCard({ item }: { item: typeof priorities[number] }) {
  const Icon = item.Icon;
  return <Link href={item.href} className="group block border-t border-[#001B0D]/15 pt-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#76B900]">
    <div className="relative aspect-[1.28/1] overflow-hidden bg-[#dce5dc]">
      <img src={item.image} alt={item.title} width={900} height={700} loading="lazy" decoding="async" className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.045]" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#001B0D]/80 via-transparent to-transparent" aria-hidden="true" />
      <span className="absolute bottom-4 left-4 text-[11px] font-bold tracking-[0.2em] text-white/80">{item.number}</span>
      <Icon className="absolute bottom-4 right-4 h-5 w-5 text-[#76B900]" aria-hidden="true" />
    </div>
    <h3 className="mt-5 max-w-sm text-[1.3rem] font-semibold leading-tight text-[#111315] transition-colors group-hover:text-[#14532D]">{item.title}</h3>
    <p className="mt-3 max-w-sm text-sm leading-6 text-[#6B7280]">{item.desc}</p>
  </Link>;
}

export default function Home() {
  return <MainLayout>
    {/* 01 — Cinematic hero */}
    <section aria-labelledby="home-hero-title" className="relative isolate min-h-[calc(100svh-72px)] overflow-hidden bg-[#001B0D] text-white">
      <img src="/hero-orakzai-community.webp" alt="Community members gathered together" width={1920} height={1280} className="absolute inset-0 h-full w-full object-cover object-center" loading="eager" fetchPriority="high" decoding="async" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,#001B0D_0%,rgba(0,43,24,.93)_30%,rgba(0,43,24,.42)_70%,rgba(0,43,24,.1)_100%)]" aria-hidden="true" />
      <div className="absolute inset-0 bg-[linear-gradient(0deg,#001B0D_0%,transparent_48%,rgba(0,0,0,.22)_100%)]" aria-hidden="true" />
      <div className="relative mx-auto flex min-h-[calc(100svh-72px)] max-w-[1480px] flex-col justify-end px-5 pb-10 pt-28 sm:px-10 sm:pb-16 lg:px-16 lg:pb-20">
        <div className="max-w-4xl"><Eyebrow light>Community-led. Globally connected.</Eyebrow><h1 id="home-hero-title" className="max-w-4xl text-[clamp(3.1rem,7.5vw,8rem)] font-semibold leading-[0.9] tracking-[-0.075em]">Building a future where every community matters.</h1><p className="mt-8 max-w-2xl text-base leading-7 text-white/78 sm:text-xl sm:leading-8">Connecting humanitarian action, opportunity and community leadership to create lasting progress across borders.</p><div className="mt-9 flex flex-col gap-3 sm:flex-row"><Link href="/services" className="inline-flex min-h-12 items-center justify-center gap-3 bg-[#76B900] px-7 py-3 text-sm font-bold text-[#001B0D] transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">Explore our work <ArrowUpRight className="h-4 w-4" /></Link><Link href="/join" className="inline-flex min-h-12 items-center justify-center gap-3 border border-white/45 px-7 py-3 text-sm font-bold text-white transition hover:border-white hover:bg-white hover:text-[#001B0D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#76B900]">Get involved <ArrowUpRight className="h-4 w-4" /></Link></div></div>
        <div className="mt-16 flex items-center justify-between border-t border-white/20 pt-5 text-[10px] font-bold uppercase tracking-[0.18em] text-white/55 sm:mt-20"><span>Global action · Local leadership · Shared future</span><a href="#purpose" className="hidden items-center gap-2 hover:text-white sm:flex">Explore the story <ArrowDown className="h-4 w-4" /></a></div>
      </div>
    </section>

    {/* 02 — Purpose */}
    <section id="purpose" aria-labelledby="purpose-title" className="bg-white px-5 py-20 text-[#111315] sm:px-10 sm:py-28 lg:px-16"><div className="mx-auto grid max-w-[1240px] items-start gap-12 lg:grid-cols-[0.88fr_1.12fr] lg:gap-28"><div><Eyebrow>Our purpose</Eyebrow><h2 id="purpose-title" className="max-w-xl text-4xl font-semibold leading-[0.98] tracking-[-0.055em] sm:text-6xl">Progress begins with people.</h2></div><div className="max-w-2xl"><p className="text-xl leading-8 sm:text-2xl sm:leading-9">Orakzai Foundation works with communities to create greater safety, dignity and possibility.</p><p className="mt-6 text-base leading-7 text-[#6B7280]">From immediate humanitarian support to long-term education, livelihoods and connection, we focus on practical pathways that help people and communities move forward.</p><div className="mt-8 flex flex-wrap gap-x-8 gap-y-4"><ArrowLink href="/about">Our story</ArrowLink><ArrowLink href="/mission-vision">Mission & vision</ArrowLink></div></div></div></section>

    {/* 03 — Mission / vision */}
    <section aria-labelledby="mission-title" className="bg-[#002B18] px-5 py-20 text-white sm:px-10 sm:py-28 lg:px-16"><div className="mx-auto grid max-w-[1240px] items-center gap-12 lg:grid-cols-[1.1fr_.9fr] lg:gap-24"><div><Eyebrow light>Mission & vision</Eyebrow><h2 id="mission-title" className="max-w-3xl text-4xl font-semibold leading-[0.98] tracking-[-0.055em] sm:text-6xl">Humanitarian action with a long-term view.</h2><p className="mt-7 max-w-2xl text-base leading-7 text-white/68">We connect people, knowledge and resources around a simple belief: communities should have the agency and opportunity to shape their own future.</p><div className="mt-8"><ArrowLink href="/mission-vision" light>Read our mission and vision</ArrowLink></div></div><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1"><div className="border-l-2 border-[#76B900] pl-5"><p className="text-sm font-bold uppercase tracking-[0.16em] text-[#76B900]">Our mission</p><p className="mt-3 text-base leading-7 text-white/70">Turn shared responsibility into practical progress.</p></div><div className="border-l-2 border-white/25 pl-5"><p className="text-sm font-bold uppercase tracking-[0.16em] text-white/65">Our vision</p><p className="mt-3 text-base leading-7 text-white/70">A future where every community can thrive with dignity and opportunity.</p></div></div></div></section>

    {/* 04 — Priorities */}
    <section aria-labelledby="priorities-title" className="bg-[#F5F7F4] px-5 py-20 text-[#111315] sm:px-10 sm:py-28 lg:px-16"><div className="mx-auto max-w-[1240px]"><div className="flex flex-col justify-between gap-8 border-b border-[#001B0D]/15 pb-10 lg:flex-row lg:items-end"><div><Eyebrow>Humanitarian priorities</Eyebrow><h2 id="priorities-title" className="max-w-3xl text-4xl font-semibold leading-[0.98] tracking-[-0.055em] sm:text-6xl">Where purpose becomes action.</h2></div><p className="max-w-sm text-sm leading-6 text-[#6B7280]">Six connected areas of work, shaped by community needs and built for lasting progress.</p></div><div className="mt-12 grid gap-x-7 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">{priorities.map((item) => <PriorityCard key={item.number} item={item} />)}</div></div></section>

    {/* 05 — Human story */}
    <section aria-labelledby="story-title" className="bg-white px-5 py-20 text-[#111315] sm:px-10 sm:py-28 lg:px-16"><div className="mx-auto grid max-w-[1240px] items-center gap-12 lg:grid-cols-[1.05fr_.95fr] lg:gap-24"><div className="relative overflow-hidden"><img src="/hero-education.webp" alt="Students and community education" width={1280} height={720} loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover" /><div className="absolute bottom-0 left-0 border-l-2 border-[#76B900] bg-[#001B0D]/95 px-5 py-4 text-sm text-white">Education creates pathways that last.</div></div><div><Eyebrow>Community stories</Eyebrow><h2 id="story-title" className="text-4xl font-semibold leading-[0.98] tracking-[-0.055em] sm:text-6xl">The work is measured in people, not promises.</h2><p className="mt-6 max-w-xl text-base leading-7 text-[#6B7280]">Every programme begins with listening. Every partnership should leave people with more choice, more confidence and more possibility.</p><div className="mt-8"><ArrowLink href="/community-stories">Meet the communities</ArrowLink></div></div></div></section>

    {/* 06 — Field operations */}
    <section aria-labelledby="operations-title" className="bg-[#111315] px-5 py-20 text-white sm:px-10 sm:py-28 lg:px-16"><div className="mx-auto grid max-w-[1240px] items-center gap-12 lg:grid-cols-[.86fr_1.14fr] lg:gap-24"><div><Eyebrow light>Field operations</Eyebrow><h2 id="operations-title" className="text-4xl font-semibold leading-[0.98] tracking-[-0.055em] sm:text-6xl">From intention to implementation.</h2><p className="mt-6 max-w-xl text-base leading-7 text-white/62">See how programmes, community initiatives and practical projects are developed, delivered and documented.</p><div className="mt-8"><ArrowLink href="/field-operations" light>Explore field operations</ArrowLink></div></div><div className="relative overflow-hidden"><img src="/hero-relief.jpg" alt="Humanitarian support and field activity" width={1280} height={850} loading="lazy" decoding="async" className="aspect-[1.4/1] w-full object-cover" /><div className="absolute inset-0 border-[10px] border-[#111315]/70" /></div></div></section>

    {/* 07 — Global network */}
    <section aria-labelledby="global-title" className="bg-[#F5F7F4] px-5 py-20 text-[#111315] sm:px-10 sm:py-28 lg:px-16"><div className="mx-auto grid max-w-[1240px] items-center gap-12 lg:grid-cols-[.85fr_1.15fr] lg:gap-24"><div><Eyebrow>Global community</Eyebrow><h2 id="global-title" className="text-4xl font-semibold leading-[0.98] tracking-[-0.055em] sm:text-6xl">Local roots. Global responsibility.</h2><p className="mt-6 max-w-xl text-base leading-7 text-[#6B7280]">Across Pakistan, the Gulf, Europe, North America and beyond, people are connected by a shared commitment to community progress.</p><div className="mt-8"><ArrowLink href="/global-diaspora-network">Explore the global network</ArrowLink></div></div><div className="relative overflow-hidden"><img src="/global-diaspora.webp" alt="Orakzai community and diaspora connection" width={1200} height={803} loading="lazy" decoding="async" className="aspect-[1.4/1] w-full object-cover" /></div></div></section>

    {/* 08 — Accountability */}
    <section aria-labelledby="trust-title" className="border-y border-white/10 bg-[#002B18] px-5 py-20 text-white sm:px-10 sm:py-24 lg:px-16"><div className="mx-auto grid max-w-[1240px] items-end gap-10 lg:grid-cols-[1fr_.8fr] lg:gap-24"><div><Eyebrow light>Accountability & transparency</Eyebrow><h2 id="trust-title" className="max-w-3xl text-4xl font-semibold leading-[0.98] tracking-[-0.055em] sm:text-6xl">Trust is part of the work.</h2><p className="mt-6 max-w-2xl text-base leading-7 text-white/65">Responsible humanitarian action requires clear governance, honest reporting and an open relationship with the people and partners we serve.</p></div><div className="border-l-2 border-[#76B900] pl-6"><div className="flex flex-col items-start gap-4"><ArrowLink href="/impact-reports" light>Impact reports</ArrowLink><ArrowLink href="/financial-transparency" light>Financial transparency</ArrowLink><ArrowLink href="/press-room" light>Press room</ArrowLink></div></div></div></section>

    {/* 09 — Leadership and newsroom */}
    <section aria-labelledby="institution-title" className="bg-white px-5 py-20 text-[#111315] sm:px-10 sm:py-28 lg:px-16"><div className="mx-auto grid max-w-[1240px] gap-12 lg:grid-cols-2 lg:gap-24"><div><Eyebrow>Leadership & governance</Eyebrow><h2 id="institution-title" className="text-4xl font-semibold leading-[0.98] tracking-[-0.055em] sm:text-6xl">People who carry the responsibility forward.</h2><p className="mt-6 max-w-xl text-base leading-7 text-[#6B7280]">Meet the leadership, advisors and representatives helping guide the Foundation’s work.</p><div className="mt-8"><ArrowLink href="/global-leadership">Meet the leadership</ArrowLink></div></div><div className="border-t border-[#001B0D]/15 pt-5"><Eyebrow>News & reports</Eyebrow><h3 className="text-3xl font-semibold leading-tight tracking-[-0.04em]">Stay close to the work.</h3><p className="mt-5 max-w-xl text-base leading-7 text-[#6B7280]">Read the latest announcements, updates, reports and stories from across the Foundation.</p><div className="mt-8 flex flex-wrap gap-x-8 gap-y-4"><ArrowLink href="/latest-news">Latest news</ArrowLink><ArrowLink href="/announcements">Announcements</ArrowLink></div></div></div></section>

    {/* 10 — Final CTA */}
    <section aria-labelledby="join-title" className="bg-[#76B900] px-5 py-16 text-[#001B0D] sm:px-10 sm:py-24 lg:px-16"><div className="mx-auto flex max-w-[1240px] flex-col justify-between gap-8 lg:flex-row lg:items-end"><div className="max-w-3xl"><Eyebrow>Join the movement</Eyebrow><h2 id="join-title" className="text-4xl font-semibold leading-[0.98] tracking-[-0.055em] sm:text-6xl">There is a place for you in the work.</h2><p className="mt-5 max-w-xl text-base leading-7 text-[#001B0D]/75">Give your time, expertise, resources or voice to a future where every community matters.</p></div><Link href="/join" className="inline-flex min-h-12 shrink-0 items-center justify-center gap-3 bg-[#001B0D] px-7 py-3 text-sm font-bold text-white transition hover:bg-white hover:text-[#001B0D]">Get involved <ArrowUpRight className="h-4 w-4" /></Link></div></section>
  </MainLayout>;
}
