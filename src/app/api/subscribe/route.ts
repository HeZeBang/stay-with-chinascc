import { NextRequest, NextResponse } from "next/server";
import { addSubscriber } from "@/lib/db";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  }

  const record = body as Record<string, unknown>;
  const name = typeof record.name === "string" ? record.name.trim() : "";
  const email = typeof record.email === "string" ? record.email.trim() : "";

  if (!EMAIL_RE.test(email) || email.length > 160) {
    return NextResponse.json(
      { error: "请输入有效的电子邮箱地址" },
      { status: 400 }
    );
  }

  try {
    const result = await addSubscriber(name, email);
    return NextResponse.json({ success: true, created: result.created });
  } catch (err) {
    console.error("POST /api/subscribe error:", err);
    return NextResponse.json({ error: "订阅失败" }, { status: 500 });
  }
}
