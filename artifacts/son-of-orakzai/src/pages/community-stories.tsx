import { FormEvent, useEffect, useMemo, useState } from "react";
import { MainLayout } from "@/components/layout/main-layout";
import { supabase } from "@/lib/supabase";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Menu,
  Quote,
  Send,
  Sparkles,
  X,
} from "lucide-react";

const GREEN = "#76B900";
const DEEP_GREEN = "#001B0D";
const CHARCOAL = "#080B09";
const IVORY = "#F4F5EF";
const CANONICAL = "https://www.orakzai.org/community-stories";

const stories = [
  {
    name: "Aftab Khan",
    location: "Orakzai District, KPK",
    role: "Scholarship Beneficiary",
    category: "Education & Scholarships",
    story: "Thanks to the Orakzai Foundation education programme, I completed my engineering degree and now support my entire family. The scholarship changed not just my life, but my village's future.",
    detail: "Aftab's story reflects the long-term value of education support: a scholarship helped him complete his engineering degree and contribute to his family and community.",
    image: "/education-scholarships.jpg",
    imageAlt: "Students gathered in a learning environment",
  },
  {
    name: "Rukhsana Bibi",
    location: "Hangu, KPK",
    role: "Women's Vocational Training Graduate",
    category: "Women's Empowerment",
    story: "I never thought I would run my own tailoring business. The training centre gave me skills, confidence, and a way to earn an income while staying close to my children.",
    detail: "Rukhsana describes how vocational training helped her build practical skills, confidence, and an income-generating path close to home.",
    image: "/women-empowerment.jpg",
    imageAlt: "Women participating in a skills and empowerment programme",
  },
  {
    name: "Dr. Imran Orakzai",
    location: "UAE Diaspora",
    role: "Diaspora Volunteer & Donor",
    category: "Diaspora Engagement",
    story: "Living abroad, I felt disconnected from my roots. Orakzai Foundation gave me a real way to contribute — I helped fund a water project in my ancestral village and visited to see it completed.",
    detail: "Dr. Imran's experience shows how diaspora members can stay connected to their communities through practical local support.",
    image: "/global-diaspora.jpg",
    imageAlt: "Community members connecting across distance and place",
  },
  {
    name: "Hussain Ali",
    location: "Peshawar, KPK",
    role: "Flood Relief Recipient",
    category: "Humanitarian Relief",
    story: "When the floods destroyed our home, Orakzai Foundation arrived within days. They provided food, shelter materials, and later helped us rebuild. We are forever grateful.",
    detail: "Hussain's testimony follows a relief journey from immediate support after flooding to help with rebuilding.",
    image: "/social-welfare.jpg",
    imageAlt: "A community setting connected to social welfare support",
  },
  {
    name: "Zainab Afridi",
    location: "Central Orakzai",
    role: "Health Outreach Patient",
    category: "Community Development",
    story: "The mobile clinic came to our village when my son was critically ill. Without it, we had no way to reach a hospital. The doctors treated him and saved his life.",
    detail: "Zainab's account highlights the importance of bringing basic health outreach closer to villages that face barriers to hospital access.",
    image: "/healthcare-infrastructure.jpg",
    imageAlt: "Healthcare infrastructure supporting community access",
  },
] as const;

const categories = ["All stories", ...Array.from(new Set(stories.map((story) => story.category)))];

function setMeta(selector: string, attribute: "name" | "property", value: string) {
  let element = document.querySelector<HTMLMetaElement>(`meta[${attribute}="${selector}"]`);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, selector);
    document.head.appendChild(element);
  }
  element.content = value;
}

export default function CommunityStories() {
  const [activeCategory, setActiveCategory] = useState("All stories");
  const [openStory, setOpenStory] = useState<string | null>(null);
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const title = "Orakzai Foundation Community Stories | Real People, Real Impact";
    const description = "Discover Orakzai Foundation community success stories covering education, humanitarian support, women's empowerment and diaspora contributions.";
    document.title = title;
    setMeta("description", "name", description);
    setMeta("robots", "name", "index, follow");
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = CANONICAL;
    setMeta("og:type", "property", "website");
    setMeta("og:url", "property", CANONICAL);
    setMeta("og:title", "property", title);
    setMeta("og:description", "property", description);
    setMeta("og:site_name", "property", "Orakzai Foundation");
    setMeta("twitter:card", "name", "summary");
    setMeta("twitter:url", "name", CANONICAL);
    setMeta("twitter:title", "name", title);
    setMeta("twitter:description", "name", description);

    const schema = document.createElement("script");
    schema.type = "application/ld+json";
    schema.id = "community-stories-jsonld";
    schema.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: title,
      description,
      url: CANONICAL,
      isPartOf: { "@type": "WebSite", name: "Orakzai Foundation", url: "https://www.orakzai.org" },
      breadcrumb: { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://www.orakzai.org/" }, { "@type": "ListItem", position: 2, name: "Community Stories", item: CANONICAL }] },
    });
    document.getElementById("community-stories-jsonld")?.remove();
    document.head.appendChild(schema);
    return () => document.getElementById("community-stories-jsonld")?.remove();
  }, []);

  const filteredStories = useMemo(
    () => activeCategory === "All stories" ? stories : stories.filter((story) => story.category === activeCategory),
    [activeCategory],
  );
  const featuredStory = stories[featuredIndex];

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError("");
    setIsSubmitting(true);
    const form = new FormData(event.currentTarget);
    const { error } = await supabase.from("story_submissions").insert({
      name: String(form.get("name") ?? "").trim(),
      email: String(form.get("email") ?? "").trim() || null,
      story: String(form.get("story") ?? "").trim(),
      consent: form.get("consent") === "on",
      status: "pending",
    });
    setIsSubmitting(false);
    if (error) {
      setSubmitError("Your story could not be sent right now. Please try again shortly.");
      return;
    }
    setSubmitted(true);
  };

  const openNextStory = () => setFeaturedIndex((index) => (index + 1) % stories.length);
  const openPreviousStory = () => setFeaturedIndex((index) => (index - 1 + stories.length) % stories.length);

  return (
    <MainLayout>
      <main className="overflow-hidden" style={{ background: CHARCOAL, color: IVORY }}>
        <section className="relative isolate min-h-[650px] overflow-hidden border-b border-white/10" aria-labelledby="stories-title">
          <img src="/hero-community.jpg" alt="A community gathering in Orakzai" className="absolute inset-0 -z-20 h-full w-full object-cover object-center" />
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(0,27,13,.96)_0%,rgba(0,27,13,.76)_42%,rgba(0,27,13,.2)_100%)]" />
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgba(8,11,9,1)_0%,transparent_35%,rgba(0,27,13,.35)_100%)]" />
          <div className="mx-auto flex min-h-[650px] max-w-7xl flex-col justify-between px-6 pb-12 pt-8 lg:px-10">
            <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[.22em] text-white/60">
              <span className="flex items-center gap-2"><Sparkles className="h-3.5 w-3.5" style={{ color: GREEN }} /> Community journal</span>
              <span className="hidden sm:block">Orakzai Foundation · Real people · Real impact</span>
            </div>
            <div className="max-w-3xl pb-8 pt-24">
              <p className="mb-6 text-xs font-bold uppercase tracking-[.3em]" style={{ color: GREEN }}>Community &amp; success stories</p>
              <h1 id="stories-title" className="max-w-3xl text-5xl font-medium leading-[.96] tracking-[-.04em] md:text-7xl lg:text-8xl" style={{ fontFamily: "'Playfair Display', serif" }}>The people behind the progress.</h1>
              <p className="mt-8 max-w-xl text-base leading-8 text-white/70 md:text-lg">Real voices, real transformation. Discover the people and communities whose lives have been touched by education, humanitarian support, economic empowerment, and global solidarity.</p>
              <a href="#featured-story" className="mt-10 inline-flex items-center gap-3 text-sm font-semibold text-white transition-colors hover:text-[#76B900]">Explore the stories <ArrowDownRight className="h-4 w-4" style={{ color: GREEN }} /></a>
            </div>
          </div>
        </section>

        <section id="featured-story" className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28" aria-labelledby="featured-heading">
          <div className="mb-10 flex items-end justify-between gap-6">
            <div><p className="mb-3 text-xs font-bold uppercase tracking-[.28em]" style={{ color: GREEN }}>A closer look</p><h2 id="featured-heading" className="text-4xl font-medium tracking-[-.03em] md:text-6xl" style={{ fontFamily: "'Playfair Display', serif" }}>Featured story</h2></div>
            <div className="hidden items-center gap-2 text-xs uppercase tracking-[.18em] text-white/40 sm:flex"><span>0{featuredIndex + 1}</span><span className="h-px w-12 bg-white/20" /><span>0{stories.length}</span></div>
          </div>
          <AnimatePresence mode="wait">
            <motion.article key={featuredStory.name} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: .35 }} className="grid overflow-hidden border border-white/10 bg-[#101613] md:grid-cols-[1.07fr_.93fr]">
              <div className="relative min-h-[360px] overflow-hidden md:min-h-[520px]"><img src={featuredStory.image} alt={featuredStory.imageAlt} className="h-full w-full object-cover transition duration-700 hover:scale-105" /><div className="absolute inset-0 bg-gradient-to-t from-[#001B0D]/65 via-transparent to-transparent" /><span className="absolute bottom-6 left-6 text-[10px] font-semibold uppercase tracking-[.2em] text-white/65">Programme context · {featuredStory.category}</span></div>
              <div className="flex flex-col justify-between p-8 md:p-14"><div><Quote className="mb-10 h-10 w-10" style={{ color: GREEN }} strokeWidth={1.4} /><p className="text-2xl italic leading-[1.35] text-white/90 md:text-3xl">“{featuredStory.story}”</p></div><div className="mt-12 border-t border-white/10 pt-6"><p className="text-lg font-semibold">{featuredStory.name}</p><p className="mt-1 text-sm" style={{ color: GREEN }}>{featuredStory.role}</p><p className="mt-3 flex items-center gap-2 text-sm text-white/45"><MapPin className="h-4 w-4" /> {featuredStory.location}</p><div className="mt-8 flex flex-wrap items-center justify-between gap-4"><button type="button" onClick={() => setOpenStory(featuredStory.name)} className="group inline-flex items-center gap-2 text-sm font-semibold text-white transition hover:text-[#76B900]">Read full story <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" style={{ color: GREEN }} /></button><div className="flex gap-2"><button type="button" onClick={openPreviousStory} aria-label="Previous featured story" className="rounded-full border border-white/15 p-3 transition hover:border-[#76B900] hover:text-[#76B900]"><ChevronLeft className="h-4 w-4" /></button><button type="button" onClick={openNextStory} aria-label="Next featured story" className="rounded-full border border-white/15 p-3 transition hover:border-[#76B900] hover:text-[#76B900]"><ChevronRight className="h-4 w-4" /></button></div></div></div></div>
            </motion.article>
          </AnimatePresence>
        </section>

        <section className="border-y border-white/10 bg-[#0D120F]" aria-labelledby="collection-heading">
          <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
            <div className="grid gap-12 lg:grid-cols-[.72fr_1.28fr] lg:gap-20"><div className="lg:sticky lg:top-10 lg:self-start"><p className="mb-3 text-xs font-bold uppercase tracking-[.28em]" style={{ color: GREEN }}>Explore the collection</p><h2 id="collection-heading" className="max-w-sm text-4xl font-medium leading-tight tracking-[-.03em] md:text-6xl" style={{ fontFamily: "'Playfair Display', serif" }}>Every story matters.</h2><p className="mt-6 max-w-sm text-sm leading-7 text-white/50">A closer look at the voices shaping a more connected Orakzai community.</p><div className="mt-10 flex flex-wrap gap-2" role="group" aria-label="Filter stories by category">{categories.map((category) => <button type="button" key={category} onClick={() => setActiveCategory(category)} aria-pressed={activeCategory === category} className="rounded-full border px-4 py-2.5 text-left text-xs transition" style={{ color: activeCategory === category ? CHARCOAL : "rgba(255,255,255,.62)", background: activeCategory === category ? GREEN : "transparent", borderColor: activeCategory === category ? GREEN : "rgba(255,255,255,.16)" }}>{category}</button>)}</div></div>
              <div className="space-y-0">{filteredStories.map((story, index) => <motion.article layout key={story.name} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ delay: index * .05 }} className="group grid border-t border-white/10 py-8 md:grid-cols-[150px_1fr] md:gap-8 md:py-10"><div className="mb-5 aspect-[4/3] overflow-hidden md:mb-0"><img src={story.image} alt={story.imageAlt} loading="lazy" className="h-full w-full object-cover grayscale transition duration-500 group-hover:scale-105 group-hover:grayscale-0" /></div><div><p className="mb-4 text-[10px] font-semibold uppercase tracking-[.2em]" style={{ color: GREEN }}>{story.category}</p><p className="max-w-2xl text-xl italic leading-relaxed text-white/82 md:text-2xl">“{story.story}”</p><div className="mt-6 flex flex-wrap items-center justify-between gap-4"><div><p className="font-semibold">{story.name}</p><p className="mt-1 text-sm text-white/45">{story.role} · {story.location}</p></div><button type="button" onClick={() => setOpenStory(story.name)} className="inline-flex items-center gap-2 text-sm font-semibold text-white transition hover:text-[#76B900]">Read full story <ArrowRight className="h-4 w-4" style={{ color: GREEN }} /></button></div></div></motion.article>)}</div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28" aria-labelledby="voice-heading"><div className="grid overflow-hidden border border-[#76B900]/25 bg-[#001B0D] lg:grid-cols-[.82fr_1.18fr]"><div className="relative min-h-[300px] overflow-hidden"><img src="/hero-orakzai-community.jpg" alt="Community members gathered together" loading="lazy" className="h-full w-full object-cover opacity-75" /><div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#001B0D]" /></div><div className="p-8 md:p-14"><div className="mb-10 flex items-center justify-between gap-4"><p className="text-xs font-bold uppercase tracking-[.28em]" style={{ color: GREEN }}>Your voice belongs here</p><Menu className="h-5 w-5 text-white/30" /></div><h2 id="voice-heading" className="max-w-lg text-4xl font-medium tracking-[-.03em] md:text-6xl" style={{ fontFamily: "'Playfair Display', serif" }}>Your Story Matters</h2><p className="mt-6 max-w-xl leading-8 text-white/60">Have you experienced the impact of an Orakzai Foundation programme? Share your story with our team. Every submission is reviewed privately and nothing is published without your permission.</p>{submitted ? <div className="mt-10 flex items-start gap-3 border border-[#76B900]/30 bg-[#76B900]/10 p-5 text-sm leading-6 text-white/80"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" style={{ color: GREEN }} />Thank you. Our team will review your story privately.</div> : <form onSubmit={handleSubmit} className="mt-10 space-y-5"><div className="grid gap-5 sm:grid-cols-2"><label className="text-xs uppercase tracking-[.16em] text-white/50">Your name<input required name="name" className="mt-2 w-full border-0 border-b border-white/20 bg-transparent px-0 py-3 text-base normal-case tracking-normal text-white outline-none transition placeholder:text-white/30 focus:border-[#76B900]" /></label><label className="text-xs uppercase tracking-[.16em] text-white/50">Email (optional)<input type="email" name="email" className="mt-2 w-full border-0 border-b border-white/20 bg-transparent px-0 py-3 text-base normal-case tracking-normal text-white outline-none transition placeholder:text-white/30 focus:border-[#76B900]" /></label></div><label className="block text-xs uppercase tracking-[.16em] text-white/50">Your story<textarea required name="story" rows={4} className="mt-2 w-full resize-y border-0 border-b border-white/20 bg-transparent px-0 py-3 text-base normal-case tracking-normal text-white outline-none transition focus:border-[#76B900]" /></label><label className="flex items-start gap-3 text-xs leading-6 tracking-normal text-white/50"><input required name="consent" type="checkbox" className="mt-1 accent-[#76B900]" />I understand this submission will be reviewed privately and will not be published automatically.</label>{submitError && <p className="text-sm text-red-300">{submitError}</p>}<button disabled={isSubmitting} type="submit" className="inline-flex items-center gap-3 bg-[#76B900] px-5 py-3 text-sm font-bold text-[#001B0D] transition hover:bg-white disabled:opacity-60">{isSubmitting ? "Sending…" : "Send for review"}<Send className="h-4 w-4" /></button></form>}</div></div></section>

        <section className="border-t border-white/10 bg-[#76B900] text-[#001B0D]" aria-label="Support our community"><div className="mx-auto flex max-w-7xl flex-col justify-between gap-10 px-6 py-16 md:flex-row md:items-end lg:px-10 lg:py-20"><div><p className="mb-4 text-xs font-bold uppercase tracking-[.28em]">Stay connected</p><h2 className="max-w-2xl text-4xl font-medium leading-tight tracking-[-.03em] md:text-6xl" style={{ fontFamily: "'Playfair Display', serif" }}>Build a stronger future, together.</h2></div><div className="flex flex-wrap gap-3"><a href="/services" className="inline-flex items-center gap-2 border border-[#001B0D]/35 px-5 py-3 text-sm font-bold transition hover:bg-[#001B0D] hover:text-[#76B900]">Explore our work <ArrowRight className="h-4 w-4" /></a><a href="/contact" className="inline-flex items-center gap-2 bg-[#001B0D] px-5 py-3 text-sm font-bold text-[#76B900] transition hover:bg-white hover:text-[#001B0D]">Start a conversation <ArrowRight className="h-4 w-4" /></a></div></div></section>

        {openStory && <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-5 backdrop-blur-sm" role="dialog" aria-modal="true" aria-label="Full story" onClick={() => setOpenStory(null)}><div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-[#76B900]/35 bg-[#0D120F]" onClick={(event) => event.stopPropagation()}>{(() => { const story = stories.find((item) => item.name === openStory)!; return <><div className="relative aspect-[16/7] overflow-hidden"><img src={story.image} alt={story.imageAlt} className="h-full w-full object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-[#0D120F] to-transparent" /><button type="button" onClick={() => setOpenStory(null)} aria-label="Close story" className="absolute right-5 top-5 rounded-full bg-black/45 p-2 text-white transition hover:bg-[#76B900] hover:text-[#001B0D]"><X className="h-4 w-4" /></button></div><div className="p-8 md:p-12"><p className="mb-3 text-[10px] font-bold uppercase tracking-[.24em]" style={{ color: GREEN }}>{story.category}</p><h2 className="mb-2 text-4xl font-medium" style={{ fontFamily: "'Playfair Display', serif" }}>{story.name}</h2><p className="mb-8 text-sm text-white/45">{story.role} · {story.location}</p><p className="mb-6 text-xl italic leading-relaxed text-white/85">“{story.story}”</p><p className="leading-8 text-white/60">{story.detail}</p></div></> })()}</div></div>}
      </main>
    </MainLayout>
  );
}
