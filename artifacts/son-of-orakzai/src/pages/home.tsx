import { useEffect, useRef } from 'react';
import { Link } from 'wouter';
import {
  ArrowDown,
  ArrowUpRight,
  Droplets,
  Globe2,
  GraduationCap,
  HandHeart,
  HeartHandshake,
  Scale,
  Sparkles,
  Stethoscope,
} from 'lucide-react';
import { MainLayout } from '@/components/layout/main-layout';

const GREEN = '#76B900';

type Priority = {
  number: string;
  title: string;
  desc: string;
  href: string;
  image: string;
  Icon: typeof HandHeart;
};

const priorities: Priority[] = [
  { number: '01', title: 'Humanitarian assistance', desc: 'Practical support that protects dignity and helps families navigate crisis and recovery.', href: '/social-welfare-relief', image: '/hero-relief.jpg', Icon: HandHeart },
  { number: '02', title: 'Education & opportunity', desc: 'Pathways for learning, skills and the confidence to shape a more secure future.', href: '/education-scholarships', image: '/hero-education.webp', Icon: GraduationCap },
  { number: '03', title: 'Healthcare & wellbeing', desc: 'Improving access to care, prevention and essential community infrastructure.', href: '/healthcare-infrastructure', image: '/healthcare-infrastructure.webp', Icon: Stethoscope },
  { number: '04', title: 'Human rights & protection', desc: 'Representation, advocacy and practical protection for people and families.', href: '/rights-representation', image: '/rights-representation.webp', Icon: Scale },
  { number: '05', title: 'Women & youth empowerment', desc: 'Skills, confidence and opportunity for women, young people and local leaders.', href: '/women-empowerment-artisans', image: '/women-empowerment.webp', Icon: Sparkles },
  { number: '06', title: 'Sustainable community development', desc: 'Long-term approaches to livelihoods, clean water, connection and shared progress.', href: '/clean-water-sanitation', image: '/global-diaspora.webp', Icon: Droplets },
];

function Eyebrow({ children, muted = false }: { children: React.ReactNode; muted?: boolean }) {
  return (
    <p className={`mb-5 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.22em] ${muted ? 'text-white/50' : 'text-[#76B900]'}`}>
      <span className={`h-px w-8 ${muted ? 'bg-white/25' : 'bg-[#76B900]'}`} aria-hidden="true" />
      {children}
    </p>
  );
}

function ArrowLink({ href, children, muted = false }: { href: string; children: React.ReactNode; muted?: boolean }) {
  return (
    <Link href={href} className={`group inline-flex items-center gap-3 border-b pb-2 text-sm font-bold transition-colors ${muted ? 'border-white/30 text-white hover:border-white' : 'border-[#76B900]/70 text-[#76B900] hover:border-[#76B900]'}`}>
      {children}
      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
    </Link>
  );
}

function LazyLoopVideo({ src, poster, label }: { src: string; poster: string; label: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      video.play().catch(() => undefined);
      observer.disconnect();
    }, { rootMargin: '240px 0px', threshold: 0.01 });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video ref={videoRef} muted loop playsInline preload="none" poster={poster} aria-label={label} className="absolute inset-0 h-full w-full object-cover object-center">
      <source src={src} type="video/mp4" />
    </video>
  );
}

function PriorityCard({ item }: { item: Priority }) {
  const Icon = item.Icon;
  return (
    <Link href={item.href} className="group block border-t border-white/15 pt-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#76B900]">
      <div className="relative aspect-[1.25/1] overflow-hidden bg-[#111]">
        <img src={item.image} alt={item.title} width={900} height={700} loading="lazy" decoding="async" className="h-full w-full object-cover grayscale-[12%] transition duration-700 group-hover:scale-[1.045] group-hover:grayscale-0" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/5 to-transparent" aria-hidden="true" />
        <span className="absolute bottom-4 left-4 text-[11px] font-bold tracking-[0.2em] text-white/75">{item.number}</span>
        <Icon className="absolute bottom-4 right-4 h-5 w-5 text-[#76B900]" aria-hidden="true" />
      </div>
      <h3 className="mt-5 max-w-sm text-[1.25rem] font-semibold leading-tight text-white transition-colors group-hover:text-[#76B900]">{item.title}</h3>
      <p className="mt-3 max-w-sm text-sm leading-6 text-white/58">{item.desc}</p>
    </Link>
  );
}

export default function Home() {
  return (
    <MainLayout>
      <main className="bg-[#050505] text-white">
        {/* Hero: a confident promise before the detail */}
        <section aria-labelledby="home-hero-title" className="relative isolate min-h-[100svh] overflow-hidden bg-black">
          <video autoPlay muted loop playsInline poster="/hero-orakzai-community.webp" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover object-center">
            <source src="/orakzai-foundation-hero.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-black/40" aria-hidden="true" />
          <div className="absolute inset-0 bg-[linear-gradient(0deg,#050505_0%,rgba(5,5,5,.2)_42%,rgba(0,0,0,.25)_100%)]" aria-hidden="true" />
          <div className="relative mx-auto flex min-h-[100svh] max-w-[1480px] flex-col justify-end px-5 pb-9 pt-32 sm:px-10 sm:pb-14 lg:px-16 lg:pb-20">
            <div className="max-w-5xl">
              <h1 id="home-hero-title" className="max-w-5xl text-[clamp(3.25rem,8vw,8.4rem)] font-semibold leading-[0.88] tracking-[-0.078em]">Beyond borders.<br /><span className="text-[#76B900]">Building human possibility.</span></h1>
              <p className="mt-8 max-w-2xl text-base leading-7 text-white/72 sm:text-xl sm:leading-8">Advancing humanitarian action, opportunity and community leadership to build a stronger future for communities.</p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link href="/services" className="inline-flex min-h-12 items-center justify-center gap-3 bg-[#76B900] px-7 py-3 text-sm font-bold text-black transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">Explore our work <ArrowUpRight className="h-4 w-4" /></Link>
                <Link href="/join" className="inline-flex min-h-12 items-center justify-center gap-3 border border-white/45 px-7 py-3 text-sm font-bold text-white transition hover:border-white hover:bg-white hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#76B900]">Get involved <ArrowUpRight className="h-4 w-4" /></Link>
              </div>
            </div>
            <div className="mt-16 flex items-center justify-between border-t border-white/20 pt-5 text-[10px] font-bold uppercase tracking-[0.18em] text-white/50 sm:mt-20"><span>Humanity · Opportunity · Leadership</span><a href="#purpose" className="hidden items-center gap-2 hover:text-white sm:flex">Scroll to explore <ArrowDown className="h-4 w-4" /></a></div>
          </div>
        </section>

        {/* Purpose: universal institutional identity */}
        <section id="purpose" aria-labelledby="purpose-title" className="relative isolate min-h-[100svh] overflow-hidden bg-black text-white">
          <LazyLoopVideo src="/progress-begins-with-people.mp4" poster="/hero-poster.jpg" label="Community-led progress and humanitarian work" />
          <div className="absolute inset-0 bg-black/45" aria-hidden="true" />
          <div className="absolute inset-0 bg-[linear-gradient(0deg,#050505_0%,rgba(5,5,5,.25)_48%,rgba(0,0,0,.3)_100%)]" aria-hidden="true" />
          <div className="relative mx-auto flex min-h-[100svh] max-w-[1240px] items-end px-5 pb-14 pt-32 sm:px-10 sm:pb-20 lg:px-16 lg:pb-24">
            <div className="grid w-full items-end gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-28">
              <div><Eyebrow>Our purpose</Eyebrow><h2 id="purpose-title" className="max-w-xl text-4xl font-semibold leading-[0.95] tracking-[-0.06em] sm:text-6xl">Progress begins with people.</h2></div>
              <div className="max-w-2xl"><p className="text-xl leading-8 text-white sm:text-2xl sm:leading-9">Orakzai Foundation works with communities to create greater safety, dignity and possibility.</p><p className="mt-6 text-base leading-7 text-white/75">From humanitarian support to education, livelihoods and connection, our work is grounded in listening and designed around practical pathways forward.</p><div className="mt-8 flex flex-wrap gap-x-8 gap-y-4"><ArrowLink href="/about">Our story</ArrowLink><ArrowLink href="/mission-vision">Mission & vision</ArrowLink></div></div>
            </div>
          </div>
        </section>

        {/* Mission and vision: clear, non-quantified institutional promise */}
        <section aria-labelledby="mission-title" className="relative isolate min-h-[100svh] overflow-hidden border-y border-white/10 bg-black text-white">
          <LazyLoopVideo src="/humanitarian-action-long-term-view.mp4" poster="/hero-poster.jpg" label="Humanitarian action and long-term community development" />
          <div className="absolute inset-0 bg-black/50" aria-hidden="true" />
          <div className="absolute inset-0 bg-[linear-gradient(0deg,#050505_0%,rgba(5,5,5,.25)_48%,rgba(0,0,0,.3)_100%)]" aria-hidden="true" />
          <div className="relative mx-auto flex min-h-[100svh] max-w-[1240px] items-end px-5 pb-14 pt-32 sm:px-10 sm:pb-20 lg:px-16 lg:pb-24">
            <div className="grid w-full items-end gap-10 lg:grid-cols-[1.08fr_.92fr] lg:gap-24">
              <div><Eyebrow muted>Mission & vision</Eyebrow><h2 id="mission-title" className="max-w-3xl text-4xl font-semibold leading-[0.95] tracking-[-0.06em] sm:text-6xl">Humanitarian action with a long-term view.</h2><p className="mt-7 max-w-2xl text-base leading-7 text-white/75">We connect people, knowledge and resources around a simple belief: communities should have the agency and opportunity to shape their own future.</p><div className="mt-8"><ArrowLink href="/mission-vision" muted>Read our mission and vision</ArrowLink></div></div>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1"><div className="border-l-2 border-[#76B900] pl-5"><p className="text-xs font-bold uppercase tracking-[0.18em] text-[#76B900]">Our mission</p><p className="mt-3 text-lg leading-7 text-white/85">Turn shared responsibility into practical progress.</p></div><div className="border-l border-white/35 pl-5"><p className="text-xs font-bold uppercase tracking-[0.18em] text-white/65">Our vision</p><p className="mt-3 text-lg leading-7 text-white/78">A future where every community can thrive with dignity and opportunity.</p></div></div>
            </div>
          </div>
        </section>

        {/* Six areas of work */}
        <section aria-labelledby="priorities-title" className="bg-[#050505] px-5 py-24 sm:px-10 sm:py-32 lg:px-16">
          <div className="mx-auto max-w-[1240px]"><div className="flex flex-col justify-between gap-8 border-b border-white/15 pb-10 lg:flex-row lg:items-end"><div><Eyebrow>Six areas of work</Eyebrow><h2 id="priorities-title" className="max-w-3xl text-4xl font-semibold leading-[0.95] tracking-[-0.06em] sm:text-6xl">Where purpose becomes action.</h2></div><p className="max-w-sm text-sm leading-6 text-white/55">A connected portfolio of humanitarian, social and community priorities. Explore each area to understand the work in context.</p></div><div className="mt-12 grid gap-x-7 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">{priorities.map((item) => <PriorityCard key={item.number} item={item} />)}</div></div>
        </section>

        {/* Human story */}
        <section aria-labelledby="story-title" className="bg-[#050505] px-5 py-24 sm:px-10 sm:py-32 lg:px-16"><div className="mx-auto grid max-w-[1240px] items-center gap-12 lg:grid-cols-[1.08fr_.92fr] lg:gap-24"><div className="relative overflow-hidden"><img src="/hero-education.webp" alt="Students and community education" width={1280} height={720} loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover" /><div className="absolute bottom-0 left-0 border-l-2 border-[#76B900] bg-black/90 px-5 py-4 text-sm text-white">Education creates pathways that last.</div></div><div><Eyebrow>Community stories</Eyebrow><h2 id="story-title" className="text-4xl font-semibold leading-[0.95] tracking-[-0.06em] sm:text-6xl">The work is measured in people, not promises.</h2><p className="mt-6 max-w-xl text-base leading-7 text-white/58">Stories make the work visible: the questions communities ask, the solutions they shape and the possibility that grows from sustained support.</p><div className="mt-8"><ArrowLink href="/community-stories">Meet the communities</ArrowLink></div></div></div></section>

        {/* Field implementation */}
        <section aria-labelledby="operations-title" className="border-y border-white/10 bg-[#0B0B0B] px-5 py-24 sm:px-10 sm:py-32 lg:px-16"><div className="mx-auto grid max-w-[1240px] items-center gap-12 lg:grid-cols-[.86fr_1.14fr] lg:gap-24"><div><Eyebrow muted>Field operations</Eyebrow><h2 id="operations-title" className="text-4xl font-semibold leading-[0.95] tracking-[-0.06em] sm:text-6xl">From intention to implementation.</h2><p className="mt-6 max-w-xl text-base leading-7 text-white/60">Follow the projects, programmes and community initiatives being developed, delivered and documented across the Foundation’s work.</p><div className="mt-8"><ArrowLink href="/field-operations" muted>Explore field operations</ArrowLink></div></div><div className="relative overflow-hidden"><img src="/hero-relief.jpg" alt="Humanitarian support and field activity" width={1280} height={850} loading="lazy" decoding="async" className="aspect-[1.4/1] w-full object-cover" /><div className="absolute inset-0 border-[10px] border-[#0B0B0B]/70" /></div></div></section>

        {/* Global community */}
        <section aria-labelledby="global-title" className="bg-[#050505] px-5 py-24 sm:px-10 sm:py-32 lg:px-16"><div className="mx-auto grid max-w-[1240px] items-center gap-12 lg:grid-cols-[.86fr_1.14fr] lg:gap-24"><div><Eyebrow>Global community</Eyebrow><h2 id="global-title" className="text-4xl font-semibold leading-[0.95] tracking-[-0.06em] sm:text-6xl">Local roots. Global responsibility.</h2><p className="mt-6 max-w-xl text-base leading-7 text-white/58">People connected across borders can turn shared concern into shared action. The Foundation’s global community is built on participation, trust and a commitment to practical progress.</p><div className="mt-8"><ArrowLink href="/global-diaspora-network">Explore the global network</ArrowLink></div></div><div className="relative overflow-hidden"><img src="/global-diaspora.webp" alt="Orakzai community and diaspora connection" width={1200} height={803} loading="lazy" decoding="async" className="aspect-[1.4/1] w-full object-cover" /></div></div></section>

        {/* Trust and institutional pathways */}
        <section aria-labelledby="trust-title" className="border-y border-white/10 bg-[#0B0B0B] px-5 py-24 sm:px-10 sm:py-32 lg:px-16"><div className="mx-auto grid max-w-[1240px] items-end gap-14 lg:grid-cols-[1fr_.8fr] lg:gap-24"><div><Eyebrow muted>Accountability & transparency</Eyebrow><h2 id="trust-title" className="max-w-3xl text-4xl font-semibold leading-[0.95] tracking-[-0.06em] sm:text-6xl">Trust is part of the work.</h2><p className="mt-6 max-w-2xl text-base leading-7 text-white/60">Responsible humanitarian action requires clear governance, honest reporting and an open relationship with the people and partners we serve.</p></div><div className="border-l-2 border-[#76B900] pl-6"><div className="flex flex-col items-start gap-5"><ArrowLink href="/impact-reports" muted>Impact reports</ArrowLink><ArrowLink href="/financial-transparency" muted>Financial transparency</ArrowLink><ArrowLink href="/press-room" muted>Press room & media</ArrowLink></div></div></div></section>

        {/* Leadership and newsroom */}
        <section aria-labelledby="institution-title" className="bg-[#050505] px-5 py-24 sm:px-10 sm:py-32 lg:px-16"><div className="mx-auto grid max-w-[1240px] gap-14 lg:grid-cols-2 lg:gap-24"><div><Eyebrow>Leadership & governance</Eyebrow><h2 id="institution-title" className="text-4xl font-semibold leading-[0.95] tracking-[-0.06em] sm:text-6xl">People who carry the responsibility forward.</h2><p className="mt-6 max-w-xl text-base leading-7 text-white/58">Meet the leadership, advisors and representatives helping guide the Foundation’s work.</p><div className="mt-8"><ArrowLink href="/global-leadership">Meet the leadership</ArrowLink></div></div><div className="border-t border-white/15 pt-5"><Eyebrow>News, reports & announcements</Eyebrow><h3 className="text-3xl font-semibold leading-tight tracking-[-0.045em]">Stay close to the work.</h3><p className="mt-5 max-w-xl text-base leading-7 text-white/58">Read official updates, reports, announcements and stories from across the Foundation.</p><div className="mt-8 flex flex-wrap gap-x-8 gap-y-4"><ArrowLink href="/latest-news">Latest news</ArrowLink><ArrowLink href="/announcements">Announcements</ArrowLink></div></div></div></section>

        {/* Closing action */}
        <section aria-labelledby="join-title" className="border-y border-[#76B900]/35 bg-[#76B900] px-5 py-16 text-black sm:px-10 sm:py-24 lg:px-16"><div className="mx-auto flex max-w-[1240px] flex-col justify-between gap-8 lg:flex-row lg:items-end"><div className="max-w-3xl"><p className="mb-5 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.22em] text-black/65"><span className="h-px w-8 bg-black/45" aria-hidden="true" /> Join the work</p><h2 id="join-title" className="text-4xl font-semibold leading-[0.95] tracking-[-0.06em] sm:text-6xl">There is a place for you in the work.</h2><p className="mt-5 max-w-xl text-base leading-7 text-black/70">Give your time, expertise, resources or voice to a future where every community matters.</p></div><Link href="/join" className="inline-flex min-h-12 shrink-0 items-center justify-center gap-3 border border-black/60 bg-black px-7 py-3 text-sm font-bold text-white transition hover:bg-white hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black">Get involved <ArrowUpRight className="h-4 w-4" /></Link></div></section>

        {/* Quiet institutional signature */}
        <section className="bg-[#050505] px-5 py-16 sm:px-10 lg:px-16"><div className="mx-auto flex max-w-[1240px] flex-col justify-between gap-5 border-t border-white/10 pt-6 text-[10px] font-bold uppercase tracking-[0.2em] text-white/38 sm:flex-row"><span>Orakzai Foundation</span><span className="inline-flex items-center gap-2"><Globe2 className="h-3.5 w-3.5 text-[#76B900]" aria-hidden="true" /> Community-led · Globally connected</span><HeartHandshake className="hidden h-4 w-4 text-[#76B900] sm:block" aria-hidden="true" /></div></section>
      </main>
    </MainLayout>
  );
}
