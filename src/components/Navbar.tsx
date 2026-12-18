"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Globe, Menu, X, ChevronDown, Share2 } from "lucide-react";
import { FaXTwitter, FaFacebookF, FaLinkedinIn, FaWhatsapp } from "react-icons/fa6";
import { CAMPAIGN_CONFIG } from "@/config/campaign";
import type { StatsResponse } from "@/lib/db";
import { ShareImageModal } from "./ShareImageModal";
import {
  getDictionary,
  SUPPORTED_LOCALES,
  type Locale,
} from "@/lib/i18n";

interface NavbarProps {
  locale: Locale;
  onLocaleChange?: (locale: Locale) => void;
  onShareImage?: () => void;
}

export function Navbar({ locale, onLocaleChange, onShareImage }: NavbarProps) {
  const dict = getDictionary(locale);
  const [langOpen, setLangOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [posterOpen, setPosterOpen] = useState(false);
  const [posterStats, setPosterStats] = useState<StatsResponse | null>(null);

  const handleShareImage = async () => {
    if (onShareImage) {
      onShareImage();
      return;
    }
    try {
      const res = await fetch("/api/stats", { cache: "no-store" });
      if (!res.ok) return;
      const stats = (await res.json()) as StatsResponse;
      setPosterStats(stats);
      setPosterOpen(true);
    } catch {
      // Network failure: leave the modal closed.
    }
  };

  const q = `?lang=${locale}`;
  const [shareUrl, setShareUrl] = useState(`${CAMPAIGN_CONFIG.siteUrl}/${q}`);
  const shareText = `${CAMPAIGN_CONFIG.brandPrefix}${CAMPAIGN_CONFIG.brandAccent} ${CAMPAIGN_CONFIG.hashtags}`;

  useEffect(() => {
    setShareUrl(window.location.href);
  }, [locale]);

  const handleSelectLocale = (nextLocale: Locale) => {
    setLangOpen(false);
    if (onLocaleChange) {
      onLocaleChange(nextLocale);
      return;
    }
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.set("lang", nextLocale);
      window.location.href = url.toString();
    }
  };

  return (
    <>
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-black/10">
      {/* Top utility bar */}
      <div className="border-b border-black/10 bg-[#f4f4f6]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-9 flex items-center justify-between text-xs text-[#5c5b61]">
          <div className="flex items-center gap-3 overflow-x-auto no-scrollbar">
            <span className="font-mono-tech uppercase tracking-wider text-[11px] text-[#5c5b61]/80 shrink-0">
              {dict.topBar.shareCampaign}
            </span>
            <div className="flex items-center gap-2.5 shrink-0">
              <a
                href={`https://x.com/intent/tweet?text=${encodeURIComponent(
                  shareText
                )}&url=${encodeURIComponent(shareUrl)}`}
                target="_blank"
                rel="noreferrer"
                aria-label={dict.topBar.shareOnX}
                className="inline-flex items-center hover:text-[#c89600] transition-colors"
              >
                <FaXTwitter className="w-3.5 h-3.5" />
              </a>
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                  shareUrl
                )}`}
                target="_blank"
                rel="noreferrer"
                aria-label={dict.topBar.shareOnFacebook}
                className="inline-flex items-center hover:text-[#c89600] transition-colors"
              >
                <FaFacebookF className="w-3.5 h-3.5" />
              </a>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
                  shareUrl
                )}`}
                target="_blank"
                rel="noreferrer"
                aria-label={dict.topBar.shareOnLinkedIn}
                className="inline-flex items-center hover:text-[#c89600] transition-colors"
              >
                <FaLinkedinIn className="w-3.5 h-3.5" />
              </a>
              <a
                href={`https://wa.me/?text=${encodeURIComponent(
                  `${shareText}\n${shareUrl}`
                )}`}
                target="_blank"
                rel="noreferrer"
                aria-label={dict.topBar.shareOnWhatsApp}
                className="hidden sm:inline-flex items-center hover:text-[#c89600] transition-colors"
              >
                <FaWhatsapp className="w-3.5 h-3.5" />
              </a>
              <button
                type="button"
                onClick={handleShareImage}
                aria-label={dict.topBar.shareImage}
                title={dict.topBar.shareImage}
                className="hover:text-[#c89600] transition-colors inline-flex items-center cursor-pointer"
              >
                <Share2 className="w-3 h-3" />
              </button>
            </div>
            <span className="text-white/20 hidden sm:inline">|</span>
            <a
              href={CAMPAIGN_CONFIG.socialLinks.xProfile}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline font-mono-tech text-[11px] hover:text-[#c89600] transition-colors"
            >
              {CAMPAIGN_CONFIG.handle}
            </a>
          </div>

          {/* Language switcher */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setLangOpen((prev) => !prev)}
              className="inline-flex items-center gap-1.5 text-[11px] font-mono-tech text-[#2b2a2e] hover:text-[#c89600] transition-colors cursor-pointer py-1"
            >
              <Globe className="w-3.5 h-3.5 text-[#c89600]" />
              <span>
                {SUPPORTED_LOCALES.find((l) => l.code === locale)?.label ||
                  dict.topBar.language}
              </span>
              <ChevronDown className="w-3 h-3 opacity-70" />
            </button>
            {langOpen && (
              <div className="absolute right-0 mt-1 w-36 bg-[#f4f4f6] border border-black/15 shadow-xl py-1 z-50">
                {SUPPORTED_LOCALES.map((item) => (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => handleSelectLocale(item.code)}
                    className={`w-full text-left px-3 py-1.5 text-xs transition-colors cursor-pointer ${
                      item.code === locale
                        ? "text-[#c89600] bg-[#e2001a]/10 font-semibold"
                        : "text-[#2b2a2e] hover:bg-black/5"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Nav Bar */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <Link
          href={`/${q}`}
          className="flex items-center gap-2.5 shrink-0 group"
        >
          <span className="w-7 h-7 bg-[#e2001a] text-white font-display font-bold text-base flex items-center justify-center rounded-sm group-hover:bg-[#c50017] transition-colors">
            {CAMPAIGN_CONFIG.monogram}
          </span>
          <span className="font-display font-bold text-base sm:text-lg tracking-tight text-[#2b2a2e]">
            {CAMPAIGN_CONFIG.brandPrefix}
            <span className="text-[#e2001a]">{CAMPAIGN_CONFIG.brandAccent}</span>
          </span>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-5 text-xs font-medium text-[#5c5b61]">
          <Link
            href={`/${q}#letter`}
            className="hover:text-[#2b2a2e] transition-colors whitespace-nowrap"
          >
            {dict.nav.letter}
          </Link>
          <Link
            href={`/${q}#supporters`}
            className="hover:text-[#2b2a2e] transition-colors whitespace-nowrap"
          >
            {dict.nav.supporters}
          </Link>
          <Link
            href={`/${q}#evidence`}
            className="hover:text-[#2b2a2e] transition-colors whitespace-nowrap"
          >
            {dict.nav.press}
          </Link>
          <Link
            href={`/committee-letter${q}`}
            className="hover:text-[#2b2a2e] transition-colors whitespace-nowrap"
          >
            {dict.nav.committeeLetter}
          </Link>
          <Link
            href={`/contact${q}`}
            className="hover:text-[#2b2a2e] transition-colors whitespace-nowrap"
          >
            {dict.nav.contact}
          </Link>
          <Link
            href={`/privacy${q}`}
            className="hover:text-[#2b2a2e] transition-colors whitespace-nowrap"
          >
            {dict.nav.privacy}
          </Link>
        </nav>

        {/* Right CTAs */}
        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          <Link
            href={`/committee-letter${q}`}
            className="px-3.5 py-2 text-xs font-medium border border-black/20 text-[#2b2a2e] hover:border-[#ffcc00] hover:bg-[#ffcc00]/15 transition-colors rounded-sm whitespace-nowrap"
          >
            {dict.nav.writeLetter}
          </Link>
          <Link
            href={`/${q}#quick-sign`}
            className="px-4 py-2 text-xs font-bold bg-[#e2001a] text-white hover:bg-[#c50017] transition-colors rounded-sm whitespace-nowrap"
          >
            {dict.nav.signNow}
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden p-2 text-[#2b2a2e] hover:text-[#c89600] cursor-pointer"
          aria-label={dict.topBar.toggleMenu}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-black/10 bg-[#f4f4f6] px-4 py-4 space-y-3 text-sm">
          <div className="grid grid-cols-2 gap-2.5">
            <Link
              href={`/${q}#letter`}
              onClick={() => setMobileOpen(false)}
              className="py-1.5 text-[#2b2a2e] hover:text-[#c89600]"
            >
              {dict.nav.letter}
            </Link>
            <Link
              href={`/${q}#supporters`}
              onClick={() => setMobileOpen(false)}
              className="py-1.5 text-[#2b2a2e] hover:text-[#c89600]"
            >
              {dict.nav.supporters}
            </Link>
            <Link
              href={`/${q}#evidence`}
              onClick={() => setMobileOpen(false)}
              className="py-1.5 text-[#2b2a2e] hover:text-[#c89600]"
            >
              {dict.nav.press}
            </Link>
            <Link
              href={`/committee-letter${q}`}
              onClick={() => setMobileOpen(false)}
              className="py-1.5 text-[#2b2a2e] hover:text-[#c89600]"
            >
              {dict.nav.committeeLetter}
            </Link>
            <Link
              href={`/contact${q}`}
              onClick={() => setMobileOpen(false)}
              className="py-1.5 text-[#2b2a2e] hover:text-[#c89600]"
            >
              {dict.nav.contact}
            </Link>
            <Link
              href={`/privacy${q}`}
              onClick={() => setMobileOpen(false)}
              className="py-1.5 text-[#2b2a2e] hover:text-[#c89600]"
            >
              {dict.nav.privacy}
            </Link>
          </div>
          <div className="flex gap-2 pt-2 border-t border-black/10">
            <Link
              href={`/committee-letter${q}`}
              onClick={() => setMobileOpen(false)}
              className="flex-1 text-center py-2 text-xs border border-[#e2001a]/60 text-[#c89600] rounded-sm"
            >
              {dict.nav.writeLetter}
            </Link>
            <Link
              href={`/${q}#quick-sign`}
              onClick={() => setMobileOpen(false)}
              className="flex-1 text-center py-2 text-xs font-bold bg-[#ffcc00] text-[#1f1e22] rounded-sm"
            >
              {dict.nav.signNow}
            </Link>
          </div>
        </div>
      )}
    </header>
    {posterOpen && posterStats && (
      <ShareImageModal
        open={posterOpen}
        onClose={() => setPosterOpen(false)}
        stats={posterStats}
        locale={locale}
      />
    )}
    </>
  );
}
