import { NextRequest, NextResponse } from "next/server";
import { CAMPAIGN_CONFIG, type LevelId, type RoleId } from "@/config/campaign";
import {
  getSignatureByCredentials,
  updateSignatureByCredentials,
} from "@/lib/db";

const VALID_ROLES = new Set<RoleId>(CAMPAIGN_CONFIG.roles.map((r) => r.id));
const VALID_LEVELS = new Set<LevelId>(CAMPAIGN_CONFIG.levels.map((l) => l.id));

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

  const info = await getSignatureByCredentials(email, withdrawalCode);
  if (!info) {
    return NextResponse.json(
      { error: "未找到匹配的签名记录，请检查邮箱与撤回代码是否正确" },
      { status: 404 }
    );
  }

  return NextResponse.json({ signature: info });
}

export async function PATCH(request: NextRequest) {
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
  const fullName =
    typeof record.fullName === "string" ? record.fullName.trim() : "";
  const roleRaw = typeof record.role === "string" ? record.role : "";
  const levelRaw = typeof record.level === "string" ? record.level : "";
  const titleOrg =
    typeof record.titleOrg === "string" ? record.titleOrg.trim() : "";
  const showPublicly = record.showPublicly === true;
  const showMessage = record.showMessage === true;
  const showRoleBadge = record.showRoleBadge === true;

  if (!email || !withdrawalCode) {
    return NextResponse.json(
      { error: "请提供签署时的电子邮箱和私人撤回代码" },
      { status: 400 }
    );
  }
  if (fullName.length < 1 || fullName.length > 100) {
    return NextResponse.json(
      { error: "请输入有效的姓名 / 署名（1-100字）" },
      { status: 400 }
    );
  }
  if (!VALID_ROLES.has(roleRaw as RoleId)) {
    return NextResponse.json({ error: "无效的身份类别" }, { status: 400 });
  }
  if (titleOrg.length < 1 || titleOrg.length > 140) {
    return NextResponse.json(
      { error: "请输入有效的头衔 / 院校或组织（1-140字）" },
      { status: 400 }
    );
  }

  const role = roleRaw as RoleId;
  const level =
    levelRaw && VALID_LEVELS.has(levelRaw as LevelId)
      ? (levelRaw as LevelId)
      : null;

  const updated = await updateSignatureByCredentials({
    email,
    withdrawalCode,
    fullName,
    role,
    level,
    titleOrg,
    showPublicly,
    showMessage,
    showRoleBadge,
  });

  if (!updated) {
    return NextResponse.json(
      { error: "未找到匹配的签名记录，请检查邮箱与撤回代码是否正确" },
      { status: 404 }
    );
  }

  return NextResponse.json({ success: true });
}
