import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { saveEnquiry } from "@/lib/store";
import { studio } from "@/lib/data";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const noStore = { "Cache-Control": "no-store" };
// Simple in-memory rate limit: 5 enquiries / 10 minutes / IP (per instance).
const hits = new Map<string, number[]>();
const seenKeys = new Map<string, number>();

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const fail = (error: string, status: number, extra: Record<string, unknown> = {}) =>
  NextResponse.json({ ok: false, error, ...extra }, { status, headers: noStore });

export async function POST(req: NextRequest) {
  if (!(req.headers.get("content-type") || "").includes("application/json")) {
    return fail("Please send the enquiry as JSON.", 415);
  }
  const declared = Number(req.headers.get("content-length") || 0);
  if (declared > 16_384) return fail("That enquiry is too large. Please shorten the message.", 413);

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000);
  if (recent.length >= 5) {
    return fail("Too many enquiries from this connection. Please WhatsApp the studio instead.", 429);
  }

  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return fail("Invalid request.", 400); }
  if (JSON.stringify(body).length > 16_384) return fail("That enquiry is too large. Please shorten the message.", 413);

  // Honeypot: bots fill the hidden "website" field. Accept-and-drop quietly.
  if (clean(body.website, 200)) return NextResponse.json({ ok: true, delivery: "dropped" }, { status: 202, headers: noStore });

  const name = clean(body.name, 80);
  const phone = clean(body.phone, 20);
  const email = clean(body.email, 120);
  const projectType = clean(body.projectType, 60);
  const location = clean(body.location, 120);
  const message = clean(body.message, 2000);

  if (name.length < 2) return fail("Please tell us your name.", 400, { field: "name" });
  if (!/^[+\d][\d\s\-()]{6,19}$/.test(phone)) return fail("Please enter a valid phone / WhatsApp number.", 400, { field: "phone" });
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail("That email address does not look right.", 400, { field: "email" });
  if (message.length < 10) return fail("Tell us a little more about your concept (at least 10 characters).", 400, { field: "message" });

  // Idempotency: a double-tap / retry with the same key is not stored twice.
  const idem = clean(body.idempotencyKey, 80);
  if (idem) {
    for (const [k, t] of seenKeys) if (now - t > 10 * 60 * 1000) seenKeys.delete(k);
    if (seenKeys.has(idem)) {
      return NextResponse.json({ ok: true, delivery: "duplicate", durable: Boolean(process.env.DATABASE_URL) }, { status: 200, headers: noStore });
    }
  }

  const enquiry = { id: randomUUID(), name, phone, email: email || undefined, projectType: projectType || undefined, location: location || undefined, message, createdAt: new Date().toISOString() };
  const waText = [
    `Hello A CONCEPT Architecture Studio! I'm ${name}.`,
    projectType ? `I'm dreaming of: ${projectType}.` : "",
    location ? `Project location: ${location}.` : "",
    message,
    `— ${name}, ${phone}`,
  ].filter(Boolean).join("\n");
  const whatsappUrl = `${studio.whatsapp}?text=${encodeURIComponent(waText)}`;

  let stored: "postgres" | "memory";
  try {
    stored = await saveEnquiry(enquiry);
  } catch {
    // F-02: storage failure must never read as receipt. Offer WhatsApp handoff.
    return fail("We could not confirm delivery of your enquiry. Please retry, or send it on WhatsApp with your details pre-filled.", 503, { retryable: true, whatsappUrl });
  }
  recent.push(now); hits.set(ip, recent);
  if (idem) seenKeys.set(idem, now);

  if (stored === "postgres") {
    return NextResponse.json({ ok: true, id: enquiry.id, reference: enquiry.id.slice(0, 8), delivery: "stored", durable: true, whatsappUrl }, { status: 201, headers: noStore });
  }
  // No DATABASE_URL: held in server memory only — honest, not "received".
  return NextResponse.json({ ok: true, id: enquiry.id, reference: enquiry.id.slice(0, 8), delivery: "temporary", durable: false, whatsappUrl }, { status: 202, headers: noStore });
}
