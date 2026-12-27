import type { Metadata } from "next";
import { ExploreBand, ExploreCards, LandingHero } from "@/components/pillar/parts";
import { GUS_LANDING } from "@/lib/content/defaults/pillar-gus";
import { ic } from "@/lib/content/page-helpers";
import { getPageContent } from "@/lib/content/store";
import { pageMetadata } from "@/lib/content/seo";

// Served ready-made; an admin save rebuilds it at once (see the admin API
// routes), and this refresh is only a safety net.
export const revalidate = 600;

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("greening-urban-spaces");
}

export default async function GreeningUrbanSpacesPage() {
  const { opening, exploreLearn, ourResponse } = await getPageContent("greening-urban-spaces", GUS_LANDING);
  return (
    <>
      <LandingHero title="Greening Urban Spaces" {...opening} />
      <ExploreBand title={exploreLearn.title}>
        <ExploreCards items={exploreLearn.cards.map((c) => ({ ...c, icon: ic(c.icon) }))} />
      </ExploreBand>
      <ExploreBand title={ourResponse.title} intro={ourResponse.intro} tone="cream">
        <ExploreCards items={ourResponse.cards.map((c) => ({ ...c, icon: ic(c.icon) }))} />
      </ExploreBand>
    </>
  );
}
