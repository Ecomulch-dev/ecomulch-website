/**
 * Built-in content for every fixed-layout page, keyed by site-map slug.
 * Each page reads its defaults with getPageContent(); the admin edits a copy.
 */
import { WHO_HOW } from "./who-how";
import { WHO_WHY } from "./who-why";
import { WHO_PRINCIPLES } from "./who-principles";
import { JOURNEY, RGW_CHALLENGE, RGW_LANDING } from "./pillar-rgw";
import {
  MULCH_PRODUCTS,
  OSC_CAMPAIGN,
  OSC_CHALLENGE,
  OSC_LANDING,
  OSC_MULCHES,
  OSC_MULCH_START,
  OSC_RESPONSE,
  OSC_TOPPINGS,
  OSC_TOPPING_START,
  TOPPING_PRODUCTS,
} from "./pillar-osc";
import { CURATED_PLANTS, FLOWER_BEDS, GUS_CHALLENGE, GUS_LANDING } from "./pillar-gus";
import { BLOG_HOME } from "./blog-home";

const RGW = "recycling-green-waste";
const OSC = "organic-soil-cover";
const GUS = "greening-urban-spaces";

const under = (prefix: string, pages: Record<string, Record<string, unknown>>) =>
  Object.fromEntries(Object.entries(pages).map(([k, v]) => [`${prefix}--${k}`, v]));

export const CONTENT_DEFAULTS: Record<string, Record<string, unknown>> = {
  "who-we-are--how-we-started": WHO_HOW,
  "who-we-are--our-why": WHO_WHY,
  "who-we-are--principles": WHO_PRINCIPLES,
  [RGW]: RGW_LANDING,
  [`${RGW}--the-challenge`]: RGW_CHALLENGE,
  ...under(`${RGW}--our-journey`, JOURNEY),
  [OSC]: OSC_LANDING,
  [`${OSC}--the-challenge`]: OSC_CHALLENGE,
  [`${OSC}--our-response`]: OSC_RESPONSE,
  [`${OSC}--our-response--organic-mulches`]: OSC_MULCHES,
  [`${OSC}--our-response--organic-mulches--getting-started`]: OSC_MULCH_START,
  ...under(`${OSC}--our-response--organic-mulches`, MULCH_PRODUCTS),
  [`${OSC}--our-response--planter-toppings`]: OSC_TOPPINGS,
  [`${OSC}--our-response--planter-toppings--getting-started`]: OSC_TOPPING_START,
  ...under(`${OSC}--our-response--planter-toppings`, TOPPING_PRODUCTS),
  [`${OSC}--our-response--say-no-to-bare-soil`]: OSC_CAMPAIGN,
  [GUS]: GUS_LANDING,
  [`${GUS}--the-challenge`]: GUS_CHALLENGE,
  [`${GUS}--what-we-offer--curated-plants`]: CURATED_PLANTS,
  [`${GUS}--what-we-offer--flower-beds`]: FLOWER_BEDS,
  blog: BLOG_HOME,
};
