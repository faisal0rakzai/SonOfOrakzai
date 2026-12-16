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

function sendJson(res: any, status: number, payload: Record<string, unknown>) {
  res.status(status).setHeader("Cache-Control", "no-store").json(payload);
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
  const topic = categoryLabels[category];
  const storedSubject = `${topic}: ${subject.trim()}`;
  const storedMessage = [
    `Country: ${country.trim()}`,
    `Inquiry category: ${topic}`,
    "Contact privacy notice accepted: Yes",
    "",
    message.trim(),
  ].join("\n");

  try {
    // Load lazily so missing production database configuration becomes an explicit 503,
    // not a function-initialization crash or a false success.
    const [{ db }, { contactMessagesTable }] = await Promise.all([
      import("@workspace/db"),
      import("@workspace/db/schema/contact_messages"),
    ]);
    const [saved] = await db
      .insert(contactMessagesTable)
      .values({ name: name.trim(), email: email.trim(), phone: phone?.trim() || null, subject: storedSubject, message: storedMessage })
      .returning({ id: contactMessagesTable.id });

    return sendJson(res, 201, { message: "Inquiry received.", id: saved.id });
  } catch (error) {
    // Do not log request contents or personal data.
    console.error("Contact submission persistence failed:", error instanceof Error ? error.message : "unknown error");
    return sendJson(res, 503, { error: "The contact submission service is temporarily unavailable." });
  }
}
