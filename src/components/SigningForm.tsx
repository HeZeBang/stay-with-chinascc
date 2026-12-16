"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Check,
  ChevronRight,
  Copy,
  Download,
  ShieldCheck,
  Trash2,
} from "lucide-react";
import { CAMPAIGN_CONFIG, type LevelId, type RoleId } from "@/config/campaign";
import { getDictionary, type Locale } from "@/lib/i18n";
import {
  clearWithdrawalRecord,
  downloadWithdrawalCodeFile,
  saveWithdrawalRecord,
} from "@/lib/withdrawalStorage";
interface SigningFormProps {
  locale: Locale;
  onSigned: () => void;
}

export function SigningForm({ locale, onSigned }: SigningFormProps) {
  const dict = getDictionary(locale);
  const q = `?lang=${locale}`;

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<RoleId>("supporter");
  const [level, setLevel] = useState<LevelId | "">("");
  const [titleOrg, setTitleOrg] = useState("");
  const [showSocial, setShowSocial] = useState(false);
  const [socialProfile, setSocialProfile] = useState("");
  const [message, setMessage] = useState("");
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [showPublicly, setShowPublicly] = useState(false);
  const [showMessage, setShowMessage] = useState(false);
  const [showRoleBadge, setShowRoleBadge] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    email: string;
    withdrawalCode: string;
    status: "approved" | "pending";
  } | null>(null);
  const [copied, setCopied] = useState(false);
  const [savedToLocal, setSavedToLocal] = useState(false);
  const [localCleared, setLocalCleared] = useState(false);
  const isClosed = CAMPAIGN_CONFIG.signingClosed;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isClosed) return;
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/signatures", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          role,
          level: level || null,
          titleOrg,
          socialProfile,
          message,
          agreeTerms,
          showPublicly,
          showMessage: showPublicly && showMessage,
          showRoleBadge,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || dict.errors.submitFailed);
        return;
      }

      const trimmedEmail = email.trim();
      const saved = saveWithdrawalRecord(trimmedEmail, data.withdrawalCode);
      setSavedToLocal(saved);
      setLocalCleared(false);
      setResult({
        email: trimmedEmail,
        withdrawalCode: data.withdrawalCode,
        status: data.status,
      });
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
    setFullName("");
    setEmail("");
    setTitleOrg("");
    setSocialProfile("");
    setMessage("");
    setLevel("");
    setAgreeTerms(false);
    setShowPublicly(false);
    setShowMessage(false);
    setShowRoleBadge(false);
    setError(null);
  };

  return (
    <section
      id="sign"
      className="scroll-mt-24 py-16 sm:py-24 border-t border-black/10 bg-white"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="space-y-2">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#c89600]">
            {dict.signForm.sectionTitle}
          </h2>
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
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Sticky Manifesto */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <p className="font-mono-tech text-xs uppercase tracking-widest text-[#c89600]">
              {dict.signForm.kicker}
            </p>
            <h3 className="font-display font-bold text-3xl sm:text-5xl leading-[1.08] text-[#2b2a2e]">
              {dict.signForm.manifestoTitle}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#5c5b61] pt-2">
              {dict.signForm.guarantees.map((line, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ffcc00] mt-2 shrink-0" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Form or Success Card */}
          <div className="lg:col-span-7">
            {result ? (
              <div className="bg-[#f4f4f6] border border-[#ffcc00]/60 p-6 sm:p-8 rounded-sm space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-sm bg-[#ffcc00] text-[#1f1e22] flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-xl text-[#2b2a2e]">
                      {dict.signForm.successTitle}
                    </h4>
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
                {/* Name & Email row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <label className="block space-y-2">
                    <span className="text-xs font-medium text-[#5c5b61]">
                      {dict.signForm.fullNameLabel}
                    </span>
                    <input
                      type="text"
                      required
                      maxLength={100}
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder={dict.signForm.fullNamePlaceholder}
                      className="w-full bg-transparent border-b border-black/25 focus:border-[#ffcc00] outline-none py-2.5 text-sm text-[#2b2a2e] placeholder:text-[#5c5b61]/40 transition-colors"
                    />
                  </label>
                  <label className="block space-y-2">
                    <span className="text-xs font-medium text-[#5c5b61]">
                      {dict.signForm.emailLabel}
                    </span>
                    <input
                      type="email"
                      required
                      maxLength={160}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={dict.signForm.emailPlaceholder}
                      className="w-full bg-transparent border-b border-black/25 focus:border-[#ffcc00] outline-none py-2.5 text-sm text-[#2b2a2e] placeholder:text-[#5c5b61]/40 transition-colors"
                    />
                  </label>
                </div>

                {/* Role selector grid */}
                <div className="space-y-2.5">
                  <div className="text-xs font-medium text-[#5c5b61]">
                    {dict.signForm.roleLabel}
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {CAMPAIGN_CONFIG.roles.map((r) => {
                      const active = role === r.id;
                      return (
                        <button
                          key={r.id}
                          type="button"
                          onClick={() => setRole(r.id)}
                          className={`text-left px-3.5 py-2.5 text-xs rounded-sm border transition-colors cursor-pointer ${
                            active
                              ? "border-[#ffcc00] bg-[#ffcc00]/12 text-[#c89600] font-semibold"
                              : "border-black/15 bg-[#f4f4f6] text-[#5c5b61] hover:border-white/30 hover:text-black"
                          }`}
                        >
                          {dict.signForm.roles[r.id]}
                        </button>
                      );
                    })}
                  </div>
                  <p className="text-[11px] text-[#5c5b61]/75">
                    {dict.signForm.roleNote}
                  </p>
                </div>

                {/* Optional tier for current/alumni competitors */}
                {(role === "competitor" || role === "students") && (
                  <label className="block space-y-2">
                    <span className="text-xs font-medium text-[#5c5b61]">
                      {dict.signForm.levelLabel}
                    </span>
                    <select
                      value={level}
                      onChange={(e) =>
                        setLevel(e.target.value as LevelId | "")
                      }
                      className="w-full bg-[#f4f4f6] border border-black/15 focus:border-[#ffcc00] outline-none px-3 py-2.5 text-sm text-[#2b2a2e] rounded-sm"
                    >
                      <option value="">{dict.signForm.levelOptional}</option>
                      {CAMPAIGN_CONFIG.levels.map((lvl) => (
                        <option key={lvl.id} value={lvl.id}>
                          {dict.breakdown.levels[lvl.id]}
                        </option>
                      ))}
                    </select>
                  </label>
                )}

                {/* Title / Organization */}
                <label className="block space-y-2">
                  <span className="text-xs font-medium text-[#5c5b61]">
                    {dict.signForm.titleOrgLabel}
                  </span>
                  <input
                    type="text"
                    required
                    maxLength={140}
                    value={titleOrg}
                    onChange={(e) => setTitleOrg(e.target.value)}
                    placeholder={dict.signForm.titleOrgPlaceholder}
                    className="w-full bg-transparent border-b border-black/25 focus:border-[#ffcc00] outline-none py-2.5 text-sm text-[#2b2a2e] placeholder:text-[#5c5b61]/40 transition-colors"
                  />
                  <span className="block text-[11px] text-[#5c5b61]/75">
                    {dict.signForm.titleOrgHelp}
                  </span>
                </label>

                {/* Collapsible social profile */}
                <div className="border border-black/15 bg-[#f4f4f6]/60 rounded-sm">
                  <button
                    type="button"
                    onClick={() => setShowSocial((v) => !v)}
                    className="w-full px-4 py-3 flex items-center gap-2 text-xs text-[#5c5b61] hover:text-black cursor-pointer"
                  >
                    <ChevronRight
                      className={`w-3.5 h-3.5 transition-transform ${
                        showSocial ? "rotate-90" : ""
                      }`}
                    />
                    <span>{dict.signForm.socialToggle}</span>
                  </button>
                  {showSocial && (
                    <div className="px-4 pb-4">
                      <input
                        type="text"
                        maxLength={200}
                        value={socialProfile}
                        onChange={(e) => setSocialProfile(e.target.value)}
                        placeholder={dict.signForm.socialPlaceholder}
                        className="w-full bg-white border border-black/15 focus:border-[#ffcc00] outline-none px-3 py-2 text-xs text-[#2b2a2e] rounded-sm"
                      />
                    </div>
                  )}
                </div>

                {/* Message textarea */}
                <label className="block space-y-2">
                  <span className="text-xs font-medium text-[#5c5b61]">
                    {dict.signForm.messageLabel}
                  </span>
                  <textarea
                    rows={4}
                    maxLength={2000}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={dict.signForm.messagePlaceholder}
                    className="w-full bg-[#f4f4f6] border border-black/15 focus:border-[#ffcc00] outline-none p-3.5 text-sm text-[#2b2a2e] placeholder:text-[#5c5b61]/40 rounded-sm resize-y"
                  />
                  <div className="flex items-center justify-between text-[11px] font-mono-tech text-[#5c5b61]/75">
                    <span>{message.length.toLocaleString()}/2,000</span>
                    <span>{dict.signForm.moderationNote}</span>
                  </div>
                </label>

                {/* Checkboxes */}
                <div className="space-y-3 pt-1 text-xs text-[#5c5b61]">
                  <label className="flex items-start gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      required
                      checked={agreeTerms}
                      onChange={(e) => setAgreeTerms(e.target.checked)}
                      className="mt-0.5 accent-[#ffcc00] w-4 h-4 shrink-0"
                    />
                    <span>
                      {dict.signForm.agreeTermsLabel}{" "}
                      <Link
                        href={`/privacy${q}`}
                        className="text-[#c89600] underline underline-offset-4"
                      >
                        {dict.signForm.privacyLink}
                      </Link>
                    </span>
                  </label>

                  <label className="flex items-start gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={showPublicly}
                      onChange={(e) => setShowPublicly(e.target.checked)}
                      className="mt-0.5 accent-[#ffcc00] w-4 h-4 shrink-0"
                    />
                    <span>{dict.signForm.showPubliclyLabel}</span>
                  </label>

                  <label className="flex items-start gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      disabled={!showPublicly}
                      checked={showPublicly && showMessage}
                      onChange={(e) => setShowMessage(e.target.checked)}
                      className="mt-0.5 accent-[#ffcc00] w-4 h-4 shrink-0 disabled:opacity-40"
                    />
                    <span className={!showPublicly ? "opacity-50" : ""}>
                      {dict.signForm.showMessageLabel}
                    </span>
                  </label>

                  <label className="flex items-start gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={showRoleBadge}
                      onChange={(e) => setShowRoleBadge(e.target.checked)}
                      className="mt-0.5 accent-[#ffcc00] w-4 h-4 shrink-0"
                    />
                    <span>{dict.signForm.showBadgeLabel}</span>
                  </label>
                </div>

                {error && (
                  <div className="p-3 text-xs border border-red-400/50 bg-red-500/10 text-red-300 rounded-sm">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting || isClosed}
                  className="w-full py-3.5 px-6 text-sm font-bold bg-[#ffcc00] text-[#1f1e22] hover:bg-[#c89600] disabled:opacity-50 transition-colors rounded-sm cursor-pointer"
                >
                  {submitting
                    ? dict.signForm.submittingBtn
                    : dict.signForm.submitBtn}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
