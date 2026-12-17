import { MULCH_PRODUCTS, TOPPING_PRODUCTS } from "./defaults/organic-soil-cover";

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
    "description": "Stories, observations and practical guidance from EcoMulch’s journey to recycle green waste, protect soil and create thriving urban environments for plants and people."
  },
  "greening-urban-spaces": {
    "title": "Greening Urban Spaces",
    "description": "Practical ways to bring more living green into the places where people live and work: flower bed transformations, indoor and patio plants, and guidance on growing plants in built-up environments."
  },
  "greening-urban-spaces--the-challenge": {
    "title": "The Urban Greening Challenge",
    "description": "Where we grow plants in built-up environments, what growing plants requires, and how EcoMulch is responding to the urban greening challenge."
  },
  "greening-urban-spaces--what-we-offer--curated-plants": {
    "title": "Curated Indoor & Patio Plants",
    "description": "Container plants for homes with little or no ground: the challenges, our six-step approach, and our curated plants with optional professional installation."
  },
  "greening-urban-spaces--what-we-offer--flower-beds": {
    "title": "Transforming Urban Flower Beds",
    "description": "Healthier, more attractive flower beds through thoughtful plant selection, improved growing conditions, soil protection and ongoing care."
  },
  "greening-urban-spaces--what-we-offer": {
    "title": "What We Offer",
    "description": "Two practical ways EcoMulch is helping bring plants into the spaces where people live and work: curated indoor and patio plants, and transformed urban flower beds."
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
    "description": "Natural, plant-derived materials to protect and finish exposed soil: why soil cover matters, our organic mulches and planter toppings, and the Say No to Bare Soil campaign."
  },
  "organic-soil-cover--the-challenge": {
    "title": "The Organic Soil Cover Challenge",
    "description": "Why bare soil remains so common in our urban landscapes, and why leaving soil exposed matters for growing conditions, maintenance and appearance."
  },
  "recycling-green-waste--our-journey--green-coconut-husks": {
    "title": "Green Coconut Husks — Our Recycling Green Waste Journey",
    "description": "How discarded madafu husks revealed coco fibre, chunks, chips and cocopeat — and led EcoMulch into soil cover and growing media made from recovered materials."
  },
  "recycling-green-waste--our-journey--pine-bark": {
    "title": "Pine Bark — Our Recycling Green Waste Journey",
    "description": "A roadside fire near Naivasha led EcoMulch to sawmill pine bark — and to asking which material, or combination of materials, is right for a particular space."
  },
  "recycling-green-waste--our-journey--sugarcane-peels": {
    "title": "Sugarcane Peels — Our Recycling Green Waste Journey",
    "description": "How discarded sugarcane peels around Nairobi became Miwa Mulch — a specialised, transitional soil-cover material."
  },
  "recycling-green-waste": {
    "title": "Recycling Green Waste",
    "description": "Giving green waste another life: how EcoMulch recovers sugarcane peels, green coconut husks and pine bark and puts them to work in healthier, greener urban landscapes."
  },
  "recycling-green-waste--the-challenge": {
    "title": "The Green Waste Challenge",
    "description": "What is green waste, where does it come from, and why does finding better uses for it matter for healthier, more sustainable towns and cities?"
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
    if (d) return { title: d.intro.title, description: plain(d.intro.body) };
  }
  if (slug.startsWith(TOPPING_PREFIX)) {
    const d = TOPPING_PRODUCTS[slug.slice(TOPPING_PREFIX.length)];
    if (d) return { title: `${d.intro.title} planter topping`, description: plain(d.intro.body) };
  }
  return null;
}
