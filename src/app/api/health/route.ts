import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(
    {
      status: "ok",
      timestamp: new Date().toISOString(),
      uptime: Number(process.uptime().toFixed(2)),
      service: "portfolio-api",
      version: "1.0.0",
    },
    {
      headers: {
        "Cache-Control": "no-store, max-age=0, must-revalidate",
        "X-API-Version": "1.0.0",
      },
    },
  );
}
