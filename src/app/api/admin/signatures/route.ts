import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import {
  clearSeedSignatures,
  getAdminInbox,
  listAdminSignatures,
} from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status") || "all";

  const [signatures, inbox] = await Promise.all([
    listAdminSignatures(status),
    getAdminInbox(),
  ]);

  return NextResponse.json({
    signatures,
    messages: inbox.messages,
    subscriberCount: inbox.subscriberCount,
  });
}

export async function DELETE() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const removed = await clearSeedSignatures();
  return NextResponse.json({ success: true, removed });
}
