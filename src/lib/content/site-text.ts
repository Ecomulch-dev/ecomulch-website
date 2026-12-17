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

  { group: "Blog", key: "blogLatestHeading", label: "Latest article heading", value: "Latest from EcoMulch" },
  { group: "Blog", key: "blogViewAll", label: "View-all link", value: "View all articles" },
  { group: "Blog", key: "blogReadArticle", label: "Read-article link", value: "Read the article" },
  { group: "Blog", key: "blogThemesHeading", label: "Themes heading", value: "Explore Our Articles by Theme" },
  {
    group: "Blog",
    key: "blogThemesIntro",
    label: "Themes introduction",
    value:
      "Choose a topic you’re interested in. Each theme brings together articles, practical guidance and real experiences from EcoMulch.",
    long: true,
  },
  { group: "Blog", key: "blogExploreTheme", label: "Theme card link", value: "Explore articles" },
  { group: "Blog", key: "blogBrowseAll", label: "All-articles card text", value: "Browse all articles in chronological order." },
  { group: "Blog", key: "blogLoadMore", label: "Load-more button", value: "Load more articles" },
  { group: "Blog", key: "blogMoreHeading", label: "More-articles button beside an article", value: "Explore More Articles" },
] as const;

export type SiteTextKey = (typeof SITE_TEXT)[number]["key"];

/** The saved wording for `key`, or its default. */
export function siteText(settings: SiteSettings | undefined, key: SiteTextKey): string {
  const saved = settings?.text?.[key];
  if (typeof saved === "string" && saved.trim()) return saved;
  return SITE_TEXT.find((t) => t.key === key)?.value ?? "";
}
