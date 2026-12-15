import { NextRequest, NextResponse } from "next/server";
import {
  ADMIN_SESSION_COOKIE,
  GITHUB_STATE_COOKIE,
  isAllowedGithubUser,
  isGithubOAuthConfigured,
  signSessionToken,
} from "@/lib/auth";

export async function GET(request: NextRequest) {
  if (!isGithubOAuthConfigured()) {
    return NextResponse.redirect(
      new URL("/admin?error=not_configured", request.url)
    );
  }

  const { searchParams } = new URL(request.url);
  const code = searchParams.get("code");
  const state = searchParams.get("state");
  const savedState = request.cookies.get(GITHUB_STATE_COOKIE)?.value;

  if (!code || !state || !savedState || state !== savedState) {
    return NextResponse.redirect(
      new URL("/admin?error=invalid_state", request.url)
    );
  }

  const origin = request.nextUrl.origin;
  const redirectUri =
    process.env.GITHUB_REDIRECT_URI || `${origin}/api/auth/github/callback`;

  try {
    const tokenRes = await fetch(
      "https://github.com/login/oauth/access_token",
      {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          client_id: process.env.GITHUB_CLIENT_ID,
          client_secret: process.env.GITHUB_CLIENT_SECRET,
          code,
          redirect_uri: redirectUri,
        }),
      }
    );

    const tokenData = (await tokenRes.json()) as {
      access_token?: string;
      error?: string;
    };

    if (!tokenData.access_token) {
      return NextResponse.redirect(
        new URL("/admin?error=oauth_exchange_failed", request.url)
      );
    }

    const userRes = await fetch("https://api.github.com/user", {
      headers: {
        Authorization: `Bearer ${tokenData.access_token}`,
        Accept: "application/vnd.github+json",
        "User-Agent": "staywithchinascc-admin",
      },
    });

    if (!userRes.ok) {
      return NextResponse.redirect(
        new URL("/admin?error=github_user_failed", request.url)
      );
    }

    const ghUser = (await userRes.json()) as {
      login?: string;
      name?: string | null;
      avatar_url?: string | null;
    };

    if (!ghUser.login) {
      return NextResponse.redirect(
        new URL("/admin?error=github_user_failed", request.url)
      );
    }

    if (!isAllowedGithubUser(ghUser.login)) {
      return NextResponse.redirect(
        new URL(
          `/admin?error=forbidden&user=${encodeURIComponent(ghUser.login)}`,
          request.url
        )
      );
    }

    const sessionToken = signSessionToken({
      login: ghUser.login,
      name: ghUser.name ?? null,
      avatarUrl: ghUser.avatar_url ?? null,
    });

    const response = NextResponse.redirect(new URL("/admin", request.url));
    response.cookies.delete(GITHUB_STATE_COOKIE);
    response.cookies.set(ADMIN_SESSION_COOKIE, sessionToken, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return response;
  } catch (err) {
    console.error("GitHub OAuth callback error:", err);
    return NextResponse.redirect(
      new URL("/admin?error=oauth_exception", request.url)
    );
  }
}
