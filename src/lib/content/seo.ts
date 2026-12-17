import type { Metadata } from "next";
import { getRepository } from "./repository";
import { readSafely } from "./store";
import { seoDefault } from "./seo-defaults";

/**
 * A page's search title and description: what was saved in the admin
 * (Page › Search listing), else the standard wording in seo-defaults.ts.
 */
export async function pageMetadata(slug: string): Promise<Metadata> {
  const saved = await readSafely(`page "${slug}"`, () => getRepository().getPage(slug));
  const def = seoDefault(slug);
  const title = saved?.seo?.title?.trim() || def?.title || "";
  const description = saved?.seo?.description?.trim() || def?.description || "";
  const out: Metadata = {};
  if (title) out.title = def?.absolute ? { absolute: title } : title;
  if (description) out.description = description;
  return out;
}
