/// <reference types="node" />
/// <reference lib="dom" />

const windowMs = 10 * 60 * 1000;
const maxRequestsPerWindow = 6;
const requestCounts = new Map<string, { count: number; resetAt: number }>();
const categoryLabels: Record<string, string> = {
  emergency: "Emergency assistance",
  rights: "Legal advocacy & rights",
  diaspora: "Global diaspora support",
  partnerships: "Institutional partnerships",
  education: "Education & scholarships",
  humanitarian: "Healthcare & humanitarian support",
  media: "Media & press inquiries",
  general: "General information",
};
const contactAddress = "info@orakzai.org";
const sender = "Orakzai <noreply@orakzai.org>";
const supportAddress = "support@orakzai.org";

function sendJson(res: any, status: number, payload: Record<string, unknown>) {
  res.status(status).setHeader("Cache-Control", "no-store").json(payload);
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]!);
}

async function sendResendEmail(payload: Record<string, unknown>): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return false;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(10_000),
    }) as unknown as { ok: boolean; status: number };
    if (!response.ok) {
      // Do not log provider response bodies; they may contain recipient details.
      console.error("Contact email delivery failed with status:", response.status);
      return false;
    }
    return true;
  } catch (error) {
    console.error("Contact email delivery failed:", error instanceof Error ? error.name : "unknown error");
    return false;
  }
}

function sendContactEmails(input: {
  name: string;
  email: string;
  country: string;
  topic: string;
  subject: string;
  message: string;
}) {
  const { name, email, country, topic, subject, message } = input;
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeCountry = escapeHtml(country);
  const safeTopic = escapeHtml(topic);
  const safeSubject = escapeHtml(subject);
  const safeMessage = escapeHtml(message).replace(/\r?\n/g, "<br>");

  return Promise.all([
    sendResendEmail({
      from: sender,
      to: [contactAddress],
      reply_to: email,
      subject: `Website contact: ${topic} — ${subject}`,
      text: ["A new contact form inquiry was submitted.", "", `Name: ${name}`, `Email: ${email}`, `Country: ${country}`, `Topic: ${topic}`, `Subject: ${subject}`, "", "Message:", message].join("\n"),
      html: `<h2>New website contact inquiry</h2><p><strong>Name:</strong> ${safeName}<br><strong>Email:</strong> ${safeEmail}<br><strong>Country:</strong> ${safeCountry}<br><strong>Topic:</strong> ${safeTopic}<br><strong>Subject:</strong> ${safeSubject}</p><p><strong>Message:</strong></p><p>${safeMessage}</p>`,
    }),
    sendResendEmail({
      from: sender,
      to: [email],
      reply_to: supportAddress,
      subject: "We received your message — Orakzai",
      text: [`Hello ${name},`, "", "This is an automatic confirmation that Orakzai Foundation received your website inquiry.", `Topic: ${topic}`, `Subject: ${subject}`, "", "This confirms submission only. It is not a promise of a response time, eligibility, representation, funding, or assistance. If you need to follow up, contact info@orakzai.org.", "", "Orakzai Foundation", "info@orakzai.org"].join("\n"),
      html: `<p>Hello ${safeName},</p><p>This is an automatic confirmation that Orakzai Foundation received your website inquiry.</p><p><strong>Topic:</strong> ${safeTopic}<br><strong>Subject:</strong> ${safeSubject}</p><p>This confirms submission only. It is not a promise of a response time, eligibility, representation, funding, or assistance. If you need to follow up, contact <a href="mailto:info@orakzai.org">info@orakzai.org</a>.</p><p>Orakzai Foundation</p>`,
    }),
  ]);
}

async function persistContactMessage(input: {
  name: string;
  email: string;
  phone: string | null;
  subject: string;
  message: string;
}): Promise<{ id: number }> {
  const supabaseUrl = process.env.SUPABASE_URL;
  const secretKey = process.env.SUPABASE_SECRET_KEY;
  if (!supabaseUrl || !secretKey) throw new Error("Supabase server credentials are not configured.");

  const endpoint = new URL("/rest/v1/contact_messages", supabaseUrl);
  endpoint.searchParams.set("select", "id");
  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      apikey: secretKey,
      "Content-Type": "application/json",
      Prefer: "return=representation",
    },
    body: JSON.stringify(input),
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) {
    // Do not log the response body; it may contain submitted personal data.
    console.error("Supabase contact insert failed with status:", response.status);
    throw new Error("Supabase contact insert failed.");
  }

  const rows = await response.json() as Array<{ id: number }>;
  const saved = rows[0];
  if (!saved || !Number.isSafeInteger(saved.id)) throw new Error("Supabase contact insert returned no id.");
  return saved;
}

export default async function handler(req: any, res: any) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return sendJson(res, 405, { error: "Method not allowed." });
  }

  if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
    return sendJson(res, 400, { error: "A valid JSON inquiry is required." });
  }

  // Honeypot: bots that fill this field are silently discarded without database writes.
  if (typeof req.body.website === "string" && req.body.website.trim()) {
    return sendJson(res, 202, { message: "Inquiry received." });
  }

  const rawForwardedFor = req.headers?.["x-forwarded-for"];
  const ip = (typeof rawForwardedFor === "string" ? rawForwardedFor.split(",")[0] : "unknown").trim() || "unknown";
  const now = Date.now();
  for (const [key, entry] of requestCounts) {
    if (entry.resetAt <= now) requestCounts.delete(key);
  }
  if (requestCounts.size > 5000 && !requestCounts.has(ip)) {
    return sendJson(res, 429, { error: "The service is busy. Please try again later or email info@orakzai.org." });
  }
  const current = requestCounts.get(ip);
  if (current && current.resetAt > now && current.count >= maxRequestsPerWindow) {
    return sendJson(res, 429, { error: "Too many submissions. Please wait and try again, or email info@orakzai.org." });
  }
  requestCounts.set(ip, current && current.resetAt > now
    ? { count: current.count + 1, resetAt: current.resetAt }
    : { count: 1, resetAt: now + windowMs });

  const body = req.body as Record<string, unknown>;
  const { name, email, phone, subject, message } = body;
  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    (phone !== undefined && phone !== null && typeof phone !== "string") ||
    typeof subject !== "string" ||
    typeof message !== "string"
  ) {
    return sendJson(res, 400, { error: "Please review the required contact fields and try again." });
  }

  const country = body.country;
  const category = body.category;
  if (typeof country !== "string" || country.trim().length < 2 || country.length > 100 || typeof category !== "string" || !Object.hasOwn(categoryLabels, category) || req.body.consent !== true) {
    return sendJson(res, 400, { error: "Country, inquiry topic and privacy consent are required." });
  }
  if (name.trim().length < 2 || name.length > 120 || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || subject.trim().length < 4 || subject.length > 160 || message.trim().length < 20 || message.length > 5000 || (phone && phone.length > 50)) {
    return sendJson(res, 400, { error: "One or more fields are outside the allowed length." });
  }
  const cleanName = name.trim();
  const cleanEmail = email.trim();
  const cleanCountry = country.trim();
  const cleanSubject = subject.trim().replace(/[\r\n]+/g, " ");
  const cleanMessage = message.trim();
  const topic = categoryLabels[category];
  const storedSubject = `${topic}: ${cleanSubject}`;
  const storedMessage = [
    `Country: ${cleanCountry}`,
    `Inquiry category: ${topic}`,
    "Contact privacy notice accepted: Yes",
    "",
    cleanMessage,
  ].join("\n");

  try {
    const saved = await persistContactMessage({
      name: cleanName,
      email: cleanEmail,
      phone: phone?.trim() || null,
      subject: storedSubject,
      message: storedMessage,
    });

    const [notificationSent, confirmationSent] = await sendContactEmails({
      name: cleanName,
      email: cleanEmail,
      country: cleanCountry,
      topic,
      subject: cleanSubject,
      message: cleanMessage,
    });

    return sendJson(res, 201, { message: "Inquiry received.", id: saved.id, notificationSent, confirmationSent });
  } catch (error) {
    // Do not log request contents or personal data.
    const failureText = error instanceof Error ? error.message.toLowerCase() : "";
    const failureKind = failureText.includes("fetch failed")
      ? "fetch_failed"
      : failureText.includes("invalid url")
        ? "invalid_url"
        : /timeout|timed out/.test(failureText)
          ? "timeout"
          : "other";
    const cause = error instanceof Error ? (error as Error & { cause?: unknown }).cause : undefined;
    const causeCode = typeof cause === "object" && cause !== null && "code" in cause && typeof cause.code === "string"
      ? cause.code.replace(/[^A-Za-z0-9_-]/g, "").slice(0, 40)
      : undefined;
    console.error("Contact submission persistence failed:", JSON.stringify({
      name: error instanceof Error ? error.name : "unknown",
      failureKind,
      causeCode,
    }));
    return sendJson(res, 503, { error: "The contact submission service is temporarily unavailable." });
  }
}
