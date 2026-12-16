import { NextRequest, NextResponse } from "next/server";
import { addContactMessage } from "@/lib/db";
import { sendContactNotification } from "@/lib/resend";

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
  const replyEmail =
    typeof record.replyEmail === "string" ? record.replyEmail.trim() : "";
  const subject =
    typeof record.subject === "string" ? record.subject.trim() : "";
  const message =
    typeof record.message === "string" ? record.message.trim() : "";

  if (!name || name.length > 100) {
    return NextResponse.json({ error: "请输入姓名（1-100字）" }, { status: 400 });
  }
  if (!EMAIL_RE.test(replyEmail) || replyEmail.length > 160) {
    return NextResponse.json({ error: "请输入有效的回复邮箱" }, { status: 400 });
  }
  if (!subject || subject.length > 160) {
    return NextResponse.json({ error: "请输入主题（1-160字）" }, { status: 400 });
  }
  if (!message || message.length > 4000) {
    return NextResponse.json({ error: "请输入消息内容（1-4000字）" }, { status: 400 });
  }

  try {
    const created = await addContactMessage({ name, replyEmail, subject, message });
    try {
      await sendContactNotification({
        name,
        replyEmail,
        subject,
        message,
        contactId: created.id,
      });
    } catch (err) {
      console.error("POST /api/contact notification email error:", err);
    }
    return NextResponse.json({ success: true, id: created.id }, { status: 201 });
  } catch (err) {
    console.error("POST /api/contact error:", err);
    return NextResponse.json({ error: "发送失败" }, { status: 500 });
  }
}
