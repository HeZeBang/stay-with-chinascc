import { NextResponse } from "next/server";
import {
  getAdminSession,
  getAllowedGithubUsers,
  isGithubOAuthConfigured,
} from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  const user = await getAdminSession();
  return NextResponse.json({
    authenticated: Boolean(user),
    user,
    configured: isGithubOAuthConfigured(),
    allowlistConfigured: getAllowedGithubUsers().length > 0,
  });
}
