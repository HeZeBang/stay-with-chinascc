import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { CAMPAIGN_CONFIG, type LevelId, type RoleId } from "@/config/campaign";
import { createSignature, listPublicSignatures } from "@/lib/db";

export const dynamic = "force-dynamic";

const VALID_ROLES = new Set<RoleId>(CAMPAIGN_CONFIG.roles.map((r) => r.id));
const VALID_LEVELS = new Set<LevelId>(CAMPAIGN_CONFIG.levels.map((l) => l.id));
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const NO_EMAIL_WINDOW_MS = 10 * 60 * 1000;
const NO_EMAIL_MAX_PER_IP = 5;
const noEmailRateMap = new Map<string, number[]>();

function getClientIp(request: NextRequest): string {
  const fwd = request.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0]?.trim() || "unknown";
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function checkNoEmailRateLimit(ip: string): boolean {
  if (ip === "unknown") return true;
  const now = Date.now();
  const recent = (noEmailRateMap.get(ip) ?? []).filter(
    (t) => now - t < NO_EMAIL_WINDOW_MS
  );
  if (recent.length >= NO_EMAIL_MAX_PER_IP) {
    noEmailRateMap.set(ip, recent);
    return false;
  }
  recent.push(now);
  noEmailRateMap.set(ip, recent);
  return true;
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const q = searchParams.get("q") ?? "";
    const role = searchParams.get("role") ?? "all";
    const page = Number.parseInt(searchParams.get("page") ?? "1", 10) || 1;
    const limit = Number.parseInt(searchParams.get("limit") ?? "20", 10) || 20;
    const withQuoteOnly = searchParams.get("quotes") === "1";
    const sortMode =
      searchParams.get("sort") === "latest" ? "latest" : "featured";

    const data = await listPublicSignatures({
      q,
      role,
      page,
      limit,
      withQuoteOnly,
      sortMode,
    });

    return NextResponse.json(data, {
      headers: {
        "Cache-Control": "public, s-maxage=5, stale-while-revalidate=30",
      },
    });
  } catch (err) {
    console.error("GET /api/signatures error:", err);
    return NextResponse.json(
      { error: "Failed to load signatures" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  if (CAMPAIGN_CONFIG.signingClosed) {
    return NextResponse.json(
      { error: "Signing is currently closed" },
      { status: 403 }
    );
  }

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
  const fullName =
    typeof record.fullName === "string" ? record.fullName.trim() : "";
  const noEmail = record.noEmail === true;
  const rawEmail = typeof record.email === "string" ? record.email.trim() : "";
  const email = noEmail
    ? `noemail-${crypto.randomBytes(6).toString("hex")}@local.invalid`
    : rawEmail;
  const roleRaw = typeof record.role === "string" ? record.role : "supporter";
  const levelRaw = typeof record.level === "string" ? record.level : "";
  const titleOrg =
    typeof record.titleOrg === "string" ? record.titleOrg.trim() : "";
  const socialProfile =
    typeof record.socialProfile === "string"
      ? record.socialProfile.trim()
      : "";
  const message =
    typeof record.message === "string" ? record.message.trim() : "";
  const agreeTerms = record.agreeTerms === true;
  const showPublicly = record.showPublicly !== false;
  const showMessage = record.showMessage !== false;
  const showRoleBadge = record.showRoleBadge !== false;

  if (fullName.length < 1 || fullName.length > 100) {
    return NextResponse.json(
      { error: "请输入有效的全名（1-100个字符）" },
      { status: 400 }
    );
  }
  if (noEmail) {
    const ip = getClientIp(request);
    if (!checkNoEmailRateLimit(ip)) {
      return NextResponse.json(
        { error: "无邮箱签署请求过于频繁，请稍后再试或填写电子邮箱" },
        { status: 429 }
      );
    }
  } else if (!EMAIL_RE.test(email) || email.length > 160) {
    return NextResponse.json(
      { error: "请输入有效的电子邮箱地址" },
      { status: 400 }
    );
  }
  if (!VALID_ROLES.has(roleRaw as RoleId)) {
    return NextResponse.json({ error: "无效的身份类别" }, { status: 400 });
  }
  if (titleOrg.length < 1 || titleOrg.length > 140) {
    return NextResponse.json(
      { error: "请输入您的头衔或组织名称（必填）" },
      { status: 400 }
    );
  }
  if (message.length > 2000) {
    return NextResponse.json(
      { error: "留言长度不能超过 2,000 个字符" },
      { status: 400 }
    );
  }
  if (!agreeTerms) {
    return NextResponse.json(
      { error: "请勾选同意公开信与隐私声明" },
      { status: 400 }
    );
  }

  const role = roleRaw as RoleId;
  const level =
    levelRaw && VALID_LEVELS.has(levelRaw as LevelId)
      ? (levelRaw as LevelId)
      : null;

  try {
    const created = await createSignature({
      fullName,
      email,
      role,
      level,
      titleOrg,
      socialProfile,
      message,
      agreeTerms,
      showPublicly,
      showMessage,
      showRoleBadge,
      status: CAMPAIGN_CONFIG.requireModeration ? "pending" : "approved",
    });

    return NextResponse.json(
      {
        success: true,
        id: created.id,
        status: created.status,
        withdrawalCode: created.withdrawalCode,
        email,
        createdAt: created.createdAt,
      },
      { status: 201 }
    );
  } catch (err) {
    if (err instanceof Error && err.message === "DUPLICATE_EMAIL") {
      return NextResponse.json(
        { error: "该电子邮箱已经签署过此公开信。如需撤回请前往隐私与撤回页面。" },
        { status: 409 }
      );
    }
    console.error("POST /api/signatures error:", err);
    return NextResponse.json(
      { error: "服务器提交失败，请稍后重试" },
      { status: 500 }
    );
  }
}
