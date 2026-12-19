"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Download, ExternalLink, ArrowRight } from "lucide-react";
import { FaXTwitter, FaFacebookF, FaLinkedinIn } from "react-icons/fa6";
import { CAMPAIGN_CONFIG, type RoleId } from "@/config/campaign";
import type { PublicSignature, StatsResponse } from "@/lib/db";
import { getDictionary, resolveLocale, type Locale } from "@/lib/i18n";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { SupportersDirectory } from "./SupportersDirectory";
import { SigningForm } from "./SigningForm";
import { QuickSigningCard } from "./QuickSigningCard";
import { ShareImageModal } from "./ShareImageModal";

interface PetitionHomeProps {
  initialLocale: Locale;
  initialStats: StatsResponse;
  initialLiveSignatures: PublicSignature[];
  initialDirectory: {
    items: PublicSignature[];
    total: number;
    page: number;
    totalPages: number;
  };
}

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

function formatClock(iso: string, locale: Locale): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  const tag =
    locale === "en" ? "en-US" : locale === "zh-Hant" ? "zh-TW" : "zh-CN";
  return d.toLocaleTimeString(tag, {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
    timeZone: "Asia/Shanghai",
  });
}

function renderRichText(text: string) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, index) =>
    part.startsWith("**") && part.endsWith("**") ? (
      <strong key={index}>{part.slice(2, -2)}</strong>
    ) : (
      part
    )
  );
}

export function PetitionHome({
  initialLocale,
  initialStats,
  initialLiveSignatures,
  initialDirectory,
}: PetitionHomeProps) {
  const [locale, setLocale] = useState<Locale>(initialLocale);
  const [stats, setStats] = useState<StatsResponse>(initialStats);
  const [liveSigs, setLiveSigs] = useState<PublicSignature[]>(
    initialLiveSignatures
  );
  const [refreshSignal, setRefreshSignal] = useState(0);
  const [shareOpen, setShareOpen] = useState(false);

  // Updates subscribe form state (used in banner & #updates section)
  const [subName, setSubName] = useState("");
  const [subEmail, setSubEmail] = useState("");
  const [subLoading, setSubLoading] = useState(false);
  const [subMessage, setSubMessage] = useState<string | null>(null);
  const [subError, setSubError] = useState<string | null>(null);

  const dict = getDictionary(locale);
  const latestUpdate = dict.updates.latest;
  const q = `?lang=${locale}`;

  const handleLocaleChange = (nextLocale: Locale) => {
    const resolved = resolveLocale(nextLocale);
    setLocale(resolved);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.set("lang", resolved);
      window.history.replaceState({}, "", url.toString());
    }
  };

  const refreshLive = useCallback(async () => {
    if (typeof document !== "undefined" && document.visibilityState === "hidden") {
      return;
    }
    try {
      const [statsRes, liveRes] = await Promise.all([
        fetch("/api/stats", { cache: "no-store" }),
        fetch("/api/signatures?limit=5&sort=latest", { cache: "no-store" }),
      ]);
      if (statsRes.ok) {
        const sData: StatsResponse = await statsRes.json();
        setStats(sData);
      }
      if (liveRes.ok) {
        const lData = await liveRes.json();
        setLiveSigs(lData.items || []);
      }
    } catch {
      // ignore transient network errors on background poll
    }
  }, []);

  useEffect(() => {
    const timer = setInterval(refreshLive, 10000);
    return () => clearInterval(timer);
  }, [refreshLive]);

  const handleSigned = () => {
    refreshLive();
    setRefreshSignal((n) => n + 1);
  };

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubError(null);
    setSubMessage(null);
    setSubLoading(true);
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: subName, email: subEmail }),
      });
      const data = await res.json();
      if (!res.ok) {
        setSubError(data.error || dict.errors.subscribeFailed);
        return;
      }
      setSubMessage(dict.updates.success);
      setSubName("");
      setSubEmail("");
    } catch {
      setSubError(dict.errors.networkError);
    } finally {
      setSubLoading(false);
    }
  };

  const [shareUrl, setShareUrl] = useState(`${CAMPAIGN_CONFIG.siteUrl}/${q}`);
  const shareText = `${CAMPAIGN_CONFIG.brandPrefix}${CAMPAIGN_CONFIG.brandAccent} ${CAMPAIGN_CONFIG.hashtags}`;

  useEffect(() => {
    setShareUrl(window.location.href);
    document.title = dict.metaTitle;
  }, [locale, dict.metaTitle]);

  const maxLevelCount = Math.max(
    1,
    ...Object.values(stats.byLevel)
  );

  const col1Levels = CAMPAIGN_CONFIG.levels.filter((l) => l.column === 1);
  const col2Levels = CAMPAIGN_CONFIG.levels.filter((l) => l.column === 2);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#2b2a2e]">
      <Navbar locale={locale} onLocaleChange={handleLocaleChange} onShareImage={() => setShareOpen(true)} />

      <main className="flex-1">
        {/* Optional Top Lime Announcement Banner */}
        {CAMPAIGN_CONFIG.showAnnouncementBanner && (
          <section className="bg-[#ffcc00] text-[#1f1e22] border-b border-black/15">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-7 space-y-3">
                <span className="inline-block px-2.5 py-0.5 text-[11px] font-mono-tech font-bold uppercase tracking-widest bg-white text-[#c89600] rounded-sm">
                  {dict.banner.badge}
                </span>
                <h2 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-[#111013]">
                  {dict.banner.headline}
                </h2>
                <div>
                  <a
                    href="#updates"
                    className="inline-flex items-center gap-1.5 text-sm sm:text-base font-bold text-[#111013] underline underline-offset-4 decoration-2 hover:text-[#111013]/70 transition-colors"
                  >
                    {dict.banner.updateLink}
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 bg-white/15 border border-black/15 p-4 sm:p-5 rounded-sm space-y-3">
                <p className="text-xs font-semibold text-[#111013]">
                  {dict.banner.ctaText}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <a
                    href="#quick-sign"
                    className="sm:col-span-2 w-full inline-flex items-center justify-center gap-2 bg-[#1f1e22] text-white hover:bg-black font-bold text-xs sm:text-sm py-2.5 px-4 rounded-sm transition-colors"
                  >
                    {dict.banner.signLetterBtn}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href="#letter"
                    className="w-full inline-flex items-center justify-center gap-2 bg-white text-[#1f1e22] hover:bg-white/90 border border-black/15 font-bold text-xs sm:text-sm py-2.5 px-4 rounded-sm transition-colors"
                  >
                    {dict.banner.readLetterBtn}
                  </a>
                  <a
                    href="#supporters"
                    className="w-full inline-flex items-center justify-center gap-2 bg-white text-[#1f1e22] hover:bg-white/90 border border-black/15 font-bold text-xs sm:text-sm py-2.5 px-4 rounded-sm transition-colors"
                  >
                    {dict.banner.readSupportersBtn}
                  </a>
                  <a
                    href="#updates"
                    className="sm:col-span-2 w-full inline-flex items-center justify-center gap-2 bg-transparent text-[#1f1e22] hover:bg-black/5 border border-black/30 font-semibold text-xs sm:text-sm py-2.5 px-4 rounded-sm transition-colors"
                  >
                    {dict.banner.subscribeBtn}
                  </a>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* HERO SECTION */}
        <section className="relative overflow-hidden border-b border-black/10">
          {/* Atmospheric 3-panel grayscale backdrop (replaces fragile external portrait URLs) */}
          <div
            aria-hidden="true"
            className="absolute inset-0 grid grid-cols-3 pointer-events-none opacity-60"
          >
            <div className="relative border-r border-black/10 bg-gradient-to-b from-[#f4f4f6] via-[#ffffff] to-[#f4f4f6]" />
            <div className="relative border-r border-black/10 bg-gradient-to-b from-[#fffbeb] via-[#ffffff] to-[#f4f4f6]" />
            <div className="relative bg-gradient-to-b from-[#f4f4f6] via-[#ffffff] to-[#f4f4f6]" />
          </div>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-white via-white/70 to-transparent pointer-events-none"
          />

          <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            {/* Left Headline & Actions */}
            <div className="lg:col-span-7 space-y-6">
              <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl leading-[1.06] tracking-tight text-[#2b2a2e]">
                {dict.hero.headlineLine1}
              </h1>

              <div className="space-y-3">
                <p className="text-base sm:text-lg text-[#5c5b61] font-medium">
                  {dict.hero.headlineDemandPrefix}
                </p>
                <div>
                  <span className="inline-block bg-[#ffcc00] text-[#1f1e22] font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl px-3.5 py-2 leading-snug rounded-sm shadow-sm">
                    {dict.hero.highlightPill}
                  </span>
                </div>
                <p className="text-sm sm:text-base text-[#5c5b61] max-w-xl leading-relaxed pt-1">
                  {dict.hero.subtext}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#quick-sign"
                  className="px-6 py-3 text-sm font-bold bg-[#ffcc00] text-[#1f1e22] hover:bg-[#c89600] transition-colors rounded-sm"
                >
                  {dict.hero.primaryCta}
                </a>
                <a
                  href="#letter"
                  className="px-6 py-3 text-sm font-medium border border-black/25 text-[#2b2a2e] hover:border-[#ffcc00] hover:bg-[#ffcc00]/10 transition-colors rounded-sm bg-white"
                >
                  {dict.hero.secondaryCta}
                </a>
              </div>

              <div className="pt-2 space-y-1.5 text-xs">
                <div>
                  <a
                    href={`https://x.com/intent/post?text=${encodeURIComponent(
                      CAMPAIGN_CONFIG.hashtags
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono-tech text-[#c89600] hover:underline"
                  >
                    {dict.hero.postOnX}
                  </a>
                </div>
                <div>
                  <a
                    href={CAMPAIGN_CONFIG.socialLinks.xProfile}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#2b2a2e] underline underline-offset-4 hover:text-[#c89600]"
                  >
                    {dict.hero.followForUpdates}
                  </a>
                </div>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => setShareOpen(true)}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium border border-[#ffcc00]/60 text-[#c89600] hover:bg-[#ffcc00]/15 rounded-sm transition-colors cursor-pointer bg-white/60"
                >
                  <Download className="w-3.5 h-3.5" />
                  {dict.hero.downloadShareImage}
                </button>
              </div>
            </div>

            {/* Right Live Counter Card */}
            <div className="lg:col-span-5">
              <div className="bg-white/90 backdrop-blur-md border border-black/15 p-6 sm:p-7 rounded-sm space-y-5 shadow-2xl">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono-tech uppercase tracking-widest text-[#5c5b61]">
                    {dict.hero.counterTitle}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono-tech text-[#c89600]">
                    <span className="w-2 h-2 rounded-full bg-[#c89600] animate-pulse" />
                    LIVE
                  </span>
                </div>

                <div className="font-display font-extrabold text-5xl sm:text-6xl text-[#c89600] tabular-nums tracking-tight leading-none">
                  {stats.total.toLocaleString()}
                </div>

                <div className="grid grid-cols-2 gap-4 pt-3 border-t border-black/10">
                  <div>
                    <div className="font-display font-bold text-2xl text-[#2b2a2e] tabular-nums">
                      {stats.byRole.competitor.toLocaleString()}
                    </div>
                    <div className="text-xs text-[#5c5b61]">
                      {dict.hero.roleStatLabels.current}
                    </div>
                  </div>
                  <div>
                    <div className="font-display font-bold text-2xl text-[#2b2a2e] tabular-nums">
                      {stats.byRole.students.toLocaleString()}
                    </div>
                    <div className="text-xs text-[#5c5b61]">
                      {dict.hero.roleStatLabels.former}
                    </div>
                  </div>
                  <div>
                    <div className="font-display font-bold text-2xl text-[#2b2a2e] tabular-nums">
                      {stats.byRole.faculty.toLocaleString()}
                    </div>
                    <div className="text-xs text-[#5c5b61]">
                      {dict.hero.roleStatLabels.faculty}
                    </div>
                  </div>
                  <div>
                    <div className="font-display font-bold text-2xl text-[#2b2a2e] tabular-nums">
                      {(
                        stats.byRole.industry + stats.byRole.supporter
                      ).toLocaleString()}
                    </div>
                    <div className="text-xs text-[#5c5b61]">
                      {dict.hero.roleStatLabels.supporter}
                    </div>
                  </div>
                </div>

                <p className="text-[11px] text-[#5c5b61]/75 pt-1">
                  {dict.hero.counterLiveNote}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* QUICK SIGNING LETTER CARD */}
        <QuickSigningCard locale={locale} onSigned={handleSigned} />

        {/* ARCHIVED EVIDENCE SECTION */}
        <section
          id="evidence"
          className="scroll-mt-24 py-14 sm:py-16 border-b border-black/10 bg-[#f8f8fa]"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
            <div className="space-y-1.5">
              <p className="font-mono-tech text-xs uppercase tracking-widest text-[#c89600]">
                {dict.evidence.kicker}
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#2b2a2e]">
                {dict.evidence.title}
              </h2>
            </div>

            {/* 4 High-Impact Evidence Link Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              <a
                href={CAMPAIGN_CONFIG.announcementUrl}
                target="_blank"
                rel="noreferrer"
                className="group bg-white border-2 border-[#ffcc00] hover:bg-[#ffcc00] p-4 rounded-sm flex items-start justify-between gap-3 transition-colors shadow-xs"
              >
                <div className="space-y-1">
                  <div className="font-mono-tech text-[11px] font-bold uppercase tracking-wider text-[#c89600] group-hover:text-[#1f1e22]">
                    {dict.evidence.cards.announcement.tag}
                  </div>
                  <div className="font-display font-bold text-sm sm:text-base text-[#2b2a2e] group-hover:text-[#1f1e22] leading-snug">
                    {dict.evidence.cards.announcement.title}
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 shrink-0 text-[#c89600] group-hover:text-[#1f1e22] mt-0.5" />
              </a>

              <a
                href={CAMPAIGN_CONFIG.waybackUrl}
                target="_blank"
                rel="noreferrer"
                className="group bg-white border-2 border-black/15 hover:border-[#ffcc00] hover:bg-[#ffcc00]/15 p-4 rounded-sm flex items-start justify-between gap-3 transition-colors shadow-xs"
              >
                <div className="space-y-1">
                  <div className="font-mono-tech text-[11px] font-bold uppercase tracking-wider text-[#5c5b61]">
                    {dict.evidence.cards.wayback.tag}
                  </div>
                  <div className="font-display font-bold text-sm sm:text-base text-[#2b2a2e] leading-snug">
                    {dict.evidence.cards.wayback.title}
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 shrink-0 text-[#5c5b61] group-hover:text-black mt-0.5" />
              </a>

              <a
                href={CAMPAIGN_CONFIG.youtubeUrl}
                target="_blank"
                rel="noreferrer"
                className="group bg-white border-2 border-black/15 hover:border-[#ffcc00] hover:bg-[#ffcc00]/15 p-4 rounded-sm flex items-start justify-between gap-3 transition-colors shadow-xs"
              >
                <div className="space-y-1">
                  <div className="font-mono-tech text-[11px] font-bold uppercase tracking-wider text-[#5c5b61]">
                    {dict.evidence.cards.youtube.tag}
                  </div>
                  <div className="font-display font-bold text-sm sm:text-base text-[#2b2a2e] leading-snug">
                    {dict.evidence.cards.youtube.title}
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 shrink-0 text-[#5c5b61] group-hover:text-black mt-0.5" />
              </a>

              <a
                href={CAMPAIGN_CONFIG.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="group bg-white border-2 border-black/15 hover:border-[#ffcc00] hover:bg-[#ffcc00]/15 p-4 rounded-sm flex items-start justify-between gap-3 transition-colors shadow-xs"
              >
                <div className="space-y-1">
                  <div className="font-mono-tech text-[11px] font-bold uppercase tracking-wider text-[#5c5b61]">
                    {dict.evidence.cards.linkedin.tag}
                  </div>
                  <div className="font-display font-bold text-sm sm:text-base text-[#2b2a2e] leading-snug">
                    {dict.evidence.cards.linkedin.title}
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 shrink-0 text-[#5c5b61] group-hover:text-black mt-0.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <figure className="bg-white border border-black/10 p-3 rounded-sm space-y-2">
                <img
                  src="/evidence/before-onsite.png"
                  alt={dict.evidence.captions.beforeOnsiteAlt}
                  width={1980}
                  height={744}
                  className="w-full h-auto rounded-sm border border-black/10"
                />
                <figcaption className="text-xs text-[#5c5b61]">
                  {dict.evidence.captions.beforeOnsite}
                </figcaption>
              </figure>
              <figure className="bg-white border border-black/10 p-3 rounded-sm space-y-2">
                <img
                  src="/evidence/after-onsite.png"
                  alt={dict.evidence.captions.afterOnsiteAlt}
                  width={1920}
                  height={684}
                  className="w-full h-auto rounded-sm border border-black/10"
                />
                <figcaption className="text-xs text-[#5c5b61]">
                  {dict.evidence.captions.afterOnsite}
                </figcaption>
              </figure>
              <figure className="bg-white border border-black/10 p-3 rounded-sm space-y-2">
                <img
                  src="/evidence/before-online.png"
                  alt={dict.evidence.captions.beforeOnlineAlt}
                  width={1870}
                  height={1710}
                  className="w-full h-auto rounded-sm border border-black/10"
                />
                <figcaption className="text-xs text-[#5c5b61]">
                  {dict.evidence.captions.beforeOnline}
                </figcaption>
              </figure>
              <figure className="bg-white border border-black/10 p-3 rounded-sm space-y-2">
                <img
                  src="/evidence/after-online.png"
                  alt={dict.evidence.captions.afterOnlineAlt}
                  width={2116}
                  height={1738}
                  className="w-full h-auto rounded-sm border border-black/10"
                />
                <figcaption className="text-xs text-[#5c5b61]">
                  {dict.evidence.captions.afterOnline}
                </figcaption>
              </figure>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
              <figure className="lg:col-span-6 bg-white border border-black/10 p-3 rounded-sm space-y-2">
                <img
                  src="/evidence/isc-logos.png"
                  alt={dict.evidence.captions.logosAlt}
                  width={2316}
                  height={1294}
                  className="w-full h-auto rounded-sm border border-black/10"
                />
                <figcaption className="text-xs text-[#5c5b61]">
                  {dict.evidence.captions.logos}
                </figcaption>
              </figure>

              <div className="lg:col-span-6 bg-white border border-black/10 p-3 rounded-sm space-y-2">
                <video
                  controls
                  preload="metadata"
                  className="w-full aspect-video rounded-sm border border-black/10 bg-black"
                >
                  <source src="/evidence/videoplayback.mp4" type="video/mp4" />
                </video>
                <p className="text-xs text-[#5c5b61]">
                  {dict.evidence.captions.video}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* COMMUNITY GOAL & 5-CATEGORY BREAKDOWN SECTION */}
        <section className="py-14 sm:py-16 border-b border-black/10 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
              <div className="md:col-span-7 flex flex-wrap items-baseline gap-4">
                <span className="font-display font-extrabold text-6xl sm:text-7xl text-[#ffcc00] tabular-nums leading-none">
                  {stats.total.toLocaleString()}
                </span>
                <div className="space-y-1">
                  <div className="font-display font-bold text-xl text-[#2b2a2e]">
                    {dict.hero.counterTitle}
                  </div>
                  <div className="text-xs font-mono-tech text-[#5c5b61]">
                    {dict.breakdown.asOfPrefix}{" "}
                    {formatDate(stats.updatedAt, locale)}{" "}
                    {formatClock(stats.updatedAt, locale)}
                  </div>
                </div>
              </div>

              <div className="md:col-span-5 space-y-2">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-display font-bold text-4xl text-[#2b2a2e] tabular-nums">
                    {Math.min(
                      100,
                      (stats.total / CAMPAIGN_CONFIG.organizationTotalHeadcount) *
                        100
                    ).toFixed(2)}
                    %
                  </span>
                  <span className="text-xs text-[#5c5b61]">
                    {dict.breakdown.outOfPrefix}{" "}
                    {CAMPAIGN_CONFIG.organizationTotalHeadcount.toLocaleString()}{" "}
                    {dict.breakdown.outOfSuffix}
                  </span>
                </div>
                <div className="w-full h-3 bg-[#25232a] rounded-sm overflow-hidden">
                  <div
                    className="h-full bg-[#ffcc00] transition-all duration-500"
                    style={{
                      width: `${Math.min(
                        100,
                        Math.max(
                          2,
                          (stats.total /
                            CAMPAIGN_CONFIG.organizationTotalHeadcount) *
                            100
                        )
                      )}%`,
                    }}
                  />
                </div>
              </div>
            </div>

            {/* 5-Category Bars */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-4">
              {CAMPAIGN_CONFIG.roles.map((r, idx) => {
                const count = stats.byRole[r.id] || 0;
                const maxRoleCount = Math.max(1, ...Object.values(stats.byRole));
                const pct = Math.min(100, (count / maxRoleCount) * 100);
                const barColors = [
                  "#ffcc00",
                  "#0d9488",
                  "#2563eb",
                  "#10b981",
                  "#6b7280",
                ];
                return (
                  <div key={r.id} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#2b2a2e]">
                        {dict.signForm.roles[r.id]}
                      </span>
                      <span className="font-mono-tech text-[#5c5b61] tabular-nums">
                        {count.toLocaleString()}
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-[#25232a] rounded-full overflow-hidden">
                      <div
                        className="h-full transition-all duration-500"
                        style={{
                          width: `${count > 0 ? Math.max(4, pct) : 0}%`,
                          backgroundColor: barColors[idx % barColors.length],
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <p className="text-xs text-[#5c5b61]/75">
                {dict.breakdown.footnote}
              </p>
              <button
                type="button"
                onClick={() => setShareOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium border border-[#ffcc00]/60 text-[#c89600] hover:bg-[#ffcc00]/15 rounded-sm transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                {dict.hero.downloadShareImage}
              </button>
            </div>
          </div>
        </section>

        {/* LIVE SIGNATURES FEED */}
        <section className="py-14 sm:py-16 border-b border-black/10 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display font-bold text-2xl text-[#c89600]">
                {dict.liveFeed.title}
              </h2>
              <div className="inline-flex items-center gap-2 text-xs font-mono-tech text-[#5c5b61]">
                <span className="w-2 h-2 rounded-full bg-[#c89600] animate-pulse" />
                <span>
                  {dict.liveFeed.liveUpdatedPrefix}{" "}
                  {formatClock(stats.updatedAt, locale)}
                </span>
              </div>
            </div>

            <div className="border border-black/10 bg-[#f4f4f6]/80 divide-y divide-black/10 rounded-sm">
              {liveSigs.length === 0 ? (
                <div className="p-6 text-sm text-[#5c5b61]">
                  {dict.liveFeed.empty}
                </div>
              ) : (
                liveSigs.map((sig) => (
                  <div key={sig.id} className="px-4 sm:px-6 py-4 space-y-1.5">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <span className="font-display font-semibold text-base sm:text-lg text-[#2b2a2e]">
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
                      <p className="text-xs sm:text-sm text-[#2b2a2e]/85 leading-relaxed">
                        “{sig.message}”
                      </p>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        </section>

        {/* OPEN LETTER SECTION */}
        <section
          id="letter"
          className="scroll-mt-24 py-16 sm:py-24 bg-white"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Sticky Left Chapter Sidebar */}
            <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
              <div className="space-y-2">
                <p className="font-mono-tech text-xs uppercase tracking-widest text-[#c89600]">
                  {dict.letter.kicker}
                </p>
                <h2 className="font-display font-extrabold text-3xl sm:text-4xl leading-tight text-[#2b2a2e]">
                  {dict.letter.title}
                </h2>
              </div>

              <ol className="space-y-2 border-t border-black/10 pt-4">
                {dict.letter.chapters.map((ch) => (
                  <li
                    key={ch.num}
                    className="flex items-center gap-3 text-sm text-[#5c5b61]"
                  >
                    <span className="font-mono-tech text-xs text-[#c89600]">
                      {ch.num}
                    </span>
                    <span>{ch.label}</span>
                  </li>
                ))}
              </ol>
            </aside>

            {/* Right Letter Content */}
            <article className="lg:col-span-8 space-y-8">
              {/* Confirmed Facts & Belief Boxes */}
              <div className="space-y-6 border-b border-black/10 pb-8">
                <div className="space-y-3">
                  <h3 className="font-mono-tech text-xs uppercase tracking-widest text-[#c89600]">
                    {dict.letter.confirmedFactsTitle}
                  </h3>
                  <ul className="space-y-2.5 text-sm sm:text-base text-[#2b2a2e]/90 leading-relaxed list-disc pl-5">
                    {dict.letter.confirmedFactsItems.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-x-5 gap-y-2 pt-1">
                    <a
                      href={CAMPAIGN_CONFIG.announcementUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-[#c89600] underline underline-offset-4 hover:text-black"
                    >
                      {dict.evidence.cards.announcement.title}
                      <ExternalLink className="w-3 h-3" />
                    </a>
                    <a
                      href={CAMPAIGN_CONFIG.waybackUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-[#c89600] underline underline-offset-4 hover:text-black"
                    >
                      {dict.evidence.cards.wayback.title}
                      <ExternalLink className="w-3 h-3" />
                    </a>
                    <a
                      href={CAMPAIGN_CONFIG.youtubeUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-[#c89600] underline underline-offset-4 hover:text-black"
                    >
                      {dict.evidence.cards.youtube.title}
                      <ExternalLink className="w-3 h-3" />
                    </a>
                    <a
                      href={CAMPAIGN_CONFIG.linkedinUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-[#c89600] underline underline-offset-4 hover:text-black"
                    >
                      {dict.evidence.cards.linkedin.title}
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="font-mono-tech text-xs uppercase tracking-widest text-[#c89600]">
                    {dict.letter.beliefTitle}
                  </h3>
                  <p className="text-sm sm:text-base text-[#5c5b61] leading-relaxed">
                    {dict.letter.beliefBody}
                  </p>
                </div>
              </div>

              {/* Letter Body */}
              <div className="space-y-6 text-base sm:text-[17px] leading-[1.85] text-[#2b2a2e]/90">
                <p className="font-semibold text-[#2b2a2e]">
                  {dict.letter.salutation}
                </p>
                <p>{dict.letter.intro}</p>

                <div className="pt-2 space-y-4">
                  <h4 className="font-display font-bold text-xl text-[#2b2a2e] border-l-4 border-[#ffcc00] pl-3">
                    {dict.letter.section01Heading}
                  </h4>
                  {dict.letter.section01Paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>

                <div className="pt-2 space-y-4">
                  <h4 className="font-display font-bold text-xl text-[#2b2a2e] border-l-4 border-[#ffcc00] pl-3">
                    {dict.letter.section02Heading}
                  </h4>
                  {dict.letter.section02Paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>

                <div className="pt-2 space-y-4">
                  <h4 className="font-display font-bold text-xl text-[#2b2a2e] border-l-4 border-[#ffcc00] pl-3">
                    {dict.letter.demandsHeading}
                  </h4>
                  <ol className="space-y-4">
                    {dict.letter.demands.map((d, idx) => (
                      <li
                        key={idx}
                        className="bg-[#f4f4f6] border-l-2 border-[#ffcc00] p-4 sm:p-5 rounded-r-sm space-y-1.5"
                      >
                        <div className="font-display font-bold text-base sm:text-lg text-[#2b2a2e]">
                          <span className="font-mono-tech text-[#c89600] mr-2">
                            0{idx + 1}.
                          </span>
                          {d.title}
                        </div>
                        <p className="text-sm sm:text-base text-[#5c5b61] leading-relaxed">
                          {d.body}
                        </p>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="pt-2 space-y-4">
                  <h4 className="font-display font-bold text-xl text-[#2b2a2e] border-l-4 border-[#ffcc00] pl-3">
                    {dict.letter.section04Heading}
                  </h4>
                  <p>{dict.letter.closingParagraph}</p>
                </div>

                <p className="font-display font-bold text-3xl text-[#c89600]">
                  {dict.letter.signOff}
                </p>
                <p className="text-xs text-[#5c5b61] border-t border-black/10 pt-4">
                  {dict.letter.footnote}
                </p>
              </div>
            </article>
          </div>
        </section>

        {/* SUPPORTERS DIRECTORY */}
        <SupportersDirectory
          locale={locale}
          refreshSignal={refreshSignal}
          initialDirectory={initialDirectory}
        />

        {/* NEWSLETTER / UPDATES SECTION */}
        <section
          id="updates"
          className="scroll-mt-24 py-14 sm:py-16 border-t border-black/10 bg-[#f8f8fa]"
        >
          <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-10">
            <article className="bg-white border border-black/10 rounded-sm overflow-hidden shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/10 bg-[#ffcc00]/20 px-5 sm:px-7 py-3">
                <span className="font-mono-tech text-[11px] font-bold uppercase tracking-widest text-[#c89600]">
                  {latestUpdate.kicker}
                </span>
                <time
                  dateTime="2026-12-20"
                  className="font-mono-tech text-[11px] text-[#5c5b61]"
                >
                  {latestUpdate.signDate}
                </time>
              </div>

              <div className="p-5 sm:p-7 space-y-4 text-sm sm:text-[15px] leading-relaxed text-[#2b2a2e]">
                <h2 className="font-display font-bold text-2xl sm:text-3xl leading-tight text-[#2b2a2e] border-l-4 border-[#ffcc00] pl-3">
                  {latestUpdate.title}
                </h2>
                <p>{renderRichText(latestUpdate.salutation)}</p>
                <p>{latestUpdate.intro}</p>
                <p>{renderRichText(latestUpdate.lead)}</p>
                <p>{latestUpdate.listTitle}</p>
                <ul className="space-y-2.5 bg-[#f4f4f6] border-l-4 border-[#ffcc00] p-4 rounded-sm">
                  {latestUpdate.highlights.map((item, index) => (
                    <li key={index} className="flex gap-2">
                      <span className="text-[#c89600] font-bold shrink-0">•</span>
                      <span>
                        <strong>{item.label}</strong>
                        {locale === "en" ? ": " : "："}
                        {renderRichText(item.body)}
                      </span>
                    </li>
                  ))}
                </ul>
                {latestUpdate.paragraphs.map((paragraph, index) => (
                  <p key={index}>{renderRichText(paragraph)}</p>
                ))}
                <div className="pt-2 border-t border-black/10">
                  <p className="font-display font-bold text-base text-[#2b2a2e]">
                    {latestUpdate.signature}
                  </p>
                  <p className="text-xs text-[#5c5b61] mt-1">
                    {latestUpdate.signDate}
                  </p>
                </div>
              </div>
            </article>

            <div className="space-y-5">
              <div className="space-y-1.5">
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#2b2a2e]">
                  {dict.updates.title}
                </h2>
                <p className="text-sm text-[#5c5b61]">{dict.updates.subtitle}</p>
              </div>

              <form
                onSubmit={handleSubscribe}
                className="grid grid-cols-1 sm:grid-cols-12 gap-3"
              >
                <input
                  type="text"
                  value={subName}
                  onChange={(e) => setSubName(e.target.value)}
                  placeholder={dict.updates.nameLabel}
                  className="sm:col-span-4 bg-[#f4f4f6] border border-black/15 focus:border-[#ffcc00] outline-none px-3.5 py-2.5 text-sm text-[#2b2a2e] rounded-sm"
                />
                <input
                  type="email"
                  required
                  value={subEmail}
                  onChange={(e) => setSubEmail(e.target.value)}
                  placeholder={dict.updates.emailLabel}
                  className="sm:col-span-5 bg-[#f4f4f6] border border-black/15 focus:border-[#ffcc00] outline-none px-3.5 py-2.5 text-sm text-[#2b2a2e] rounded-sm"
                />
                <button
                  type="submit"
                  disabled={subLoading}
                  className="sm:col-span-3 bg-[#ffcc00] text-[#1f1e22] hover:bg-[#c89600] font-bold text-sm py-2.5 px-4 rounded-sm transition-colors cursor-pointer"
                >
                  {subLoading ? dict.updates.submitting : dict.updates.submitBtn}
                </button>
              </form>

              {subMessage && (
                <p className="text-xs font-semibold text-[#c89600]">{subMessage}</p>
              )}
              {subError && <p className="text-xs text-red-400">{subError}</p>}

              <p className="text-xs text-[#5c5b61]/80">
                {dict.updates.consentPrefix}{" "}
                <Link
                  href={`/privacy${q}`}
                  className="underline underline-offset-4 hover:text-[#c89600]"
                >
                  {dict.updates.privacyLink}
                </Link>
              </p>
            </div>
          </div>
        </section>

        {/* SIGNING FORM SECTION */}
        <SigningForm locale={locale} onSigned={handleSigned} />

        {/* PRESS / SHARE SECTION */}
        <section
          id="press"
          className="scroll-mt-24 py-16 sm:py-20 border-t border-black/10 bg-[#f8f8fa]"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-4">
              <p className="font-mono-tech text-xs uppercase tracking-widest text-[#c89600]">
                {dict.press.kicker}
              </p>
              <h2 className="font-display font-bold text-3xl text-[#2b2a2e]">
                {dict.press.title}
              </h2>
              <p className="font-mono-tech text-xs text-[#c89600]">
                {CAMPAIGN_CONFIG.hashtags}
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                <a
                  href={`https://x.com/intent/tweet?text=${encodeURIComponent(
                    shareText
                  )}&url=${encodeURIComponent(shareUrl)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs border border-black/15 bg-[#f4f4f6] hover:border-[#ffcc00] rounded-sm"
                >
                  <FaXTwitter className="w-3.5 h-3.5" />
                  X
                </a>
                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                    shareUrl
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs border border-black/15 bg-[#f4f4f6] hover:border-[#ffcc00] rounded-sm"
                >
                  <FaFacebookF className="w-3.5 h-3.5" />
                  Facebook
                </a>
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
                    shareUrl
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs border border-black/15 bg-[#f4f4f6] hover:border-[#ffcc00] rounded-sm"
                >
                  <FaLinkedinIn className="w-3.5 h-3.5" />
                  LinkedIn
                </a>
                <button
                  type="button"
                  onClick={() => setShareOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold border border-[#ffcc00]/60 text-[#c89600] hover:bg-[#ffcc00]/15 rounded-sm cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  {dict.hero.downloadShareImage}
                </button>
              </div>
              <p className="text-xs text-[#5c5b61]/75">
                {dict.press.noAccountNote}
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {dict.press.facts.map((fact) => (
                <div
                  key={fact.label}
                  className="bg-[#f4f4f6] border border-black/10 p-4 rounded-sm space-y-1.5"
                >
                  <div className="text-xs font-mono-tech uppercase tracking-wider text-[#c89600]">
                    {fact.label}
                  </div>
                  <div className="text-sm text-[#2b2a2e] leading-relaxed">
                    {fact.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer locale={locale} />

      <ShareImageModal
        open={shareOpen}
        onClose={() => setShareOpen(false)}
        stats={stats}
        locale={locale}
      />
    </div>
  );
}
