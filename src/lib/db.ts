import Database from "better-sqlite3";
import crypto from "crypto";
import fs from "fs";
import path from "path";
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

const DATA_DIR = path.join(process.cwd(), "data");
const DB_PATH = process.env.DATABASE_PATH || path.join(DATA_DIR, "petition.db");

declare global {
  var __petitionDb_v4: Database.Database | undefined;
}

function getDb(): Database.Database {
  if (global.__petitionDb_v4) {
    return global.__petitionDb_v4;
  }

  const dir = path.dirname(DB_PATH);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  const db = new Database(DB_PATH);
  db.pragma("journal_mode = WAL");
  db.pragma("foreign_keys = ON");

  db.exec(`
    CREATE TABLE IF NOT EXISTS signatures (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      full_name TEXT NOT NULL,
      email TEXT NOT NULL,
      email_hash TEXT NOT NULL UNIQUE,
      role TEXT NOT NULL,
      level TEXT,
      title_org TEXT NOT NULL,
      social_profile TEXT,
      message TEXT,
      agree_terms INTEGER NOT NULL DEFAULT 1,
      show_publicly INTEGER NOT NULL DEFAULT 1,
      show_message INTEGER NOT NULL DEFAULT 1,
      show_role_badge INTEGER NOT NULL DEFAULT 1,
      status TEXT NOT NULL DEFAULT 'approved',
      featured_order INTEGER NOT NULL DEFAULT 0,
      is_seed INTEGER NOT NULL DEFAULT 0,
      withdrawal_code TEXT NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_signatures_status_public
      ON signatures(status, show_publicly, featured_order DESC, id DESC);
    CREATE INDEX IF NOT EXISTS idx_signatures_role
      ON signatures(role);

    CREATE TABLE IF NOT EXISTS subscribers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      email TEXT NOT NULL UNIQUE,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS contact_messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      reply_email TEXT NOT NULL,
      subject TEXT NOT NULL,
      message TEXT NOT NULL,
      created_at TEXT NOT NULL
    );
  `);

  // Migrate any legacy role names from earlier schema versions
  db.exec(`
    UPDATE signatures SET role = 'competitor' WHERE role IN ('current_employee', 'former_employee', 'current_student', 'alumni');
    UPDATE signatures SET role = 'faculty' WHERE role = 'partner';
    UPDATE signatures SET role = 'supporter' WHERE role = 'shareholder';
  `);

  seedInitialData(db);
  global.__petitionDb_v4 = db;
  return db;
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

function seedInitialData(db: Database.Database) {
  const row = db
    .prepare("SELECT COUNT(*) as cnt FROM signatures")
    .get() as { cnt: number };
  if (row.cnt > 0) return;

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
        "从 2025 年 9 支中国大陆高校队伍参赛到今年入围名单被静默删除，没有任何正式说明无法让人信服。请公开规则依据。",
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

  const insert = db.prepare(`
    INSERT INTO signatures (
      full_name, email, email_hash, role, level, title_org,
      social_profile, message, agree_terms, show_publicly,
      show_message, show_role_badge, status, featured_order,
      is_seed, withdrawal_code, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, NULL, ?, 1, 1, 1, 1, 'approved', ?, 1, ?, ?)
  `);

  const tx = db.transaction(() => {
    seedRows.forEach((s, idx) => {
      const fakeEmail = `seed-${idx + 1}@example.invalid`;
      insert.run(
        s.fullName,
        fakeEmail,
        hashEmail(fakeEmail),
        s.role,
        s.level,
        s.titleOrg,
        s.message,
        s.featuredOrder,
        `SEED-${String(idx + 1).padStart(4, "0")}`,
        s.createdAt
      );
    });
  });

  tx();
}

export function getStats(totalHeadcount: number): StatsResponse {
  const db = getDb();

  const roleRows = db
    .prepare(
      `SELECT role, COUNT(*) as cnt FROM signatures WHERE status = 'approved' GROUP BY role`
    )
    .all() as { role: RoleId; cnt: number }[];

  const byRole: Record<RoleId, number> = {
    competitor: 0,
    students: 0,
    faculty: 0,
    industry: 0,
    supporter: 0,
  };

  let total = 0;
  for (const r of roleRows) {
    if (r.role in byRole) {
      byRole[r.role] = r.cnt;
    }
    total += r.cnt;
  }

  const levelRows = db
    .prepare(
      `SELECT level, COUNT(*) as cnt FROM signatures WHERE status = 'approved' AND level IS NOT NULL AND level != '' GROUP BY level`
    )
    .all() as { level: LevelId; cnt: number }[];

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
      byLevel[l.level] = l.cnt;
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

export function listPublicSignatures(params: {
  q?: string;
  role?: string;
  page?: number;
  limit?: number;
  withQuoteOnly?: boolean;
  sortMode?: "featured" | "latest";
}): {
  items: PublicSignature[];
  total: number;
  page: number;
  totalPages: number;
} {
  const db = getDb();
  const limit = Math.min(Math.max(params.limit ?? 20, 1), 100);
  const page = Math.max(params.page ?? 1, 1);
  const offset = (page - 1) * limit;

  const where: string[] = ["status = 'approved'", "show_publicly = 1"];
  const args: unknown[] = [];

  if (params.role && params.role !== "all") {
    where.push("role = ?");
    args.push(params.role);
  }

  if (params.withQuoteOnly) {
    where.push("show_message = 1 AND message IS NOT NULL AND TRIM(message) != ''");
  }

  if (params.q && params.q.trim()) {
    const pattern = `%${params.q.trim()}%`;
    where.push("(full_name LIKE ? OR title_org LIKE ? OR (show_message = 1 AND message LIKE ?))");
    args.push(pattern, pattern, pattern);
  }

  const whereSql = where.join(" AND ");
  const countRow = db
    .prepare(`SELECT COUNT(*) as cnt FROM signatures WHERE ${whereSql}`)
    .get(...args) as { cnt: number };

  const orderBy =
    params.sortMode === "latest"
      ? "datetime(created_at) DESC, id DESC"
      : "featured_order DESC, datetime(created_at) DESC, id DESC";

  const rows = db
    .prepare(
      `SELECT id, full_name, role, level, title_org, message, show_message, show_role_badge, featured_order, is_seed, created_at
       FROM signatures
       WHERE ${whereSql}
       ORDER BY ${orderBy}
       LIMIT ? OFFSET ?`
    )
    .all(...args, limit, offset) as {
    id: number;
    full_name: string;
    role: RoleId;
    level: LevelId | null;
    title_org: string;
    message: string | null;
    show_message: number;
    show_role_badge: number;
    featured_order: number;
    is_seed: number;
    created_at: string;
  }[];

  const items: PublicSignature[] = rows.map((r) => ({
    id: r.id,
    fullName: r.full_name,
    role: r.role,
    level: r.level,
    titleOrg: r.title_org,
    message: r.show_message ? r.message : null,
    showRoleBadge: Boolean(r.show_role_badge),
    featuredOrder: r.featured_order,
    isSeed: Boolean(r.is_seed),
    createdAt: r.created_at,
  }));

  const totalPages = Math.max(1, Math.ceil(countRow.cnt / limit));

  return {
    items,
    total: countRow.cnt,
    page: Math.min(page, totalPages),
    totalPages,
  };
}

export function createSignature(input: {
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
}): { id: number; withdrawalCode: string; status: SignatureStatus; createdAt: string } {
  const db = getDb();
  const normalizedEmail = input.email.trim().toLowerCase();
  const eHash = hashEmail(normalizedEmail);

  const existing = db
    .prepare("SELECT id FROM signatures WHERE email_hash = ?")
    .get(eHash) as { id: number } | undefined;

  if (existing) {
    throw new Error("DUPLICATE_EMAIL");
  }

  const withdrawalCode = generateWithdrawalCode();
  const createdAt = new Date().toISOString();

  const res = db
    .prepare(
      `INSERT INTO signatures (
        full_name, email, email_hash, role, level, title_org,
        social_profile, message, agree_terms, show_publicly,
        show_message, show_role_badge, status, featured_order,
        is_seed, withdrawal_code, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, 0, ?, ?)`
    )
    .run(
      input.fullName.trim(),
      normalizedEmail,
      eHash,
      input.role,
      input.level || null,
      input.titleOrg.trim(),
      input.socialProfile?.trim() || null,
      input.message?.trim() || null,
      input.agreeTerms ? 1 : 0,
      input.showPublicly ? 1 : 0,
      input.showPublicly && input.showMessage ? 1 : 0,
      input.showRoleBadge ? 1 : 0,
      input.status,
      withdrawalCode,
      createdAt
    );

  return {
    id: Number(res.lastInsertRowid),
    withdrawalCode,
    status: input.status,
    createdAt,
  };
}

export function withdrawSignature(email: string, withdrawalCode: string): boolean {
  const db = getDb();
  const eHash = hashEmail(email);
  const code = withdrawalCode.trim().toUpperCase();

  const result = db
    .prepare("DELETE FROM signatures WHERE email_hash = ? AND UPPER(withdrawal_code) = ?")
    .run(eHash, code);

  return result.changes > 0;
}

export function addSubscriber(name: string, email: string): { created: boolean } {
  const db = getDb();
  const normalizedEmail = email.trim().toLowerCase();
  const existing = db
    .prepare("SELECT id FROM subscribers WHERE email = ?")
    .get(normalizedEmail);
  if (existing) {
    return { created: false };
  }
  db.prepare("INSERT INTO subscribers (name, email, created_at) VALUES (?, ?, ?)").run(
    name.trim() || null,
    normalizedEmail,
    new Date().toISOString()
  );
  return { created: true };
}

export function addContactMessage(input: {
  name: string;
  replyEmail: string;
  subject: string;
  message: string;
}) {
  const db = getDb();
  const res = db
    .prepare(
      "INSERT INTO contact_messages (name, reply_email, subject, message, created_at) VALUES (?, ?, ?, ?, ?)"
    )
    .run(
      input.name.trim(),
      input.replyEmail.trim().toLowerCase(),
      input.subject.trim(),
      input.message.trim(),
      new Date().toISOString()
    );
  return { id: Number(res.lastInsertRowid) };
}

// --- Admin helpers ---
export function listAdminSignatures(statusFilter?: string): AdminSignature[] {
  const db = getDb();
  const where =
    statusFilter && statusFilter !== "all" ? "WHERE status = ?" : "";
  const rows = (
    statusFilter && statusFilter !== "all"
      ? db
          .prepare(
            `SELECT * FROM signatures ${where} ORDER BY datetime(created_at) DESC, id DESC LIMIT 200`
          )
          .all(statusFilter)
      : db
          .prepare(
            `SELECT * FROM signatures ORDER BY datetime(created_at) DESC, id DESC LIMIT 200`
          )
          .all()
  ) as {
    id: number;
    full_name: string;
    email: string;
    role: RoleId;
    level: LevelId | null;
    title_org: string;
    social_profile: string | null;
    message: string | null;
    agree_terms: number;
    show_publicly: number;
    show_message: number;
    show_role_badge: number;
    status: SignatureStatus;
    featured_order: number;
    is_seed: number;
    withdrawal_code: string;
    created_at: string;
  }[];

  return rows.map((r) => ({
    id: r.id,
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
    featuredOrder: r.featured_order,
    isSeed: Boolean(r.is_seed),
    withdrawalCode: r.withdrawal_code,
    createdAt: r.created_at,
  }));
}

export function updateSignatureStatus(
  id: number,
  updates: { status?: SignatureStatus; featuredOrder?: number }
): boolean {
  const db = getDb();
  const sets: string[] = [];
  const args: unknown[] = [];

  if (updates.status) {
    sets.push("status = ?");
    args.push(updates.status);
  }
  if (typeof updates.featuredOrder === "number") {
    sets.push("featured_order = ?");
    args.push(updates.featuredOrder);
  }
  if (sets.length === 0) return false;

  args.push(id);
  const res = db
    .prepare(`UPDATE signatures SET ${sets.join(", ")} WHERE id = ?`)
    .run(...args);
  return res.changes > 0;
}

export function deleteSignatureById(id: number): boolean {
  const db = getDb();
  const res = db.prepare("DELETE FROM signatures WHERE id = ?").run(id);
  return res.changes > 0;
}

export function clearSeedSignatures(): number {
  const db = getDb();
  const res = db.prepare("DELETE FROM signatures WHERE is_seed = 1").run();
  return res.changes;
}

export function getAdminInbox() {
  const db = getDb();
  const messages = db
    .prepare("SELECT * FROM contact_messages ORDER BY datetime(created_at) DESC LIMIT 100")
    .all() as {
    id: number;
    name: string;
    reply_email: string;
    subject: string;
    message: string;
    created_at: string;
  }[];
  const subRow = db
    .prepare("SELECT COUNT(*) as cnt FROM subscribers")
    .get() as { cnt: number };
  return { messages, subscriberCount: subRow.cnt };
}
