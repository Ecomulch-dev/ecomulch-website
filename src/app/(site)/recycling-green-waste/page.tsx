import type { Metadata } from "next";
import { ExploreBand, ExploreCards, LandingHero } from "@/components/pillar/parts";
import { RGW_LANDING } from "@/lib/content/defaults/pillar-rgw";
import { ic } from "@/lib/content/page-helpers";
import { getPageContent } from "@/lib/content/store";
import { pageMetadata } from "@/lib/content/seo";

// Served ready-made; an admin save rebuilds it at once (see the admin API
// routes), and this refresh is only a safety net.
export const revalidate = 600;

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("recycling-green-waste");
}

export default async function RecyclingGreenWastePage() {
  const { opening, exploreLearn } = await getPageContent("recycling-green-waste", RGW_LANDING);
  return (
    <>
      <LandingHero title="Recycling Green Waste" {...opening} />
      <ExploreBand title={exploreLearn.title}>
        <ExploreCards items={exploreLearn.cards.map((c) => ({ ...c, icon: ic(c.icon) }))} />
      </ExploreBand>
    </>
  );
}
