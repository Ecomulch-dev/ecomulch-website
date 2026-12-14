import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlockRenderer } from "@/components/blocks/block-renderer";
import { getPage, getSettings, whatsappUrl } from "@/lib/content/store";

// Served ready-made; an admin save rebuilds it at once (see the admin API
// routes), and this refresh is only a safety net.
export const revalidate = 600;

export const metadata: Metadata = {
  title: "Who We Are",
  description:
    "EcoMulch is a sustainable urban greening company based in Kiambu, Kenya. Discover our origin, our why, and the principles behind our work.",
};

export default async function WhoWeArePage() {
  const [page, settings] = await Promise.all([
    getPage("who-we-are"),
    getSettings(),
  ]);
  if (!page) notFound();
  return (
    <BlockRenderer
      blocks={page.blocks}
      ctx={{ whatsappUrl: whatsappUrl(settings) }}
    />
  );
}
