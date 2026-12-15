import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import {
  GITHUB_STATE_COOKIE,
  isGithubOAuthConfigured,
} from "@/lib/auth";

export async function GET(request: NextRequest) {
  if (!isGithubOAuthConfigured()) {
    return NextResponse.redirect(
      new URL("/admin?error=not_configured", request.url)
    );
  }

  const clientId = process.env.GITHUB_CLIENT_ID!;
  const state = crypto.randomBytes(16).toString("hex");
  const origin = request.nextUrl.origin;
  const redirectUri =
    process.env.GITHUB_REDIRECT_URI || `${origin}/api/auth/github/callback`;

  const authUrl = new URL("https://github.com/login/oauth/authorize");
  authUrl.searchParams.set("client_id", clientId);
  authUrl.searchParams.set("redirect_uri", redirectUri);
  authUrl.searchParams.set("scope", "read:user");
  authUrl.searchParams.set("state", state);

  const response = NextResponse.redirect(authUrl.toString());
  response.cookies.set(GITHUB_STATE_COOKIE, state, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 600,
  });
  return response;
}
