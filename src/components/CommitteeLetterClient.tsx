"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Copy, Mail, ExternalLink } from "lucide-react";
import { CAMPAIGN_CONFIG } from "@/config/campaign";
import { getDictionary, resolveLocale, type Locale } from "@/lib/i18n";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export function CommitteeLetterClient({
  initialLocale,
}: {
  initialLocale: Locale;
}) {
  const [locale, setLocale] = useState<Locale>(initialLocale);
  const dict = getDictionary(locale);
  const lp = dict.subpages.letterPage;
  const q = `?lang=${locale}`;

  const [subject, setSubject] = useState(lp.templateSubject);
  const [body, setBody] = useState(lp.templateBody);
  const [copied, setCopied] = useState(false);

  const handleLocaleChange = (nextLocale: Locale) => {
    const resolved = resolveLocale(nextLocale);
    setLocale(resolved);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.set("lang", resolved);
      window.history.replaceState({}, "", url.toString());
    }
  };

  const handleCopy = () => {
    const full = `${subject}\n\n${body}`;
    navigator.clipboard.writeText(full).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#2b2a2e]">
      <Navbar locale={locale} onLocaleChange={handleLocaleChange} />

      <main className="flex-1 py-14 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="space-y-3 border-b border-black/10 pb-8">
            <p className="font-mono-tech text-xs uppercase tracking-widest text-[#c89600]">
              {lp.kicker}
            </p>
            <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-[#2b2a2e]">
              {lp.title}
            </h1>
            <p className="text-base sm:text-lg text-[#5c5b61]">{lp.subtitle}</p>
            <p className="text-xs text-[#c89600] font-mono-tech pt-1">
              {lp.deadlineNote}
            </p>
          </div>

          {/* 3-Step Guide */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {lp.steps.map((st) => (
              <div
                key={st.num}
                className="bg-[#f4f4f6] border border-black/10 p-5 rounded-sm space-y-2"
              >
                <span className="font-mono-tech text-xs text-[#c89600]">
                  {st.num}
                </span>
                <p className="text-sm font-semibold text-[#2b2a2e]">
                  {st.title}
                </p>
              </div>
            ))}
          </div>

          {/* Action Bar */}
          <div className="bg-[#f4f4f6] border border-[#ffcc00]/40 p-6 rounded-sm space-y-4">
            <p className="text-xs text-[#5c5b61]">{lp.stepNote}</p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${CAMPAIGN_CONFIG.boardEmail}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold bg-[#ffcc00] text-[#1f1e22] hover:bg-[#c89600] rounded-sm"
              >
                <Mail className="w-4 h-4" />
                {lp.openMailApp}
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium border border-[#ffcc00]/60 text-[#c89600] hover:bg-[#ffcc00]/15 rounded-sm cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4" />
                    {lp.copiedLetter}
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    {lp.copyLetter}
                  </>
                )}
              </button>
              <a
                href={CAMPAIGN_CONFIG.iscFeedbackUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium border border-black/15 text-[#2b2a2e] hover:border-[#ffcc00] hover:text-[#c89600] rounded-sm"
              >
                <ExternalLink className="w-4 h-4" />
                {lp.openOfficialFeedback}
              </a>
              <Link
                href={`/contact${q}`}
                className="text-xs text-[#5c5b61] hover:text-[#c89600] underline underline-offset-4 ml-auto"
              >
                {dict.nav.contact}
              </Link>
            </div>
            <div className="text-xs font-mono-tech text-[#5c5b61]">
              {lp.recipientLabel}{" "}
              <span className="text-[#2b2a2e]">{CAMPAIGN_CONFIG.boardEmail}</span>
            </div>
          </div>

          {/* Editable Draft Template */}
          <div className="space-y-4">
            <label className="block space-y-1.5">
              <span className="text-xs font-mono-tech text-[#c89600]">
                {lp.subjectLabel}
              </span>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full bg-[#f4f4f6] border border-black/15 focus:border-[#ffcc00] outline-none px-4 py-2.5 text-sm text-[#2b2a2e] rounded-sm"
              />
            </label>
            <label className="block space-y-1.5">
              <span className="text-xs font-mono-tech text-[#c89600]">
                {lp.draftLabel}
              </span>
              <textarea
                rows={11}
                value={body}
                onChange={(e) => setBody(e.target.value)}
                className="w-full bg-[#f4f4f6] border border-black/15 focus:border-[#ffcc00] outline-none p-4 text-sm font-mono-tech leading-relaxed text-[#2b2a2e] rounded-sm"
              />
            </label>
          </div>

          {/* Analysis Points */}
          <div className="space-y-4 pt-4 border-t border-black/10">
            <h2 className="font-mono-tech text-xs uppercase tracking-widest text-[#c89600]">
              {lp.bodyHeading}
            </h2>
            <div className="space-y-4">
              {lp.analysisPoints.map((pt, idx) => (
                <div
                  key={idx}
                  className="bg-[#f4f4f6] border-l-2 border-[#ffcc00] p-5 rounded-r-sm space-y-1.5"
                >
                  <h3 className="font-display font-bold text-lg text-[#2b2a2e]">
                    {pt.title}
                  </h3>
                  <p className="text-sm text-[#5c5b61] leading-relaxed">
                    {pt.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer locale={locale} />
    </div>
  );
}
