import { Link } from 'wouter';
import { ArrowUpRight, Globe2, HandHeart, ShieldCheck } from 'lucide-react';
import { MainLayout } from '@/components/layout/main-layout';

const GOLD = '#D4AF37';

const focusAreas = [
  { title: 'Migrant Welfare & Diaspora Protection Fund', desc: 'Community protection, family security and support for Orakzai migrants at home and abroad.', href: '/migrant-welfare', image: '/migrant-welfare-diaspora.webp' },
  { title: 'Rights & Representation', desc: 'Legal advocacy and institutional representation for the rights and interests of Orakzai communities.', href: '/rights-representation', image: '/rights-representation.webp' },
  { title: 'Education & Global Scholarships', desc: 'Scholarships, mentorship and international learning pathways for the next generation.', href: '/education-scholarships', image: '/education-scholarships.webp' },
  { title: 'Social Welfare & Crisis Relief', desc: 'Humanitarian assistance, emergency response and practical support for vulnerable families.', href: '/social-welfare-relief', image: '/social-welfare.webp' },
  { title: 'Economic Innovation & Grants', desc: 'Entrepreneurship support, interest-free grants and local economic development.', href: '/economic-innovation-grants', image: '/economic-innovation.webp' },
  { title: 'Global Diaspora Network', desc: 'Connecting Orakzai professionals, families and organisations across borders.', href: '/global-diaspora-network', image: '/global-diaspora.webp' },
  { title: 'Healthcare Infrastructure & Access', desc: 'Improving access to healthcare, preventive care and essential infrastructure.', href: '/healthcare-infrastructure', image: '/healthcare-infrastructure.webp' },
  { title: 'Women Empowerment & Artisans', desc: 'Vocational training and marketplace support for women and local artisans.', href: '/women-empowerment-artisans', image: '/women-empowerment.webp' },
  { title: 'Youth Development & Sports', desc: 'Mentorship, sports academies and constructive opportunities for young people.', href: '/youth-sports-development', image: '/youth-sports.webp' },
  { title: 'Clean Water & Sanitation', desc: 'Safe water, solar-powered filtration and improved sanitation in underserved areas.', href: '/clean-water-sanitation', image: '/clean-water-sanitation.webp' },
];

function ArrowLink({ href, children, light = false }: { href: string; children: React.ReactNode; light?: boolean }) {
  return (
    <Link
      href={href}
      className={`group inline-flex min-h-12 items-center justify-center gap-3 border px-6 py-3 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${light ? 'border-white/45 text-white hover:border-white hover:bg-white hover:text-[#00120B]' : 'border-white/25 text-white hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#00120B]'}`}
    >
      {children}
      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
    </Link>
  );
}

function SectionIntro({ eyebrow, title, children, dark = false }: { eyebrow: string; title: string; children?: React.ReactNode; dark?: boolean }) {
  return (
    <div className="max-w-3xl text-white">
      <p className="mb-5 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.22em]" style={{ color: GOLD }}>
        <span className="h-px w-8" style={{ background: GOLD }} aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 className="text-4xl font-medium leading-[1.05] tracking-[-0.035em] sm:text-5xl lg:text-6xl" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
        {title}
      </h2>
      {children && <div className="mt-6 max-w-2xl text-base leading-7 text-white/70">{children}</div>}
    </div>
  );
}

function FocusCard({ item, index }: { item: typeof focusAreas[number]; index: number }) {
  return (
    <Link href={item.href} className="group block border-t border-white/20 pt-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] focus-visible:ring-offset-4">
      <div className="relative aspect-[1.55/1] overflow-hidden bg-[#dfe5df]">
        <img
          src={item.image}
          alt={item.title}
          width={800}
          height={500}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#00120B]/70 via-transparent to-transparent opacity-80" />
        <span className="absolute bottom-4 left-4 text-xs font-bold tracking-[0.18em] text-white">{String(index + 1).padStart(2, '0')}</span>
        <ArrowUpRight className="absolute bottom-4 right-4 h-5 w-5 text-white opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
      </div>
      <h3 className="mt-5 max-w-sm text-xl font-semibold leading-tight text-white transition-colors group-hover:text-[#D4AF37]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>{item.title}</h3>
      <p className="mt-3 max-w-sm text-sm leading-6 text-white/60">{item.desc}</p>
    </Link>
  );
}

export default function Home() {
  return (
    <MainLayout>
      <section aria-labelledby="home-hero-title" className="relative isolate min-h-[calc(100svh-72px)] overflow-hidden bg-black text-white">
        <img src="/hero-orakzai-community.webp" alt="Orakzai community members gathered together" width={600} height={450} className="absolute inset-0 h-full w-full object-cover object-center" loading="eager" fetchPriority="high" decoding="async" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/70 to-black/10" aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" aria-hidden="true" />
        <div className="relative mx-auto flex min-h-[calc(100svh-72px)] max-w-[1440px] items-end px-5 pb-14 pt-24 sm:px-10 sm:pb-20 lg:px-16 lg:pb-24">
          <div className="max-w-3xl">
            <p className="mb-6 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.24em] text-[#D4AF37] sm:text-xs"><span className="h-px w-10 bg-[#D4AF37]" aria-hidden="true" />Orakzai Foundation</p>
            <h1 id="home-hero-title" className="max-w-3xl text-[clamp(2.8rem,7vw,6.5rem)] font-medium leading-[0.98] tracking-[-0.055em]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Orakzai Foundation: Building a Stronger and More Equitable Global Community</h1>
            <p className="mt-7 max-w-xl text-base leading-7 text-white/78 sm:text-lg sm:leading-8">Connecting communities through education, humanitarian assistance, opportunity and collective progress.</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link href="/services" className="inline-flex min-h-12 items-center justify-center gap-3 bg-[#D4AF37] px-7 py-3 text-sm font-bold text-[#00120B] transition-colors hover:bg-[#f0d878] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">Explore our work <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></Link>
              <ArrowLink href="/about" light>About Orakzai Foundation</ArrowLink>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Areas of focus" className="border-y border-white/15 bg-black text-white">
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 sm:grid-cols-4">
          {['Education', 'Humanitarian support', 'Community development', 'Global connection'].map((item, index) => (
            <div key={item} className={`px-5 py-5 text-center text-[10px] font-bold uppercase tracking-[0.14em] text-white/70 sm:px-8 sm:py-6 sm:text-xs ${index < 3 ? 'border-r border-white/15' : ''}`}>{item}</div>
          ))}
        </div>
      </section>

      <section aria-labelledby="about-home-title" className="bg-black px-5 py-20 text-white sm:px-10 sm:py-28 lg:px-16">
        <div className="mx-auto grid max-w-[1240px] items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
          <SectionIntro eyebrow="Our purpose" title="A community-led foundation with a global outlook." />
          <div>
            <h2 id="about-home-title" className="sr-only">About Orakzai Foundation</h2>
            <p className="text-xl leading-8 text-white sm:text-2xl sm:leading-9">Orakzai Foundation connects people, ideas and opportunity across the Orakzai community.</p>
            <p className="mt-6 max-w-2xl text-base leading-7 text-white/65">Our work brings together education, humanitarian support, community development and diaspora connection. We focus on practical pathways that protect dignity today and expand opportunity for the generations ahead.</p>
            <div className="mt-8"><ArrowLink href="/mission-vision">Our mission and vision</ArrowLink></div>
          </div>
        </div>
      </section>

      <section aria-labelledby="focus-title" className="bg-black px-5 py-20 text-white sm:px-10 sm:py-28 lg:px-16">
        <div className="mx-auto max-w-[1240px]">
          <div className="flex flex-col justify-between gap-8 border-b border-white/20 pb-10 lg:flex-row lg:items-end">
            <SectionIntro eyebrow="Our work" title="Where community meets opportunity." />
            <div className="max-w-sm text-sm leading-6 text-white/65"><p id="focus-title">Explore the areas where Orakzai Foundation is building connection, protection and long-term progress.</p></div>
          </div>
          <div className="mt-12 grid gap-x-7 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">{focusAreas.map((item, index) => <FocusCard key={item.href} item={item} index={index} />)}</div>
        </div>
      </section>

      <section aria-labelledby="approach-title" className="border-y border-white/15 bg-black px-5 py-20 text-white sm:px-10 sm:py-28 lg:px-16">
        <div className="mx-auto grid max-w-[1240px] items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-24">
            <div className="relative overflow-hidden">
              <img src="/hero-education.webp" alt="Students and community education" width={1280} height={720} loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover" />
            <div className="absolute bottom-0 left-0 border-l-2 border-[#D4AF37] bg-black/90 px-5 py-4 text-sm text-white/80">Education creates pathways that last.</div>
          </div>
          <div>
            <SectionIntro eyebrow="Our approach" title="Long-term progress starts with dignity." dark>
              <p>We bring a practical, community-first perspective to the challenges and opportunities facing Orakzai families around the world.</p>
            </SectionIntro>
            <div className="mt-9 grid gap-6 border-t border-[#17221D]/20 pt-7 sm:grid-cols-3">
              <div><HandHeart className="mb-4 h-6 w-6 text-[#D4AF37]" aria-hidden="true" /><p className="text-sm leading-6 text-white/70">Humanitarian support</p></div>
              <div><Globe2 className="mb-4 h-6 w-6 text-[#D4AF37]" aria-hidden="true" /><p className="text-sm leading-6 text-white/70">Global connection</p></div>
              <div><ShieldCheck className="mb-4 h-6 w-6 text-[#D4AF37]" aria-hidden="true" /><p className="text-sm leading-6 text-white/70">Community protection</p></div>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="global-title" className="bg-black px-5 py-20 text-white sm:px-10 sm:py-28 lg:px-16">
        <div className="mx-auto grid max-w-[1240px] items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
          <SectionIntro eyebrow="A connected community" title="Rooted in Orakzai. Reaching across borders.">
            <p id="global-title">From Pakistan to the Gulf, Europe, North America and beyond, the Orakzai diaspora is a source of knowledge, care and possibility.</p>
            <div className="mt-8"><ArrowLink href="/global-diaspora-network">Explore the global network</ArrowLink></div>
          </SectionIntro>
          <div className="relative overflow-hidden"><img src="/global-diaspora.webp" alt="Orakzai community and diaspora connection" width={1200} height={803} loading="lazy" decoding="async" className="aspect-[1.4/1] w-full object-cover" /><div className="absolute inset-0 border-[10px] border-black/80" /></div>
        </div>
      </section>

      <section aria-labelledby="bond-partnership-title" className="border-y border-white/15 bg-[#080808] px-5 py-20 text-white sm:px-10 sm:py-28 lg:px-16">
        <div className="mx-auto grid max-w-[1240px] items-end gap-10 lg:grid-cols-[1fr_.8fr] lg:gap-24">
          <div>
            <p className="mb-5 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.22em] text-[#D4AF37]"><span className="h-px w-8 bg-[#D4AF37]" aria-hidden="true" />Institutional partnership</p>
            <h2 id="bond-partnership-title" className="max-w-3xl text-4xl font-medium leading-[1.05] tracking-[-0.035em] sm:text-5xl lg:text-6xl" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Supporting the mission through a transparent commercial commitment.</h2>
            <p className="mt-6 max-w-2xl text-base leading-7 text-white/65">Orakzai Bond supports Orakzai Foundation through a defined commitment to allocate 10% of its net profits toward humanitarian and community development initiatives.</p>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-white/60">The contribution framework connects Orakzai Bond with the Foundation’s published mission across education, healthcare, emergency relief, community development and diaspora support. Reporting records will follow the relevant financial reporting cycle.</p>
          </div>
          <div className="border-l-2 border-[#D4AF37] pl-6"><p className="text-sm leading-7 text-white/65">The contribution framework uses an approved net-profit basis, reporting period and supporting documentation so that the relationship remains clear and accountable.</p><a href="https://orakzaibond.com/foundation-partnership" target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#D4AF37] underline decoration-[#D4AF37]/40 underline-offset-4 hover:text-white">View Orakzai Bond commitment <ArrowUpRight className="h-4 w-4" /></a></div>
        </div>
      </section>

      <section aria-labelledby="shamim-partnership-title" className="border-b border-white/15 bg-black px-5 py-16 text-white sm:px-10 sm:py-20 lg:px-16">
        <div className="mx-auto flex max-w-[1240px] flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-3xl"><p className="mb-4 text-[11px] font-bold uppercase tracking-[0.22em] text-[#D4AF37]">Supporting commercial initiative</p><h2 id="shamim-partnership-title" className="text-3xl font-medium leading-tight tracking-[-0.04em] text-white sm:text-5xl" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Shamim Forever: luxury with purpose.</h2><p className="mt-5 max-w-2xl text-base leading-7 text-white/65">Shamim Forever supports Orakzai Foundation through a defined commitment to allocate 40% of its net profits toward humanitarian mission and community development initiatives.</p><p className="mt-3 max-w-2xl text-sm leading-6 text-white/60">The commitment connects the House’s luxury identity with the Foundation’s published work in education, healthcare, emergency relief, women empowerment, youth development and clean water. Contribution reporting follows the relevant financial reporting cycle.</p></div>
          <a href="https://www.shamimforever.com/orakzai-foundation/" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 shrink-0 items-center justify-center gap-3 border border-[#D4AF37] px-6 py-3 text-sm font-bold text-[#D4AF37] transition-colors hover:bg-[#D4AF37] hover:text-[#00120B]">View Shamim Forever commitment <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></a>
        </div>
      </section>

      <section aria-labelledby="join-title" className="border-t border-white/15 bg-black px-5 py-16 text-white sm:px-10 sm:py-20 lg:px-16">
        <div className="mx-auto flex max-w-[1240px] flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-3xl"><p className="mb-4 text-[11px] font-bold uppercase tracking-[0.22em] text-[#D4AF37]">Join the movement</p><h2 id="join-title" className="text-4xl font-medium leading-tight tracking-[-0.04em] text-white sm:text-6xl" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Apni Matti, Apne Log.</h2><p className="mt-5 max-w-xl text-base leading-7 text-white/70">Join the Orakzai community in building a stronger, educated and prosperous future for every generation.</p></div>
          <Link href="/join" className="inline-flex min-h-12 shrink-0 items-center justify-center gap-3 bg-[#D4AF37] px-7 py-3 text-sm font-bold text-[#00120B] transition-colors hover:bg-[#f0d878] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">Get involved <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></Link>
        </div>
      </section>
    </MainLayout>
  );
}
