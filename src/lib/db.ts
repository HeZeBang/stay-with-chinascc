import { neon, type NeonQueryFunction } from "@neondatabase/serverless";
import crypto from "crypto";
import type { LevelId, RoleId } from "@/config/campaign";

export type SignatureStatus = "approved" | "pending" | "rejected";

export interface PublicSignature {
  id: number;
  fullName: string;
  role: RoleId;
  level: LevelId | null;
  titleOrg: string;
  message: string | null;
  showRoleBadge: boolean;
  featuredOrder: number;
  isSeed: boolean;
  createdAt: string;
}

export interface AdminSignature extends PublicSignature {
  email: string;
  socialProfile: string | null;
  agreeTerms: boolean;
  showPublicly: boolean;
  showMessage: boolean;
  status: SignatureStatus;
  withdrawalCode: string;
}

export interface StatsResponse {
  total: number;
  byRole: Record<RoleId, number>;
  byLevel: Record<LevelId, number>;
  competitorCount: number;
  competitorPercent: number;
  updatedAt: string;
}

type SqlClient = NeonQueryFunction<false, false>;

declare global {
  var __petitionSql_v1: SqlClient | undefined;
  var __petitionInit_v1: Promise<void> | undefined;
}

function getConnectionString(): string {
  const url =
    process.env.DATABASE_URL ||
    process.env.POSTGRES_URL ||
    process.env.POSTGRES_PRISMA_URL;
  if (!url) {
    throw new Error(
      "DATABASE_URL (or POSTGRES_URL) environment variable is not set."
    );
  }
  return url;
}

function getSql(): SqlClient {
  if (!global.__petitionSql_v1) {
    global.__petitionSql_v1 = neon(getConnectionString());
  }
  return global.__petitionSql_v1;
}

function toIsoString(val: unknown): string {
  if (val instanceof Date) return val.toISOString();
  if (typeof val === "string") {
    const parsed = Date.parse(val);
    return Number.isNaN(parsed) ? val : new Date(parsed).toISOString();
  }
  return new Date().toISOString();
}

async function ensureDb(): Promise<SqlClient> {
  const sql = getSql();
  if (!global.__petitionInit_v1) {
    global.__petitionInit_v1 = initSchemaAndSeed(sql).catch((err) => {
      global.__petitionInit_v1 = undefined;
      throw err;
    });
  }
  await global.__petitionInit_v1;
  return sql;
}

async function initSchemaAndSeed(sql: SqlClient): Promise<void> {
  await sql.transaction([
    sql`
      CREATE TABLE IF NOT EXISTS signatures (
        id SERIAL PRIMARY KEY,
        full_name TEXT NOT NULL,
        email TEXT NOT NULL,
        email_hash TEXT NOT NULL UNIQUE,
        role TEXT NOT NULL,
        level TEXT,
        title_org TEXT NOT NULL,
        social_profile TEXT,
        message TEXT,
        agree_terms BOOLEAN NOT NULL DEFAULT TRUE,
        show_publicly BOOLEAN NOT NULL DEFAULT TRUE,
        show_message BOOLEAN NOT NULL DEFAULT TRUE,
        show_role_badge BOOLEAN NOT NULL DEFAULT TRUE,
        status TEXT NOT NULL DEFAULT 'approved',
        featured_order INTEGER NOT NULL DEFAULT 0,
        is_seed BOOLEAN NOT NULL DEFAULT FALSE,
        withdrawal_code TEXT NOT NULL,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `,
    sql`
      CREATE INDEX IF NOT EXISTS idx_signatures_status_public
        ON signatures(status, show_publicly, featured_order DESC, id DESC)
    `,
    sql`
      CREATE INDEX IF NOT EXISTS idx_signatures_role
        ON signatures(role)
    `,
    sql`
      CREATE TABLE IF NOT EXISTS subscribers (
        id SERIAL PRIMARY KEY,
        name TEXT,
        email TEXT NOT NULL UNIQUE,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `,
    sql`
      CREATE TABLE IF NOT EXISTS contact_messages (
        id SERIAL PRIMARY KEY,
        name TEXT NOT NULL,
        reply_email TEXT NOT NULL,
        subject TEXT NOT NULL,
        message TEXT NOT NULL,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `,
  ]);

  // Migrate any legacy role names from earlier schema versions
  await sql.transaction([
    sql`UPDATE signatures SET role = 'competitor' WHERE role IN ('current_employee', 'former_employee', 'current_student', 'alumni')`,
    sql`UPDATE signatures SET role = 'faculty' WHERE role = 'partner'`,
    sql`UPDATE signatures SET role = 'supporter' WHERE role = 'shareholder'`,
  ]);

  await seedInitialData(sql);
}

export function hashEmail(email: string): string {
  return crypto
    .createHash("sha256")
    .update(email.trim().toLowerCase())
    .digest("hex");
}

export function generateWithdrawalCode(): string {
  const bytes = crypto.randomBytes(6).toString("hex").toUpperCase();
  return `SCC-${bytes.slice(0, 4)}-${bytes.slice(4, 8)}-${bytes.slice(8, 12)}`;
}

async function seedInitialData(sql: SqlClient): Promise<void> {
  const countRows = (await sql`SELECT COUNT(*)::int AS cnt FROM signatures`) as {
    cnt: number;
  }[];
  if ((countRows[0]?.cnt ?? 0) > 0) return;

  const seedRows: {
    fullName: string;
    role: RoleId;
    level: LevelId | null;
    titleOrg: string;
    message: string | null;
    featuredOrder: number;
    createdAt: string;
  }[] = [
    {
      fullName: "陈志远",
      role: "competitor",
      level: "sr_manager",
      titleOrg: "往届 ISC 超算竞赛冠军队员 · 北京大学校友",
      message:
        "科学属于全人类。每一支高校队伍付出的都是数月日夜的集群调优与代码汗水，值得公开、公正、依规的程序对待。",
      featuredOrder: 100,
      createdAt: "2026-12-16T08:10:00.000Z",
    },
    {
      fullName: "周文博",
      role: "faculty",
      level: "svp_vp",
      titleOrg: "高校超算竞赛指导教师 · 清华大学",
      message:
        "从 2026 年 9 支中国大陆高校队伍参赛到本届入围名单被静默删除，没有任何正式说明无法让人信服。请公开规则依据。",
      featuredOrder: 99,
      createdAt: "2026-12-16T08:25:00.000Z",
    },
    {
      fullName: "林思远",
      role: "competitor",
      level: "senior",
      titleOrg: "本科生超算队队员 · 中山大学",
      message:
        "我们通宵调试 MPI 与 GPU 基准测试，不是为了在毫无告知的情况下从名单里悄无声息地消失。",
      featuredOrder: 98,
      createdAt: "2026-12-16T08:40:00.000Z",
    },
    {
      fullName: "王若愚",
      role: "competitor",
      level: "principal",
      titleOrg: "研究生超算队队员 · 浙江大学",
      message:
        "如果取消资格确实存在明确的规则或法律依据，请光明磊落写出来，而不是静默删除页面记录。",
      featuredOrder: 97,
      createdAt: "2026-12-16T09:05:00.000Z",
    },
    {
      fullName: "Dr. Alex Mercer",
      role: "supporter",
      level: "director",
      titleOrg: "HPC Systems Architect & Former SCC Judge",
      message:
        "International student competitions thrive on openness and due process. Silent removals hurt the entire HPC community.",
      featuredOrder: 96,
      createdAt: "2026-12-16T09:18:00.000Z",
    },
    {
      fullName: "张明哲",
      role: "supporter",
      level: "sr_director",
      titleOrg: "国家超算中心资深系统工程师",
      message:
        "从去年 APAC-SCC 无禁运限制下的算力突遭撤销，到今年 ISC 静默移出名单，必须建立透明、无歧视的赛事准入机制。",
      featuredOrder: 95,
      createdAt: "2026-12-16T09:32:00.000Z",
    },
    {
      fullName: "赵一鸣",
      role: "competitor",
      level: "distinguished",
      titleOrg: "博士后研究员 · 往届 SCC 队长",
      message:
        "International 的承诺意味着胜负取决于技术能力与工程协作，而非国籍与地域。",
      featuredOrder: 0,
      createdAt: "2026-12-16T10:02:00.000Z",
    },
    {
      fullName: "李心怡",
      role: "supporter",
      level: "ic1_ic2",
      titleOrg: "开源科学计算社区贡献者",
      message: "支持学生争取程序正义与公开透明！Stay with ChinaSCC。",
      featuredOrder: 0,
      createdAt: "2026-12-16T10:15:00.000Z",
    },
    {
      fullName: "黄子轩",
      role: "competitor",
      level: "senior",
      titleOrg: "超算社团成员 · 上海交通大学",
      message: "希望国际超算竞赛保留一片纯粹属于技术与学术的净土。",
      featuredOrder: 0,
      createdAt: "2026-12-16T10:28:00.000Z",
    },
    {
      fullName: "Prof. Kenji Sato",
      role: "faculty",
      level: "svp_vp",
      titleOrg: "University HPC Research Lab Advisor",
      message:
        "Students dedicate months to open science and reproducible benchmarks. They deserve clear written communication.",
      featuredOrder: 0,
      createdAt: "2026-12-16T10:45:00.000Z",
    },
  ];

  await sql.transaction((tx) =>
    seedRows.map((s, idx) => {
      const fakeEmail = `seed-${idx + 1}@example.invalid`;
      return tx`
        INSERT INTO signatures (
          full_name, email, email_hash, role, level, title_org,
          social_profile, message, agree_terms, show_publicly,
          show_message, show_role_badge, status, featured_order,
          is_seed, withdrawal_code, created_at
        ) VALUES (
          ${s.fullName},
          ${fakeEmail},
          ${hashEmail(fakeEmail)},
          ${s.role},
          ${s.level},
          ${s.titleOrg},
          NULL,
          ${s.message},
          TRUE,
          TRUE,
          TRUE,
          TRUE,
          'approved',
          ${s.featuredOrder},
          TRUE,
          ${`SEED-${String(idx + 1).padStart(4, "0")}`},
          ${s.createdAt}
        )
        ON CONFLICT (email_hash) DO NOTHING
      `;
    })
  );
}

export async function getStats(totalHeadcount: number): Promise<StatsResponse> {
  const sql = await ensureDb();

  const roleRows = (await sql`
    SELECT role, COUNT(*)::int AS cnt
    FROM signatures
    WHERE status = 'approved'
    GROUP BY role
  `) as { role: RoleId; cnt: number }[];

  const byRole: Record<RoleId, number> = {
    competitor: 0,
    students: 0,
    faculty: 0,
    industry: 0,
    supporter: 0,
  };

  let total = 0;
  for (const r of roleRows) {
    const cnt = Number(r.cnt);
    if (r.role in byRole) {
      byRole[r.role] = cnt;
    }
    total += cnt;
  }

  const levelRows = (await sql`
    SELECT level, COUNT(*)::int AS cnt
    FROM signatures
    WHERE status = 'approved' AND level IS NOT NULL AND level != ''
    GROUP BY level
  `) as { level: LevelId; cnt: number }[];

  const byLevel: Record<LevelId, number> = {
    svp_vp: 0,
    sr_director: 0,
    director: 0,
    sr_manager: 0,
    distinguished: 0,
    principal: 0,
    senior: 0,
    ic1_ic2: 0,
  };

  for (const l of levelRows) {
    if (l.level in byLevel) {
      byLevel[l.level] = Number(l.cnt);
    }
  }

  const competitorCount = byRole.competitor + byRole.students;
  const competitorPercent =
    totalHeadcount > 0
      ? Number(((competitorCount / totalHeadcount) * 100).toFixed(2))
      : 0;

  return {
    total,
    byRole,
    byLevel,
    competitorCount,
    competitorPercent,
    updatedAt: new Date().toISOString(),
  };
}

export async function listPublicSignatures(params: {
  q?: string;
  role?: string;
  page?: number;
  limit?: number;
  withQuoteOnly?: boolean;
  sortMode?: "featured" | "latest";
}): Promise<{
  items: PublicSignature[];
  total: number;
  page: number;
  totalPages: number;
}> {
  const sql = await ensureDb();
  const limit = Math.min(Math.max(params.limit ?? 20, 1), 100);
  const page = Math.max(params.page ?? 1, 1);
  const offset = (page - 1) * limit;

  const where: string[] = ["status = 'approved'", "show_publicly = TRUE"];
  const args: unknown[] = [];

  if (params.role && params.role !== "all") {
    args.push(params.role);
    where.push(`role = $${args.length}`);
  }

  if (params.withQuoteOnly) {
    where.push(
      "show_message = TRUE AND message IS NOT NULL AND TRIM(message) != ''"
    );
  }

  if (params.q && params.q.trim()) {
    const pattern = `%${params.q.trim()}%`;
    args.push(pattern);
    const pIdx = args.length;
    where.push(
      `(full_name ILIKE $${pIdx} OR title_org ILIKE $${pIdx} OR (show_message = TRUE AND message ILIKE $${pIdx}))`
    );
  }

  const whereSql = where.join(" AND ");
  const countRows = (await sql.query(
    `SELECT COUNT(*)::int AS cnt FROM signatures WHERE ${whereSql}`,
    args
  )) as { cnt: number }[];
  const totalCount = Number(countRows[0]?.cnt ?? 0);

  const orderBy =
    params.sortMode === "latest"
      ? "created_at DESC, id DESC"
      : "featured_order DESC, created_at DESC, id DESC";

  const limitIdx = args.length + 1;
  const offsetIdx = args.length + 2;
  const rows = (await sql.query(
    `SELECT id, full_name, role, level, title_org, message, show_message, show_role_badge, featured_order, is_seed, created_at
     FROM signatures
     WHERE ${whereSql}
     ORDER BY ${orderBy}
     LIMIT $${limitIdx} OFFSET $${offsetIdx}`,
    [...args, limit, offset]
  )) as {
    id: number;
    full_name: string;
    role: RoleId;
    level: LevelId | null;
    title_org: string;
    message: string | null;
    show_message: boolean;
    show_role_badge: boolean;
    featured_order: number;
    is_seed: boolean;
    created_at: Date | string;
  }[];

  const items: PublicSignature[] = rows.map((r) => ({
    id: Number(r.id),
    fullName: r.full_name,
    role: r.role,
    level: r.level,
    titleOrg: r.title_org,
    message: r.show_message ? r.message : null,
    showRoleBadge: Boolean(r.show_role_badge),
    featuredOrder: Number(r.featured_order),
    isSeed: Boolean(r.is_seed),
    createdAt: toIsoString(r.created_at),
  }));

  const totalPages = Math.max(1, Math.ceil(totalCount / limit));

  return {
    items,
    total: totalCount,
    page: Math.min(page, totalPages),
    totalPages,
  };
}

export async function createSignature(input: {
  fullName: string;
  email: string;
  role: RoleId;
  level?: LevelId | null;
  titleOrg: string;
  socialProfile?: string;
  message?: string;
  agreeTerms: boolean;
  showPublicly: boolean;
  showMessage: boolean;
  showRoleBadge: boolean;
  status: SignatureStatus;
}): Promise<{
  id: number;
  withdrawalCode: string;
  status: SignatureStatus;
  createdAt: string;
}> {
  const sql = await ensureDb();
  const normalizedEmail = input.email.trim().toLowerCase();
  const eHash = hashEmail(normalizedEmail);

  const existing = (await sql`
    SELECT id FROM signatures WHERE email_hash = ${eHash} LIMIT 1
  `) as { id: number }[];

  if (existing.length > 0) {
    throw new Error("DUPLICATE_EMAIL");
  }

  const withdrawalCode = generateWithdrawalCode();
  const createdAt = new Date().toISOString();

  try {
    const inserted = (await sql`
      INSERT INTO signatures (
        full_name, email, email_hash, role, level, title_org,
        social_profile, message, agree_terms, show_publicly,
        show_message, show_role_badge, status, featured_order,
        is_seed, withdrawal_code, created_at
      ) VALUES (
        ${input.fullName.trim()},
        ${normalizedEmail},
        ${eHash},
        ${input.role},
        ${input.level || null},
        ${input.titleOrg.trim()},
        ${input.socialProfile?.trim() || null},
        ${input.message?.trim() || null},
        ${input.agreeTerms},
        ${input.showPublicly},
        ${input.showPublicly && input.showMessage},
        ${input.showRoleBadge},
        ${input.status},
        0,
        FALSE,
        ${withdrawalCode},
        ${createdAt}
      )
      RETURNING id
    `) as { id: number }[];

    return {
      id: Number(inserted[0].id),
      withdrawalCode,
      status: input.status,
      createdAt,
    };
  } catch (err) {
    if (err && typeof err === "object" && "code" in err && err.code === "23505") {
      throw new Error("DUPLICATE_EMAIL");
    }
    throw err;
  }
}

export async function withdrawSignature(
  email: string,
  withdrawalCode: string
): Promise<boolean> {
  const sql = await ensureDb();
  const eHash = hashEmail(email);
  const code = withdrawalCode.trim().toUpperCase();

  const deleted = (await sql`
    DELETE FROM signatures
    WHERE email_hash = ${eHash} AND UPPER(withdrawal_code) = ${code}
    RETURNING id
  `) as { id: number }[];

  return deleted.length > 0;
}

export interface EditableSignatureInfo {
  fullName: string;
  role: RoleId;
  level: LevelId | null;
  titleOrg: string;
  showPublicly: boolean;
  showMessage: boolean;
  showRoleBadge: boolean;
}

export async function getSignatureByCredentials(
  email: string,
  withdrawalCode: string
): Promise<EditableSignatureInfo | null> {
  const sql = await ensureDb();
  const eHash = hashEmail(email);
  const code = withdrawalCode.trim().toUpperCase();

  const rows = (await sql`
    SELECT full_name, role, level, title_org, show_publicly, show_message, show_role_badge
    FROM signatures
    WHERE email_hash = ${eHash} AND UPPER(withdrawal_code) = ${code}
    LIMIT 1
  `) as {
    full_name: string;
    role: RoleId;
    level: LevelId | null;
    title_org: string;
    show_publicly: boolean;
    show_message: boolean;
    show_role_badge: boolean;
  }[];

  const r = rows[0];
  if (!r) return null;

  return {
    fullName: r.full_name,
    role: r.role,
    level: r.level,
    titleOrg: r.title_org,
    showPublicly: Boolean(r.show_publicly),
    showMessage: Boolean(r.show_message),
    showRoleBadge: Boolean(r.show_role_badge),
  };
}

export async function updateSignatureByCredentials(input: {
  email: string;
  withdrawalCode: string;
  fullName: string;
  role: RoleId;
  level: LevelId | null;
  titleOrg: string;
  showPublicly: boolean;
  showMessage: boolean;
  showRoleBadge: boolean;
}): Promise<boolean> {
  const sql = await ensureDb();
  const eHash = hashEmail(input.email);
  const code = input.withdrawalCode.trim().toUpperCase();

  const updated = (await sql`
    UPDATE signatures
    SET
      full_name = ${input.fullName.trim()},
      role = ${input.role},
      level = ${input.level},
      title_org = ${input.titleOrg.trim()},
      show_publicly = ${input.showPublicly},
      show_message = ${input.showPublicly && input.showMessage},
      show_role_badge = ${input.showRoleBadge},
      featured_order = 0
    WHERE email_hash = ${eHash} AND UPPER(withdrawal_code) = ${code}
    RETURNING id
  `) as { id: number }[];

  return updated.length > 0;
}

export async function removeSubscriber(email: string): Promise<boolean> {
  const sql = await ensureDb();
  const normalizedEmail = email.trim().toLowerCase();
  const deleted = (await sql`
    DELETE FROM subscribers
    WHERE email = ${normalizedEmail}
    RETURNING id
  `) as { id: number }[];
  return deleted.length > 0;
}

export async function addSubscriber(
  name: string,
  email: string
): Promise<{ created: boolean }> {
  const sql = await ensureDb();
  const normalizedEmail = email.trim().toLowerCase();

  const inserted = (await sql`
    INSERT INTO subscribers (name, email, created_at)
    VALUES (${name.trim() || null}, ${normalizedEmail}, ${new Date().toISOString()})
    ON CONFLICT (email) DO NOTHING
    RETURNING id
  `) as { id: number }[];

  return { created: inserted.length > 0 };
}

export async function addContactMessage(input: {
  name: string;
  replyEmail: string;
  subject: string;
  message: string;
}): Promise<{ id: number }> {
  const sql = await ensureDb();
  const inserted = (await sql`
    INSERT INTO contact_messages (name, reply_email, subject, message, created_at)
    VALUES (
      ${input.name.trim()},
      ${input.replyEmail.trim().toLowerCase()},
      ${input.subject.trim()},
      ${input.message.trim()},
      ${new Date().toISOString()}
    )
    RETURNING id
  `) as { id: number }[];

  return { id: Number(inserted[0].id) };
}

// --- Admin helpers ---
export async function listAdminSignatures(
  statusFilter?: string
): Promise<AdminSignature[]> {
  const sql = await ensureDb();

  const rows = (
    statusFilter && statusFilter !== "all"
      ? await sql`
          SELECT * FROM signatures
          WHERE status = ${statusFilter}
          ORDER BY created_at DESC, id DESC
          LIMIT 200
        `
      : await sql`
          SELECT * FROM signatures
          ORDER BY created_at DESC, id DESC
          LIMIT 200
        `
  ) as {
    id: number;
    full_name: string;
    email: string;
    role: RoleId;
    level: LevelId | null;
    title_org: string;
    social_profile: string | null;
    message: string | null;
    agree_terms: boolean;
    show_publicly: boolean;
    show_message: boolean;
    show_role_badge: boolean;
    status: SignatureStatus;
    featured_order: number;
    is_seed: boolean;
    withdrawal_code: string;
    created_at: Date | string;
  }[];

  return rows.map((r) => ({
    id: Number(r.id),
    fullName: r.full_name,
    email: r.email,
    role: r.role,
    level: r.level,
    titleOrg: r.title_org,
    socialProfile: r.social_profile,
    message: r.message,
    agreeTerms: Boolean(r.agree_terms),
    showPublicly: Boolean(r.show_publicly),
    showMessage: Boolean(r.show_message),
    showRoleBadge: Boolean(r.show_role_badge),
    status: r.status,
    featuredOrder: Number(r.featured_order),
    isSeed: Boolean(r.is_seed),
    withdrawalCode: r.withdrawal_code,
    createdAt: toIsoString(r.created_at),
  }));
}

export async function updateSignatureStatus(
  id: number,
  updates: {
    status?: SignatureStatus;
    featuredOrder?: number;
    showPublicly?: boolean;
    showMessage?: boolean;
    showRoleBadge?: boolean;
  }
): Promise<boolean> {
  const sql = await ensureDb();
  const sets: string[] = [];
  const args: unknown[] = [];

  if (updates.status) {
    args.push(updates.status);
    sets.push(`status = $${args.length}`);
  }
  if (typeof updates.featuredOrder === "number") {
    args.push(updates.featuredOrder);
    sets.push(`featured_order = $${args.length}`);
  }
  if (typeof updates.showPublicly === "boolean") {
    args.push(updates.showPublicly);
    sets.push(`show_publicly = $${args.length}`);
    if (!updates.showPublicly) {
      sets.push(`show_message = FALSE`);
    }
  }
  if (typeof updates.showMessage === "boolean") {
    args.push(updates.showMessage);
    sets.push(`show_message = $${args.length}`);
  }
  if (typeof updates.showRoleBadge === "boolean") {
    args.push(updates.showRoleBadge);
    sets.push(`show_role_badge = $${args.length}`);
  }
  if (sets.length === 0) return false;

  args.push(id);
  const updated = (await sql.query(
    `UPDATE signatures SET ${sets.join(", ")} WHERE id = $${args.length} RETURNING id`,
    args
  )) as { id: number }[];

  return updated.length > 0;
}

export async function deleteSignatureById(id: number): Promise<boolean> {
  const sql = await ensureDb();
  const deleted = (await sql`
    DELETE FROM signatures WHERE id = ${id} RETURNING id
  `) as { id: number }[];
  return deleted.length > 0;
}

export async function clearSeedSignatures(): Promise<number> {
  const sql = await ensureDb();
  const deleted = (await sql`
    DELETE FROM signatures WHERE is_seed = TRUE RETURNING id
  `) as { id: number }[];
  return deleted.length;
}

export async function getAdminInbox() {
  const sql = await ensureDb();
  const messagesRaw = (await sql`
    SELECT * FROM contact_messages ORDER BY created_at DESC LIMIT 100
  `) as {
    id: number;
    name: string;
    reply_email: string;
    subject: string;
    message: string;
    created_at: Date | string;
  }[];

  const messages = messagesRaw.map((m) => ({
    ...m,
    id: Number(m.id),
    created_at: toIsoString(m.created_at),
  }));

  const subRows = (await sql`
    SELECT COUNT(*)::int AS cnt FROM subscribers
  `) as { cnt: number }[];

  return {
    messages,
    subscriberCount: Number(subRows[0]?.cnt ?? 0),
  };
}
