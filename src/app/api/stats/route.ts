import { NextResponse } from "next/server";
import { CAMPAIGN_CONFIG } from "@/config/campaign";
import { getStats } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const stats = await getStats(CAMPAIGN_CONFIG.organizationTotalHeadcount);
    return NextResponse.json(stats, {
      headers: { "Cache-Control": "public, s-maxage=5, stale-while-revalidate=30" },
    });
  } catch (err) {
    console.error("GET /api/stats error:", err);
    return NextResponse.json({ error: "Failed to load stats" }, { status: 500 });
  }
}
