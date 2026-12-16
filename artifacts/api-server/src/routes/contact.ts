import { Router, type IRouter } from "express";
import { db, contactMessagesTable } from "@workspace/db";
import { SubmitContactBody } from "@workspace/api-zod";

const router: IRouter = Router();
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

router.post("/contact", async (req, res): Promise<void> => {
  if (typeof req.body?.website === "string" && req.body.website.trim()) {
    res.status(202).json({ message: "Inquiry received." });
    return;
  }

  const parsed = SubmitContactBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Please review the required contact fields and try again." });
    return;
  }

  const country = req.body.country;
  const category = req.body.category;
  if (typeof country !== "string" || country.trim().length < 2 || country.length > 100 || typeof category !== "string" || !Object.hasOwn(categoryLabels, category) || req.body.consent !== true) {
    res.status(400).json({ error: "Country, inquiry topic and privacy consent are required." });
    return;
  }

  const { name, email, phone, subject, message } = parsed.data;
  if (name.trim().length < 2 || name.length > 120 || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || subject.trim().length < 4 || subject.length > 160 || message.trim().length < 20 || message.length > 5000 || (phone && phone.length > 50)) {
    res.status(400).json({ error: "One or more fields are outside the allowed length." });
    return;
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

  const [msg] = await db
    .insert(contactMessagesTable)
    .values({
      name: name.trim(),
      email: email.trim(),
      phone: phone?.trim() || null,
      subject: storedSubject,
      message: storedMessage,
    })
    .returning();

  res.status(201).json({
    id: msg.id,
    name: msg.name,
    email: msg.email,
    phone: msg.phone,
    subject: msg.subject,
    message: msg.message,
    createdAt: msg.createdAt.toISOString(),
  });
});

export default router;
