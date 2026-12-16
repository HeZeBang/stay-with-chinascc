import { CAMPAIGN_CONFIG } from "@/config/campaign";
import { getStats, listPublicSignatures } from "@/lib/db";
import { resolveLocale } from "@/lib/i18n";
import { PetitionHome } from "@/components/PetitionHome";

export const dynamic = "force-dynamic";

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}) {
  const params = await searchParams;
  const locale = resolveLocale(params.lang);

  const [initialStats, liveData, initialDirectory] = await Promise.all([
    getStats(CAMPAIGN_CONFIG.organizationTotalHeadcount),
    listPublicSignatures({
      limit: 5,
      sortMode: "latest",
    }),
    listPublicSignatures({
      limit: 20,
      sortMode: "featured",
    }),
  ]);

  return (
    <PetitionHome
      initialLocale={locale}
      initialStats={initialStats}
      initialLiveSignatures={liveData.items}
      initialDirectory={initialDirectory}
    />
  );
}
