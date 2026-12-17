import type { Metadata } from "next";
import { JourneyFrame, JourneySteps, type JourneyShared } from "@/components/section/journey";
import { getPageContent } from "@/lib/content/store";
import { JOURNEY_SHARED, JOURNEY_COCONUT } from "@/lib/content/defaults/journey";
import { pageMetadata } from "@/lib/content/seo";

// Served ready-made; an admin save rebuilds it at once (see the admin API
// routes), and this refresh is only a safety net.
export const revalidate = 600;

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("recycling-green-waste--our-journey--green-coconut-husks");
}

export default async function JourneyPage() {
  const [shared, c] = await Promise.all([
    getPageContent("recycling-green-waste--our-journey", JOURNEY_SHARED),
    getPageContent("recycling-green-waste--our-journey--green-coconut-husks", JOURNEY_COCONUT),
  ]);
  return (
    <JourneyFrame active="coconut" shared={shared as JourneyShared} headline={c.headline} series={c.series}>
      <JourneySteps steps={c.steps} />
    </JourneyFrame>
  );
}
