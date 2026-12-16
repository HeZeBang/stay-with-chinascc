import { resolveLocale } from "@/lib/i18n";
import { PrivacyClient } from "@/components/PrivacyClient";

export default async function PrivacyPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}) {
  const params = await searchParams;
  const locale = resolveLocale(params.lang);
  return <PrivacyClient initialLocale={locale} />;
}
