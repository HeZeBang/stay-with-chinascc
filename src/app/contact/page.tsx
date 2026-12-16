import { resolveLocale } from "@/lib/i18n";
import { ContactClient } from "@/components/ContactClient";

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}) {
  const params = await searchParams;
  const locale = resolveLocale(params.lang);
  return <ContactClient initialLocale={locale} />;
}
