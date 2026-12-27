/**
 * Blog categories: EcoMulch's three pillars (Blog brief, December 2026).
 * Every article belongs to exactly one. Categories without a published
 * article stay hidden on the public page.
 */
export type ThemeSlug = "recycling-green-waste" | "organic-soil-cover" | "greening-urban-spaces";

export type Theme = { slug: ThemeSlug; name: string };

export const THEMES: Theme[] = [
  { slug: "recycling-green-waste", name: "Recycling Green Waste" },
  { slug: "organic-soil-cover", name: "Organic Soil Cover" },
  { slug: "greening-urban-spaces", name: "Greening Urban Spaces" },
];

/** The seven themes used before December 2026, and the pillar each now sits in. */
const EARLIER: Record<string, ThemeSlug> = {
  "organic-mulch-soil-cover": "organic-soil-cover",
  "flower-bed-design-care": "greening-urban-spaces",
  "indoor-plants": "greening-urban-spaces",
  "patio-balcony-plants": "greening-urban-spaces",
  "growing-media-plant-health": "greening-urban-spaces",
  "sustainable-urban-greening": "greening-urban-spaces",
};

/** A current category from a stored or linked slug, old or new. */
export function toTheme(slug: string | null | undefined): ThemeSlug | undefined {
  if (!slug) return undefined;
  return THEMES.find((t) => t.slug === slug)?.slug ?? EARLIER[slug];
}

export function getTheme(slug: string | undefined): Theme | undefined {
  return THEMES.find((t) => t.slug === slug);
}
