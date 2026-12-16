"use client";

import { Suspense, useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Check,
  ExternalLink,
  LogOut,
  Star,
  Trash2,
  X,
} from "lucide-react";

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.11.78-.25.78-.55 0-.27-.01-1.17-.02-2.12-3.2.69-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.18 1.18a11.05 11.05 0 0 1 5.79 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.77.11 3.06.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.07.78 2.16 0 1.56-.01 2.82-.01 3.2 0 .31.21.67.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

import { CAMPAIGN_CONFIG, type RoleId } from "@/config/campaign";
import type { AdminSignature, SignatureStatus } from "@/lib/db";
import type { AdminUser } from "@/lib/auth";
import { getDictionary, resolveLocale, type Locale } from "@/lib/i18n";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

interface ContactMsg {
  id: number;
  name: string;
  reply_email: string;
  subject: string;
  message: string;
  created_at: string;
}

const ROLE_BADGE_MAP: Record<RoleId, string> = Object.fromEntries(
  CAMPAIGN_CONFIG.roles.map((r) => [r.id, r.badgeColorClass])
) as Record<RoleId, string>;

function formatDateTime(iso: string, locale: Locale): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const tag =
    locale === "en" ? "en-US" : locale === "zh-Hant" ? "zh-TW" : "zh-CN";
  return d.toLocaleString(tag, {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
    timeZone: "Asia/Shanghai",
  });
}

function AdminContent() {
  const searchParams = useSearchParams();
  const locale = resolveLocale(searchParams.get("lang"));
  const dict = getDictionary(locale);
  const adm = dict.admin;
  const errorCode = searchParams.get("error");
  const forbiddenUser = searchParams.get("user");

  const [checkingAuth, setCheckingAuth] = useState(true);
  const [user, setUser] = useState<AdminUser | null>(null);
  const [configured, setConfigured] = useState(true);
  const [allowlistConfigured, setAllowlistConfigured] = useState(true);

  const [statusFilter, setStatusFilter] = useState("all");
  const [roleFilter, setRoleFilter] = useState<"all" | RoleId>("all");

  const [signatures, setSignatures] = useState<AdminSignature[]>([]);
  const [messages, setMessages] = useState<ContactMsg[]>([]);
  const [subscriberCount, setSubscriberCount] = useState(0);
  const [loading, setLoading] = useState(false);

  const loadData = useCallback(
    async (filter = statusFilter) => {
      setLoading(true);
      try {
        const res = await fetch(
          `/api/admin/signatures?status=${encodeURIComponent(filter)}`,
          { cache: "no-store" }
        );
        if (res.status === 401) {
          setUser(null);
          return;
        }
        const data = await res.json();
        setSignatures(data.signatures || []);
        setMessages(data.messages || []);
        setSubscriberCount(data.subscriberCount || 0);
      } finally {
        setLoading(false);
      }
    },
    [statusFilter]
  );

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/auth/me", { cache: "no-store" });
        const data = await res.json();
        setConfigured(Boolean(data.configured));
        setAllowlistConfigured(Boolean(data.allowlistConfigured));
        if (data.authenticated && data.user) {
          setUser(data.user);
          await loadData("all");
        }
      } finally {
        setCheckingAuth(false);
      }
    })();
  }, [loadData]);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    setSignatures([]);
    setMessages([]);
  };

  const updateSig = async (
    id: number,
    payload: {
      status?: SignatureStatus;
      featuredOrder?: number;
      showPublicly?: boolean;
      showMessage?: boolean;
      showRoleBadge?: boolean;
    }
  ) => {
    await fetch(`/api/admin/signatures/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    loadData();
  };

  const removeSig = async (id: number) => {
    await fetch(`/api/admin/signatures/${id}`, { method: "DELETE" });
    loadData();
  };

  const clearSeeds = async () => {
    await fetch("/api/admin/signatures", { method: "DELETE" });
    loadData();
  };

  const filteredSignatures =
    roleFilter === "all"
      ? signatures
      : signatures.filter((s) => s.role === roleFilter);

  const oauthErrorMessage = errorCode
    ? adm.oauthErrors[errorCode as keyof typeof adm.oauthErrors] ||
      adm.oauthErrors.fallback
    : null;

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#2b2a2e]">
      <Navbar locale={locale} />

      <main className="flex-1 py-14 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/10 pb-6">
            <div>
              <p className="font-mono-tech text-xs uppercase tracking-widest text-[#c89600]">
                {adm.kicker}
              </p>
              <h1 className="font-display font-bold text-3xl text-[#2b2a2e] mt-1">
                {adm.title}
              </h1>
            </div>

            {user && (
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-2 px-3 py-1.5 bg-[#f4f4f6] border border-black/10 rounded-sm text-xs">
                  {user.avatarUrl && (
                    <img
                      src={user.avatarUrl}
                      alt={user.login}
                      className="w-5 h-5 rounded-full"
                    />
                  )}
                  <span className="font-mono-tech font-semibold">
                    @{user.login}
                  </span>
                </div>
                <span className="text-xs font-mono-tech text-[#5c5b61]">
                  {adm.subscribersCountPrefix}
                  {subscriberCount}
                </span>
                <button
                  type="button"
                  onClick={clearSeeds}
                  className="px-3.5 py-2 text-xs border border-red-400/50 text-red-700 hover:bg-red-500/10 rounded-sm cursor-pointer"
                >
                  {adm.clearSeeds}
                </button>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs border border-black/15 text-[#2b2a2e] hover:bg-black/5 rounded-sm cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  {adm.logout}
                </button>
              </div>
            )}
          </div>

          {checkingAuth ? (
            <div className="text-sm text-[#5c5b61]">{adm.checkingAuth}</div>
          ) : !user ? (
            <div className="max-w-lg bg-[#f4f4f6] border border-black/15 p-6 sm:p-8 rounded-sm space-y-5">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-base font-bold text-[#2b2a2e]">
                  <GithubIcon className="w-5 h-5" />
                  <span>{adm.loginTitle}</span>
                </div>
                <p className="text-xs text-[#5c5b61] leading-relaxed">
                  {adm.loginDesc}
                </p>
              </div>

              {oauthErrorMessage && (
                <div className="p-3 text-xs border border-red-400/60 bg-red-500/10 text-red-800 rounded-sm">
                  {oauthErrorMessage}
                  {forbiddenUser
                    ? ` (${adm.oauthErrors.currentUserPrefix}${forbiddenUser})`
                    : ""}
                </div>
              )}

              {(!configured || !allowlistConfigured) && (
                <div className="p-4 bg-white border border-[#ffcc00] rounded-sm space-y-2 text-xs text-[#2b2a2e]">
                  <p className="font-bold text-[#c89600]">
                    {adm.notConfiguredTitle}
                  </p>
                  <p className="text-[#5c5b61] leading-relaxed">
                    {adm.notConfiguredDesc}
                  </p>
                  <pre className="bg-[#f4f4f6] p-2.5 rounded-sm font-mono-tech text-[11px] overflow-x-auto">
{`GITHUB_CLIENT_ID=...
GITHUB_CLIENT_SECRET=...
ADMIN_GITHUB_USERS=your_github_username
AUTH_SECRET=random_long_secret`}
                  </pre>
                  <p className="text-[11px] text-[#5c5b61]">
                    {adm.callbackHint}
                  </p>
                </div>
              )}

              <a
                href="/api/auth/github"
                className="inline-flex items-center justify-center gap-2 w-full py-3 px-5 text-sm font-bold bg-[#24292f] text-white hover:bg-black rounded-sm transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
                {adm.loginBtn}
              </a>
            </div>
          ) : (
            <div className="space-y-10">
              {/* Filter Tabs */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-mono-tech text-[#5c5b61] mr-1">
                    {adm.statusFilterLabel}
                  </span>
                  {(["all", "approved", "pending", "rejected"] as const).map(
                    (st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => {
                          setStatusFilter(st);
                          loadData(st);
                        }}
                        className={`px-3 py-1.5 text-xs font-medium border rounded-sm cursor-pointer ${
                          statusFilter === st
                            ? "border-[#ffcc00] bg-[#ffcc00] text-[#1f1e22] font-bold"
                            : "border-black/15 bg-[#f4f4f6] text-[#5c5b61] hover:text-black"
                        }`}
                      >
                        {st === "all" ? adm.allStatus : adm.statuses[st]}
                      </button>
                    )
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-mono-tech text-[#5c5b61] mr-1">
                    {adm.roleFilterLabel}
                  </span>
                  <button
                    type="button"
                    onClick={() => setRoleFilter("all")}
                    className={`px-3 py-1.5 text-xs border rounded-sm cursor-pointer ${
                      roleFilter === "all"
                        ? "border-[#ffcc00] bg-[#ffcc00] text-[#1f1e22] font-bold"
                        : "border-black/15 bg-[#f4f4f6] text-[#5c5b61] hover:text-black"
                    }`}
                  >
                    {dict.supporters.allRoles}
                  </button>
                  {CAMPAIGN_CONFIG.roles.map((r) => (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => setRoleFilter(r.id)}
                      className={`px-3 py-1.5 text-xs border rounded-sm cursor-pointer ${
                        roleFilter === r.id
                          ? "border-[#ffcc00] bg-[#ffcc00] text-[#1f1e22] font-bold"
                          : "border-black/15 bg-[#f4f4f6] text-[#5c5b61] hover:text-black"
                      }`}
                    >
                      {dict.signForm.roles[r.id]}
                    </button>
                  ))}
                  {loading && (
                    <span className="text-xs font-mono-tech text-[#c89600] ml-auto">
                      {adm.refreshing}
                    </span>
                  )}
                </div>
              </div>

              {/* Signatures Full Detail List */}
              <div className="border border-black/10 bg-[#f4f4f6] divide-y divide-black/10 rounded-sm">
                {filteredSignatures.length === 0 ? (
                  <div className="p-8 text-center text-sm text-[#5c5b61]">
                    {adm.emptySignatures}
                  </div>
                ) : (
                  filteredSignatures.map((sig) => (
                    <div
                      key={sig.id}
                      className="p-5 flex flex-col lg:flex-row lg:items-start justify-between gap-5 bg-white"
                    >
                      <div className="space-y-3 flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono-tech text-xs text-[#5c5b61]">
                            #{sig.id}
                          </span>
                          <span className="font-display font-bold text-base text-[#2b2a2e]">
                            {sig.fullName}
                          </span>
                          <span
                            className={`px-2 py-0.5 text-[11px] font-mono-tech border rounded-sm ${
                              ROLE_BADGE_MAP[sig.role] ?? ROLE_BADGE_MAP.supporter
                            }`}
                          >
                            {dict.signForm.roles[sig.role] ?? sig.role}
                          </span>
                          {sig.level && (
                            <span className="px-2 py-0.5 text-[11px] bg-[#f4f4f6] border border-black/15 text-[#2b2a2e] rounded-sm">
                              {dict.breakdown.levels[sig.level] ?? sig.level}
                            </span>
                          )}
                          <span
                            className={`px-2 py-0.5 text-[11px] font-mono-tech border rounded-sm ${
                              sig.status === "approved"
                                ? "border-emerald-500/50 bg-emerald-500/10 text-emerald-700"
                                : sig.status === "pending"
                                  ? "border-amber-500/50 bg-amber-500/10 text-amber-700"
                                  : "border-red-500/50 bg-red-500/10 text-red-700"
                            }`}
                          >
                            {adm.statuses[sig.status] ?? sig.status}
                          </span>
                          {sig.featuredOrder > 0 && (
                            <span className="px-2 py-0.5 text-[11px] font-mono-tech bg-[#ffcc00] text-[#1f1e22] font-bold rounded-sm">
                              {adm.featuredLabel} ({sig.featuredOrder})
                            </span>
                          )}
                          {sig.isSeed && (
                            <span className="px-2 py-0.5 text-[11px] font-mono-tech bg-black/10 text-[#5c5b61] rounded-sm">
                              {adm.seedLabel}
                            </span>
                          )}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-1.5 text-xs bg-[#f8f8fa] border border-black/10 p-3 rounded-sm">
                          <div>
                            <span className="text-[#5c5b61]">
                              {adm.fields.titleOrg}
                            </span>
                            <span className="text-[#2b2a2e] font-medium">
                              {sig.titleOrg}
                            </span>
                          </div>
                          <div>
                            <span className="text-[#5c5b61]">
                              {adm.fields.email}
                            </span>
                            <span className="font-mono-tech text-[#2b2a2e] break-all">
                              {sig.email}
                            </span>
                          </div>
                          <div>
                            <span className="text-[#5c5b61]">
                              {adm.fields.withdrawalCode}
                            </span>
                            <span className="font-mono-tech text-[#2b2a2e]">
                              {sig.withdrawalCode}
                            </span>
                          </div>
                          <div>
                            <span className="text-[#5c5b61]">
                              {adm.fields.createdAt}
                            </span>
                            <span className="font-mono-tech text-[#2b2a2e]">
                              {formatDateTime(sig.createdAt, locale)}
                            </span>
                          </div>
                          <div>
                            <span className="text-[#5c5b61]">
                              {adm.fields.privacy}
                            </span>
                            <span className="inline-flex flex-wrap items-center gap-1.5 text-[#2b2a2e]">
                              <button
                                type="button"
                                onClick={() =>
                                  updateSig(sig.id, {
                                    showPublicly: !sig.showPublicly,
                                  })
                                }
                                className={`px-1.5 py-0.5 text-[11px] rounded-sm border cursor-pointer transition-colors ${
                                  sig.showPublicly
                                    ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 hover:bg-emerald-500/20"
                                    : "border-black/15 bg-white text-[#5c5b61] hover:border-black/30"
                                }`}
                              >
                                {adm.fields.publicName}:{" "}
                                {sig.showPublicly ? adm.fields.yes : adm.fields.no}
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  updateSig(sig.id, {
                                    showPublicly: sig.showMessage
                                      ? sig.showPublicly
                                      : true,
                                    showMessage: !sig.showMessage,
                                  })
                                }
                                className={`px-1.5 py-0.5 text-[11px] rounded-sm border cursor-pointer transition-colors ${
                                  sig.showMessage
                                    ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 hover:bg-emerald-500/20"
                                    : "border-black/15 bg-white text-[#5c5b61] hover:border-black/30"
                                }`}
                              >
                                {adm.fields.publicMsg}:{" "}
                                {sig.showMessage ? adm.fields.yes : adm.fields.no}
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  updateSig(sig.id, {
                                    showRoleBadge: !sig.showRoleBadge,
                                  })
                                }
                                className={`px-1.5 py-0.5 text-[11px] rounded-sm border cursor-pointer transition-colors ${
                                  sig.showRoleBadge
                                    ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 hover:bg-emerald-500/20"
                                    : "border-black/15 bg-white text-[#5c5b61] hover:border-black/30"
                                }`}
                              >
                                {adm.fields.showBadge}:{" "}
                                {sig.showRoleBadge ? adm.fields.yes : adm.fields.no}
                              </button>
                              <span className="text-[11px] text-[#5c5b61] ml-1">
                                {adm.fields.agreed}:{" "}
                                {sig.agreeTerms ? adm.fields.yes : adm.fields.no}
                              </span>
                            </span>
                          </div>
                          <div>
                            <span className="text-[#5c5b61]">
                              {adm.fields.social}
                            </span>
                            {sig.socialProfile ? (
                              sig.socialProfile.startsWith("http") ? (
                                <a
                                  href={sig.socialProfile}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="inline-flex items-center gap-1 text-[#c89600] underline break-all"
                                >
                                  {sig.socialProfile}
                                  <ExternalLink className="w-3 h-3 shrink-0" />
                                </a>
                              ) : (
                                <span className="text-[#2b2a2e] break-all">
                                  {sig.socialProfile}
                                </span>
                              )
                            ) : (
                              <span className="text-[#5c5b61]/60">
                                {adm.fields.emptySocial}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="text-sm text-[#2b2a2e] leading-relaxed">
                          <span className="text-xs text-[#5c5b61] mr-1.5">
                            {adm.fields.message}
                          </span>
                          {sig.message ? (
                            <span>“{sig.message}”</span>
                          ) : (
                            <span className="text-xs text-[#5c5b61]/60">
                              {adm.fields.emptyMessage}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => updateSig(sig.id, { status: "approved" })}
                          title={adm.actions.approve}
                          className="p-2 border border-emerald-500/50 text-emerald-700 hover:bg-emerald-500/15 rounded-sm cursor-pointer"
                        >
                          <Check className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            updateSig(sig.id, {
                              featuredOrder: sig.featuredOrder > 0 ? 0 : 120,
                            })
                          }
                          title={adm.actions.feature}
                          className={`p-2 border rounded-sm cursor-pointer ${
                            sig.featuredOrder > 0
                              ? "border-[#ffcc00] text-[#1f1e22] bg-[#ffcc00]"
                              : "border-black/15 text-[#5c5b61] hover:text-black"
                          }`}
                        >
                          <Star className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => updateSig(sig.id, { status: "rejected" })}
                          title={adm.actions.reject}
                          className="p-2 border border-black/15 text-[#5c5b61] hover:text-black rounded-sm cursor-pointer"
                        >
                          <X className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => removeSig(sig.id)}
                          title={adm.actions.delete}
                          className="p-2 border border-red-400/40 text-red-600 hover:bg-red-500/15 rounded-sm cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Contact Inbox */}
              <div className="space-y-3">
                <h2 className="font-display font-bold text-xl text-[#2b2a2e]">
                  {adm.inboxTitle} ({messages.length})
                </h2>
                {messages.length === 0 ? (
                  <p className="text-xs text-[#5c5b61]">{adm.inboxEmpty}</p>
                ) : (
                  <div className="space-y-3">
                    {messages.map((m) => (
                      <div
                        key={m.id}
                        className="bg-[#f4f4f6] border border-black/10 p-4 rounded-sm space-y-1.5"
                      >
                        <div className="flex flex-wrap justify-between gap-2 text-xs">
                          <span className="font-semibold text-[#c89600]">
                            {m.subject}
                          </span>
                          <span className="font-mono-tech text-[#5c5b61]">
                            {m.name} ({m.reply_email}) ·{" "}
                            {formatDateTime(m.created_at, locale)}
                          </span>
                        </div>
                        <p className="text-sm text-[#2b2a2e]/90">{m.message}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer locale={locale} />
    </div>
  );
}

export default function AdminPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <AdminContent />
    </Suspense>
  );
}
