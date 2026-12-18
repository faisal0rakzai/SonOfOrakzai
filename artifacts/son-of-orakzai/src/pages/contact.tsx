import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  ArrowDownRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  CircleAlert,
  Clock3,
  Globe2,
  Mail,
  MapPin,
  Phone,
  Send,
  ShieldCheck,
  UsersRound,
} from "lucide-react";
import { MainLayout } from "@/components/layout/main-layout";
import { buildContactPageJsonLd } from "@/seo";

const GREEN = "#76B900";
const EMAIL = "info@orakzai.org";
const PHONE = "+92 336 0854603";

const topics = [
  { value: "emergency", title: "Emergency assistance", detail: "Share an urgent assistance inquiry. This form is not an emergency-response service." },
  { value: "rights", title: "Legal advocacy & rights", detail: "Send a general inquiry about rights advocacy or legal-awareness work." },
  { value: "diaspora", title: "Global diaspora support", detail: "For community, family and diaspora communication inquiries." },
  { value: "partnerships", title: "Institutional partnerships", detail: "For organizations exploring a conversation or potential collaboration." },
  { value: "education", title: "Education & scholarships", detail: "Ask about education and scholarship-related information." },
  { value: "humanitarian", title: "Healthcare & humanitarian support", detail: "For general healthcare, relief or humanitarian inquiries." },
  { value: "media", title: "Media & press inquiries", detail: "For journalists and media-related communication." },
  { value: "general", title: "General information", detail: "For all other questions about Orakzai Foundation." },
] as const;

const formSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(120, "Name must be 120 characters or fewer."),
  email: z.string().trim().email("Enter a valid email address.").max(254, "Email address is too long."),
  country: z.string().trim().min(2, "Please enter your country.").max(100, "Country must be 100 characters or fewer."),
  category: z.string().min(1, "Choose an inquiry topic."),
  subject: z.string().trim().min(4, "Subject must be at least 4 characters.").max(160, "Subject must be 160 characters or fewer."),
  message: z.string().trim().min(20, "Please provide at least 20 characters.").max(5000, "Message must be 5,000 characters or fewer."),
  consent: z.boolean().refine((value) => value, "Please review and accept the Contact privacy notice."),
  website: z.string().max(200).optional(),
});

type FormValues = z.infer<typeof formSchema>;

const inputClass = "mt-2 w-full rounded-lg border border-white/10 bg-[#171717] px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-[#76B900] focus:ring-2 focus:ring-[#76B900]/20";
const labelClass = "block text-sm font-medium text-white/85";

const faqItems = [
  {
    question: "Is Orakzai Foundation an embassy or emergency service?",
    answer: "No. Orakzai Foundation is not a government embassy, diplomatic mission or emergency-response service. If someone is in immediate danger, contact the appropriate local emergency services. The Foundation does not advertise 24/7 coverage.",
  },
  {
    question: "How should I send an urgent assistance inquiry?",
    answer: "Use the form and select “Emergency assistance,” or call the published number shown on this page. Contact details are not an emergency dispatch line, and no response time or assistance can be guaranteed. For immediate danger, contact local emergency services first.",
  },
  {
    question: "Can I contact a representative in my country?",
    answer: "No country-specific office, representative or regional contact is currently published here. Please use the Foundation-wide email address or the form; do not assume that an office or local representative exists in your region.",
  },
  {
    question: "Does submitting a form guarantee legal, medical or financial support?",
    answer: "No. A submission is an inquiry for review, not an application approval or promise of services, funding, representation or assistance.",
  },
  {
    question: "When will I receive a response?",
    answer: "No public response-time commitment is currently established. If you need to follow up, email info@orakzai.org and refer to the subject of your inquiry.",
  },
  {
    question: "What information should I include?",
    answer: "Include only the details needed to understand and reply to your inquiry. Do not send identity numbers, passwords, payment details, medical records or other sensitive documents through this form.",
  },
];

function jsonLd() {
  return { __html: JSON.stringify(buildContactPageJsonLd()).replace(/</g, "\\u003c") };
}

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [emailStatus, setEmailStatus] = useState<{ notificationSent: boolean; confirmationSent: boolean } | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: "", email: "", country: "", category: "", subject: "", message: "", consent: false, website: "" },
  });

  const onSubmit = async (values: FormValues) => {
    setSubmitting(true);
    setSubmitError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: values.name,
          email: values.email,
          phone: null,
          country: values.country,
          category: values.category,
          consent: values.consent,
          subject: values.subject,
          message: values.message,
          website: values.website ?? "",
        }),
      });
      const result = await response.json().catch(() => null) as { error?: string; message?: string; notificationSent?: boolean; confirmationSent?: boolean } | null;
      if (!response.ok) {
        if (response.status === 429) throw new Error("Too many submissions have been made from this connection. Please wait a little or email info@orakzai.org.");
        if (response.status === 503 || response.status === 404) throw new Error("The online submission service is temporarily unavailable. Please email info@orakzai.org; we could not confirm receipt of this form.");
        throw new Error(result?.error || result?.message || "We could not confirm receipt. Please email info@orakzai.org.");
      }
      setEmailStatus({ notificationSent: result?.notificationSent === true, confirmationSent: result?.confirmationSent === true });
      setSubmitted(true);
      reset();
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "We could not confirm receipt. Please email info@orakzai.org.");
    } finally {
      setSubmitting(false);
    }
  };

  const selectTopic = (value: string) => {
    setValue("category", value, { shouldValidate: true, shouldDirty: true });
  };

  return (
    <MainLayout>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd()} />
      <div className="min-h-screen bg-[#050505] text-white">
        <section className="relative overflow-hidden border-b border-white/[0.07] bg-[radial-gradient(ellipse_at_78%_16%,rgba(118,185,0,0.13),transparent_32%),linear-gradient(145deg,#050505_45%,#10130c)]">
          <div className="absolute inset-0 opacity-[0.06]" aria-hidden="true" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.16) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.16) 1px, transparent 1px)", backgroundSize: "54px 54px" }} />
          <div className="container relative mx-auto max-w-7xl px-5 pb-16 pt-16 sm:px-8 sm:pb-20 sm:pt-24 lg:px-10 lg:pb-28">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#76B900]/30 bg-[#76B900]/[0.08] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9bd43d]">
              <Globe2 className="h-3.5 w-3.5" aria-hidden="true" /> Global communication
            </div>
            <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_290px] lg:items-end">
              <div className="max-w-4xl">
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-white/45">Orakzai Foundation · Contact</p>
                <h1 className="max-w-4xl font-serif text-4xl font-semibold leading-[1.06] tracking-[-0.035em] sm:text-6xl lg:text-7xl">Global Contact <span className="text-[#8ecb20]">Center</span></h1>
                <p className="mt-6 max-w-2xl text-base leading-7 text-white/65 sm:text-lg sm:leading-8">One verified point of contact for community, humanitarian, legal advocacy, partnership and diaspora inquiries. Choose a topic or send a message to the central team.</p>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a href="#contact-form" className="inline-flex min-h-12 items-center gap-2 rounded-md bg-[#76B900] px-5 py-3 text-sm font-bold text-black transition hover:bg-[#8ecb20] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9bd43d]">Contact us <ArrowDownRight className="h-4 w-4" aria-hidden="true" /></a>
                  <a href={`mailto:${EMAIL}`} className="inline-flex min-h-12 items-center gap-2 rounded-md border border-white/15 px-5 py-3 text-sm font-medium text-white/85 transition hover:border-white/35 hover:bg-white/[0.04] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9bd43d]">Email the Foundation <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></a>
                </div>
              </div>
              <aside className="border-l border-[#76B900]/50 pl-5 lg:mb-1">
                <p className="text-[11px] font-semibold uppercase tracking-[0.17em] text-white/45">Published central channels</p>
                <a className="mt-4 flex items-center gap-3 text-sm font-medium text-white hover:text-[#9bd43d]" href={`mailto:${EMAIL}`}><Mail className="h-4 w-4 text-[#76B900]" aria-hidden="true" />{EMAIL}</a>
                <a className="mt-3 flex items-center gap-3 text-sm font-medium text-white hover:text-[#9bd43d]" href="tel:+923360854603"><Phone className="h-4 w-4 text-[#76B900]" aria-hidden="true" />{PHONE}</a>
                <p className="mt-4 text-xs leading-5 text-white/45">No regional offices or local representatives are listed on this page.</p>
              </aside>
            </div>
          </div>
        </section>

        <section aria-labelledby="topics-title" className="container mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="mb-8 flex flex-col gap-3 border-b border-white/10 pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8ecb20]">Choose a topic</p>
              <h2 id="topics-title" className="mt-2 font-serif text-3xl font-semibold tracking-tight sm:text-4xl">How can we direct your inquiry?</h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-white/50">These are inquiry topics, not separate departments or guaranteed services. All form submissions go to the same Foundation contact system.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {topics.map((topic, index) => (
              <a
                key={topic.value}
                href="#contact-form"
                onClick={() => selectTopic(topic.value)}
                className="group flex min-h-[185px] flex-col border border-white/[0.08] bg-[#111111] p-5 transition hover:border-[#76B900]/50 hover:bg-[#151711] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#76B900]"
              >
                <span className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.16em] text-white/35"><span>0{index + 1}</span><ArrowUpRight className="h-4 w-4 text-[#76B900] opacity-70 transition group-hover:opacity-100" aria-hidden="true" /></span>
                <h3 className="mt-7 text-base font-semibold text-white">{topic.title}</h3>
                <p className="mt-2 text-sm leading-6 text-white/50">{topic.detail}</p>
                <span className="mt-auto pt-4 text-xs font-semibold text-[#9bd43d]">Send an inquiry <span aria-hidden="true">→</span></span>
              </a>
            ))}
          </div>
        </section>

        <section className="border-y border-white/[0.07] bg-[#111111]">
          <div className="container mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 sm:py-16 lg:grid-cols-[1fr_0.85fr] lg:gap-16 lg:px-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8ecb20]">Urgent inquiries</p>
              <h2 className="mt-3 max-w-xl font-serif text-3xl font-semibold leading-tight sm:text-4xl">A clear route for urgent messages—without overstating coverage.</h2>
              <p className="mt-5 max-w-2xl text-sm leading-7 text-white/60">For an urgent Foundation inquiry, select “Emergency assistance” in the form or use the published central contact details. No 24/7 emergency coverage or response-time commitment is advertised. If a person is in immediate danger, contact the appropriate local emergency services first.</p>
            </div>
            <div className="border border-white/10 bg-[#171717] p-6 sm:p-7">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#76B900]/25 bg-[#76B900]/10 text-[#9bd43d]"><ShieldCheck className="h-5 w-5" aria-hidden="true" /></div>
                <div>
                  <h3 className="text-lg font-semibold">Important distinction</h3>
                  <p className="mt-2 text-sm leading-6 text-white/55">Orakzai Foundation is not a government embassy, diplomatic mission or emergency-response service. The Foundation’s Pakistan registration is pending. Submitting an inquiry does not guarantee eligibility, representation, funding or assistance.</p>
                </div>
              </div>
              <a href="tel:+923360854603" className="mt-6 inline-flex items-center gap-2 border-t border-white/10 pt-5 text-sm font-semibold text-white transition hover:text-[#9bd43d]"><Phone className="h-4 w-4 text-[#76B900]" aria-hidden="true" />Call {PHONE}<ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" /></a>
            </div>
          </div>
        </section>

        <section id="contact-form" aria-labelledby="form-title" className="container mx-auto max-w-7xl scroll-mt-24 px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8ecb20]">Contact form</p>
              <h2 id="form-title" className="mt-3 font-serif text-3xl font-semibold leading-tight sm:text-4xl">Send a message to the central team</h2>
              <p className="mt-5 text-sm leading-7 text-white/55">Required fields are marked. The form sends your inquiry to the Foundation contact API and saves it for review. Please avoid sensitive personal details and attachments.</p>
              <div className="mt-8 space-y-4 border-t border-white/10 pt-6">
                <div className="flex gap-3 text-sm text-white/65"><Clock3 className="mt-0.5 h-4 w-4 shrink-0 text-[#76B900]" aria-hidden="true" /><span>No public response-time commitment is established.</span></div>
                <div className="flex gap-3 text-sm text-white/65"><UsersRound className="mt-0.5 h-4 w-4 shrink-0 text-[#76B900]" aria-hidden="true" /><span>There are no verified country-specific representatives or office listings here.</span></div>
                <div className="flex gap-3 text-sm text-white/65"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#76B900]" aria-hidden="true" /><span>No public office address or operating hours are currently listed.</span></div>
              </div>
            </div>

            <div className="border border-white/10 bg-[#111111] p-5 sm:p-8">
              {submitted ? (
                <div className="flex min-h-[390px] flex-col items-start justify-center" role="status" aria-live="polite">
                  <CheckCircle2 className="h-10 w-10 text-[#8ecb20]" aria-hidden="true" />
                  <h3 className="mt-5 text-2xl font-semibold">Inquiry received</h3>
                  <p className="mt-3 max-w-lg text-sm leading-7 text-white/60">Your message has been saved for review{emailStatus?.notificationSent ? " and an email notification was sent to the Foundation contact address" : ", but we could not email the Foundation contact address"}. {emailStatus?.confirmationSent ? "An automatic confirmation email was sent to the address you provided." : "We could not send the automatic email confirmation; please check your email address or contact info@orakzai.org."} This confirms submission only; it does not promise a response time or any particular service or outcome.</p>
                  <button type="button" onClick={() => { setSubmitted(false); setEmailStatus(null); setSubmitError(""); }} className="mt-6 inline-flex min-h-11 items-center gap-2 border border-white/15 px-4 py-2.5 text-sm font-semibold text-white transition hover:border-[#76B900]/50 hover:text-[#9bd43d]">Send another inquiry <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></button>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div><label className={labelClass} htmlFor="contact-name">Full name <span className="text-[#9bd43d]">*</span></label><input id="contact-name" autoComplete="name" maxLength={120} className={inputClass} placeholder="Your name" aria-invalid={!!errors.name} aria-describedby={errors.name ? "contact-name-error" : undefined} {...register("name")} />{errors.name && <p id="contact-name-error" className="mt-1.5 text-xs text-red-300">{errors.name.message}</p>}</div>
                    <div><label className={labelClass} htmlFor="contact-email">Email address <span className="text-[#9bd43d]">*</span></label><input id="contact-email" type="email" autoComplete="email" maxLength={254} className={inputClass} placeholder="you@example.com" aria-invalid={!!errors.email} aria-describedby={errors.email ? "contact-email-error" : undefined} {...register("email")} />{errors.email && <p id="contact-email-error" className="mt-1.5 text-xs text-red-300">{errors.email.message}</p>}</div>
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div><label className={labelClass} htmlFor="contact-country">Country <span className="text-[#9bd43d]">*</span></label><input id="contact-country" autoComplete="country-name" maxLength={100} className={inputClass} placeholder="Your country" aria-invalid={!!errors.country} aria-describedby={errors.country ? "contact-country-error" : undefined} {...register("country")} />{errors.country && <p id="contact-country-error" className="mt-1.5 text-xs text-red-300">{errors.country.message}</p>}</div>
                    <div><label className={labelClass} htmlFor="contact-category">Inquiry topic <span className="text-[#9bd43d]">*</span></label><div className="relative"><select id="contact-category" className={`${inputClass} appearance-none pr-10`} aria-invalid={!!errors.category} aria-describedby={errors.category ? "contact-category-error" : undefined} {...register("category")}><option value="" disabled>Select a topic</option>{topics.map((topic) => <option key={topic.value} value={topic.value} className="bg-[#171717]">{topic.title}</option>)}</select><ChevronDown className="pointer-events-none absolute right-3 top-1/2 mt-1 h-4 w-4 -translate-y-1/2 text-[#9bd43d]" aria-hidden="true" /></div>{errors.category && <p id="contact-category-error" className="mt-1.5 text-xs text-red-300">{errors.category.message}</p>}</div>
                  </div>
                  <div><label className={labelClass} htmlFor="contact-subject">Subject <span className="text-[#9bd43d]">*</span></label><input id="contact-subject" maxLength={160} className={inputClass} placeholder="A short subject for your message" aria-invalid={!!errors.subject} aria-describedby={errors.subject ? "contact-subject-error" : undefined} {...register("subject")} />{errors.subject && <p id="contact-subject-error" className="mt-1.5 text-xs text-red-300">{errors.subject.message}</p>}</div>
                  <div><label className={labelClass} htmlFor="contact-message">Message <span className="text-[#9bd43d]">*</span></label><textarea id="contact-message" rows={6} maxLength={5000} className={`${inputClass} min-h-36 resize-y leading-6`} placeholder="Tell us briefly what your inquiry is about. Please do not include passwords, identity numbers, medical records or payment details." aria-invalid={!!errors.message} aria-describedby={errors.message ? "contact-message-error" : "contact-message-hint"} {...register("message")} /><p id="contact-message-hint" className="mt-1.5 text-xs text-white/40">20–5,000 characters. Do not include sensitive documents or identity details.</p>{errors.message && <p id="contact-message-error" className="mt-1.5 text-xs text-red-300">{errors.message.message}</p>}</div>
                  <div className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden" aria-hidden="true"><label htmlFor="contact-website">Leave this field empty</label><input id="contact-website" tabIndex={-1} autoComplete="off" {...register("website")} /></div>

                  <div id="privacy" className="border border-white/[0.08] bg-[#171717] p-4 sm:p-5">
                    <h3 className="text-sm font-semibold text-white">Contact privacy notice</h3>
                    <p className="mt-2 text-xs leading-5 text-white/55">Your name, email, country, topic, subject and message are stored with the inquiry and sent by email to the Foundation contact address. Your email address is also used to send an automatic submission confirmation. Email delivery is handled by Resend. The country, topic and consent are included in the stored message record. No retention period is published. Please do not submit identity numbers, passwords, payment data, medical records or other sensitive documents. For a privacy question, email <a className="text-[#9bd43d] underline underline-offset-2" href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>
                    <label className="mt-4 flex cursor-pointer items-start gap-3 text-sm leading-6 text-white/75"><input type="checkbox" className="mt-1 h-4 w-4 shrink-0 accent-[#76B900]" aria-invalid={!!errors.consent} aria-describedby={errors.consent ? "contact-consent-error" : undefined} {...register("consent")} /><span>I have read this Contact privacy notice and agree that my details may be used to review and reply to this inquiry, including an email confirmation. <span className="text-[#9bd43d]">*</span></span></label>
                    {errors.consent && <p id="contact-consent-error" className="mt-2 text-xs text-red-300">{errors.consent.message}</p>}
                  </div>

                  {submitError && <div className="flex gap-3 border border-red-400/25 bg-red-400/[0.06] p-4 text-sm leading-6 text-red-100" role="alert"><CircleAlert className="mt-0.5 h-4 w-4 shrink-0 text-red-300" aria-hidden="true" /><p>{submitError}</p></div>}
                  <button type="submit" disabled={submitting} className="inline-flex min-h-12 w-full items-center justify-center gap-2 bg-[#76B900] px-5 py-3 text-sm font-bold text-black transition hover:bg-[#8ecb20] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9bd43d] disabled:cursor-wait disabled:opacity-60"><Send className="h-4 w-4" aria-hidden="true" />{submitting ? "Sending…" : "Submit inquiry"}</button>
                  <p className="text-center text-xs leading-5 text-white/40">If the form cannot confirm delivery, email <a className="text-white/65 underline underline-offset-2 hover:text-[#9bd43d]" href={`mailto:${EMAIL}`}>{EMAIL}</a>. Do not send confidential case documents by email.</p>
                </form>
              )}
            </div>
          </div>
        </section>

        <section aria-labelledby="directory-title" className="border-y border-white/[0.07] bg-[#111111]">
          <div className="container mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 sm:py-16 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:px-10">
            <div><p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8ecb20]">Global contact directory</p><h2 id="directory-title" className="mt-3 font-serif text-3xl font-semibold sm:text-4xl">One published central contact</h2><p className="mt-4 text-sm leading-7 text-white/55">No verified country or region representatives, public office addresses, or operating hours are currently listed. We do not publish unverified regional offices or local contact details.</p></div>
            <div className="grid gap-3 sm:grid-cols-2">
              <a href={`mailto:${EMAIL}`} className="flex min-h-24 items-center gap-4 border border-white/10 bg-[#171717] p-5 transition hover:border-[#76B900]/40"><Mail className="h-5 w-5 shrink-0 text-[#76B900]" aria-hidden="true" /><span><span className="block text-xs uppercase tracking-wider text-white/45">General email</span><span className="mt-1 block text-sm font-semibold text-white">{EMAIL}</span></span></a>
              <a href="tel:+923360854603" className="flex min-h-24 items-center gap-4 border border-white/10 bg-[#171717] p-5 transition hover:border-[#76B900]/40"><Phone className="h-5 w-5 shrink-0 text-[#76B900]" aria-hidden="true" /><span><span className="block text-xs uppercase tracking-wider text-white/45">Published phone</span><span className="mt-1 block text-sm font-semibold text-white">{PHONE}</span></span></a>
            </div>
          </div>
        </section>

        <section aria-labelledby="faq-title" className="container mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="mb-8"><p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8ecb20]">Useful information</p><h2 id="faq-title" className="mt-3 font-serif text-3xl font-semibold sm:text-4xl">Contact FAQs</h2></div>
          <div className="divide-y divide-white/10 border-y border-white/10">
            {faqItems.map((item) => <details key={item.question} className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-base font-semibold text-white marker:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#76B900]"><span>{item.question}</span><ChevronDown className="h-4 w-4 shrink-0 text-[#8ecb20] transition group-open:rotate-180" aria-hidden="true" /></summary><p className="max-w-3xl pt-3 pr-8 text-sm leading-7 text-white/55">{item.answer}</p></details>)}
          </div>
        </section>

        <section className="border-t border-white/[0.07] bg-[#111111]">
          <div className="container mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10">
            <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
              <div><p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8ecb20]">Explore</p><h2 className="mt-3 font-serif text-2xl font-semibold">More about the Foundation</h2><p className="mt-2 text-sm text-white/50">Read the published information, programmes and updates.</p></div>
              <nav aria-label="Related pages" className="flex flex-wrap gap-3">
                <a href="/services" className="inline-flex min-h-10 items-center gap-2 border border-white/15 px-4 py-2 text-sm text-white/80 transition hover:border-[#76B900]/50 hover:text-[#9bd43d]">Services <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" /></a>
                <a href="/team" className="inline-flex min-h-10 items-center gap-2 border border-white/15 px-4 py-2 text-sm text-white/80 transition hover:border-[#76B900]/50 hover:text-[#9bd43d]">Leadership <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" /></a>
                <a href="/press-room" className="inline-flex min-h-10 items-center gap-2 border border-white/15 px-4 py-2 text-sm text-white/80 transition hover:border-[#76B900]/50 hover:text-[#9bd43d]">Press room <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" /></a>
                <a href="/announcements" className="inline-flex min-h-10 items-center gap-2 border border-white/15 px-4 py-2 text-sm text-white/80 transition hover:border-[#76B900]/50 hover:text-[#9bd43d]">Announcements <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" /></a>
              </nav>
            </div>
          </div>
        </section>
      </div>
    </MainLayout>
  );
}
