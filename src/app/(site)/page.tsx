import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlockRenderer } from "@/components/blocks/block-renderer";
import { getPage, getSettings, whatsappUrl } from "@/lib/content/store";
import { pageMetadata } from "@/lib/content/seo";

// Read content on every request so edits made in the admin appear immediately.
// Served ready-made; an admin save rebuilds it at once (see the admin API
// routes), and this refresh is only a safety net.
export const revalidate = 600;

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("home");
}

export default async function HomePage() {
  const [page, settings] = await Promise.all([getPage("home"), getSettings()]);
  if (!page) notFound();
  return <BlockRenderer blocks={page.blocks} ctx={{ whatsappUrl: whatsappUrl(settings) }} />;
}
