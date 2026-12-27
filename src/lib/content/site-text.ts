import type { SiteSettings } from "./types";

/**
 * Small pieces of wording that appear on many pages (header, footer, the
 * brand strip, the blog index). Each one is editable in Site settings ›
 * Site text; a blank or never-saved entry falls back to the wording here.
 */
export const SITE_TEXT = [
  { group: "Header", key: "headerWhatsappTop", label: "WhatsApp button, first line", value: "Chat with us" },
  { group: "Header", key: "headerWhatsappBottom", label: "WhatsApp button, second line", value: "on WhatsApp" },
  { group: "Header", key: "menuWhatsapp", label: "WhatsApp button in the phone menu", value: "Chat with us on WhatsApp" },

  { group: "Footer", key: "footerExploreHeading", label: "First link column heading", value: "Explore" },
  { group: "Footer", key: "footerSolutionsHeading", label: "Second link column heading", value: "Our Solutions" },
  { group: "Footer", key: "footerContactHeading", label: "Contact column heading", value: "Get in Touch" },
  { group: "Footer", key: "footerWhatsapp", label: "WhatsApp link text", value: "Chat with us on WhatsApp" },
  {
    group: "Footer",
    key: "footerCopyright",
    label: "Copyright line",
    value: "© {year} EcoMulch. All rights reserved.",
    help: "{year} becomes the current year.",
  },
  { group: "Footer", key: "footerContactLink", label: "Contact link (bottom right)", value: "Contact" },

  { group: "Brand strip", key: "valuesOne", label: "First value", value: "People" },
  { group: "Brand strip", key: "valuesTwo", label: "Second value", value: "Plants" },
  { group: "Brand strip", key: "valuesThree", label: "Third value", value: "A Greener Tomorrow" },
  { group: "Brand strip", key: "valuesTagline", label: "Line on the right", value: "From Organic Resources to Thriving Urban Spaces" },

  { group: "Blog", key: "blogMoreHeading", label: "More-articles button beside an article", value: "Explore More Articles" },
] as const;

export type SiteTextKey = (typeof SITE_TEXT)[number]["key"];

/** The saved wording for `key`, or its default. */
export function siteText(settings: SiteSettings | undefined, key: SiteTextKey): string {
  const saved = settings?.text?.[key];
  if (typeof saved === "string" && saved.trim()) return saved;
  return SITE_TEXT.find((t) => t.key === key)?.value ?? "";
}
