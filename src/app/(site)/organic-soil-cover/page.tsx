import type { Metadata } from "next";
import { ExploreBand, ExploreCards, LandingHero } from "@/components/pillar/parts";
import { OSC_LANDING } from "@/lib/content/defaults/pillar-osc";
import { ic } from "@/lib/content/page-helpers";
import { getPageContent } from "@/lib/content/store";
import { pageMetadata } from "@/lib/content/seo";

// Served ready-made; an admin save rebuilds it at once (see the admin API
// routes), and this refresh is only a safety net.
export const revalidate = 600;

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("organic-soil-cover");
}

export default async function OrganicSoilCoverPage() {
  const { opening, exploreLearn, ourResponse } = await getPageContent("organic-soil-cover", OSC_LANDING);
  return (
    <>
      <LandingHero title="Organic Soil Cover" {...opening} />
      <ExploreBand title={exploreLearn.title}>
        <ExploreCards items={exploreLearn.cards.map((c) => ({ ...c, icon: ic(c.icon) }))} />
      </ExploreBand>
      <ExploreBand title={ourResponse.title} intro={ourResponse.intro} tone="cream">
        <ExploreCards columns={3} items={ourResponse.cards.map((c) => ({ ...c, icon: ic(c.icon) }))} />
      </ExploreBand>
    </>
  );
}
