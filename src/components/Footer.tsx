import Link from "next/link";
import { FaGithub } from "react-icons/fa6";
import { CAMPAIGN_CONFIG } from "@/config/campaign";
import { getDictionary, type Locale } from "@/lib/i18n";

export function Footer({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const q = `?lang=${locale}`;

  return (
    <footer className="border-t border-black/10 bg-[#f4f4f6] py-12 text-sm text-[#5c5b61]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div className="max-w-xl space-y-3">
          <div className="flex items-center gap-2.5">
            <span className="w-7 h-7 bg-[#e2001a] text-white font-display font-bold text-base flex items-center justify-center rounded-sm">
              {CAMPAIGN_CONFIG.monogram}
            </span>
            <span className="font-display font-bold text-base text-[#2b2a2e]">
              {CAMPAIGN_CONFIG.brandPrefix}
              <span className="text-[#e2001a]">
                {CAMPAIGN_CONFIG.brandAccent}
              </span>
            </span>
          </div>
          <p className="text-xs leading-relaxed text-[#5c5b61]/80">
            {dict.footer.disclaimer}
          </p>
        </div>

        <nav className="flex flex-wrap gap-x-6 gap-y-2.5 text-xs">
          <Link href={`/${q}#letter`} className="hover:text-[#c89600] transition-colors">
            {dict.footer.links.readLetter}
          </Link>
          <Link href={`/${q}#updates`} className="hover:text-[#c89600] transition-colors">
            {dict.footer.links.subscribe}
          </Link>
          <Link
            href={`/committee-letter${q}`}
            className="hover:text-[#c89600] transition-colors"
          >
            {dict.footer.links.writeBoard}
          </Link>
          <Link href={`/contact${q}`} className="hover:text-[#c89600] transition-colors">
            {dict.footer.links.contact}
          </Link>
          <Link href={`/privacy${q}`} className="hover:text-[#c89600] transition-colors">
            {dict.footer.links.privacy}
          </Link>
          <a
            href={CAMPAIGN_CONFIG.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 hover:text-[#c89600] transition-colors"
          >
            <FaGithub className="w-3.5 h-3.5" />
            {dict.footer.links.openSource}
          </a>
        </nav>
      </div>
    </footer>
  );
}
