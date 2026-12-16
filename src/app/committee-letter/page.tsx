import { resolveLocale } from "@/lib/i18n";
import { CommitteeLetterClient } from "@/components/CommitteeLetterClient";

export default async function CommitteeLetterPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}) {
  const params = await searchParams;
  const locale = resolveLocale(params.lang);
  return <CommitteeLetterClient initialLocale={locale} />;
}
