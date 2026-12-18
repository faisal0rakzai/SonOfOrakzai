import { Link } from 'wouter';
import {
  ArrowUpRight,
  Droplets,
  Globe2,
  GraduationCap,
  HandHeart,
  HeartHandshake,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { MainLayout } from '@/components/layout/main-layout';

const GREEN = '#76B900';
const INK = '#001B0D';

const focusAreas = [
  { number: '01', title: 'Education & scholarships', desc: 'Opening pathways to learning, mentorship and global opportunity for the next generation.', href: '/education-scholarships', image: '/hero-education.webp' },
  { number: '02', title: 'Humanitarian relief', desc: 'Practical, dignity-first support for families facing crisis, displacement or urgent need.', href: '/social-welfare-relief', image: '/hero-relief.jpg' },
  { number: '03', title: 'Healthcare & clean water', desc: 'Strengthening access to essential care, prevention, safe water and community infrastructure.', href: '/healthcare-infrastructure', image: '/healthcare-infrastructure.webp' },
  { number: '04', title: 'Women & livelihoods', desc: 'Supporting skills, entrepreneurship and income pathways for women and local artisans.', href: '/women-empowerment-artisans', image: '/women-empowerment.webp' },
  { number: '05', title: 'Youth & community', desc: 'Building confidence, connection and constructive opportunity for young people.', href: '/youth-sports-development', image: '/youth-sports.webp' },
  { number: '06', title: 'Global diaspora', desc: 'Connecting Orakzai people, expertise and resources across borders.', href: '/global-diaspora-network', image: '/global-diaspora.webp' },
];

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`mb-5 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.24em] ${light ? 'text-white/65' : 'text-[#76B900]'}`}>
      <span className={`h-px w-8 ${light ? 'bg-white/50' : 'bg-[#76B900]'}`} aria-hidden="true" />
      {children}
    </p>
  );
}

function TextLink({ href, children, inverse = false }: { href: string; children: React.ReactNode; inverse?: boolean }) {
  return (
    <Link href={href} className={`group inline-flex items-center gap-3 border-b pb-2 text-sm font-bold transition-colors ${inverse ? 'border-white/35 text-white hover:border-white' : 'border-[#76B900]/60 text-[#76B900] hover:border-[#76B900]'}`}>
      {children}
      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
    </Link>
  );
}

function FocusCard({ item }: { item: typeof focusAreas[number] }) {
  return (
    <Link href={item.href} className="group block border-t border-white/15 pt-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#76B900]">
      <div className="relative aspect-[1.32/1] overflow-hidden bg-[#0c2419]">
        <img src={item.image} alt={item.title} width={800} height={600} loading="lazy" decoding="async" className="h-full w-full object-cover grayscale-[18%] transition duration-700 group-hover:scale-[1.045] group-hover:grayscale-0" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#001B0D]/90 via-[#001B0D]/15 to-transparent" aria-hidden="true" />
        <span className="absolute bottom-4 left-4 text-[11px] font-bold tracking-[0.2em] text-white/75">{item.number}</span>
        <ArrowUpRight className="absolute bottom-4 right-4 h-5 w-5 text-[#76B900] opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
      </div>
      <h3 className="mt-5 max-w-sm text-[1.3rem] font-semibold leading-tight text-white transition-colors group-hover:text-[#76B900]">{item.title}</h3>
      <p className="mt-3 max-w-sm text-sm leading-6 text-white/55">{item.desc}</p>
    </Link>
  );
}

export default function Home() {
  return (
    <MainLayout>
      <section aria-labelledby="home-hero-title" className="relative isolate overflow-hidden bg-black text-white">
        <div className="mx-auto grid min-h-[calc(100svh-72px)] max-w-[1480px] lg:grid-cols-[0.92fr_1.08fr]">
          <div className="relative z-10 flex flex-col justify-end px-5 pb-12 pt-32 sm:px-10 sm:pb-16 lg:px-16 lg:pb-20">
            <Eyebrow light>Global humanitarian action</Eyebrow>
            <h1 id="home-hero-title" className="max-w-3xl text-[clamp(3.4rem,7vw,7.8rem)] font-semibold leading-[0.88] tracking-[-0.08em] text-white">Human possibility, without borders.</h1>
            <p className="mt-8 max-w-xl text-base leading-7 text-white/68 sm:text-xl sm:leading-8">Orakzai Foundation is a global humanitarian and development organisation helping communities move from crisis to opportunity through education, relief, healthcare and local leadership.</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/impact" className="inline-flex min-h-12 items-center justify-center gap-3 bg-[#76B900] px-7 py-3 text-sm font-bold text-black transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">Our global impact <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></Link>
              <Link href="/about" className="inline-flex min-h-12 items-center justify-center gap-3 border border-white/30 px-7 py-3 text-sm font-bold text-white transition hover:border-white hover:bg-white hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#76B900]">Who we are <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></Link>
            </div>
            <div className="mt-16 grid max-w-xl grid-cols-3 border-t border-white/20 pt-5 text-[10px] font-bold uppercase tracking-[0.16em] text-white/50 sm:mt-20">
              <div className="border-r border-white/15 pr-4"><span className="block text-white">01</span><span className="mt-2 block leading-4">Humanitarian<br />response</span></div>
              <div className="border-r border-white/15 px-4"><span className="block text-white">02</span><span className="mt-2 block leading-4">Long-term<br />development</span></div>
              <div className="pl-4"><span className="block text-white">03</span><span className="mt-2 block leading-4">Global<br />connection</span></div>
            </div>
          </div>
          <div className="relative min-h-[46svh] overflow-hidden lg:min-h-0">
            <img src="/hero-orakzai-community.webp" alt="Community members gathered together" width={1920} height={1280} className="absolute inset-0 h-full w-full object-cover object-center" loading="eager" fetchPriority="high" decoding="async" />
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/20 to-transparent lg:from-black lg:via-transparent" aria-hidden="true" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/15" aria-hidden="true" />
            <div className="absolute bottom-6 right-5 border border-white/25 bg-black/45 px-4 py-3 text-[10px] font-bold uppercase tracking-[0.18em] text-white/75 backdrop-blur-md sm:right-10 lg:right-16">Global action · Local leadership</div>
          </div>
        </div>
      </section>

      <section aria-label="Our focus" className="border-b border-[#76B900]/20 bg-[#001B0D] text-white">
        <div className="mx-auto grid max-w-[1480px] grid-cols-2 sm:grid-cols-4">
          {['Education', 'Humanitarian support', 'Opportunity', 'Global connection'].map((item, index) => (
            <div key={item} className={`px-5 py-6 text-center text-[10px] font-bold uppercase tracking-[0.16em] text-white/65 sm:px-8 sm:py-7 sm:text-xs ${index < 3 ? 'border-r border-white/15' : ''}`}>{item}</div>
          ))}
        </div>
      </section>

      <section id="purpose" aria-labelledby="purpose-title" className="bg-black px-5 py-20 text-white sm:px-10 sm:py-28 lg:px-16">
        <div className="mx-auto grid max-w-[1240px] items-start gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-28">
          <div>
            <Eyebrow>Our purpose</Eyebrow>
            <h2 id="purpose-title" className="max-w-xl text-4xl font-semibold leading-[0.98] tracking-[-0.055em] sm:text-6xl">Global in ambition. Human in action.</h2>
          </div>
          <div className="max-w-2xl">
            <p className="text-xl leading-8 sm:text-2xl sm:leading-9">We work with communities facing inequality, crisis and limited opportunity to create greater safety, dignity and possibility.</p>
            <p className="mt-6 text-base leading-7 text-white/60">From immediate humanitarian support to long-term education, livelihoods and connection, we work alongside communities to turn shared responsibility into practical progress — wherever that work is needed.</p>
            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-4"><TextLink href="/about">Our story</TextLink><TextLink href="/mission-vision">Mission & vision</TextLink></div>
          </div>
        </div>
      </section>

      <section aria-labelledby="principles-title" className="bg-[#0a2a1a] px-5 py-16 text-white sm:px-10 sm:py-20 lg:px-16">
        <div className="mx-auto grid max-w-[1240px] gap-8 md:grid-cols-3">
          <div className="border-t border-[#76B900]/45 pt-5"><HeartHandshake className="mb-6 h-6 w-6 text-[#76B900]" /><h3 id="principles-title" className="text-xl font-semibold">Dignity first</h3><p className="mt-3 text-sm leading-6 text-white/60">We meet people as partners, not statistics.</p></div>
          <div className="border-t border-[#76B900]/45 pt-5"><ShieldCheck className="mb-6 h-6 w-6 text-[#76B900]" /><h3 className="text-xl font-semibold">Built on trust</h3><p className="mt-3 text-sm leading-6 text-white/60">We are committed to responsible action and transparent reporting.</p></div>
          <div className="border-t border-[#76B900]/45 pt-5"><Globe2 className="mb-6 h-6 w-6 text-[#76B900]" /><h3 className="text-xl font-semibold">Connected across borders</h3><p className="mt-3 text-sm leading-6 text-white/60">We turn diaspora knowledge and resources into community opportunity.</p></div>
        </div>
      </section>

      <section aria-labelledby="work-title" className="bg-[#001B0D] px-5 py-20 text-white sm:px-10 sm:py-28 lg:px-16">
        <div className="mx-auto max-w-[1240px]">
          <div className="flex flex-col justify-between gap-8 border-b border-white/15 pb-10 lg:flex-row lg:items-end">
            <div><Eyebrow light>Our work</Eyebrow><h2 id="work-title" className="max-w-3xl text-4xl font-semibold leading-[0.98] tracking-[-0.055em] sm:text-6xl">Six ways we move communities forward.</h2></div>
            <p className="max-w-sm text-sm leading-6 text-white/55">Explore the programmes connecting immediate support with long-term progress.</p>
          </div>
          <div className="mt-12 grid gap-x-7 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">{focusAreas.map((item) => <FocusCard key={item.href} item={item} />)}</div>
          <div className="mt-14"><TextLink href="/services" inverse>Explore all programmes</TextLink></div>
        </div>
      </section>

      <section aria-labelledby="approach-title" className="bg-[#050505] px-5 py-20 text-white sm:px-10 sm:py-28 lg:px-16">
        <div className="mx-auto grid max-w-[1240px] items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-24">
          <div className="relative overflow-hidden bg-[#0a2a1a]"><img src="/hero-education.webp" alt="Students and community education" width={1280} height={720} loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover" /><div className="absolute bottom-0 left-0 border-l-2 border-[#76B900] bg-[#001B0D]/95 px-5 py-4 text-sm text-white">Education creates pathways that last.</div></div>
          <div><Eyebrow>How we work</Eyebrow><h2 id="approach-title" className="text-4xl font-semibold leading-[0.98] tracking-[-0.055em] sm:text-6xl">Practical action. Shared responsibility. Lasting change.</h2><p className="mt-6 max-w-xl text-base leading-7 text-white/60">We listen to communities, connect people who can help and focus resources where they can create meaningful, measurable progress.</p><div className="mt-9 grid gap-5 border-t border-white/15 pt-7 sm:grid-cols-3"><div><GraduationCap className="mb-4 h-6 w-6 text-[#76B900]" /><p className="text-sm font-semibold">Education</p></div><div><HandHeart className="mb-4 h-6 w-6 text-[#76B900]" /><p className="text-sm font-semibold">Relief</p></div><div><Users className="mb-4 h-6 w-6 text-[#76B900]" /><p className="text-sm font-semibold">Opportunity</p></div></div></div>
        </div>
      </section>

      <section aria-labelledby="global-title" className="bg-[#001B0D] px-5 py-20 text-white sm:px-10 sm:py-28 lg:px-16">
        <div className="mx-auto grid max-w-[1240px] items-center gap-12 lg:grid-cols-[0.86fr_1.14fr] lg:gap-24">
          <div><Eyebrow light>Beyond borders</Eyebrow><h2 id="global-title" className="text-4xl font-semibold leading-[0.98] tracking-[-0.055em] sm:text-6xl">One community. Many places. Shared responsibility.</h2><p className="mt-6 max-w-xl text-base leading-7 text-white/65">From Pakistan to the Gulf, Europe, North America and beyond, the Orakzai diaspora carries knowledge, care and possibility across borders.</p><div className="mt-8"><TextLink href="/global-diaspora-network" inverse>Explore the global network</TextLink></div></div>
          <div className="relative overflow-hidden"><img src="/global-diaspora.webp" alt="Orakzai community and diaspora connection" width={1200} height={803} loading="lazy" decoding="async" className="aspect-[1.4/1] w-full object-cover" /><div className="absolute inset-0 border-[10px] border-[#001B0D]/80" /></div>
        </div>
      </section>

      <section aria-labelledby="trust-title" className="border-y border-white/10 bg-black px-5 py-20 text-white sm:px-10 sm:py-24 lg:px-16">
        <div className="mx-auto grid max-w-[1240px] items-end gap-10 lg:grid-cols-[1fr_.8fr] lg:gap-24"><div><Eyebrow>Accountability</Eyebrow><h2 id="trust-title" className="max-w-3xl text-4xl font-semibold leading-[0.98] tracking-[-0.055em] sm:text-6xl">Global ambition needs clear responsibility.</h2><p className="mt-6 max-w-2xl text-base leading-7 text-white/60">Our commitment is to build the partnerships, reporting and community systems required for responsible long-term impact across borders.</p></div><div className="border-l-2 border-[#76B900] pl-6"><p className="text-sm leading-7 text-white/60">Learn how our leadership, programmes and financial commitments support the mission.</p><div className="mt-7 flex flex-col items-start gap-4"><TextLink href="/financial-transparency">Financial transparency</TextLink><TextLink href="/impact-reports">Impact reports</TextLink></div></div></div>
      </section>

      <section aria-labelledby="join-title" className="border-y border-[#76B900]/30 bg-black px-5 py-16 text-white sm:px-10 sm:py-24 lg:px-16"><div className="mx-auto flex max-w-[1240px] flex-col justify-between gap-8 lg:flex-row lg:items-end"><div className="max-w-3xl"><Eyebrow light>Join the global effort</Eyebrow><h2 id="join-title" className="text-4xl font-semibold leading-[0.98] tracking-[-0.055em] sm:text-6xl">Build what comes next.</h2><p className="mt-5 max-w-xl text-base leading-7 text-white/60">Whether you give your time, expertise, resources or voice, there is a place for you in the work.</p></div><Link href="/join" className="inline-flex min-h-12 shrink-0 items-center justify-center gap-3 bg-[#76B900] px-7 py-3 text-sm font-bold text-black transition hover:bg-white hover:text-black">Get involved <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></Link></div></section>
    </MainLayout>
  );
}
