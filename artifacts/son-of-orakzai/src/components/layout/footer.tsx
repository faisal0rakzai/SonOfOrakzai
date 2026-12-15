import { Link } from "wouter";
import { ArrowUpRight, Mail, Phone } from "lucide-react";

function FacebookIcon() { return <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" /></svg>; }
function TwitterIcon() { return <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" /></svg>; }
function InstagramIcon() { return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4"><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>; }
function LinkedInIcon() { return <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" /><circle cx="4" cy="4" r="2" /></svg>; }
function YouTubeIcon() { return <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4"><path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 00-1.95 1.96A29 29 0 001 12a29 29 0 00.46 5.58A2.78 2.78 0 003.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.4a2.78 2.78 0 001.95-1.95A29 29 0 0023 12a29 29 0 00-.46-5.58z" /><polygon points="9.75,15.02 15.5,12 9.75,8.98 9.75,15.02" fill="#000" /></svg>; }

const socialLinks = [
  { Icon: FacebookIcon, href: "https://facebook.com/orakzaiorg", label: "Facebook" },
  { Icon: TwitterIcon, href: "https://twitter.com/orakzaiorg", label: "Twitter" },
  { Icon: InstagramIcon, href: "https://instagram.com/orakzaiorg", label: "Instagram" },
  { Icon: LinkedInIcon, href: "https://linkedin.com/company/orakzai", label: "LinkedIn" },
  { Icon: YouTubeIcon, href: "https://youtube.com/@orakzaiorg", label: "YouTube" },
];

const footerColumns = [
  { title: "About us", links: [{ href: "/about", label: "About Foundation" }, { href: "/mission-vision", label: "Mission & Vision" }, { href: "/team", label: "Leadership" }, { href: "/contact", label: "Contact Us" }] },
  { title: "Our work", links: [{ href: "/services", label: "Programs & Services" }, { href: "/impact", label: "Our Impact" }, { href: "/field-operations", label: "Field Operations" }, { href: "/global-diaspora-network", label: "Global Diaspora" }] },
  { title: "Connect", links: [{ href: "/join", label: "Join the Community" }, { href: "/latest-news", label: "Latest News" }, { href: "/press-room", label: "Press Room" }, { href: "/events", label: "Events" }] },
  { title: "Trust & support", links: [{ href: "/impact-reports", label: "Impact Reports" }, { href: "/financial-transparency", label: "Financial Transparency" }, { href: "/donate", label: "Donation Information" }, { href: "/site-map", label: "Site Map" }] },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-black text-white">
      <div className="mx-auto max-w-[1240px] px-5 pb-8 pt-20 sm:px-10 sm:pt-28 lg:px-16">
        <div className="max-w-3xl">
          <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.25em] text-white/45">Orakzai Foundation</p>
          <h2 className="text-4xl font-medium leading-[1.02] tracking-[-0.045em] text-white sm:text-6xl" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>Build a stronger future, together.</h2>
          <p className="mt-6 max-w-xl text-base leading-7 text-white/55">Explore the work, people and ideas shaping a more connected Orakzai community.</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/services" className="group flex min-h-14 flex-1 items-center justify-between rounded-full border border-white/20 px-6 text-sm text-white transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37] sm:max-w-[300px]">Explore our work <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></Link>
            <Link href="/contact" className="group flex min-h-14 flex-1 items-center justify-between rounded-full border border-white/20 px-6 text-sm text-white transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37] sm:max-w-[300px]">Start a conversation <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></Link>
          </div>
        </div>

        <div className="mt-24 grid gap-10 border-b border-white/10 pb-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <p className="mb-4 text-xs text-white/50">Stay connected with Orakzai Foundation</p>
            <a href="mailto:info@orakzai.org" className="flex min-h-14 max-w-xl items-center justify-between rounded-full border border-white/15 px-6 text-sm text-white/45 transition-colors hover:border-[#D4AF37] hover:text-white"><span>info@orakzai.org</span><Mail className="h-4 w-4" /></a>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            {socialLinks.map(({ Icon, href, label }) => <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 text-white/75 transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37]"><Icon /></a>)}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-x-8 gap-y-12 border-b border-white/10 py-14 sm:grid-cols-4 lg:gap-12">
          {footerColumns.map((column) => <div key={column.title}><h3 className="mb-6 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/45">{column.title}</h3><ul className="space-y-4">{column.links.map((link) => <li key={link.href}><Link href={link.href} className="text-sm text-white/55 transition-colors hover:text-white">{link.label}</Link></li>)}</ul></div>)}
        </div>

        <div className="pt-16">
          <Link href="/" aria-label="Orakzai Foundation home" className="group relative block w-full overflow-hidden">
            <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 block whitespace-nowrap text-[clamp(5.5rem,22vw,16rem)] font-bold leading-[0.76] tracking-[-0.085em] text-white/60 blur-[9px] transition-transform duration-500 group-hover:translate-x-1" style={{ fontFamily: "Inter, Arial, sans-serif", WebkitMaskImage: "linear-gradient(to bottom, #000 0%, #000 58%, transparent 100%)", maskImage: "linear-gradient(to bottom, #000 0%, #000 58%, transparent 100%)" }}>Orakzai</span>
            <span className="relative block whitespace-nowrap text-[clamp(5.5rem,22vw,16rem)] font-bold leading-[0.76] tracking-[-0.085em] text-white transition-transform duration-500 group-hover:translate-x-1" style={{ fontFamily: "Inter, Arial, sans-serif", WebkitMaskImage: "linear-gradient(to bottom, #000 0%, #000 58%, transparent 100%)", maskImage: "linear-gradient(to bottom, #000 0%, #000 58%, transparent 100%)" }}>Orakzai</span>
          </Link>
          <p className="mt-8 max-w-2xl font-mono text-xs leading-7 text-white/45">Orakzai Foundation connects communities through education, humanitarian assistance, opportunity and collective progress. Information on this website is provided for general informational purposes.</p>
          <div className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-6 text-[10px] uppercase tracking-[0.14em] text-white/35 sm:flex-row sm:items-center sm:justify-between"><span>© {new Date().getFullYear()} Orakzai Foundation. All rights reserved.</span><span className="flex items-center gap-5"><a href="tel:+923360854603" className="inline-flex items-center gap-2 hover:text-white"><Phone className="h-3 w-3" /> +92 336 0854603</a><Link href="/site-map" className="hover:text-white">Site map</Link></span></div>
        </div>
      </div>
    </footer>
  );
}
