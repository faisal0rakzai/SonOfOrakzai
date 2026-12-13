import { Link } from 'wouter';
import { MainLayout } from '@/components/layout/main-layout';
import { motion, useInView, MotionConfig } from 'framer-motion';
import { useRef } from 'react';

const GOLD = '#D4AF37';
/* ── SVG Icons ── */
function PeopleIcon({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 48 48" className={className} style={style} fill="none">
      <circle cx="18" cy="16" r="6" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="30" cy="16" r="6" stroke="currentColor" strokeWidth="2.5" />
      <path d="M6 40c0-8 5.4-13 12-13h12c6.6 0 12 5 12 13" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}
function CapIcon({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 48 48" className={className} style={style} fill="none">
      <path d="M24 10L46 20 24 30 2 20 24 10Z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M12 25v10c0 4 5.4 7 12 7s12-3 12-7V25" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="46" y1="20" x2="46" y2="30" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}
function StethoscopeIcon({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 48 48" className={className} style={style} fill="none">
      <path d="M10 8h4a2 2 0 012 2v14a10 10 0 0020 0V16" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="36" cy="14" r="4" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="36" cy="14" r="1.5" fill="currentColor" />
      <line x1="10" y1="8" x2="10" y2="16" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}
function GlobeIcon({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 48 48" className={className} style={style} fill="none">
      <circle cx="24" cy="24" r="18" stroke="currentColor" strokeWidth="2.5" />
      <ellipse cx="24" cy="24" rx="8" ry="18" stroke="currentColor" strokeWidth="2.5" />
      <line x1="6" y1="24" x2="42" y2="24" stroke="currentColor" strokeWidth="2.5" />
    </svg>
  );
}
function HandsIcon({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 48 48" className={className} style={style} fill="none">
      <path d="M8 26l6-10a3 3 0 015 3l-4 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M40 26l-6-10a3 3 0 00-5 3l4 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M14 26h20l-2 10a4 4 0 01-4 3h-8a4 4 0 01-4-3l-2-10z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
    </svg>
  );
}
function HandshakeIcon({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 48 48" className={className} style={style} fill="none">
      <path d="M4 22l8-8 8 6 6-6 8 4-6 10-8-4-8 6-8-8z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M14 30l4 6M34 30l-4 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

/* ══════════════════════════════════════════════════
   STRATEGIC PILLARS — Sovereign Luxury 10-Card Grid
   ══════════════════════════════════════════════════ */

const pillars = [
  {
    id: 1,
    title: 'Migrant Welfare & Diaspora Protection Fund',
    desc: 'A dedicated premium community membership program for Orakzai migrants globally and domestically, providing complete healthcare coverage, repatriation services, and family security systems.',
    href: '/migrant-welfare',
    icon: (
      <img loading="lazy" decoding="async"
        src="/migrant-welfare-diaspora.jpg"
        alt="Migrant Welfare & Diaspora Protection Fund"
        className="w-full h-full object-cover rounded-full"
        style={{ borderRadius: '50%' }}
      />
    ),
  },
  {
    id: 2,
    title: 'Rights & Representation',
    desc: 'Legal advocacy and institutional representation dedicated to protecting the rights, interests, and collective voice of Orakzai communities worldwide.',
    href: '/rights-representation',
    icon: (
      <img loading="lazy" decoding="async"
        src="/rights-representation.jpg"
        alt="Rights & Representation — raised fists"
        className="w-full h-full object-cover rounded-full"
        style={{ borderRadius: '50%' }}
      />
    ),
  },
  {
    id: 3,
    title: 'Education & Global Scholarships',
    desc: 'Scholarships, mentorship, leadership development, and international educational pathways that empower the next generation of Orakzai students.',
    href: '/education-scholarships',
    icon: (
      <img loading="lazy" decoding="async"
        src="/education-scholarships.jpg"
        alt="Education & Global Scholarships"
        className="w-full h-full object-cover rounded-full"
        style={{ borderRadius: '50%' }}
      />
    ),
  },
  {
    id: 4,
    title: 'Social Welfare & Crisis Relief',
    desc: 'Humanitarian assistance, poverty alleviation, emergency response initiatives, and sustainable support systems for vulnerable families.',
    href: '/social-welfare-relief',
    icon: (
      <img loading="lazy" decoding="async"
        src="/social-welfare.jpg"
        alt="Social Welfare & Crisis Relief"
        className="w-full h-full object-cover rounded-full"
        style={{ borderRadius: '50%' }}
      />
    ),
  },
  {
    id: 5,
    title: 'Economic Innovation & Grants',
    desc: 'Interest-free business grants, entrepreneurship support, digital innovation, and local economic development designed to strengthen community prosperity.',
    href: '/economic-innovation-grants',
    icon: (
      <img loading="lazy" decoding="async"
        src="/economic-innovation.jpg"
        alt="Economic Innovation & Grants"
        className="w-full h-full object-cover rounded-full"
        style={{ borderRadius: '50%' }}
      />
    ),
  },
  {
    id: 6,
    title: 'Global Diaspora Network',
    desc: 'Connecting Orakzai professionals, families, entrepreneurs, and organizations across Pakistan, the Gulf, Europe, North America, and beyond.',
    href: '/global-diaspora-network',
    icon: (
      <img loading="lazy" decoding="async"
        src="/global-diaspora.jpg"
        alt="Global Diaspora Network"
        className="w-full h-full object-cover rounded-full"
        style={{ borderRadius: '50%' }}
      />
    ),
  },
  {
    id: 7,
    title: 'Healthcare Infrastructure & Access',
    desc: 'Supporting modern healthcare initiatives through mobile clinics, clean water projects, preventive care, and improved medical accessibility in underserved regions.',
    href: '/healthcare-infrastructure',
    icon: (
      <img loading="lazy" decoding="async"
        src="/healthcare-infrastructure.jpg"
        alt="Healthcare Infrastructure & Access"
        className="w-full h-full object-cover rounded-full"
        style={{ borderRadius: '50%' }}
      />
    ),
  },
  {
    id: 8,
    title: 'Women Empowerment & Skilled Artisans Support',
    desc: 'Launching dedicated vocational training centers, healthcare programs, and marketplace infrastructure to empower women and support local small-scale artisans.',
    href: '/women-empowerment-artisans',
    icon: (
      <img loading="lazy" decoding="async"
        src="/women-empowerment.jpg"
        alt="Women Empowerment & Skilled Artisans Support"
        className="w-full h-full object-cover rounded-full"
        style={{ borderRadius: '50%' }}
      />
    ),
  },
  {
    id: 9,
    title: 'Youth Development & Sports Infrastructure',
    desc: 'Establishing local sports academies, youth mentorship programs, and constructive recreational facilities to engage the younger generation and promote healthy community development.',
    href: '/youth-sports-development',
    icon: (
      <img loading="lazy" decoding="async"
        src="/youth-sports.jpg"
        alt="Youth Development & Sports Infrastructure"
        className="w-full h-full object-cover rounded-full"
        style={{ borderRadius: '50%' }}
      />
    ),
  },
  {
    id: 10,
    title: 'Clean Water & Sanitation (WASH)',
    desc: 'Installing solar-powered water filtration plants and modern tube wells in remote areas to ensure access to safe, clean drinking water and hygienic sanitation systems.',
    href: '/clean-water-sanitation',
    icon: (
      <img loading="lazy" decoding="async"
        src="/clean-water-sanitation.jpg"
        alt="Clean Water & Sanitation"
        className="w-full h-full object-cover rounded-full"
        style={{ borderRadius: '50%' }}
      />
    ),
  },
];

function PillarCard({ pillar, index }: { pillar: typeof pillars[0]; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const href = (pillar as any).href ?? '/services';

  return (
    <Link href={href} className="block h-full">
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.75, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="group relative h-full cursor-pointer"
    >
      {/* Glow layer — sits behind the card */}
      <div
        className="absolute -inset-px rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 80% 60% at 50% 0%, rgba(212,175,55,0.18) 0%, transparent 70%)`,
          filter: 'blur(1px)',
        }}
      />

      {/* Card body */}
      <div
        className="relative h-full rounded-3xl p-8 flex flex-col gap-6 transition-all duration-500 ease-out
          group-hover:-translate-y-2 group-hover:scale-[1.025]"
        style={{
          background: 'rgba(0,18,11,0.65)',
          backdropFilter: 'blur(18px)',
          WebkitBackdropFilter: 'blur(18px)',
          border: '1px solid rgba(212,175,55,0.18)',
          boxShadow: '0 4px 32px rgba(0,0,0,0.38), 0 1px 0 rgba(212,175,55,0.06) inset',
          willChange: 'transform',
        }}
      >
        {/* Hover: border brightens */}
        <div
          className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{ border: '1px solid rgba(212,175,55,0.48)', borderRadius: 'inherit' }}
        />

        {/* Hover: gold shadow */}
        <div
          className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{ boxShadow: '0 0 40px rgba(212,175,55,0.15), 0 20px 60px rgba(0,0,0,0.30)' }}
        />

        {/* Icon badge */}
        <div className="flex-shrink-0">
          <div
            className="w-[70px] h-[70px] rounded-full flex items-center justify-center transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3"
            style={{
              background: 'rgba(0,12,7,0.80)',
              border: '1px solid rgba(212,175,55,0.30)',
              boxShadow: '0 0 24px rgba(212,175,55,0.08)',
            }}
          >
            {pillar.icon}
          </div>
        </div>

        {/* Text */}
        <div className="flex flex-col gap-3 flex-1">
          {/* Pillar number */}
          <span
            className="text-[10px] font-bold tracking-[0.35em] uppercase"
            style={{ color: 'rgba(212,175,55,0.55)' }}
          >
            {String(index + 1).padStart(2, '0')}
          </span>

          {/* Title */}
          <h3
            className="text-xl font-bold leading-snug transition-colors duration-500 group-hover:text-[#F3E5AB]"
            style={{
              fontFamily: "'Playfair Display', 'Cormorant Garamond', Georgia, serif",
              color: 'rgba(255,255,255,0.95)',
              letterSpacing: '-0.01em',
            }}
          >
            {pillar.title}
          </h3>

          {/* Divider */}
          <div
            className="h-[1px] w-10 transition-all duration-500 group-hover:w-16"
            style={{ background: `linear-gradient(90deg, #D4AF37, transparent)` }}
          />

          {/* Description */}
          <p
            className="text-sm leading-relaxed flex-1"
            style={{
              color: 'rgba(255,255,255,0.55)',
              fontFamily: 'Inter, system-ui, sans-serif',
              letterSpacing: '0.01em',
            }}
          >
            {pillar.desc}
          </p>

        </div>

        {/* Bottom accent */}
        <div
          className="h-[1px] w-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{ background: 'linear-gradient(90deg, rgba(212,175,55,0.4), transparent)' }}
        />
      </div>
    </motion.div>
    </Link>
  );
}

function StrategicPillars() {
  return (
    <section
      className="relative py-28 overflow-hidden"
      style={{ background: '#00120B' }}
    >
      {/* ── Background layer: radial ambient glows ── */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div
          className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(212,175,55,0.05) 0%, transparent 70%)', filter: 'blur(40px)' }}
        />
        <div
          className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(6,78,59,0.12) 0%, transparent 70%)', filter: 'blur(60px)' }}
        />
        {/* Fine grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: 'linear-gradient(rgba(212,175,55,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.8) 1px, transparent 1px)',
            backgroundSize: '72px 72px',
          }}
        />
        {/* Top separator line */}
        <div
          className="absolute top-0 left-0 right-0 h-[1px]"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(212,175,55,0.35), transparent)' }}
        />
        {/* Bottom separator line */}
        <div
          className="absolute bottom-0 left-0 right-0 h-[1px]"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(212,175,55,0.20), transparent)' }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        {/* ── Section header ── */}
        <FadeIn direction="up" className="text-center mb-20">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-4 mb-6">
            <div className="h-[1px] w-12" style={{ background: `linear-gradient(90deg, transparent, #D4AF37)` }} />
            <span
              className="text-[10px] font-black tracking-[0.45em] uppercase"
              style={{ color: '#D4AF37', letterSpacing: '0.42em' }}
            >
              Our Strategic Pillars
            </span>
            <div className="h-[1px] w-12" style={{ background: `linear-gradient(90deg, #D4AF37, transparent)` }} />
          </div>

          {/* Main heading */}
          <h2
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight tracking-tight"
            style={{ fontFamily: "'Playfair Display', 'Cormorant Garamond', Georgia, serif" }}
          >
            Building a Stronger
            <br />
            <span
              style={{
                background: 'linear-gradient(135deg, #b8860b 0%, #D4AF37 40%, #F3E5AB 70%, #D4AF37 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Global Orakzai Community
            </span>
          </h2>

          {/* Gold rule */}
          <div
            className="h-[1px] w-28 mx-auto mb-7"
            style={{ background: 'linear-gradient(90deg, transparent, #D4AF37, transparent)' }}
          />

          {/* Intro paragraph */}
          <p
            className="text-base leading-relaxed max-w-2xl mx-auto"
            style={{
              color: 'rgba(255,255,255,0.55)',
              fontFamily: 'Inter, system-ui, sans-serif',
              letterSpacing: '0.015em',
            }}
          >
            Orakzai.org operates through ten strategic pillars — each one a dedicated institution
            in itself — spanning migrant welfare protection, rights advocacy, global education, 
            humanitarian relief, economic innovation, diaspora connectivity, frontline healthcare 
            access, women's empowerment, youth & sports development, and clean water access.
          </p>
        </FadeIn>

        {/* ── 10-card grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pillars.map((pillar, i) => (
            <PillarCard key={pillar.id} pillar={pillar} index={i} />
          ))}
        </div>

        {/* ── Bottom CTA strip ── */}
        <FadeIn direction="up" delay={0.3}>
          <div
            className="mt-20 flex flex-col sm:flex-row items-center justify-between gap-6 px-8 py-7 rounded-2xl"
            style={{
              background: 'rgba(0,18,11,0.70)',
              border: '1px solid rgba(212,175,55,0.15)',
              backdropFilter: 'blur(12px)',
            }}
          >
            <div>
              <p
                className="text-lg font-bold text-white mb-1"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Committed to every pillar. Accountable to every member.
              </p>
              <p className="text-sm" style={{ color: 'rgba(255,255,255,0.45)', fontFamily: 'Inter, sans-serif' }}>
                Read our full institutional charter and annual impact report.
              </p>
            </div>
            <Link
              href="/about"
              className="flex-shrink-0 inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full font-bold text-sm tracking-wider uppercase transition-all duration-300 hover:-translate-y-0.5"
              style={{
                background: 'linear-gradient(135deg, #b8860b 0%, #D4AF37 50%, #F3E5AB 100%)',
                color: '#00120B',
                boxShadow: '0 4px 20px rgba(212,175,55,0.30)',
                fontFamily: 'Inter, sans-serif',
                letterSpacing: '0.08em',
              }}
            >
              Our Full Charter
              <svg viewBox="0 0 16 16" fill="none" className="w-3.5 h-3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

/* ── Gold decorative corner for leadership cards ── */
function GoldCorner({ position }: { position: 'tl' | 'tr' | 'bl' | 'br' }) {
  const transforms: Record<string, string> = {
    tl: 'rotate(0)',
    tr: 'rotate(90deg)',
    br: 'rotate(180deg)',
    bl: 'rotate(270deg)',
  };
  const positions: Record<string, string> = {
    tl: 'top-0 left-0',
    tr: 'top-0 right-0',
    bl: 'bottom-0 left-0',
    br: 'bottom-0 right-0',
  };
  return (
    <div className={`absolute ${positions[position]} w-10 h-10`} style={{ transform: transforms[position] }}>
      <svg viewBox="0 0 40 40" fill="none" className="w-full h-full">
        <path d="M2 38 L2 2 L38 2" stroke={GOLD} strokeWidth="2" opacity="0.7" />
        <path d="M2 22 L2 2 L22 2" stroke={GOLD} strokeWidth="1" opacity="0.4" />
        <circle cx="2" cy="2" r="3" fill={GOLD} opacity="0.6" />
        <path d="M8 2 L8 8 M2 8 L8 8" stroke={GOLD} strokeWidth="1" opacity="0.35" />
      </svg>
    </div>
  );
}

/* ── Section wrapper with cinematic entrance ── */
function FadeIn({
  children,
  className,
  style,
  delay = 0,
  direction = 'up',
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  delay?: number;
  direction?: 'up' | 'left' | 'right' | 'scale';
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-70px' });

  return (
    <motion.div
      ref={ref}
      initial={{
        opacity: 0,
        y: direction === 'up' ? 45 : 0,
        x: direction === 'left' ? -55 : direction === 'right' ? 55 : 0,
        scale: direction === 'scale' ? 0.93 : 1,
      }}
      animate={inView ? { opacity: 1, y: 0, x: 0, scale: 1 } : {}}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
}

function Ticker() {
  const areas = ['Education', 'Humanitarian Support', 'Community Development', 'Global Connection'];
  return (
    <section aria-label="Our areas of focus" className="border-y border-[#d4af37]/25 bg-[#f5f2e8] text-[#00291d]">
      <div className="mx-auto grid max-w-[1400px] grid-cols-2 gap-y-3 px-5 py-5 text-center sm:grid-cols-4 sm:gap-4 sm:px-8 sm:py-6">
        {areas.map((item, index) => (
          <div key={item} className="flex items-center justify-center gap-3">
            {index > 0 && <span aria-hidden="true" className="hidden h-5 w-px bg-[#00291d]/20 sm:block" />}
            <span className="text-[10px] font-semibold uppercase tracking-[0.12em] sm:text-xs sm:tracking-[0.14em]">{item}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
    <MainLayout>
      {/* Institutional homepage hero */}
      <section aria-labelledby="home-hero-title" className="overflow-hidden bg-[#001C13] text-[#F5F2E8]">
        <div className="mx-auto grid min-h-[min(760px,calc(100svh-72px))] max-w-[1440px] grid-cols-1 lg:grid-cols-[1.02fr_0.98fr]">
          <div className="flex flex-col justify-center px-6 pb-9 pt-12 sm:px-10 sm:py-14 lg:px-14 lg:py-16 xl:px-20">
            <p className="mb-5 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D4AF37] sm:text-xs sm:tracking-[0.24em]">
              <span aria-hidden="true" className="h-px w-8 bg-[#D4AF37]" />
              Orakzai Foundation
            </p>
            <h1 id="home-hero-title" className="max-w-[720px] text-[clamp(2.55rem,6vw,5.25rem)] font-normal leading-[1.04] tracking-[-0.045em] text-[#F5F2E8]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
              Building a Stronger Future, Together.
            </h1>
            <p className="mt-6 max-w-[560px] text-[15px] leading-7 text-[#F5F2E8]/75 sm:mt-7 sm:text-lg sm:leading-8">
              Connecting communities through education, humanitarian assistance, opportunity and collective progress.
            </p>
            <div className="mt-8 flex w-full flex-col gap-3 sm:mt-9 sm:w-auto sm:flex-row sm:gap-4">
              <Link href="/mission-vision" className="inline-flex min-h-[50px] w-full items-center justify-center bg-[#D4AF37] px-7 py-3 text-sm font-semibold text-[#001C13] transition-colors hover:bg-[#e2c55e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F2E8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#001C13] sm:w-auto">
                Explore Our Mission
              </Link>
              <Link href="/join" className="inline-flex min-h-[50px] w-full items-center justify-center border border-[#F5F2E8]/55 px-7 py-3 text-sm font-semibold text-[#F5F2E8] transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] focus-visible:ring-offset-2 focus-visible:ring-offset-[#001C13] sm:w-auto">
                Get Involved
              </Link>
            </div>
            <p className="mt-6 text-[10px] uppercase tracking-[0.14em] text-[#F5F2E8]/65">A community-led vision for long-term development</p>
          </div>
          <figure className="relative min-h-[270px] overflow-hidden border-t border-[#D4AF37]/20 lg:min-h-0 lg:border-l lg:border-t-0">
            <img
              src="/hero-community-editorial.jpg"
              alt="Illustrative photograph of a small group learning together"
              className="absolute inset-0 h-full w-full object-cover object-center"
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-[#001C13]/25 via-transparent to-[#001C13]/10 lg:from-[#001C13]/35 lg:via-transparent lg:to-transparent" />
            <figcaption className="absolute bottom-4 right-4 bg-[#001C13]/80 px-3 py-2 text-[9px] uppercase tracking-[0.12em] text-[#F5F2E8]/85 sm:bottom-6 sm:right-6 sm:text-[10px]">
              Illustrative photography · Pexels
            </figcaption>
          </figure>
        </div>
      </section>

      <Ticker />

      {/* ═══════════════════════════════════════════════
          STRATEGIC PILLARS — 6-CARD SOVEREIGN GRID
      ═══════════════════════════════════════════════ */}
      <StrategicPillars />




      {/* ═══════════════════════════════
          MISSION STATEMENT STRIP
      ═══════════════════════════════ */}
      <section aria-labelledby="mission-title" className="relative py-12 md:py-16" style={{ background: '#011a10' }}>
        <div className="absolute top-0 left-0 right-0 h-[1px]" style={{ background: `linear-gradient(90deg, transparent, ${GOLD}40, transparent)` }} />
        <div className="mx-auto max-w-[1400px] px-5 sm:px-6 md:px-14">
          <FadeIn direction="scale">
            <div className="flex flex-col items-start justify-between gap-7 rounded-3xl px-6 py-7 md:flex-row md:items-center md:px-9 md:py-8" style={{ background: 'rgba(0,18,11,0.72)', border: '1px solid rgba(212,175,55,0.16)', boxShadow: '0 12px 40px rgba(0,0,0,0.22)' }}>
              <div className="flex items-center gap-4 md:gap-6">
                <div className="w-14 h-14 rounded-full overflow-hidden flex-shrink-0" style={{ border: `2px solid ${GOLD}`, boxShadow: `0 0 16px rgba(212,175,55,0.3)` }}>
                  <img src="/orakzai-org-logo.png" alt="Orakzai Foundation Logo" className="w-full h-full object-cover" />
                </div>
                <div>
                  <p id="mission-title" className="mb-1 text-xs font-bold uppercase tracking-[0.3em]" style={{ color: GOLD }}>Our Mission</p>
                  <p className="text-base font-semibold leading-relaxed text-white md:text-lg" style={{ fontFamily: "'Playfair Display', serif" }}>
                    To uplift every Orakzai family — through dignity, education, and unity.
                  </p>
                </div>
              </div>
              <Link
                href="/about"
                className="inline-flex min-h-11 w-full items-center justify-center rounded-full px-7 py-3 text-sm font-bold uppercase tracking-wider transition-all hover:-translate-y-0.5 md:w-auto"
                style={{ border: `1.5px solid rgba(212,175,55,0.45)`, color: GOLD, background: 'rgba(212,175,55,0.05)' }}
              >
                Learn More
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ═══════════════════════════════
          CTA BANNER
      ═══════════════════════════════ */}
      {/* ═══════════════════════════════
          CTA BANNER — bottom membership section
      ═══════════════════════════════ */}
      <section
        aria-labelledby="join-movement-title"
        className="relative overflow-hidden py-12 sm:py-16 md:py-24"
        style={{ background: 'linear-gradient(180deg, #011a10 0%, #00110a 100%)' }}
      >
        <div className="pointer-events-none absolute inset-0 opacity-30" style={{ backgroundImage: 'linear-gradient(115deg, transparent 0%, rgba(212,175,55,0.035) 48%, transparent 49%), linear-gradient(65deg, transparent 0%, rgba(212,175,55,0.025) 48%, transparent 49%)', backgroundSize: '180px 180px' }} />
        <div className="absolute inset-x-0 top-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${GOLD}70, transparent)` }} />

        <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
          <FadeIn direction="up">
            <div
              className="relative overflow-hidden rounded-[1.75rem] border px-6 py-9 sm:px-10 sm:py-11 md:px-14 md:py-14"
              style={{
                background: 'linear-gradient(118deg, rgba(7,45,30,0.88), rgba(2,25,16,0.96))',
                borderColor: 'rgba(212,175,55,0.22)',
                boxShadow: '0 24px 70px rgba(0,0,0,0.28), inset 0 1px 0 rgba(255,255,255,0.035)',
              }}
            >
              {/* Subtle heritage-inspired corner geometry */}
              <div className="pointer-events-none absolute right-6 top-6 h-16 w-16 border-r border-t opacity-60 sm:right-10 sm:top-10 sm:h-24 sm:w-24" style={{ borderColor: `${GOLD}55` }} />
              <div className="pointer-events-none absolute bottom-6 left-6 h-10 w-10 border-b border-l opacity-45 sm:bottom-10 sm:left-10" style={{ borderColor: `${GOLD}55` }} />
              <div className="pointer-events-none absolute right-14 top-14 h-2 w-2 rotate-45 sm:right-20 sm:top-20" style={{ background: GOLD, opacity: 0.65 }} />

              <div className="grid items-center gap-9 md:grid-cols-[0.9fr_1.1fr] md:gap-14 lg:gap-20">
                <div className="relative">
                  <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.32em] sm:text-xs" style={{ color: GOLD }}>Join the Movement</p>
                  <h2 id="join-movement-title" className="max-w-xl text-[2.7rem] font-semibold leading-[0.98] text-white sm:text-5xl md:text-[4.25rem]" style={{ fontFamily: "'Playfair Display', serif" }}>
                    <span className="block">Apni Matti,</span>
                    <span className="mt-1 block" style={{ color: '#e2c96f' }}>Apne Log</span>
                  </h2>
                  <p className="mt-4 text-base text-white/40 sm:text-lg" style={{ fontFamily: "'Cormorant Garamond', serif" }}>— Orakzai Foundation</p>
                </div>

                <div className="relative max-w-xl md:pt-3">
                  <div className="mb-6 h-px w-20" style={{ background: `linear-gradient(90deg, ${GOLD}, transparent)` }} />
                  <p className="max-w-lg text-base leading-relaxed text-white/62 sm:text-lg" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                    Join the Orakzai community in building a stronger, educated and prosperous future for every generation.
                  </p>
                  <div className="mt-7 flex flex-col items-start gap-3 sm:mt-8 sm:flex-row sm:items-center sm:gap-5">
                    <Link
                      href="/join"
                      className="inline-flex min-h-12 w-full items-center justify-center rounded-full px-8 py-3 text-base font-semibold transition-all hover:-translate-y-0.5 hover:shadow-xl active:scale-[0.98] sm:w-auto"
                      style={{
                        background: `linear-gradient(135deg, #b8860b, ${GOLD})`,
                        color: '#011a10',
                        boxShadow: '0 8px 24px rgba(212,175,55,0.22)',
                        fontFamily: "'Playfair Display', serif",
                        letterSpacing: '0.025em',
                      }}
                    >
                      Become a Member Today
                    </Link>
                    <span className="text-[9px] uppercase tracking-[0.2em] text-white/35 sm:text-[10px]">Free — Takes less than 2 minutes</span>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

    </MainLayout>
    </MotionConfig>
  );
}
