import { NextRequest, NextResponse } from "next/server";
import { timingSafeEqual } from "crypto";
import { listEnquiries } from "@/lib/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
const noStore = { "Cache-Control": "no-store" };

function authorised(req: NextRequest): boolean {
  const expected = process.env.ADMIN_TOKEN;
  if (!expected) return false;
  const given = req.headers.get("x-admin-token") || "";
  const a = Buffer.from(given), b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function GET(req: NextRequest) {
  if (!process.env.ADMIN_TOKEN) {
    return NextResponse.json({ error: "Admin inbox is not enabled on this server." }, { status: 503, headers: noStore });
  }
  if (!authorised(req)) return NextResponse.json({ error: "Invalid admin token." }, { status: 401, headers: noStore });
  try {
    const enquiries = await listEnquiries();
    return NextResponse.json({ enquiries, storage: process.env.DATABASE_URL ? "postgres" : "memory" }, { headers: noStore });
  } catch {
    return NextResponse.json({ error: "Could not load enquiries right now." }, { status: 503, headers: noStore });
  }
}
