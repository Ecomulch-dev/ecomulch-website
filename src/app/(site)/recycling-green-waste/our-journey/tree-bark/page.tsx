import type { Metadata } from "next";
import { JourneyChapterPage } from "@/components/pillar/journey-chapter";
import { JOURNEY } from "@/lib/content/defaults/pillar-rgw";
import { getPageContent } from "@/lib/content/store";
import { pageMetadata } from "@/lib/content/seo";

// Served ready-made; an admin save rebuilds it at once (see the admin API
// routes), and this refresh is only a safety net.
export const revalidate = 600;

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("recycling-green-waste--our-journey--tree-bark");
}

export default async function TreeBarkPage() {
  const content = await getPageContent("recycling-green-waste--our-journey--tree-bark", JOURNEY["tree-bark"]);
  return <JourneyChapterPage content={content} />;
}
