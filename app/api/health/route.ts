import { NextResponse } from "next/server";
export const dynamic = "force-dynamic";
export function GET() {
  return NextResponse.json({
    ok: true,
    service: "a-concept-architecture-studio",
    time: new Date().toISOString(),
    storage: process.env.DATABASE_URL ? "postgres" : "memory",
    adminConfigured: Boolean(process.env.ADMIN_TOKEN),
  });
}
