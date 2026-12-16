"use client";

import { useEffect, useState } from "react";
import { Trash2, CheckCircle2, Download } from "lucide-react";
import { CAMPAIGN_CONFIG, type LevelId, type RoleId } from "@/config/campaign";
import { getDictionary, resolveLocale, type Locale } from "@/lib/i18n";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import {
  clearWithdrawalRecord,
  downloadWithdrawalCodeFile,
  loadWithdrawalRecord,
} from "@/lib/withdrawalStorage";

export function PrivacyClient({ initialLocale }: { initialLocale: Locale }) {
  const [locale, setLocale] = useState<Locale>(initialLocale);
  const dict = getDictionary(locale);
  const pp = dict.subpages.privacyPage;

  const [email, setEmail] = useState("");
  const [withdrawalCode, setWithdrawalCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [withdrawn, setWithdrawn] = useState(false);
  const [subEmail, setSubEmail] = useState("");
  const [unsubLoading, setUnsubLoading] = useState(false);
  const [unsubError, setUnsubError] = useState<string | null>(null);
  const [unsubscribed, setUnsubscribed] = useState(false);
  const [hasLocalRecord, setHasLocalRecord] = useState(false);
  const [localCleared, setLocalCleared] = useState(false);
  const [manageLoading, setManageLoading] = useState(false);
  const [manageSaving, setManageSaving] = useState(false);
  const [manageError, setManageError] = useState<string | null>(null);
  const [manageSaved, setManageSaved] = useState(false);
  const [loadedInfo, setLoadedInfo] = useState<{
    fullName: string;
    role: RoleId;
    level: LevelId | "";
    titleOrg: string;
    showPublicly: boolean;
    showMessage: boolean;
    showRoleBadge: boolean;
  } | null>(null);

  const handleLocaleChange = (nextLocale: Locale) => {
    const resolved = resolveLocale(nextLocale);
    setLocale(resolved);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.set("lang", resolved);
      window.history.replaceState({}, "", url.toString());
    }
  };

  useEffect(() => {
    const stored = loadWithdrawalRecord();
    if (stored) {
      setEmail(stored.email);
      setWithdrawalCode(stored.withdrawalCode);
      setHasLocalRecord(true);
    }
  }, []);

  const handleLoadInfo = async () => {
    setManageError(null);
    setManageSaved(false);
    setManageLoading(true);
    try {
      const res = await fetch("/api/signatures/manage", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, withdrawalCode }),
      });
      const data = await res.json();
      if (!res.ok || !data.signature) {
        setManageError(data.error || pp.loadFailed);
        setLoadedInfo(null);
        return;
      }
      setLoadedInfo({
        fullName: data.signature.fullName,
        role: data.signature.role,
        level: data.signature.level || "",
        titleOrg: data.signature.titleOrg,
        showPublicly: Boolean(data.signature.showPublicly),
        showMessage: Boolean(data.signature.showMessage),
        showRoleBadge: Boolean(data.signature.showRoleBadge),
      });
    } catch {
      setManageError(dict.errors.networkError);
    } finally {
      setManageLoading(false);
    }
  };

  const handleSaveInfo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!loadedInfo) return;
    setManageError(null);
    setManageSaved(false);
    setManageSaving(true);
    try {
      const res = await fetch("/api/signatures/manage", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          withdrawalCode,
          fullName: loadedInfo.fullName,
          role: loadedInfo.role,
          level: loadedInfo.level || null,
          titleOrg: loadedInfo.titleOrg,
          showPublicly: loadedInfo.showPublicly,
          showMessage: loadedInfo.showPublicly && loadedInfo.showMessage,
          showRoleBadge: loadedInfo.showRoleBadge,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setManageError(data.error || pp.saveFailed);
        return;
      }
      setManageSaved(true);
    } catch {
      setManageError(dict.errors.networkError);
    } finally {
      setManageSaving(false);
    }
  };

  const handleClearLocal = () => {
    clearWithdrawalRecord();
    setHasLocalRecord(false);
    setLocalCleared(true);
  };

  const handleDownloadSaved = () => {
    if (!email || !withdrawalCode) return;
    downloadWithdrawalCodeFile(email, withdrawalCode);
  };

  const handleWithdraw = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setWithdrawn(false);
    setLoading(true);
    try {
      const res = await fetch("/api/signatures/withdraw", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, withdrawalCode }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || dict.errors.withdrawFailed);
        return;
      }
      clearWithdrawalRecord();
      setHasLocalRecord(false);
      setLoadedInfo(null);
      setWithdrawn(true);
      setEmail("");
      setWithdrawalCode("");
    } catch {
      setError(dict.errors.networkError);
    } finally {
      setLoading(false);
    }
  };

  const handleUnsubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setUnsubError(null);
    setUnsubscribed(false);
    setUnsubLoading(true);
    try {
      const res = await fetch("/api/subscribe/unsubscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: subEmail }),
      });
      const data = await res.json();
      if (!res.ok) {
        setUnsubError(data.error || dict.errors.unsubscribeFailed);
        return;
      }
      setUnsubscribed(true);
      setSubEmail("");
    } catch {
      setUnsubError(dict.errors.networkError);
    } finally {
      setUnsubLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#2b2a2e]">
      <Navbar locale={locale} onLocaleChange={handleLocaleChange} />

      <main className="flex-1 py-14 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-14">
          <div className="space-y-3 border-b border-black/10 pb-8">
            <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-[#2b2a2e]">
              {pp.title}
            </h1>
            <p className="text-base text-[#5c5b61]">{pp.subtitle}</p>
          </div>

          <div className="space-y-8">
            {pp.sections.map((sec) => (
              <div
                key={sec.num}
                className="grid grid-cols-1 md:grid-cols-12 gap-4 border-b border-black/10 pb-6"
              >
                <div className="md:col-span-4 space-y-1">
                  <div className="font-mono-tech text-xs text-[#c89600]">
                    {sec.num}
                  </div>
                  <h2 className="font-display font-bold text-lg text-[#2b2a2e]">
                    {sec.title}
                  </h2>
                </div>
                <p className="md:col-span-8 text-sm text-[#5c5b61] leading-relaxed">
                  {sec.body}
                </p>
              </div>
            ))}
          </div>

          {/* Signature Withdrawal Card */}
          <section
            id="withdraw"
            className="scroll-mt-24 bg-[#f4f4f6] border border-[#ffcc00]/50 p-6 sm:p-8 rounded-sm space-y-5"
          >
            <div className="space-y-1.5">
              <h2 className="font-display font-bold text-2xl text-[#c89600]">
                {pp.withdrawTitle}
              </h2>
              <p className="text-sm text-[#5c5b61]">{pp.withdrawSubtitle}</p>
            </div>

            {withdrawn && (
              <div className="flex items-center gap-2.5 p-4 bg-[#ffcc00]/15 border border-[#ffcc00]/60 text-[#c89600] text-sm rounded-sm">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{pp.withdrawSuccess}</span>
              </div>
            )}
            {hasLocalRecord && (
              <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 bg-white border border-[#ffcc00]/60 text-xs text-[#2b2a2e] rounded-sm">
                <span>{pp.localLoadedNotice}</span>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleDownloadSaved}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-black/15 hover:bg-black/5 rounded-sm cursor-pointer"
                  >
                    <Download className="w-3 h-3" />
                    {pp.downloadCode}
                  </button>
                  <button
                    type="button"
                    onClick={handleClearLocal}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-red-500/30 text-red-600 hover:bg-red-500/10 rounded-sm cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" />
                    {pp.clearLocalCode}
                  </button>
                </div>
              </div>
            )}

            {localCleared && (
              <div className="p-3 bg-white border border-black/10 text-xs text-[#5c5b61] rounded-sm">
                {pp.localClearedNotice}
              </div>
            )}

            <form
              onSubmit={handleWithdraw}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              <label className="block space-y-1.5">
                <span className="text-xs text-[#5c5b61]">{pp.emailLabel}</span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full bg-white border border-black/15 focus:border-[#ffcc00] outline-none px-3.5 py-2.5 text-sm text-[#2b2a2e] rounded-sm"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs text-[#5c5b61]">{pp.codeLabel}</span>
                <input
                  type="text"
                  required
                  value={withdrawalCode}
                  onChange={(e) => setWithdrawalCode(e.target.value)}
                  placeholder="SCC-XXXX-XXXX-XXXX"
                  className="w-full bg-white border border-black/15 focus:border-[#ffcc00] outline-none px-3.5 py-2.5 text-sm font-mono-tech uppercase text-[#2b2a2e] rounded-sm"
                />
              </label>

              {error && (
                <div className="sm:col-span-2 text-xs text-red-400">
                  {error}
                </div>
              )}

              <div className="sm:col-span-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold bg-red-500/90 hover:bg-red-500 text-white rounded-sm transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  {pp.withdrawBtn}
                </button>
              </div>
            </form>
          </section>

          {/* Update Signature Info & Visibility Card */}
          <section
            id="manage"
            className="scroll-mt-24 bg-[#f4f4f6] border border-black/10 p-6 sm:p-8 rounded-sm space-y-5"
          >
            <div className="space-y-1.5">
              <h2 className="font-display font-bold text-2xl text-[#2b2a2e]">
                {pp.manageTitle}
              </h2>
              <p className="text-sm text-[#5c5b61]">{pp.manageSubtitle}</p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleLoadInfo}
                disabled={manageLoading || !email || !withdrawalCode}
                className="px-4 py-2 text-xs font-bold bg-[#ffcc00] hover:bg-[#c89600] text-[#1f1e22] rounded-sm transition-colors cursor-pointer disabled:opacity-50"
              >
                {manageLoading ? pp.loadingBtn : pp.loadBtn}
              </button>
            </div>

            {manageError && (
              <div className="text-xs text-red-500">{manageError}</div>
            )}

            {manageSaved && (
              <div className="flex items-center gap-2.5 p-4 bg-[#ffcc00]/15 border border-[#ffcc00]/60 text-[#c89600] text-sm rounded-sm">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{pp.saveSuccess}</span>
              </div>
            )}

            {loadedInfo && (
              <form
                onSubmit={handleSaveInfo}
                className="space-y-4 pt-2 border-t border-black/10"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block space-y-1.5">
                    <span className="text-xs text-[#5c5b61]">
                      {dict.signForm.fullNameLabel}
                    </span>
                    <input
                      type="text"
                      required
                      maxLength={100}
                      value={loadedInfo.fullName}
                      onChange={(e) =>
                        setLoadedInfo({ ...loadedInfo, fullName: e.target.value })
                      }
                      className="w-full bg-white border border-black/15 focus:border-[#ffcc00] outline-none px-3.5 py-2.5 text-sm text-[#2b2a2e] rounded-sm"
                    />
                  </label>

                  <label className="block space-y-1.5">
                    <span className="text-xs text-[#5c5b61]">
                      {dict.signForm.roleLabel}
                    </span>
                    <select
                      value={loadedInfo.role}
                      onChange={(e) =>
                        setLoadedInfo({
                          ...loadedInfo,
                          role: e.target.value as RoleId,
                        })
                      }
                      className="w-full bg-white border border-black/15 focus:border-[#ffcc00] outline-none px-3.5 py-2.5 text-sm text-[#2b2a2e] rounded-sm"
                    >
                      {CAMPAIGN_CONFIG.roles.map((r) => (
                        <option key={r.id} value={r.id}>
                          {dict.signForm.roles[r.id]}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block space-y-1.5">
                    <span className="text-xs text-[#5c5b61]">
                      {dict.signForm.levelLabel}
                    </span>
                    <select
                      value={loadedInfo.level}
                      onChange={(e) =>
                        setLoadedInfo({
                          ...loadedInfo,
                          level: e.target.value as LevelId | "",
                        })
                      }
                      className="w-full bg-white border border-black/15 focus:border-[#ffcc00] outline-none px-3.5 py-2.5 text-sm text-[#2b2a2e] rounded-sm"
                    >
                      <option value="">{dict.signForm.levelOptional}</option>
                      {CAMPAIGN_CONFIG.levels.map((lv) => (
                        <option key={lv.id} value={lv.id}>
                          {dict.breakdown.levels[lv.id]}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block space-y-1.5">
                    <span className="text-xs text-[#5c5b61]">
                      {dict.signForm.titleOrgLabel}
                    </span>
                    <input
                      type="text"
                      required
                      maxLength={140}
                      value={loadedInfo.titleOrg}
                      onChange={(e) =>
                        setLoadedInfo({ ...loadedInfo, titleOrg: e.target.value })
                      }
                      className="w-full bg-white border border-black/15 focus:border-[#ffcc00] outline-none px-3.5 py-2.5 text-sm text-[#2b2a2e] rounded-sm"
                    />
                  </label>
                </div>

                <div className="space-y-2.5 pt-1">
                  <label className="flex items-start gap-2.5 text-xs text-[#2b2a2e] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={loadedInfo.showPublicly}
                      onChange={(e) =>
                        setLoadedInfo({
                          ...loadedInfo,
                          showPublicly: e.target.checked,
                          showMessage: e.target.checked
                            ? loadedInfo.showMessage
                            : false,
                        })
                      }
                      className="mt-0.5 accent-[#ffcc00]"
                    />
                    <span>{dict.signForm.showPubliclyLabel}</span>
                  </label>
                  <label className="flex items-start gap-2.5 text-xs text-[#2b2a2e] cursor-pointer">
                    <input
                      type="checkbox"
                      disabled={!loadedInfo.showPublicly}
                      checked={loadedInfo.showPublicly && loadedInfo.showMessage}
                      onChange={(e) =>
                        setLoadedInfo({
                          ...loadedInfo,
                          showMessage: e.target.checked,
                        })
                      }
                      className="mt-0.5 accent-[#ffcc00] disabled:opacity-40"
                    />
                    <span>{dict.signForm.showMessageLabel}</span>
                  </label>
                  <label className="flex items-start gap-2.5 text-xs text-[#2b2a2e] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={loadedInfo.showRoleBadge}
                      onChange={(e) =>
                        setLoadedInfo({
                          ...loadedInfo,
                          showRoleBadge: e.target.checked,
                        })
                      }
                      className="mt-0.5 accent-[#ffcc00]"
                    />
                    <span>{dict.signForm.showBadgeLabel}</span>
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={manageSaving}
                  className="px-5 py-2.5 text-xs font-bold bg-[#2b2a2e] hover:bg-[#1f1e22] text-white rounded-sm transition-colors cursor-pointer disabled:opacity-50"
                >
                  {manageSaving ? pp.savingBtn : pp.saveBtn}
                </button>
              </form>
            )}
          </section>

          {/* Unsubscribe Updates Card */}
          <section
            id="unsubscribe"
            className="scroll-mt-24 bg-[#f4f4f6] border border-black/10 p-6 sm:p-8 rounded-sm space-y-5"
          >
            <div className="space-y-1.5">
              <h2 className="font-display font-bold text-2xl text-[#2b2a2e]">
                {pp.unsubscribeTitle}
              </h2>
              <p className="text-sm text-[#5c5b61]">{pp.unsubscribeSubtitle}</p>
            </div>

            {unsubscribed && (
              <div className="flex items-center gap-2.5 p-4 bg-[#ffcc00]/15 border border-[#ffcc00]/60 text-[#c89600] text-sm rounded-sm">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{pp.unsubscribeSuccess}</span>
              </div>
            )}

            <form
              onSubmit={handleUnsubscribe}
              className="flex flex-col sm:flex-row sm:items-end gap-4"
            >
              <label className="flex-1 block space-y-1.5">
                <span className="text-xs text-[#5c5b61]">
                  {pp.unsubscribeEmailLabel}
                </span>
                <input
                  type="email"
                  required
                  value={subEmail}
                  onChange={(e) => setSubEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full bg-white border border-black/15 focus:border-[#ffcc00] outline-none px-3.5 py-2.5 text-sm text-[#2b2a2e] rounded-sm"
                />
              </label>

              <button
                type="submit"
                disabled={unsubLoading}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-bold bg-[#2b2a2e] hover:bg-[#1f1e22] text-white rounded-sm transition-colors cursor-pointer shrink-0"
              >
                <Trash2 className="w-3.5 h-3.5" />
                {pp.unsubscribeBtn}
              </button>
            </form>

            {unsubError && (
              <div className="text-xs text-red-400">{unsubError}</div>
            )}
          </section>
        </div>
      </main>

      <Footer locale={locale} />
    </div>
  );
}
