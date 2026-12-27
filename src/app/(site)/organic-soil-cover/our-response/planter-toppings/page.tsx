import type { Metadata } from "next";
import { ProductRangePage } from "@/components/pillar/product-parts";
import { OSC_TOPPINGS } from "@/lib/content/defaults/pillar-osc";
import { getPageContent } from "@/lib/content/store";
import { pageMetadata } from "@/lib/content/seo";

// Served ready-made; an admin save rebuilds it at once (see the admin API
// routes), and this refresh is only a safety net.
export const revalidate = 600;

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("organic-soil-cover--our-response--planter-toppings");
}

export default async function PlanterToppingsPage() {
  const content = await getPageContent("organic-soil-cover--our-response--planter-toppings", OSC_TOPPINGS);
  return (
    <ProductRangePage
      content={content}
      trail={[
        { label: "Home", href: "/" },
        { label: "Organic Soil Cover", href: "/organic-soil-cover" },
        { label: "Planter Toppings" },
      ]}
    />
  );
}
