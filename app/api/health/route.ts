import { NextResponse } from "next/server";
export const dynamic = "force-dynamic";
/* Minimal public readiness only — no storage/admin configuration disclosure. */
export function GET() {
  return NextResponse.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
}
