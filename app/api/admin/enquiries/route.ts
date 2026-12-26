import { NextRequest, NextResponse } from "next/server";
import { timingSafeEqual } from "crypto";
import { listEnquiries } from "@/lib/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function authorised(req: NextRequest): boolean {
  const expected = process.env.ADMIN_TOKEN;
  if (!expected) return false;
  const given = req.headers.get("x-admin-token") || "";
  const a = Buffer.from(given), b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function GET(req: NextRequest) {
  if (!process.env.ADMIN_TOKEN) {
    return NextResponse.json(
      { error: "Admin is locked: set the ADMIN_TOKEN environment variable on the server to enable the enquiry inbox." },
      { status: 503 }
    );
  }
  if (!authorised(req)) return NextResponse.json({ error: "Invalid admin token." }, { status: 401 });
  const enquiries = await listEnquiries();
  return NextResponse.json({ enquiries, storage: process.env.DATABASE_URL ? "postgres" : "memory" });
}
