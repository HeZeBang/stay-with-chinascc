import { NextRequest, NextResponse } from "next/server";
import { withdrawSignature } from "@/lib/db";

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload" }, { status: 400 });
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const record = body as Record<string, unknown>;
  const email = typeof record.email === "string" ? record.email.trim() : "";
  const withdrawalCode =
    typeof record.withdrawalCode === "string"
      ? record.withdrawalCode.trim()
      : "";

  if (!email || !withdrawalCode) {
    return NextResponse.json(
      { error: "请提供签署时的电子邮箱和私人撤回代码" },
      { status: 400 }
    );
  }

  const deleted = await withdrawSignature(email, withdrawalCode);
  if (!deleted) {
    return NextResponse.json(
      { error: "未找到匹配的签名记录，请检查邮箱与撤回代码是否正确" },
      { status: 404 }
    );
  }

  return NextResponse.json({ success: true });
}
