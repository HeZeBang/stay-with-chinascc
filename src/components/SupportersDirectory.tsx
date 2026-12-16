"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Search, Rows3, LayoutGrid, Quote } from "lucide-react";
import { CAMPAIGN_CONFIG, type RoleId } from "@/config/campaign";
import type { PublicSignature } from "@/lib/db";
import { getDictionary, type Locale } from "@/lib/i18n";

interface SupportersDirectoryProps {
  locale: Locale;
  refreshSignal: number;
  initialDirectory: {
    items: PublicSignature[];
    total: number;
    page: number;
    totalPages: number;
  };
}
type LayoutMode = "row" | "grid" | "quotes";

const ROLE_BADGE_MAP: Record<RoleId, string> = Object.fromEntries(
  CAMPAIGN_CONFIG.roles.map((r) => [r.id, r.badgeColorClass])
) as Record<RoleId, string>;

function formatDate(iso: string, locale: Locale): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const tag =
    locale === "en" ? "en-US" : locale === "zh-Hant" ? "zh-TW" : "zh-CN";
  return d.toLocaleDateString(tag, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function SupportersDirectory({
  locale,
  refreshSignal,
  initialDirectory,
}: SupportersDirectoryProps) {
  const dict = getDictionary(locale);
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState<"all" | RoleId>("all");
  const [layout, setLayout] = useState<LayoutMode>("row");
  const [page, setPage] = useState(1);
  const [jumpInput, setJumpInput] = useState(String(initialDirectory.page));

  const [items, setItems] = useState<PublicSignature[]>(initialDirectory.items);
  const [total, setTotal] = useState(initialDirectory.total);
  const [totalPages, setTotalPages] = useState(initialDirectory.totalPages);
  const [loading, setLoading] = useState(false);
  const isInitialMount = useRef(true);

  useEffect(() => {
    if (query === debouncedQuery) return;
    const t = setTimeout(() => {
      setDebouncedQuery(query);
      setPage(1);
    }, 250);
    return () => clearTimeout(t);
  }, [query, debouncedQuery]);

  const fetchList = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        q: debouncedQuery,
        role: roleFilter,
        page: String(page),
        limit: layout === "grid" ? "18" : "20",
        quotes: layout === "quotes" ? "1" : "0",
      });
      const res = await fetch(`/api/signatures?${params.toString()}`, {
        cache: "no-store",
      });
      if (!res.ok) return;
      const data = await res.json();
      setItems(data.items || []);
      setTotal(data.total || 0);
      setTotalPages(data.totalPages || 1);
      setJumpInput(String(data.page || page));
    } finally {
      setLoading(false);
    }
  }, [debouncedQuery, roleFilter, page, layout]);

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }
    fetchList();
  }, [fetchList, refreshSignal]);

  const handleJump = (e: React.FormEvent) => {
    e.preventDefault();
    const target = Number.parseInt(jumpInput, 10);
    if (!Number.isNaN(target)) {
      setPage(Math.min(Math.max(1, target), totalPages));
    }
  };

  return (
    <section
      id="supporters"
      className="scroll-mt-24 py-16 sm:py-20 border-t border-black/10"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="space-y-2 max-w-3xl">
          <p className="font-mono-tech text-xs uppercase tracking-widest text-[#c89600]">
            {dict.supporters.kicker}
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#2b2a2e]">
            {dict.supporters.title}
          </h2>
          <p className="text-sm text-[#5c5b61] leading-relaxed">
            {dict.supporters.subtitle}
          </p>
        </div>

        {/* Search + Role Filter + Layout Switcher */}
        <div className="space-y-4">
          <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[#5c5b61] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={dict.supporters.searchPlaceholder}
                className="w-full bg-[#f4f4f6] border border-black/15 focus:border-[#ffcc00] outline-none pl-9 pr-3 py-2.5 text-sm text-[#2b2a2e] placeholder:text-[#5c5b61]/50 rounded-sm transition-colors"
              />
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-mono-tech text-[#5c5b61] mr-1">
                {dict.supporters.layoutLabel}
              </span>
              <div className="inline-flex border border-black/15 rounded-sm overflow-hidden bg-[#f4f4f6]">
                <button
                  type="button"
                  onClick={() => {
                    setLayout("row");
                    setPage(1);
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs transition-colors cursor-pointer ${
                    layout === "row"
                      ? "bg-[#ffcc00]/15 text-[#c89600] border-r border-[#ffcc00]/30 font-semibold"
                      : "text-[#5c5b61] hover:text-black border-r border-black/10"
                  }`}
                >
                  <Rows3 className="w-3.5 h-3.5" />
                  {dict.supporters.layouts.row}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setLayout("grid");
                    setPage(1);
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs transition-colors cursor-pointer ${
                    layout === "grid"
                      ? "bg-[#ffcc00]/15 text-[#c89600] border-r border-[#ffcc00]/30 font-semibold"
                      : "text-[#5c5b61] hover:text-black border-r border-black/10"
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  {dict.supporters.layouts.grid}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setLayout("quotes");
                    setPage(1);
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs transition-colors cursor-pointer ${
                    layout === "quotes"
                      ? "bg-[#ffcc00]/15 text-[#c89600] font-semibold"
                      : "text-[#5c5b61] hover:text-black"
                  }`}
                >
                  <Quote className="w-3.5 h-3.5" />
                  {dict.supporters.layouts.quotes}
                </button>
              </div>
            </div>
          </div>

          {/* Role Filter Chips */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setRoleFilter("all");
                setPage(1);
              }}
              className={`px-3 py-1.5 text-xs rounded-sm border transition-colors cursor-pointer ${
                roleFilter === "all"
                  ? "border-[#ffcc00] bg-[#ffcc00]/15 text-[#c89600] font-semibold"
                  : "border-black/15 bg-[#f4f4f6] text-[#5c5b61] hover:text-black"
              }`}
            >
              {dict.supporters.allRoles}
            </button>
            {CAMPAIGN_CONFIG.roles.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => {
                  setRoleFilter(r.id);
                  setPage(1);
                }}
                className={`px-3 py-1.5 text-xs rounded-sm border transition-colors cursor-pointer ${
                  roleFilter === r.id
                    ? "border-[#ffcc00] bg-[#ffcc00]/15 text-[#c89600] font-semibold"
                    : "border-black/15 bg-[#f4f4f6] text-[#5c5b61] hover:text-black"
                }`}
              >
                {dict.signForm.roles[r.id]}
              </button>
            ))}
          </div>
        </div>

        {/* Count Meta Line */}
        <div className="flex items-center justify-between text-xs font-mono-tech text-[#5c5b61]">
          <span>
            {dict.supporters.showingPrefix} {items.length} /{" "}
            {total.toLocaleString()} {dict.supporters.matchingSuffix} ·{" "}
            {dict.supporters.pagePrefix} {page} {dict.supporters.pageMid}{" "}
            {totalPages} {dict.supporters.pageSuffix}
          </span>
          {loading && <span className="text-[#c89600]">Loading…</span>}
        </div>

        {/* Directory List / Grid / Quotes */}
        {items.length === 0 && !loading ? (
          <div className="border border-black/10 bg-[#f4f4f6] p-10 text-center text-sm text-[#5c5b61] rounded-sm">
            {dict.supporters.noResults}
          </div>
        ) : layout === "grid" ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {items.map((sig) => (
              <div
                key={sig.id}
                className="bg-[#f4f4f6] border border-black/10 hover:border-black/20 p-4 rounded-sm flex flex-col justify-between gap-3 transition-colors"
              >
                <div className="space-y-1.5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display font-semibold text-base text-[#2b2a2e] leading-snug">
                      {sig.fullName}
                    </h3>
                    {sig.showRoleBadge && (
                      <span
                        className={`shrink-0 px-2 py-0.5 text-[11px] font-mono-tech border rounded-sm ${
                          ROLE_BADGE_MAP[sig.role] ?? ROLE_BADGE_MAP.supporter
                        }`}
                      >
                        {dict.signForm.roles[sig.role] ?? sig.role}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[#5c5b61]">{sig.titleOrg}</p>
                  {sig.message && (
                    <p className="text-xs text-[#2b2a2e]/90 leading-relaxed pt-1.5 border-t border-black/10 line-clamp-4">
                      “{sig.message}”
                    </p>
                  )}
                </div>
                <div className="text-[11px] font-mono-tech text-[#5c5b61]/70">
                  {formatDate(sig.createdAt, locale)}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="border border-black/10 bg-[#f4f4f6]/70 divide-y divide-black/10 rounded-sm">
            {items.map((sig) => (
              <div key={sig.id} className="px-4 sm:px-6 py-4 space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span className="font-display font-semibold text-lg text-[#2b2a2e]">
                      {sig.fullName}
                    </span>
                    <span className="text-xs text-[#5c5b61]">
                      {sig.titleOrg}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    {sig.showRoleBadge && (
                      <span
                        className={`px-2 py-0.5 text-[11px] font-mono-tech border rounded-sm ${
                          ROLE_BADGE_MAP[sig.role] ?? ROLE_BADGE_MAP.supporter
                        }`}
                      >
                        {dict.signForm.roles[sig.role] ?? sig.role}
                      </span>
                    )}
                    <span className="text-xs font-mono-tech text-[#5c5b61]/75 tabular-nums">
                      {formatDate(sig.createdAt, locale)}
                    </span>
                  </div>
                </div>
                {sig.message && (
                  <p
                    className={`text-sm text-[#2b2a2e]/90 leading-relaxed ${
                      layout === "quotes" ? "" : "line-clamp-3"
                    }`}
                  >
                    “{sig.message}”
                  </p>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Pagination */}
        <div className="pt-4 flex flex-col items-center gap-3">
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="px-3.5 py-2 text-xs border border-black/15 bg-[#f4f4f6] text-[#2b2a2e] disabled:opacity-40 hover:border-[#ffcc00] rounded-sm cursor-pointer disabled:cursor-not-allowed"
            >
              {dict.supporters.prev}
            </button>

            {Array.from({ length: Math.min(totalPages, 5) }, (_, idx) => {
              let pNum = idx + 1;
              if (totalPages > 5 && page > 3) {
                pNum = Math.min(page - 2 + idx, totalPages - 4 + idx);
              }
              return (
                <button
                  key={pNum}
                  type="button"
                  onClick={() => setPage(pNum)}
                  className={`w-9 h-9 text-xs font-mono-tech border rounded-sm cursor-pointer ${
                    pNum === page
                      ? "bg-[#ffcc00] border-[#ffcc00] text-[#111013] font-bold"
                      : "bg-[#f4f4f6] border-black/15 text-[#2b2a2e] hover:border-[#ffcc00]"
                  }`}
                >
                  {pNum}
                </button>
              );
            })}

            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="px-3.5 py-2 text-xs border border-black/15 bg-[#f4f4f6] text-[#2b2a2e] disabled:opacity-40 hover:border-[#ffcc00] rounded-sm cursor-pointer disabled:cursor-not-allowed"
            >
              {dict.supporters.next}
            </button>
          </div>

          <form
            onSubmit={handleJump}
            className="flex items-center gap-2 text-xs text-[#5c5b61]"
          >
            <span>{dict.supporters.pageInputLabel}</span>
            <input
              type="number"
              min={1}
              max={totalPages}
              value={jumpInput}
              onChange={(e) => setJumpInput(e.target.value)}
              className="w-16 bg-[#f4f4f6] border border-black/15 px-2 py-1 text-center font-mono-tech text-[#2b2a2e] rounded-sm outline-none focus:border-[#ffcc00]"
            />
            <span>
              {dict.supporters.totalPagesPrefix} {totalPages}{" "}
              {dict.supporters.totalPagesSuffix}
            </span>
            <button
              type="submit"
              className="px-3 py-1 border border-black/15 bg-[#f4f4f6] text-[#2b2a2e] hover:border-[#ffcc00] rounded-sm cursor-pointer"
            >
              {dict.supporters.jump}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
