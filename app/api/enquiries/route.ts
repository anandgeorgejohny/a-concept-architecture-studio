import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { saveEnquiry } from "@/lib/store";
import { studio } from "@/lib/data";

export const runtime = "nodejs";

// Simple in-memory rate limit: 5 enquiries / 10 minutes / IP.
const hits = new Map<string, number[]>();

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000);
  if (recent.length >= 5) {
    return NextResponse.json({ error: "Too many enquiries from this connection. Please WhatsApp the studio instead." }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try { body = await req.json(); } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: bots fill the hidden "website" field.
  if (clean(body.website, 200)) return NextResponse.json({ ok: true });

  const name = clean(body.name, 80);
  const phone = clean(body.phone, 20);
  const email = clean(body.email, 120);
  const projectType = clean(body.projectType, 60);
  const location = clean(body.location, 120);
  const message = clean(body.message, 2000);

  if (name.length < 2) return NextResponse.json({ error: "Please tell us your name." }, { status: 400 });
  if (!/^[+\d][\d\s\-()]{6,19}$/.test(phone)) return NextResponse.json({ error: "Please enter a valid phone / WhatsApp number." }, { status: 400 });
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return NextResponse.json({ error: "That email address does not look right." }, { status: 400 });
  if (message.length < 10) return NextResponse.json({ error: "Tell us a little more about your concept (at least 10 characters)." }, { status: 400 });

  const enquiry = { id: randomUUID(), name, phone, email: email || undefined, projectType: projectType || undefined, location: location || undefined, message, createdAt: new Date().toISOString() };
  let stored: string;
  try {
    stored = await saveEnquiry(enquiry);
  } catch {
    stored = "unavailable";
  }
  recent.push(now); hits.set(ip, recent);

  const waText = [
    `Hello A CONCEPT Architecture Studio! I'm ${name}.`,
    projectType ? `I'm dreaming of: ${projectType}.` : "",
    location ? `Project location: ${location}.` : "",
    message,
    `— ${name}, ${phone}`,
  ].filter(Boolean).join("\n");
  const whatsappUrl = `${studio.whatsapp}?text=${encodeURIComponent(waText)}`;

  return NextResponse.json({ ok: true, id: enquiry.id, stored, whatsappUrl }, { status: 201 });
}
