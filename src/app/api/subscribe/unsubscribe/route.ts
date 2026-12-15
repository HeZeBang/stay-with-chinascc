import { NextRequest, NextResponse } from "next/server";
import { removeSubscriber } from "@/lib/db";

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
  const email = typeof record.email === "string" ? record.email.trim() : "";

  if (!EMAIL_RE.test(email) || email.length > 160) {
    return NextResponse.json(
      { error: "请输入有效的电子邮箱地址" },
      { status: 400 }
    );
  }

  try {
    const removed = await removeSubscriber(email);
    if (!removed) {
      return NextResponse.json(
        { error: "未找到该邮箱的订阅记录" },
        { status: 404 }
      );
    }
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("POST /api/subscribe/unsubscribe error:", err);
    return NextResponse.json({ error: "退订失败" }, { status: 500 });
  }
}
