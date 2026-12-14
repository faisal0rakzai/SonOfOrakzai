import { FormEvent, useEffect, useMemo, useState } from "react";
import { Link } from "wouter";
import {
  ArrowDown,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  FileCheck2,
  HeartHandshake,
  LockKeyhole,
  Mail,
  MessageCircle,
  Menu,
  ShieldCheck,
  UploadCloud,
  X,
} from "lucide-react";
import { MainLayout } from "@/components/layout/main-layout";

const TARGET = 450000;
const VERIFIED_RAISED = 42000;
const WHATSAPP_URL = "https://wa.me/923360854603?text=Hello%20Orakzai%20Foundation%2C%20I%20would%20like%20to%20share%20campaign%20documents%20for%20review.";
const CAMPAIGN_IMAGES = [
  "IMG-20261201-WA0124.jpg",
  "IMG-20261201-WA0128.jpg",
  "IMG-20261201-WA0130.jpg",
  "IMG-20261201-WA0133.jpg",
  "IMG-20261201-WA0135.jpg",
  "IMG-20261201-WA0139.jpg",
  "IMG-20261201-WA0141.jpg",
  "IMG-20261201-WA0154.jpg",
  "IMG-20261201-WA0160.jpg",
  "IMG-20261201-WA0163.jpg",
  "IMG-20261201-WA0167.jpg",
  "IMG-20261201-WA0169.jpg",
  "IMG-20261201-WA0173.jpg",
  "IMG-20261201-WA0176.jpg",
  "IMG-20261201-WA0179.jpg",
];

function formatPKR(value: number) {
  return `PKR ${value.toLocaleString("en-PK")}`;
}

function DocumentPlaceholder({ label, detail }: { label: string; detail: string }) {
  return (
    <div className="flex min-h-[154px] flex-col justify-between rounded-2xl border border-[#d9cfb1] bg-white p-5 shadow-[0_12px_35px_rgba(24,40,28,0.06)]">
      <div className="flex items-start justify-between gap-4">
        <div className="rounded-xl bg-[#eef2e9] p-3 text-[#174632]"><UploadCloud className="h-5 w-5" /></div>
        <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" aria-label="Send campaign document on WhatsApp" className="inline-flex items-center gap-1.5 rounded-full border border-[#25D366]/40 bg-[#25D366]/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#168a43] transition hover:bg-[#25D366]/20"><MessageCircle className="h-3.5 w-3.5" /> WhatsApp</a>
      </div>
      <div>
        <h3 className="mt-4 text-base font-semibold text-[#12251b]">{label}</h3>
        <p className="mt-1 text-sm leading-relaxed text-[#657066]">{detail}</p>
      </div>
    </div>
  );
}

export default function EmergencyMedicalTreatment() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const progress = useMemo(() => Math.min(100, Math.round((VERIFIED_RAISED / TARGET) * 100)), []);

  useEffect(() => {
    document.title = "Help Two Injured Girls Receive Urgent Medical Treatment | Orakzai Foundation";
    const description = "Support an emergency medical treatment appeal for two young girls. PKR 42,000 of the PKR 450,000+ target has been verified. View the campaign details and ways to help.";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "description");
      document.head.appendChild(meta);
    }
    meta.setAttribute("content", description);

    const setMeta = (attribute: "name" | "property", key: string, content: string) => {
      let element = document.head.querySelector(`meta[${attribute}="${key}"]`);
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attribute, key);
        document.head.appendChild(element);
      }
      element.setAttribute("content", content);
    };
    const canonicalUrl = "https://www.orakzai.org/emergency-medical-treatment";
    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", canonicalUrl);
    setMeta("property", "og:type", "website");
    setMeta("property", "og:url", canonicalUrl);
    setMeta("property", "og:title", "Help Two Injured Girls Receive Urgent Medical Treatment | Orakzai Foundation");
    setMeta("property", "og:description", description);
    setMeta("property", "og:image", "https://www.orakzai.org/campaign/IMG-20261201-WA0124.jpg");
    setMeta("property", "og:image:alt", "Organizer-provided campaign photograph for urgent medical treatment support");
    setMeta("property", "og:site_name", "Orakzai Foundation");
    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", "Help Two Injured Girls Receive Urgent Medical Treatment");
    setMeta("name", "twitter:description", description);
    setMeta("name", "twitter:image", "https://www.orakzai.org/campaign/IMG-20261201-WA0124.jpg");
    let structuredData = document.head.querySelector('script[data-campaign-seo="true"]');
    if (!structuredData) {
      structuredData = document.createElement("script");
      structuredData.setAttribute("type", "application/ld+json");
      structuredData.setAttribute("data-campaign-seo", "true");
      document.head.appendChild(structuredData);
    }
    structuredData.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: "Help Two Injured Girls Receive Urgent Medical Treatment",
      url: canonicalUrl,
      description,
      isPartOf: { "@type": "WebSite", name: "Orakzai Foundation", url: "https://www.orakzai.org/" },
      potentialAction: { "@type": "DonateAction", target: canonicalUrl, recipient: { "@type": "Organization", name: "Orakzai Foundation" } },
    });
  }, []);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const donorName = String(data.get("name") || "Not provided");
    const donorEmail = String(data.get("email") || "Not provided");
    const amount = String(data.get("amount") || "Not provided");
    const method = String(data.get("method") || "Not provided");
    const reference = String(data.get("reference") || "Not provided");
    const message = String(data.get("message") || "Not provided");
    const subject = `Emergency Medical Campaign Donation — ${amount}`;
    const body = [
      "Emergency Medical Treatment Campaign Donation Confirmation",
      "",
      `Donor name: ${donorName}`,
      `Email: ${donorEmail}`,
      `Amount: ${amount}`,
      `Payment method: ${method}`,
      `Transaction reference: ${reference}`,
      `Message: ${message}`,
      "",
      "Please confirm this transaction separately. This email is a donor-submitted confirmation, not an automatic payment receipt.",
    ].join("\n");
    window.location.href = `mailto:info@orakzai.org?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSubmitted(true);
  }

  return (
    <MainLayout>
      <div className="bg-[#f7f8f3] text-[#12251b]">
        <section className="relative overflow-hidden bg-[#00120b] text-white">
          <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "radial-gradient(circle at 78% 18%, rgba(212,175,55,.26), transparent 32%), linear-gradient(135deg, transparent 0 48%, rgba(255,255,255,.035) 48% 49%, transparent 49% 100%)" }} />
          <div className="relative mx-auto max-w-7xl px-5 pb-20 pt-14 sm:px-8 lg:px-12 lg:pb-28 lg:pt-20">
            <div className="mb-12 flex items-center justify-between border-b border-white/10 pb-5">
              <Link href="/" className="flex items-center gap-3" aria-label="Return to Orakzai Foundation home">
                <img src="/orakzai-foundation-mark.webp" alt="Orakzai Foundation" className="h-11 w-11 rounded-full border border-[#d4af37] object-contain" />
                <div><p className="text-sm font-semibold tracking-[0.18em] text-white">ORAKZAI FOUNDATION</p><p className="text-[10px] uppercase tracking-[0.28em] text-[#d4af37]">Humanitarian appeal</p></div>
              </Link>
              <nav className="hidden items-center gap-7 text-sm text-white/70 md:flex" aria-label="Campaign navigation">
                <a href="#story" className="transition hover:text-white">The story</a>
                <a href="#documents" className="transition hover:text-white">Verification</a>
                <a href="#support" className="transition hover:text-white">How to support</a>
                <a href="#support" className="rounded-full bg-[#d4af37] px-5 py-2.5 font-bold text-[#00120b] transition hover:bg-[#f3e5ab]">Donate now</a>
              </nav>
              <button className="rounded-lg border border-white/20 p-2 md:hidden" onClick={() => setMobileNavOpen((value) => !value)} aria-label="Toggle campaign navigation" aria-expanded={mobileNavOpen}>{mobileNavOpen ? <X /> : <Menu />}</button>
            </div>
            {mobileNavOpen && <nav className="mb-8 grid gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm md:hidden"><a href="#story" onClick={() => setMobileNavOpen(false)}>The story</a><a href="#documents" onClick={() => setMobileNavOpen(false)}>Verification</a><a href="#support" onClick={() => setMobileNavOpen(false)}>How to support</a></nav>}

            <div className="grid items-end gap-12 lg:grid-cols-[1.1fr_.9fr] lg:gap-20">
              <div>
                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[#f3e5ab]"><HeartHandshake className="h-4 w-4" /> Emergency medical assistance</div>
                <h1 className="max-w-3xl font-serif text-5xl leading-[1.04] tracking-[-0.03em] text-white sm:text-6xl lg:text-7xl">Two young lives.<br /><span className="text-[#d4af37]">One chance to help.</span></h1>
                <p className="mt-7 max-w-2xl text-lg leading-8 text-white/70 sm:text-xl">Two young girls from financially struggling families urgently need financial support for their medical treatment. Their families cannot afford the estimated expenses. Your contribution can help provide access to the care they need.</p>
                <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                  <a href="#support" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#d4af37] px-7 font-bold text-[#00120b] transition hover:-translate-y-0.5 hover:bg-[#f3e5ab]">Donate now <ArrowRight className="h-4 w-4" /></a>
                  <a href="#documents" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/25 px-7 font-semibold text-white transition hover:border-[#d4af37] hover:bg-white/5">View medical documents <ArrowDown className="h-4 w-4" /></a>
                </div>
                <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-xs text-white/55"><span className="inline-flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-[#d4af37]" /> Permission-led publishing</span><span className="inline-flex items-center gap-2"><LockKeyhole className="h-4 w-4 text-[#d4af37]" /> No sensitive data exposed</span></div>
              </div>
              <div className="relative">
                <div className="aspect-[4/4.3] overflow-hidden rounded-[2rem] border border-[#d4af37]/35 bg-[#0b2519] shadow-2xl shadow-black/40">
                  <img src={`/campaign/${CAMPAIGN_IMAGES[14]}`} alt="Organizer-provided campaign photograph" className="h-full w-full object-cover" />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#00120b] via-[#00120b]/75 to-transparent px-6 pb-6 pt-16"><p className="text-sm leading-6 text-white/75">Organizer-provided photograph. Guardian consent and privacy review should be confirmed before public promotion.</p></div>
                </div>
                <div className="absolute -bottom-5 -left-4 rounded-2xl border border-[#d4af37]/35 bg-[#092015] px-5 py-4 shadow-xl sm:-left-8"><p className="text-[10px] uppercase tracking-[0.18em] text-white/45">Fundraising target</p><p className="mt-1 text-xl font-semibold text-[#f3e5ab]">PKR 450,000+</p></div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-[#d9dfd4] bg-white" aria-label="Fundraising progress">
          <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:px-12">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end"><div><p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a08327]">Verified campaign progress</p><h2 className="mt-2 font-serif text-3xl text-[#12251b]">Every rupee will be accounted for.</h2></div><div className="text-left md:text-right"><p className="text-3xl font-semibold text-[#174632]">{formatPKR(VERIFIED_RAISED)}</p><p className="text-sm text-[#657066]">verified funds received</p></div></div>
            <div className="mt-6 h-3 overflow-hidden rounded-full bg-[#e9eee7]"><div className="h-full rounded-full bg-[#d4af37]" style={{ width: `${progress}%` }} /></div>
            <div className="mt-3 flex justify-between text-xs text-[#657066]"><span>{progress}% complete</span><span>Target: {formatPKR(TARGET)}+</span></div>
          </div>
        </section>

        <section id="story" className="mx-auto grid max-w-7xl gap-14 px-5 py-20 sm:px-8 lg:grid-cols-[.9fr_1.1fr] lg:px-12 lg:py-28">
          <div><p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a08327]">The campaign</p><h2 className="mt-4 max-w-md font-serif text-4xl leading-tight text-[#12251b] sm:text-5xl">Why your support matters</h2><div className="mt-8 h-px w-20 bg-[#d4af37]" /></div>
          <div className="max-w-2xl space-y-6 text-[17px] leading-8 text-[#536057]"><p>Two young girls require financial assistance for medical treatment, while their families face expenses they cannot afford on their own. Orakzai Foundation is organizing this appeal to help connect their urgent needs with compassionate support.</p><p>Hospital bills and supporting documents will be shared here when they have been approved for publication, with private identifiers redacted. Donations will be used exclusively for the stated medical assistance purpose.</p><p>Any unused or excess funds will be handled transparently, with a publicly disclosed decision consistent with donor restrictions and applicable requirements. Even a small contribution can help a family facing serious medical expenses.</p><div className="rounded-2xl border-l-4 border-[#d4af37] bg-[#eef2e9] px-6 py-5 text-base leading-7 text-[#174632]"><strong className="font-semibold">A note on trust:</strong> no donation is marked as received until it is verified. No donor count, testimonial, urgency figure, diagnosis, hospital name, or personal detail is being invented for this page.</div></div>
        </section>

        <section id="documents" className="bg-[#eef2e9] py-20 lg:py-28"><div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12"><div className="max-w-2xl"><p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a08327]">Verification first</p><h2 className="mt-4 font-serif text-4xl text-[#12251b] sm:text-5xl">Medical verification & supporting documents</h2><p className="mt-5 text-lg leading-8 text-[#536057]">Documents will be published only with appropriate permission. Sensitive identifiers will be redacted, and no medical bill will be altered in a way that changes its meaning.</p></div><div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"><DocumentPlaceholder label="Girl 1 — approved photograph" detail="Awaiting organizer-approved image and guardian consent." /><DocumentPlaceholder label="Girl 2 — approved photograph" detail="Awaiting organizer-approved image and guardian consent." /><DocumentPlaceholder label="Hospital bill / estimate" detail="A redacted copy will be added after review." /><DocumentPlaceholder label="Relevant medical reports" detail="Shared only when appropriate and permitted." /><DocumentPlaceholder label="Additional supporting documents" detail="No files have been uploaded yet." /><div className="flex min-h-[154px] flex-col justify-between rounded-2xl border border-dashed border-[#b7c4b5] bg-[#f7f8f3] p-5"><FileCheck2 className="h-7 w-7 text-[#174632]" /><div><h3 className="text-base font-semibold text-[#12251b]">Document policy</h3><p className="mt-1 text-sm leading-relaxed text-[#657066]">Only approved, privacy-reviewed evidence will appear here.</p></div></div></div><div className="mt-8 flex gap-3 rounded-2xl border border-[#d9cfb1] bg-[#fffdf5] p-5 text-sm leading-6 text-[#5c563e]"><ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#a08327]" /><p>Documents are shared with appropriate permission. Guardians must consent before photographs or medical records are published.</p></div></div></section>

        <section className="bg-white py-20 lg:py-28"><div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12"><div className="flex flex-col justify-between gap-5 md:flex-row md:items-end"><div><p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a08327]">Organizer-provided files</p><h2 className="mt-4 font-serif text-4xl text-[#12251b] sm:text-5xl">Campaign photo gallery</h2></div><p className="max-w-md text-sm leading-6 text-[#657066]">15 image files were found in the shared Drive folder. One additional image is still expected based on the organizer’s note.</p></div><div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">{CAMPAIGN_IMAGES.map((image, index) => <figure key={image} className="group overflow-hidden rounded-2xl border border-[#d9dfd4] bg-[#f7f8f3]"><img src={`/campaign/${image}`} alt={`Organizer-provided campaign photograph ${index + 1}`} loading={index > 5 ? "lazy" : "eager"} className="aspect-square w-full object-cover transition duration-500 group-hover:scale-105" /><figcaption className="px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#657066]">File {String(index + 1).padStart(2, "0")}</figcaption></figure>)}</div><div className="mt-8 flex gap-3 rounded-2xl border border-[#d9cfb1] bg-[#fffdf5] p-5 text-sm leading-6 text-[#5c563e]"><ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#a08327]" /><p>These images were supplied by the campaign organizer. Confirm guardian consent, redaction, and publication approval before publicly promoting sensitive photographs.</p></div></div></section>

        <section id="support" className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[.9fr_1.1fr] lg:px-12 lg:py-28"><div><p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a08327]">Ways to support these two girls</p><h2 className="mt-4 font-serif text-4xl leading-tight text-[#12251b] sm:text-5xl">Give with clarity and care.</h2><p className="mt-6 max-w-md text-lg leading-8 text-[#536057]">Choose any of the following official channels to support the emergency medical treatment campaign. Please keep your transaction reference and submit it below for confirmation.</p><div className="mt-8 grid gap-3"><div className="rounded-2xl border border-[#d9dfd4] bg-white p-5"><p className="font-semibold text-[#12251b]">Bank transfer — UBL</p><dl className="mt-3 space-y-1 text-sm text-[#657066]"><div className="flex justify-between gap-4"><dt>Account holder</dt><dd className="font-semibold text-[#174632]">Muhammad Faisal</dd></div><div className="flex justify-between gap-4"><dt>Account number</dt><dd className="font-mono font-semibold text-[#174632]">318870498</dd></div></dl></div><div className="rounded-2xl border border-[#d9dfd4] bg-white p-5"><p className="font-semibold text-[#12251b]">Easypaisa</p><p className="mt-2 text-sm text-[#657066]">Till ID <span className="font-mono font-semibold text-[#174632]">993206539</span></p></div><div className="rounded-2xl border border-[#d9dfd4] bg-white p-5"><p className="font-semibold text-[#12251b]">Cryptocurrency</p><div className="mt-3 space-y-2 text-xs text-[#657066]"><p><span className="font-semibold text-[#12251b]">Polygon:</span> <span className="break-all font-mono text-[#174632]">0xCE82a4EAb1547037c93Eb83FD2C55c41173BC14a</span></p><p><span className="font-semibold text-[#12251b]">Ethereum:</span> <span className="break-all font-mono text-[#174632]">0xCE82a4EAb1547037c93Eb83FD2C55c41173BC14a</span></p><p><span className="font-semibold text-[#12251b]">Bitcoin:</span> <span className="break-all font-mono text-[#174632]">bc1qhrergup742ad6xar5pnrgq2x57p25fl34tffnu</span></p><p><span className="font-semibold text-[#12251b]">Solana:</span> <span className="break-all font-mono text-[#174632]">9wVRDD6P7ADUjSDCx5jJ8BcHwu3mJSUSEGiFupK3yUM5</span></p><p><span className="font-semibold text-[#12251b]">TRON:</span> <span className="break-all font-mono text-[#174632]">TKTVCrei95FvjyLDEHa8gxaPhVgcrdHSf4</span></p><p><span className="font-semibold text-[#12251b]">BNB / Base:</span> <span className="break-all font-mono text-[#174632]">0xCE82a4EAb1547037c93Eb83FD2C55c41173BC14a</span></p></div></div></div></div>
          <div className="rounded-[2rem] border border-[#d9dfd4] bg-white p-6 shadow-[0_20px_50px_rgba(24,40,28,0.07)] sm:p-9"><div className="flex items-start gap-4"><div className="rounded-xl bg-[#eef2e9] p-3 text-[#174632]"><ClipboardCheck className="h-6 w-6" /></div><div><h3 className="font-serif text-2xl text-[#12251b]">Donation confirmation</h3><p className="mt-1 text-sm leading-6 text-[#657066]">Use this form after making a donation through one of the payment channels above. Never share passwords, OTPs, private keys, or seed phrases.</p></div></div>{submitted ? <div className="mt-8 rounded-2xl bg-[#eef2e9] p-6 text-center"><CheckCircle2 className="mx-auto h-10 w-10 text-[#174632]" /><h4 className="mt-3 font-semibold text-[#12251b]">Email draft opened</h4><p className="mt-2 text-sm leading-6 text-[#657066]">Your email app should open with all submitted details addressed to info@orakzai.org. Please press Send to complete the confirmation.</p></div> : <form className="mt-8 space-y-5" onSubmit={handleSubmit}><div className="grid gap-5 sm:grid-cols-2"><label className="text-sm font-medium text-[#314339]">Donor name <span className="font-normal text-[#89958a]">(optional)</span><input name="name" className="mt-2 h-12 w-full rounded-xl border border-[#cfd9ce] bg-[#fbfcf9] px-4 outline-none transition focus:border-[#a08327] focus:ring-2 focus:ring-[#d4af37]/20" /></label><label className="text-sm font-medium text-[#314339]">Email <span className="font-normal text-[#89958a]">(optional)</span><input name="email" type="email" className="mt-2 h-12 w-full rounded-xl border border-[#cfd9ce] bg-[#fbfcf9] px-4 outline-none transition focus:border-[#a08327] focus:ring-2 focus:ring-[#d4af37]/20" /></label></div><div className="grid gap-5 sm:grid-cols-2"><label className="text-sm font-medium text-[#314339]">Amount <span className="text-[#a08327]">*</span><input required name="amount" inputMode="decimal" className="mt-2 h-12 w-full rounded-xl border border-[#cfd9ce] bg-[#fbfcf9] px-4 outline-none transition focus:border-[#a08327] focus:ring-2 focus:ring-[#d4af37]/20" placeholder="PKR" /></label><label className="text-sm font-medium text-[#314339]">Payment method <span className="text-[#a08327]">*</span><select required name="method" defaultValue="" className="mt-2 h-12 w-full rounded-xl border border-[#cfd9ce] bg-[#fbfcf9] px-4 outline-none focus:border-[#a08327]"><option value="" disabled>Select method</option><option>Bank transfer</option><option>Easypaisa</option><option>Cryptocurrency</option></select></label></div><label className="block text-sm font-medium text-[#314339]">Transaction reference <span className="text-[#a08327]">*</span><input required name="reference" className="mt-2 h-12 w-full rounded-xl border border-[#cfd9ce] bg-[#fbfcf9] px-4 outline-none transition focus:border-[#a08327] focus:ring-2 focus:ring-[#d4af37]/20" placeholder="Reference or transaction ID" /></label><label className="block text-sm font-medium text-[#314339]">Optional message<textarea name="message" rows={3} className="mt-2 w-full rounded-xl border border-[#cfd9ce] bg-[#fbfcf9] px-4 py-3 outline-none transition focus:border-[#a08327] focus:ring-2 focus:ring-[#d4af37]/20" /></label><button type="submit" className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#174632] px-6 font-semibold text-white transition hover:bg-[#0e3524]">Submit donation details <ArrowRight className="h-4 w-4" /></button><p className="flex gap-2 text-xs leading-5 text-[#7a857b]"><LockKeyhole className="mt-0.5 h-3.5 w-3.5 shrink-0" />No payment is processed by this form. Press Send in your email app to deliver the details to info@orakzai.org.</p></form>}</div>
        </section>

        <section className="border-t border-[#d9dfd4] bg-white py-16"><div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12"><div className="grid gap-12 lg:grid-cols-[1fr_1fr]"><div><p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a08327]">Accountability</p><h2 className="mt-4 font-serif text-4xl text-[#12251b]">Every donation. Every expense. Accountable.</h2></div><div className="grid gap-4 sm:grid-cols-2">{["Public fundraising target", "Total verified funds received", "Medical assistance expenses", "Hospital payment receipts where permission allows", "Donation records", "Approved campaign updates"].map((item) => <div key={item} className="flex gap-3 rounded-xl bg-[#f7f8f3] p-4 text-sm text-[#536057]"><CheckCircle2 className="h-5 w-5 shrink-0 text-[#a08327]" />{item}</div>)}</div></div></div></section>

        <section className="bg-[#00120b] py-16 text-white"><div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-5 sm:px-8 lg:flex-row lg:items-center lg:px-12"><div className="max-w-2xl"><p className="text-xs font-bold uppercase tracking-[0.2em] text-[#d4af37]">About Orakzai Foundation</p><h2 className="mt-4 font-serif text-3xl">Building a stronger future, together.</h2><p className="mt-4 leading-7 text-white/65">Orakzai Foundation is an independent community and humanitarian initiative. Its registration application is in process. It is not represented on this page as a registered charity, tax-exempt organization, or officially approved NGO.</p></div><a href="mailto:info@orakzai.org" className="inline-flex items-center gap-2 self-start rounded-full border border-[#d4af37]/50 px-6 py-3 font-semibold text-[#f3e5ab] transition hover:bg-[#d4af37]/10"><Mail className="h-4 w-4" /> Contact the organizer</a></div></section>
      </div>
    </MainLayout>
  );
}
