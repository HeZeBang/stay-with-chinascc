"use client";

import { useEffect, useState, type SubmitEventHandler } from "react";
import Link from "next/link";
import { Check, Copy, Download, ShieldCheck, Trash2 } from "lucide-react";
import { CAMPAIGN_CONFIG } from "@/config/campaign";
import { getDictionary, type Locale } from "@/lib/i18n";
import {
  clearWithdrawalRecord,
  downloadWithdrawalCodeFile,
  saveWithdrawalRecord,
} from "@/lib/withdrawalStorage";

interface QuickSigningCardProps {
  locale: Locale;
  onSigned: () => void;
}

export function QuickSigningCard({ locale, onSigned }: QuickSigningCardProps) {
  const dict = getDictionary(locale);
  const qs = dict.quickSign;
  const q = `?lang=${locale}`;
  const isClosed = CAMPAIGN_CONFIG.signingClosed;

  const [affiliation, setAffiliation] = useState("");
  const [fullName, setFullName] = useState("");
  const [anonymous, setAnonymous] = useState(false);
  const [email, setEmail] = useState("");
  const [noEmail, setNoEmail] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [subscribeUpdates, setSubscribeUpdates] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    email: string;
    isNoEmail?: boolean;
    withdrawalCode: string;
    status: "approved" | "pending";
  } | null>(null);
  const [copied, setCopied] = useState(false);
  const [savedToLocal, setSavedToLocal] = useState(false);
  const [localCleared, setLocalCleared] = useState(false);
  const [exampleIdx, setExampleIdx] = useState(0);
  const [exampleVisible, setExampleVisible] = useState(true);
  const [affiliationFocused, setAffiliationFocused] = useState(false);

  const examples = qs.affiliationExamples;
  useEffect(() => {
    if (affiliation.length > 0 || examples.length <= 1) return;
    let swapTimer: number | undefined;
    const interval = window.setInterval(() => {
      setExampleVisible(false);
      swapTimer = window.setTimeout(() => {
        setExampleIdx((idx) => (idx + 1) % examples.length);
        setExampleVisible(true);
      }, 260);
    }, 2600);
    return () => {
      window.clearInterval(interval);
      window.clearTimeout(swapTimer);
    };
  }, [affiliation, examples.length]);

  const handleSubmit: SubmitEventHandler<HTMLFormElement> = async (e) => {
    e.preventDefault();
    if (isClosed) return;
    setError(null);
    setSubmitting(true);

    const resolvedAffiliation = affiliation.trim() || qs.defaultAffiliation;
    const resolvedName = anonymous
      ? qs.anonymousNameFallback
      : fullName.trim();

    try {
      const res = await fetch("/api/signatures", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: resolvedName,
          email: noEmail ? "" : email,
          noEmail,
          role: "supporter",
          level: null,
          titleOrg: resolvedAffiliation,
          socialProfile: "",
          message: "",
          agreeTerms,
          showPublicly: !anonymous,
          showMessage: false,
          showRoleBadge: !anonymous,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || dict.errors.submitFailed);
        return;
      }

      const savedEmail =
        typeof data.email === "string" ? data.email : email.trim();
      const saved = saveWithdrawalRecord(savedEmail, data.withdrawalCode);
      setSavedToLocal(saved);
      setLocalCleared(false);
      setResult({
        email: savedEmail,
        withdrawalCode: data.withdrawalCode,
        status: data.status,
        isNoEmail: noEmail,
      });
      if (subscribeUpdates && !noEmail && savedEmail) {
        fetch("/api/subscribe", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: anonymous ? "" : resolvedName,
            email: savedEmail,
          }),
        }).catch(() => {});
      }
      onSigned();
    } catch {
      setError(dict.errors.networkError);
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyCode = () => {
    if (!result?.withdrawalCode) return;
    navigator.clipboard.writeText(result.withdrawalCode).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleDownloadCode = () => {
    if (!result?.withdrawalCode) return;
    downloadWithdrawalCodeFile(result.email, result.withdrawalCode);
  };

  const handleClearLocal = () => {
    clearWithdrawalRecord();
    setSavedToLocal(false);
    setLocalCleared(true);
  };

  const resetForm = () => {
    setResult(null);
    setSavedToLocal(false);
    setLocalCleared(false);
    setAffiliation("");
    setFullName("");
    setAnonymous(false);
    setEmail("");
    setNoEmail(false);
    setSubscribeUpdates(false);
    setAgreeTerms(false);
    setError(null);
  };

  return (
    <section
      id="quick-sign"
      className="scroll-mt-24 py-12 sm:py-14 border-b border-black/10 bg-[#fffdf7]"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="bg-white border border-black/15 shadow-sm rounded-sm p-6 sm:p-10 space-y-6">
          <div className="border-b border-black/10 pb-3">
            <span className="font-mono-tech text-xs uppercase tracking-widest text-[#c89600] font-semibold">
              {qs.kicker}
            </span>
          </div>

          {isClosed && (
            <div className="border border-[#ffcc00]/50 bg-[#ffcc00]/10 p-4 rounded-sm space-y-1">
              <p className="text-sm font-semibold text-[#c89600]">
                {dict.signForm.closedBanner}
              </p>
              <p className="text-xs text-[#5c5b61]">
                {dict.signForm.closedNotice}
              </p>
            </div>
          )}

          {result ? (
            <div className="bg-[#f4f4f6] border border-[#ffcc00]/60 p-6 rounded-sm space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-sm bg-[#ffcc00] text-[#1f1e22] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl text-[#2b2a2e]">
                    {dict.signForm.successTitle}
                  </h3>
                  <p className="text-xs text-[#5c5b61] mt-0.5">
                    {result.status === "pending"
                      ? dict.signForm.successPending
                      : dict.signForm.successApproved}
                  </p>
                </div>
              </div>

              <div className="bg-white border border-black/15 p-4 rounded-sm space-y-2">
                <div className="text-xs font-mono-tech text-[#c89600] uppercase tracking-wider">
                  {dict.signForm.withdrawalCodeLabel}
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <code className="font-mono-tech text-lg sm:text-xl font-bold tracking-widest text-[#2b2a2e]">
                    {result.withdrawalCode}
                  </code>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={handleCopyCode}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs border border-[#ffcc00]/60 text-[#c89600] hover:bg-[#ffcc00]/15 rounded-sm cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          {dict.signForm.copied}
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          {dict.signForm.copyCode}
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={handleDownloadCode}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs border border-black/15 text-[#2b2a2e] hover:bg-black/5 rounded-sm cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      {dict.signForm.downloadCode}
                    </button>
                    {savedToLocal && (
                      <button
                        type="button"
                        onClick={handleClearLocal}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs border border-red-500/30 text-red-600 hover:bg-red-500/10 rounded-sm cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        {dict.signForm.clearLocalCode}
                      </button>
                    )}
                  </div>
                </div>
                {result.isNoEmail && (
                  <div className="text-xs text-[#2b2a2e] bg-[#f4f4f6] border border-black/10 px-3 py-2 rounded-sm flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[#5c5b61]">
                      {qs.noEmailCredentialLabel}:
                    </span>
                    <code className="font-mono-tech font-semibold">
                      {result.email}
                    </code>
                  </div>
                )}
                {savedToLocal && (
                  <div className="text-xs text-[#2b2a2e] bg-[#ffcc00]/15 border border-[#ffcc00]/50 px-3 py-2 rounded-sm">
                    {dict.signForm.localSavedNotice}
                  </div>
                )}
                {localCleared && (
                  <div className="text-xs text-[#5c5b61] bg-[#f4f4f6] border border-black/10 px-3 py-2 rounded-sm">
                    {dict.signForm.localClearedNotice}
                  </div>
                )}
                <p className="text-xs text-[#5c5b61] leading-relaxed">
                  {dict.signForm.withdrawalCodeHelp}{" "}
                  <Link
                    href={`/privacy${q}#withdraw`}
                    className="text-[#c89600] underline underline-offset-4"
                  >
                    {dict.signForm.privacyLink}
                  </Link>
                </p>
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-5 py-2.5 text-xs font-bold bg-[#ffcc00] text-[#1f1e22] hover:bg-[#c89600] rounded-sm cursor-pointer"
                >
                  {dict.signForm.signAnother}
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className={`space-y-6 ${
                isClosed ? "opacity-50 pointer-events-none" : ""
              }`}
            >
              {/* Letter body sentence */}
              <div className="font-display text-xl sm:text-2xl leading-relaxed text-[#2b2a2e]">
                <span className="block sm:inline">{qs.sentencePrefix}</span>
                <span className="relative block w-full my-2 sm:inline-block sm:w-64 md:w-72 sm:mx-2 sm:my-0 align-baseline">
                  <input
                    type="text"
                    maxLength={140}
                    value={affiliation}
                    onChange={(e) => setAffiliation(e.target.value)}
                    onFocus={() => setAffiliationFocused(true)}
                    onBlur={() => setAffiliationFocused(false)}
                    aria-label={qs.affiliationPlaceholder}
                    className="w-full bg-transparent border-b-2 border-black/30 focus:border-[#ffcc00] outline-none py-1.5 sm:py-1 px-1 text-base sm:text-lg font-normal text-[#2b2a2e] transition-colors"
                  />
                  {affiliation.length === 0 && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none select-none absolute inset-x-1 top-1/2 -translate-y-1/2 flex items-baseline gap-1.5 overflow-hidden whitespace-nowrap text-base sm:text-lg font-normal"
                    >
                      <span
                        className={`shrink-0 transition-colors duration-200 ${
                          affiliationFocused
                            ? "text-[#5c5b61]/35"
                            : "text-[#2b2a2e]"
                        }`}
                      >
                        {qs.defaultAffiliation}
                      </span>
                      <span
                        className={`shrink-0 transition-colors duration-200 ${
                          affiliationFocused
                            ? "text-[#5c5b61]/35"
                            : "text-[#5c5b61]/45"
                        }`}
                      >
                        {locale === "en" ? ", or" : "或"}
                      </span>
                      <span
                        className={`truncate transition-all duration-300 ${
                          affiliationFocused
                            ? "text-[#5c5b61]/35"
                            : "text-[#5c5b61]/45"
                        } ${
                          exampleVisible
                            ? "opacity-100 translate-y-0"
                            : "opacity-0 -translate-y-1.5"
                        }`}
                      >
                        {examples[exampleIdx % examples.length]}
                      </span>
                    </span>
                  )}
                </span>
                <span className="block sm:inline">{qs.sentenceSuffix}</span>
              </div>

              {/* Bottom-right signature & email block */}
              <div className="flex justify-end">
                <div className="w-full sm:w-96 space-y-3.5 text-sm">
                  <div className="space-y-1.5">
                    <label className="flex items-baseline gap-2">
                      <span className="text-xs font-medium text-[#5c5b61] shrink-0">
                        {qs.signatureLabel}
                      </span>
                      <input
                        type="text"
                        required={!anonymous}
                        disabled={anonymous}
                        maxLength={100}
                        value={anonymous ? "" : fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder={
                          anonymous
                            ? qs.anonymousNameFallback
                            : qs.signaturePlaceholder
                        }
                        className="flex-1 min-w-0 bg-transparent border-b border-black/25 focus:border-[#ffcc00] outline-none py-1.5 text-sm text-[#2b2a2e] placeholder:text-[#5c5b61]/40 disabled:opacity-50 transition-colors"
                      />
                    </label>
                    <label className="flex items-center justify-end gap-2 text-xs text-[#5c5b61] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={anonymous}
                        onChange={(e) => setAnonymous(e.target.checked)}
                        className="accent-[#ffcc00] w-3.5 h-3.5 shrink-0"
                      />
                      <span>{qs.anonymousLabel}</span>
                    </label>
                  </div>

                  <div className="space-y-1.5">
                    <label className="flex items-baseline gap-2">
                      <span className="text-xs font-medium text-[#5c5b61] shrink-0">
                        {qs.emailLabel}
                      </span>
                      <input
                        type={noEmail ? "text" : "email"}
                        required={!noEmail}
                        disabled={noEmail}
                        maxLength={160}
                        value={noEmail ? "" : email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={
                          noEmail ? qs.noEmailPlaceholder : qs.emailPlaceholder
                        }
                        className="flex-1 min-w-0 bg-transparent border-b border-black/25 focus:border-[#ffcc00] outline-none py-1.5 text-sm text-[#2b2a2e] placeholder:text-[#5c5b61]/40 disabled:opacity-50 transition-colors"
                      />
                    </label>
                    <label className="flex items-center justify-end gap-2 text-xs text-[#5c5b61] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={noEmail}
                        onChange={(e) => setNoEmail(e.target.checked)}
                        className="accent-[#ffcc00] w-3.5 h-3.5 shrink-0"
                      />
                      <span>{qs.noEmailLabel}</span>
                    </label>
                  </div>
                </div>
              </div>

              {/* Required consent checkbox */}
              <label className="flex items-start gap-2.5 text-xs text-[#5c5b61] cursor-pointer pt-1">
                <input
                  type="checkbox"
                  required
                  checked={agreeTerms}
                  onChange={(e) => setAgreeTerms(e.target.checked)}
                  className="mt-0.5 accent-[#ffcc00] w-4 h-4 shrink-0"
                />
                <span>
                  {qs.agreeTermsLabel}{" "}
                  <Link
                    href={`/privacy${q}`}
                    className="text-[#c89600] underline underline-offset-4"
                  >
                    {dict.signForm.privacyLink}
                  </Link>
                </span>
              </label>

              <label
                className={`flex items-start gap-2.5 text-xs text-[#5c5b61] ${
                  noEmail ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
                }`}
              >
                <input
                  type="checkbox"
                  disabled={noEmail}
                  checked={!noEmail && subscribeUpdates}
                  onChange={(e) => setSubscribeUpdates(e.target.checked)}
                  className="mt-0.5 accent-[#ffcc00] w-4 h-4 shrink-0"
                />
                <span>{qs.subscribeUpdatesLabel}</span>
              </label>

              {error && (
                <div className="p-3 text-xs border border-red-400/50 bg-red-500/10 text-red-700 rounded-sm">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting || isClosed}
                className="w-full py-3.5 px-6 text-sm font-bold bg-[#ffcc00] text-[#1f1e22] hover:bg-[#c89600] disabled:opacity-50 transition-colors rounded-sm cursor-pointer"
              >
                {submitting ? qs.submittingBtn : qs.submitBtn}
              </button>

              <div className="pt-1 text-center">
                <a
                  href="#sign"
                  className="inline-block text-sm font-semibold text-[#c89600] hover:text-[#9a7400] underline underline-offset-4 transition-colors"
                >
                  {qs.fullFormLink}
                </a>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
