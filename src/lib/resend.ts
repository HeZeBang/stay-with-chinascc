import { Resend } from "resend";

const DEFAULT_FROM = "Stay with ChinaSCC <noreply@staywithchinascc.org>";

export interface EmailMessage {
  to: string | string[];
  subject: string;
  html: string;
  text?: string;
  replyTo?: string;
}

export function isResendConfigured(): boolean {
  return Boolean(process.env.RESEND_API_KEY);
}

export function getResendFrom(): string {
  return process.env.RESEND_FROM_EMAIL || DEFAULT_FROM;
}

export function getResendClient(): Resend | null {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return null;
  return new Resend(apiKey);
}

export async function sendEmail(message: EmailMessage): Promise<void> {
  const resend = getResendClient();
  if (!resend) {
    console.warn("RESEND_API_KEY is not configured; skipping email send.");
    return;
  }

  const { error } = await resend.emails.send({
    from: getResendFrom(),
    to: message.to,
    subject: message.subject,
    html: message.html,
    text: message.text,
    replyTo: message.replyTo,
  });

  if (error) {
    throw new Error(`Resend send failed: ${error.message}`);
  }
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function sendContactNotification(input: {
  name: string;
  replyEmail: string;
  subject: string;
  message: string;
  contactId: number;
}): Promise<void> {
  const notifyEmail = process.env.ADMIN_NOTIFY_EMAIL;
  if (!notifyEmail) {
    console.warn("ADMIN_NOTIFY_EMAIL is not configured; skipping contact notification.");
    return;
  }
  if (!isResendConfigured()) return;

  const safeName = escapeHtml(input.name);
  const safeEmail = escapeHtml(input.replyEmail);
  const safeSubject = escapeHtml(input.subject);
  const safeMessage = escapeHtml(input.message).replace(/\n/g, "<br />");

  await sendEmail({
    to: notifyEmail,
    replyTo: input.replyEmail,
    subject: `[Stay with ChinaSCC] 新的联系留言：${input.subject}`,
    text: [
      `新留言 #${input.contactId}`,
      `姓名：${input.name}`,
      `回复邮箱：${input.replyEmail}`,
      `主题：${input.subject}`,
      "",
      input.message,
    ].join("\n"),
    html: `
      <div style="font-family:system-ui,-apple-system,'Segoe UI',sans-serif;line-height:1.6;color:#2b2a2e;">
        <h2 style="margin:0 0 16px;font-size:18px;">Stay with ChinaSCC 新的联系留言</h2>
        <p style="margin:0 0 6px;"><strong>编号：</strong>#${input.contactId}</p>
        <p style="margin:0 0 6px;"><strong>姓名：</strong>${safeName}</p>
        <p style="margin:0 0 6px;"><strong>回复邮箱：</strong>${safeEmail}</p>
        <p style="margin:0 0 16px;"><strong>主题：</strong>${safeSubject}</p>
        <div style="padding:14px 16px;background:#f4f4f6;border-left:3px solid #ffcc00;white-space:normal;">${safeMessage}</div>
      </div>
    `,
  });
}
