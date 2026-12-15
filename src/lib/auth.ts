import crypto from "crypto";
import { cookies } from "next/headers";

export const ADMIN_SESSION_COOKIE = "swcscc_admin_session";
export const GITHUB_STATE_COOKIE = "swcscc_github_state";

export interface AdminUser {
  login: string;
  name: string | null;
  avatarUrl: string | null;
}

function getAuthSecret(): string {
  if (process.env.AUTH_SECRET) return process.env.AUTH_SECRET;
  if (process.env.GITHUB_CLIENT_SECRET) return process.env.GITHUB_CLIENT_SECRET;
  return "dev-ephemeral-secret-change-in-production";
}

export function isGithubOAuthConfigured(): boolean {
  return Boolean(
    process.env.GITHUB_CLIENT_ID && process.env.GITHUB_CLIENT_SECRET
  );
}

export function getAllowedGithubUsers(): string[] {
  const raw = process.env.ADMIN_GITHUB_USERS || "";
  return raw
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);
}

export function isAllowedGithubUser(login: string): boolean {
  const allowed = getAllowedGithubUsers();
  if (allowed.length === 0) return false;
  return allowed.includes(login.trim().toLowerCase());
}

export function signSessionToken(user: AdminUser): string {
  const payload = {
    user,
    exp: Date.now() + 1000 * 60 * 60 * 24 * 7, // 7 days
  };
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString(
    "base64url"
  );
  const sig = crypto
    .createHmac("sha256", getAuthSecret())
    .update(encoded)
    .digest("base64url");
  return `${encoded}.${sig}`;
}

export function verifySessionToken(token: string): AdminUser | null {
  const dot = token.indexOf(".");
  if (dot <= 0) return null;
  const encoded = token.slice(0, dot);
  const sig = token.slice(dot + 1);

  const expectedSig = crypto
    .createHmac("sha256", getAuthSecret())
    .update(encoded)
    .digest("base64url");

  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (
    sigBuf.length !== expectedBuf.length ||
    !crypto.timingSafeEqual(sigBuf, expectedBuf)
  ) {
    return null;
  }

  try {
    const decoded = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf8")
    ) as { user?: AdminUser; exp?: number };
    if (!decoded.user || !decoded.exp || Date.now() > decoded.exp) {
      return null;
    }
    if (!isAllowedGithubUser(decoded.user.login)) {
      return null;
    }
    return decoded.user;
  } catch {
    return null;
  }
}

export async function getAdminSession(): Promise<AdminUser | null> {
  const store = await cookies();
  const token = store.get(ADMIN_SESSION_COOKIE)?.value;
  if (!token) return null;
  return verifySessionToken(token);
}
