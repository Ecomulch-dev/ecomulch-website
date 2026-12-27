import { MULCH_PRODUCTS, TOPPING_PRODUCTS } from "./defaults/pillar-osc";

/**
 * Each page's standard search-engine title and description. The admin shows
 * these as the starting point; anything saved there (Page › Search listing)
 * takes their place. " | EcoMulch" is added to titles automatically, except
 * on the homepage.
 */
export type SeoDefault = { title: string; description: string; absolute?: boolean };

export const SEO_DEFAULTS: Record<string, SeoDefault> = {
  "home": {
    "title": "EcoMulch — Sustainable Urban Greening",
    "description": "EcoMulch is a sustainable urban greening company based in Kiambu, Kenya, building greener, healthier and more resilient towns and cities.",
    "absolute": true
  },
  "blog": {
    "title": "Blog",
    "description": "Practical ideas for greener, healthier spaces: what EcoMulch is learning about recycling green waste, protecting soil and sustaining greenery in our towns and cities."
  },
  "greening-urban-spaces": {
    "title": "Greening Urban Spaces",
    "description": "Why greening built-up towns and cities is challenging, and how EcoMulch helps with flower bed transformations and curated indoor and patio plants."
  },
  "greening-urban-spaces--the-challenge": {
    "title": "The Challenge of Greening Urban Spaces",
    "description": "Where do we make room for greenery as towns grow? Limited ground, paved spaces, growing conditions and the know-how plants need to thrive."
  },
  "greening-urban-spaces--what-we-offer--curated-plants": {
    "title": "Curated Indoor & Patio Plants",
    "description": "Indoor plants, patio and balcony plants, hanging flower baskets and succulents, chosen, potted and nurtured by EcoMulch. Available in and around Nairobi."
  },
  "greening-urban-spaces--what-we-offer--flower-beds": {
    "title": "Flower Bed Transformations",
    "description": "From ordinary to amazing: how EcoMulch designs, prepares, plants and cares for flower beds. Currently available in Nairobi and Kiambu."
  },
  "organic-soil-cover--our-response--organic-mulches--getting-started": {
    "title": "Getting Started with Our Organic Mulches",
    "description": "Choose the organic mulch that suits your needs, estimate how many 50-litre bags you need and submit your order request on WhatsApp."
  },
  "organic-soil-cover--our-response--organic-mulches": {
    "title": "Our Organic Mulches",
    "description": "Shredded Bark, Wood Chips, Miwa and Coco Fiber mulches made from recovered green waste, and how to choose and order them."
  },
  "organic-soil-cover--our-response": {
    "title": "Our Response to the Organic Soil Cover Challenge",
    "description": "Organic mulches and planter toppings made from recovered green waste, and the Say No to Bare Soil campaign for greater awareness of soil cover."
  },
  "organic-soil-cover--our-response--planter-toppings--getting-started": {
    "title": "Getting Started with Our Organic Planter Toppings",
    "description": "Choose your planter topping, pick a package size and submit your order request on WhatsApp."
  },
  "organic-soil-cover--our-response--planter-toppings": {
    "title": "Our Organic Planter Toppings",
    "description": "Coco Chips, Pine Cone Flakes, Coco Fiber and Bark Fiber: natural finishing layers for planters, made from recovered green waste."
  },
  "organic-soil-cover--our-response--say-no-to-bare-soil": {
    "title": "Say No to Bare Soil",
    "description": "EcoMulch’s campaign to recognise exposed soil as a challenge and protect it: learn, practise and advocate, or help spread the message."
  },
  "organic-soil-cover": {
    "title": "Organic Soil Cover",
    "description": "Why soil cover matters, and how EcoMulch turns green waste into organic mulches and planter toppings that protect soil and finish planted spaces."
  },
  "organic-soil-cover--the-challenge": {
    "title": "The Organic Soil Cover Challenge",
    "description": "Why bare soil is so common in urban gardens, what leaving it exposed does to growing conditions, and how organic materials can protect it."
  },
  "recycling-green-waste--our-journey--green-coconut-husks": {
    "title": "Our Recycling Journey: Green Coconut Husks",
    "description": "Chapter 2 of our recycling journey: how discarded madafu husks gave us coco mulch, planter toppings and cocopeat for growing plants."
  },
  "recycling-green-waste--our-journey--tree-bark": {
    "title": "Our Recycling Journey: Tree Bark",
    "description": "Chapter 3 of our recycling journey: how bark being burned near Naivasha became Shredded Bark Mulch, a natural finish for flower beds."
  },
  "recycling-green-waste--our-journey--sugarcane-peels": {
    "title": "Our Recycling Journey: Sugarcane Peels",
    "description": "Chapter 1 of our recycling journey: how composting experiments with discarded sugarcane peels around Nairobi led EcoMulch to Miwa Mulch."
  },
  "recycling-green-waste": {
    "title": "Recycling Green Waste",
    "description": "Our growing towns and cities generate large amounts of organic plant waste. See how EcoMulch recovers it and puts it back to useful work."
  },
  "recycling-green-waste--the-challenge": {
    "title": "The Green Waste Challenge",
    "description": "What green waste is, where it comes from in our towns and cities, and why materials that are hard to manage as waste can be valuable as a resource."
  },
  "who-we-are--how-we-started": {
    "title": "How We Started",
    "description": "EcoMulch began in 2024 with a question about making Africa's urbanisation more sustainable, and an early experiment turning sugarcane peels into mulch."
  },
  "who-we-are--our-why": {
    "title": "Our Why",
    "description": "Why sustainable urban greening matters: preserving and adding greenery as our towns and cities grow, and putting urban green waste to good use."
  },
  "who-we-are": {
    "title": "Who We Are",
    "description": "EcoMulch is a sustainable urban greening company based in Kiambu, Kenya. Discover our origin, our why, and the principles behind our work."
  },
  "who-we-are--principles": {
    "title": "Our Approach",
    "description": "The sustainable urban greening principles that guide how EcoMulch approaches greener, healthier and more resilient urban spaces."
  }
};


const MULCH_PREFIX = "organic-soil-cover--our-response--organic-mulches--";
const TOPPING_PREFIX = "organic-soil-cover--our-response--planter-toppings--";
const plain = (s: string) => s.replace(/==|\*\*/g, "").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1");

/** The standard listing for a page, or null for pages with no URL of their own. */
export function seoDefault(slug: string): SeoDefault | null {
  if (SEO_DEFAULTS[slug]) return SEO_DEFAULTS[slug];
  if (slug.startsWith(MULCH_PREFIX)) {
    const d = MULCH_PRODUCTS[slug.slice(MULCH_PREFIX.length)];
    if (d) return { title: d.overview.title, description: plain(d.overview.paras[0] ?? "") };
  }
  if (slug.startsWith(TOPPING_PREFIX)) {
    const d = TOPPING_PRODUCTS[slug.slice(TOPPING_PREFIX.length)];
    if (d) return { title: `${d.overview.title} planter topping`, description: plain(d.overview.paras[0] ?? "") };
  }
  return null;
}
