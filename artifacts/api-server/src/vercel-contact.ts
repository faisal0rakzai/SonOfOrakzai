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
const foundationLogoUrl = "https://www.orakzai.org/orakzai-official-icon.png";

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

function buildConfirmationHtml(input: { name: string; topic: string; subject: string }) {
  const name = escapeHtml(input.name);
  const topic = escapeHtml(input.topic);
  const subject = escapeHtml(input.subject);

  return `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#f2f5f1;color:#18231c;font-family:Arial,Helvetica,sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#f2f5f1;padding:32px 12px;">
    <tr><td align="center">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:620px;background:#ffffff;border:1px solid #e1e8e1;border-radius:14px;overflow:hidden;">
        <tr><td style="height:6px;background:#76b900;font-size:0;line-height:0;">&nbsp;</td></tr>
        <tr><td style="padding:28px 32px 24px;">
          <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
            <td valign="middle" style="padding-right:15px;">
              <a href="https://www.orakzai.org/" style="text-decoration:none;">
                <img src="${foundationLogoUrl}" width="62" height="62" alt="Orakzai Foundation logo" style="display:block;width:62px;height:62px;border:0;outline:none;text-decoration:none;border-radius:10px;">
              </a>
            </td>
            <td valign="middle">
              <div style="font-size:20px;line-height:1.2;font-weight:700;letter-spacing:1.8px;color:#17231b;">ORAKZAI FOUNDATION</div>
              <div style="margin-top:6px;font-size:10px;line-height:1.4;letter-spacing:1.2px;color:#65804d;font-weight:700;">HUMANITARIAN &amp; COMMUNITY DEVELOPMENT</div>
            </td>
          </tr></table>
        </td></tr>
        <tr><td style="padding:0 32px;"><div style="height:1px;background:#e7ece7;font-size:0;line-height:0;">&nbsp;</div></td></tr>
        <tr><td style="padding:34px 32px 30px;">
          <div style="display:inline-block;padding:7px 11px;border:1px solid #dce9d0;border-radius:20px;background:#f5faef;color:#527d27;font-size:10px;line-height:1.2;font-weight:700;letter-spacing:1px;">INQUIRY RECEIVED</div>
          <h1 style="margin:20px 0 10px;font-size:26px;line-height:1.25;color:#17231b;font-weight:700;">Thank you for reaching out.</h1>
          <p style="margin:0 0 22px;font-size:16px;line-height:1.65;color:#4e5b51;">Dear ${name}, we have received your message through the Orakzai Foundation website.</p>
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#f7f9f6;border:1px solid #e6ece4;border-radius:9px;">
            <tr><td style="padding:17px 19px;">
              <div style="font-size:10px;line-height:1.4;letter-spacing:1.2px;color:#71806f;font-weight:700;">INQUIRY TOPIC</div>
              <div style="margin-top:5px;font-size:15px;line-height:1.5;color:#243328;font-weight:700;">${topic}</div>
              <div style="margin-top:14px;font-size:10px;line-height:1.4;letter-spacing:1.2px;color:#71806f;font-weight:700;">SUBJECT</div>
              <div style="margin-top:5px;font-size:15px;line-height:1.5;color:#243328;">${subject}</div>
            </td></tr>
          </table>
          <p style="margin:22px 0 0;font-size:14px;line-height:1.75;color:#536056;">This email confirms receipt only. It is not an approval, eligibility decision, promise of response time, funding, partnership, or commitment to provide assistance. If further communication is appropriate, our team may contact you using the details you provided.</p>
          <p style="margin:25px 0 0;font-size:14px;line-height:1.65;color:#455248;">With sincere regards,<br><strong style="font-size:16px;color:#17231b;">Orakzai Foundation Contact Team</strong><br><span style="font-size:12px;color:#71806f;">Official organizational communications</span></p>
          <p style="margin:20px 0 0;font-size:13px;line-height:1.8;color:#536056;">General inquiries: <a href="mailto:info@orakzai.org" style="color:#4b751f;text-decoration:underline;">info@orakzai.org</a><br>Reply to this email: <a href="mailto:support@orakzai.org" style="color:#4b751f;text-decoration:underline;">support@orakzai.org</a></p>
          <p style="margin:24px 0 0;"><a href="https://www.orakzai.org/" style="display:inline-block;padding:12px 18px;border-radius:6px;background:#76b900;color:#14200f;text-decoration:none;font-size:12px;line-height:1.3;font-weight:700;letter-spacing:.4px;">VISIT ORAKZAI.ORG</a></p>
        </td></tr>
        <tr><td style="padding:18px 32px;background:#17231b;">
          <div style="font-size:10px;line-height:1.6;letter-spacing:1px;color:#b5d394;font-weight:700;">ORAKZAI FOUNDATION</div>
          <div style="margin-top:5px;font-size:11px;line-height:1.7;color:#d5ddd5;">Building pathways towards human dignity, opportunity and sustainable community development.</div>
          <div style="margin-top:10px;font-size:10px;line-height:1.6;color:#aeb9b0;">&copy; 2026 Orakzai Foundation · <a href="https://www.orakzai.org/" style="color:#d5e8c4;text-decoration:underline;">www.orakzai.org</a></div>
        </td></tr>
      </table>
      <p style="max-width:580px;margin:14px auto 0;font-size:10px;line-height:1.6;color:#7b857d;text-align:center;">This is an automatically generated acknowledgment. If you received it unexpectedly, please contact <a href="mailto:info@orakzai.org" style="color:#5f704f;">info@orakzai.org</a>.</p>
    </td></tr>
  </table>
</body>
</html>`;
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
      text: [
        `Dear ${name},`,
        "",
        "Thank you for reaching out to Orakzai Foundation. We have received your message through our website.",
        `Inquiry topic: ${topic}`,
        `Subject: ${subject}`,
        "",
        "This email confirms receipt only. It is not an approval, eligibility decision, promise of response time, funding, partnership, or commitment to provide assistance. If further communication is appropriate, our team may contact you using the details you provided.",
        "",
        "With sincere regards,",
        "Orakzai Foundation Contact Team",
        "Official organizational communications",
        "info@orakzai.org",
        "Reply to this email: support@orakzai.org",
        "https://www.orakzai.org/",
        "",
        "This is an automatically generated acknowledgment. If you received it unexpectedly, please contact info@orakzai.org.",
      ].join("\n"),
      html: buildConfirmationHtml({ name, topic, subject }),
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
