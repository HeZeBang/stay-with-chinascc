"use client";

import { useState } from "react";
import Link from "next/link";
import { Send } from "lucide-react";
import { getDictionary, resolveLocale, type Locale } from "@/lib/i18n";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export function ContactClient({ initialLocale }: { initialLocale: Locale }) {
  const [locale, setLocale] = useState<Locale>(initialLocale);
  const dict = getDictionary(locale);
  const cp = dict.subpages.contactPage;
  const q = `?lang=${locale}`;

  const [name, setName] = useState("");
  const [replyEmail, setReplyEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLocaleChange = (nextLocale: Locale) => {
    const resolved = resolveLocale(nextLocale);
    setLocale(resolved);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.set("lang", resolved);
      window.history.replaceState({}, "", url.toString());
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, replyEmail, subject, message }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || dict.errors.sendFailed);
        return;
      }
      setSent(true);
      setName("");
      setReplyEmail("");
      setSubject("");
      setMessage("");
    } catch {
      setError(dict.errors.networkError);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#2b2a2e]">
      <Navbar locale={locale} onLocaleChange={handleLocaleChange} />

      <main className="flex-1 py-14 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Rules */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#2b2a2e]">
                {cp.title}
              </h1>
              <p className="text-base text-[#c89600] font-medium">
                {cp.subtitle}
              </p>
              <p className="text-sm text-[#5c5b61] leading-relaxed">{cp.desc}</p>
            </div>

            <div className="space-y-4 pt-4 border-t border-black/10">
              {cp.rules.map((r) => (
                <div key={r.num} className="flex items-start gap-3">
                  <span className="font-mono-tech text-xs text-[#c89600] mt-0.5">
                    {r.num}
                  </span>
                  <p className="text-xs sm:text-sm text-[#5c5b61] leading-relaxed">
                    {r.text}
                  </p>
                </div>
              ))}
              <Link
                href={`/privacy${q}`}
                className="inline-block text-xs text-[#c89600] underline underline-offset-4"
              >
                {dict.nav.privacy}
              </Link>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7 bg-[#f4f4f6] border border-black/10 p-6 sm:p-8 rounded-sm">
            {sent ? (
              <div className="space-y-4 py-6">
                <p className="text-base font-semibold text-[#c89600]">
                  {cp.successMsg}
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="px-4 py-2 text-xs border border-black/15 hover:border-[#ffcc00] rounded-sm cursor-pointer"
                >
                  {cp.okBtn}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <label className="block space-y-1.5">
                  <div className="flex justify-between text-xs text-[#5c5b61]">
                    <span>{cp.nameLabel}</span>
                    <span className="font-mono-tech">{name.length}/100</span>
                  </div>
                  <input
                    type="text"
                    required
                    maxLength={100}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-white border border-black/15 focus:border-[#ffcc00] outline-none px-3.5 py-2.5 text-sm text-[#2b2a2e] rounded-sm"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs text-[#5c5b61]">{cp.emailLabel}</span>
                  <input
                    type="email"
                    required
                    maxLength={160}
                    value={replyEmail}
                    onChange={(e) => setReplyEmail(e.target.value)}
                    className="w-full bg-white border border-black/15 focus:border-[#ffcc00] outline-none px-3.5 py-2.5 text-sm text-[#2b2a2e] rounded-sm"
                  />
                </label>

                <label className="block space-y-1.5">
                  <div className="flex justify-between text-xs text-[#5c5b61]">
                    <span>{cp.subjectLabel}</span>
                    <span className="font-mono-tech">{subject.length}/160</span>
                  </div>
                  <input
                    type="text"
                    required
                    maxLength={160}
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full bg-white border border-black/15 focus:border-[#ffcc00] outline-none px-3.5 py-2.5 text-sm text-[#2b2a2e] rounded-sm"
                  />
                </label>

                <label className="block space-y-1.5">
                  <div className="flex justify-between text-xs text-[#5c5b61]">
                    <span>{cp.messageLabel}</span>
                    <span className="font-mono-tech">
                      {message.length.toLocaleString()}/4,000
                    </span>
                  </div>
                  <textarea
                    required
                    rows={5}
                    maxLength={4000}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full bg-white border border-black/15 focus:border-[#ffcc00] outline-none p-3.5 text-sm text-[#2b2a2e] rounded-sm"
                  />
                </label>

                <p className="text-xs text-[#5c5b61]/75">{cp.privacyNote}</p>

                {error && <p className="text-xs text-red-400">{error}</p>}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 text-sm font-bold bg-[#ffcc00] text-[#1f1e22] hover:bg-[#c89600] rounded-sm transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  {cp.submitBtn}
                </button>
              </form>
            )}
          </div>
        </div>
      </main>

      <Footer locale={locale} />
    </div>
  );
}
