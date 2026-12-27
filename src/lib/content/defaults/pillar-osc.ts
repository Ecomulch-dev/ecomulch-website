import { OWN } from "./own-photos";

/** Organic Soil Cover pages (December 2026 mockups). */

const OSC = "/organic-soil-cover";
const MULCHES = `${OSC}/our-response/organic-mulches`;
const TOPPINGS = `${OSC}/our-response/planter-toppings`;
const img = (name: string) => `/images/v6-${name}.jpg`;

export type CaptionedPhoto = { image: string; imageAlt: string; caption: string };
const photo = (image: string, caption: string, imageAlt: string): CaptionedPhoto => ({
  image: image.includes("/") ? image : img(image),
  imageAlt,
  caption,
});

export const OSC_LANDING = {
  opening: {
    _label: "Top photo and opening line",
    text: "In many urban gardens, landscapes and planters, soil is left exposed. Recycled green waste offers a natural way to protect it and enhance the appearance of these spaces.",
    image: img("osc-hero"),
    mobileImage: img("osc-hero-m"),
    imageAlt: "A tree, flowering plants and a large planter in a bed covered with reddish-brown organic mulch",
  },
  exploreLearn: {
    _label: "Explore and Learn",
    title: "Explore and Learn",
    cards: [
      {
        icon: "sprout-soil",
        kicker: "The Challenge",
        title: "Why Soil Cover Matters",
        body: "In many urban gardens, landscapes and planters, soil cover receives little attention. Explore what leaving soil exposed can mean for growing conditions, maintenance and the appearance of planted spaces.",
        cta: "Understand the challenge",
        href: `${OSC}/the-challenge`,
      },
    ],
  },
  ourResponse: {
    _label: "Our Response",
    title: "Our Response",
    intro:
      "We combine organic soil cover products, practical guidance and awareness to encourage wider adoption of soil cover in urban gardening and landscaping.",
    cards: [
      {
        icon: "layers",
        kicker: "Gardens & Landscapes",
        title: "Organic Mulches",
        body: "Explore our range of organic mulches and learn how to choose and order the right material for your garden or landscape.",
        cta: "Explore our mulches",
        href: MULCHES,
      },
      {
        icon: "potted-plant",
        kicker: "Pots & Planters",
        title: "Organic Planter Toppings",
        body: "Discover natural finishing materials for your indoor and outdoor planters and learn how to choose and order them.",
        cta: "Explore our planter toppings",
        href: TOPPINGS,
      },
      {
        icon: "megaphone",
        kicker: "Our Campaign",
        title: "Say No to Bare Soil",
        body: "Discover our campaign to raise awareness of the importance of soil cover and encourage its adoption.",
        cta: "Explore the campaign",
        href: `${OSC}/our-response/say-no-to-bare-soil`,
      },
    ],
  },
};

export const OSC_CHALLENGE = {
  whyCommon: {
    _label: "Why is bare soil so common? (top of page)",
    title: "The Organic Soil Cover Challenge",
    question: "Why Is Bare Soil So Common?",
    paras: [
      "In our towns and cities, we put considerable effort into establishing and maintaining flower beds, kitchen gardens, trees and potted plants.",
      "We water, weed and add manure. In many gardens, a freshly weeded flower bed with bare soil is considered a sign of good maintenance.",
      "Leaving soil exposed has become so commonplace in urban gardening and landscaping that we rarely question it. Yet exposed soil has its limitations.",
    ],
    highlight: "How much attention do we give to protecting the soil surface in our gardens and landscapes?",
    image: img("osc-ch-bare"),
    imageAlt: "A neatly weeded flower bed with bare red soil between the plants",
  },
  whyMatters: {
    _label: "Why does it matter?",
    title: "Why Does It Matter?",
    paras: [
      "Exposed soil can lose moisture more quickly, experience greater temperature fluctuations and become more vulnerable to erosion. It can also encourage weed growth, increasing the need for watering and maintenance.",
      "Along garden paths and other unplanted surfaces, exposed soil can contribute to dust, mud and soil erosion. How these surfaces are finished also influences the overall appearance of a landscape.",
      "Yet organic soil cover, including mulch, remains relatively uncommon in urban gardening and landscaping. Its benefits are not always well understood, and even where there is interest, finding suitable materials and practical guidance can be difficult.",
    ],
    highlight: "The challenge lies in both recognising the value of organic soil cover and making it easier to adopt.",
    image: img("osc-ch-why"),
    imageAlt: "Red soil washed from a flower bed onto a wet paved path after rain",
  },
  rethinkCover: {
    _label: "An opportunity to rethink soil cover",
    title: "An Opportunity to Rethink Soil Cover",
    paras: [
      "In nature, fallen leaves, twigs and other plant materials often form a protective layer over the soil. We can draw on this same principle in urban gardening and landscaping.",
      "Organic materials such as shredded bark, wood chips and plant fibres can help protect exposed soil, improve growing conditions and enhance the appearance of gardens, pathways and planters.",
      "Many of these materials can be recovered from the green waste generated by our growing towns and cities.",
    ],
    image: img("osc-ch-rethink"),
    imageAlt: "A flower bed beside a path with its soil covered in dark bark mulch",
  },
  takeaway: {
    _label: "Highlighted statement",
    text: "The green waste generated in our urban spaces can become a resource for protecting the very soil that supports their greenery.",
  },
  onward: {
    _label: "Closing question and button",
    question: "How is EcoMulch making organic soil cover more accessible?",
    buttonLabel: "Explore Our Response",
    buttonHref: `${OSC}/our-response`,
  },
};

export const OSC_RESPONSE = {
  overview: {
    _label: "Top of page",
    title: "Our Response to the Organic Soil Cover Challenge",
    paras: [
      "At EcoMulch, we are working to make organic soil cover a more familiar and accessible part of urban gardening and landscaping.",
      "We recover and process locally available green waste into useful soil-cover materials. We also provide practical guidance and promote greater awareness of the value of protecting exposed soil.",
    ],
    highlight: "Our response takes two complementary forms.",
    image: img("osc-response"),
    imageAlt: "Flowering plants in a bed covered with bark mulch beside a terracotta pot",
  },
  solutions: {
    _label: "01 Developing organic soil cover solutions",
    title: "Developing Organic Soil Cover Solutions",
    paras: [
      "We transform recovered materials, including tree bark, timber offcuts, sugarcane peels, green coconut husks and pine cones, into organic soil-cover products.",
      "Drawing on our experience with these materials, we also provide guidance on choosing and using them in different settings.",
    ],
    highlight: "Our products fall into two categories.",
    cards: [
      {
        icon: "layers",
        title: "Organic Mulches",
        body: "Plant-derived materials for covering soil in gardens and landscapes. They help conserve moisture, suppress weeds, protect exposed soil and enhance the appearance of landscaped spaces.",
        buttonLabel: "Explore Organic Mulches",
        buttonHref: MULCHES,
      },
      {
        icon: "potted-plant",
        title: "Organic Planter Toppings",
        body: "Natural materials for covering exposed soil and growing media in indoor, patio and balcony planters, providing an attractive finishing layer.",
        buttonLabel: "Explore Organic Planter Toppings",
        buttonHref: TOPPINGS,
      },
    ],
  },
  promoting: {
    _label: "02 Promoting awareness and adoption",
    title: "Promoting Awareness and Adoption",
    paras: [
      "Through our **Say No to Bare Soil** campaign, we encourage homeowners, gardeners, groundskeepers and landscapers to recognise the value of appropriate soil cover and incorporate it into everyday gardening and landscaping practices.",
    ],
    buttonLabel: "Explore Say No to Bare Soil",
    buttonHref: `${OSC}/our-response/say-no-to-bare-soil`,
  },
};

export type ProductHub = {
  overview: { title: string; paras: string[]; highlight: string };
  productCards: { items: { name: string; text: string; image: string; imageAlt: string; href: string }[] };
  ordering: { title: string; text: string; steps: { title: string; text: string }[] };
  getStarted: { title: string; text: string; buttonLabel: string; buttonHref: string };
};

const orderSteps = (first: { title: string; text: string }) => [
  first,
  {
    title: "Submit your order request",
    text: "Select your preferred products and quantities through our WhatsApp catalogue. We’ll confirm availability.",
  },
  {
    title: "Arrange delivery and receive a quotation",
    text: "Share your delivery location and receive a quotation covering the products and delivery.",
  },
  {
    title: "Confirm your order and pay",
    text: "Review the quotation and, if you’re happy to proceed, make payment using the instructions provided.",
  },
  { title: "Dispatch and delivery", text: "We arrange dispatch and delivery according to the agreed arrangements." },
];

export const OSC_MULCHES: ProductHub = {
  overview: {
    title: "Our Organic Mulches",
    paras: [
      "Organic mulch is a layer of natural, plant-derived material spread over the soil to protect it and improve growing conditions.",
      "Suitable mulching materials allow water to reach the soil while helping conserve moisture, suppress weeds and protect the soil surface. As they gradually decompose, they also add organic matter to the soil.",
      "At EcoMulch, we produce organic mulches from recovered green waste. Each has its own texture, appearance and durability.",
    ],
    highlight: "We currently produce four organic mulches.",
  },
  productCards: {
    items: [
      {
        name: "Shredded Bark Mulch",
        text: "Recovered tree bark with a light, fibrous texture and a rich brown finish.",
        image: OWN.cardBark,
        imageAlt: "Close-up of golden-brown shredded bark mulch",
        href: `${MULCHES}/shredded-bark-mulch`,
      },
      {
        name: "Wood Chips Mulch",
        text: "Recovered timber offcuts processed into chunky, natural-coloured wood chips.",
        image: OWN.cardChips,
        imageAlt: "Two hands holding light-coloured wood chips",
        href: `${MULCHES}/wood-chips-mulch`,
      },
      {
        name: "Miwa Mulch",
        text: "Shredded sugarcane peels with a light colour and fibrous texture.",
        image: OWN.cardMiwa,
        imageAlt: "Close-up of pale, fibrous Miwa mulch made from sugarcane peels",
        href: `${MULCHES}/miwa-mulch`,
      },
      {
        name: "Coco Mulch",
        text: "Recovered green coconut husks processed into long, flexible fibres.",
        image: OWN.cardCoco,
        imageAlt: "Long brown coconut fibres held in two hands",
        href: `${MULCHES}/coco-mulch`,
      },
    ],
  },
  ordering: {
    title: "Interested in Our Organic Mulches?",
    text: "We’ve put together a simple five-step process to help you choose, order and receive your mulch.",
    steps: orderSteps({
      title: "Choose your mulch and quantity",
      text: "Explore our recommendations and use our coverage guide to estimate how many bags you need.",
    }),
  },
  getStarted: {
    title: "Ready to Get Started?",
    text: "Explore our recommendations and find the right mulch for your gardening or landscaping needs.",
    buttonLabel: "Get Started",
    buttonHref: `${MULCHES}/getting-started`,
  },
};

export const OSC_TOPPINGS: ProductHub = {
  overview: {
    title: "Our Organic Planter Toppings",
    paras: [
      "Organic planter toppings are natural, plant-derived materials placed over exposed soil or growing medium in plant containers.",
      "They give planters a tidy, natural finish while helping to reduce moisture loss and keep the soil in place during watering.",
      "At EcoMulch, we make our planter toppings from recovered green waste. Each has a distinctive colour and texture.",
    ],
    highlight: "We currently produce four organic planter toppings.",
  },
  productCards: {
    items: [
      {
        name: "Coco Chips",
        text: "Small pieces of recovered coconut shell with a warm brown colour and a chunky texture.",
        image: OWN.cardCocoChips,
        imageAlt: "Close-up of brown coco chips",
        href: `${TOPPINGS}/coco-chips`,
      },
      {
        name: "Pine Cone Flakes",
        text: "Woody flakes from recovered pine cones with rich, earthy brown tones.",
        image: OWN.cardPineCone,
        imageAlt: "Close-up of woody pine cone flakes",
        href: `${TOPPINGS}/pine-cone-flakes`,
      },
      {
        name: "Coco Fiber",
        text: "Fine, lightweight fibres from recovered green coconut husks give a soft, airy finish.",
        image: OWN.cardCocoFiber,
        imageAlt: "Close-up of fine, pale coco fiber",
        href: `${TOPPINGS}/coco-fiber`,
      },
      {
        name: "Bark Fiber",
        text: "Fine fibres from recovered tree bark give a warm, reddish-brown finish.",
        image: OWN.cardBarkFiber,
        imageAlt: "Close-up of reddish-brown bark fiber",
        href: `${TOPPINGS}/bark-fiber`,
      },
    ],
  },
  ordering: {
    title: "Interested in Our Organic Planter Toppings?",
    text: "We’ve put together a simple five-step process to help you choose, order and receive your planter toppings.",
    steps: orderSteps({
      title: "Choose your planter topping and quantity",
      text: "See how the toppings look in use. Choose your preferred finish, pack size and number of packs.",
    }),
  },
  getStarted: {
    title: "Ready to Get Started?",
    text: "Explore our organic planter toppings, see how they look in use and choose the finish and package size that suit your needs.",
    buttonLabel: "Get Started with Planter Toppings",
    buttonHref: `${TOPPINGS}/getting-started`,
  },
};

const FROM_THERE = "From there, we’ll work with you through WhatsApp to complete your order and arrange delivery.";
const GUIDE = "Here, we’ll guide you through the first two steps of our five-step ordering process.";

export const OSC_MULCH_START = {
  overview: {
    _label: "Top of page",
    title: "Getting Started with Our Organic Mulches",
    paras: [
      GUIDE,
      "You’ll be able to review our recommendations, choose the mulch or mulches that best suit your needs, estimate the quantity required and submit your order request through WhatsApp.",
    ],
    highlight: FROM_THERE,
  },
  chooseProduct: {
    _label: "Step 1: choose your mulch",
    kicker: "Step 01 of 05",
    title: "Choose Your Mulch and Quantity",
    paras: ["Our recommendations draw on our experience processing and using these materials in urban gardening and landscaping."],
    highlight: "Select a mulch below to explore its characteristics, recommended uses, pricing and application examples.",
    tiles: [
      { icon: "leaf-outline", label: "Shredded Bark Mulch", href: `${MULCHES}/shredded-bark-mulch` },
      { icon: "layers", label: "Wood Chips Mulch", href: `${MULCHES}/wood-chips-mulch` },
      { icon: "grass", label: "Miwa Mulch", href: `${MULCHES}/miwa-mulch` },
      { icon: "coconut", label: "Coco Mulch", href: `${MULCHES}/coco-mulch` },
    ],
  },
  howMuch: {
    _label: "How much mulch do you need?",
    title: "How Much Mulch Do You Need?",
    paras: [
      "As a general guide, one **50-litre** bag of organic mulch covers approximately **1.5 m².**",
      "Measure the length and width of the area you would like to cover in metres. Multiply the two measurements to determine the area in square metres.",
    ],
    note: "Divide the total area by 1.5 to estimate the number of bags you need. Round up to the nearest whole bag.",
    after: [
      "Actual coverage varies depending on the planting arrangement, terrain and thickness of the mulch layer. Some applications, such as mulching around young seedlings, may require thinner layers.",
    ],
  },
  request: {
    _label: "Step 2: submit your order request",
    kicker: "Step 02 of 05",
    title: "Submit Your Order Request",
    paras: [
      "Visit our WhatsApp catalogue to select your preferred mulch or mulches and the quantities required.",
      "We’ll confirm availability, discuss delivery arrangements and provide a quotation before you proceed with payment.",
    ],
    buttonLabel: "Submit Order Request on WhatsApp",
    buttonHref: "{catalogue}",
  },
};

export const OSC_TOPPING_START = {
  overview: {
    _label: "Top of page",
    title: "Getting Started with Our Organic Planter Toppings",
    paras: [
      GUIDE,
      "You’ll be able to explore how our planter toppings look in use, choose the finish you prefer, determine the package size and quantity you need, and submit your order request through WhatsApp.",
    ],
    highlight: FROM_THERE,
  },
  chooseProduct: {
    _label: "Step 1: choose your planter topping",
    kicker: "Step 01 of 05",
    title: "Choose Your Planter Topping and Quantity",
    paras: [
      "Choosing a planter topping is largely a matter of personal preference. Consider the plant, the planter, the surrounding space and the overall look you would like to create.",
    ],
    highlight: "Select a planter topping below to explore its characteristics and see how it looks with different plants and planters.",
    tiles: [
      { icon: "coconut", label: "Coco Chips", href: `${TOPPINGS}/coco-chips` },
      { icon: "pine-cone", label: "Pine Cone Flakes", href: `${TOPPINGS}/pine-cone-flakes` },
      { icon: "fiber-coil", label: "Coco Fiber", href: `${TOPPINGS}/coco-fiber` },
      { icon: "bark-slab", label: "Bark Fiber", href: `${TOPPINGS}/bark-fiber` },
    ],
  },
  sizes: {
    _label: "Package sizes and prices",
    title: "Package Sizes and Prices",
    text: "Our organic planter toppings are available in two package sizes, depending on the topping you choose.",
    tables: [
      {
        name: "Coco Chips and Pine Cone Flakes",
        rows: [
          { label: "5 litres", value: "KSh 300" },
          { label: "10 litres", value: "KSh 500" },
        ],
      },
      {
        name: "Coco Fiber and Bark Fiber",
        rows: [
          { label: "10 litres", value: "KSh 500" },
          { label: "20 litres", value: "KSh 900" },
        ],
      },
    ],
  },
  howMuch: {
    _label: "How much planter topping do you need?",
    title: "How Much Planter Topping Do You Need?",
    paras: [
      "The amount you need depends on the number and size of your planters, the amount of exposed growing medium and how thickly you apply the topping.",
    ],
    note: "If you’re unsure, consider starting with the smaller package to see how far it goes.",
    after: ["You can also share photographs of your planters with us on WhatsApp for guidance."],
  },
  request: {
    _label: "Step 2: submit your order request",
    kicker: "Step 02 of 05",
    title: "Submit Your Order Request",
    paras: [
      "Visit our WhatsApp catalogue to select your preferred planter toppings, package sizes and quantities.",
      "We’ll confirm availability, discuss delivery arrangements and provide a quotation before you proceed with payment.",
    ],
    buttonLabel: "Submit Order Request on WhatsApp",
    buttonHref: "{catalogue}",
  },
};

/* ─────────────────────────── mulch product pages ─────────────────────────── */

export type MulchProduct = {
  overview: { title: string; paras: string[]; photos: CaptionedPhoto[] };
  keyCharacteristics: { title: string; paras: string[]; photos: CaptionedPhoto[] };
  recommendedUses: { title: string; intro: string; groups: { title: string; paras: string[]; photos: CaptionedPhoto[] }[] };
  maintaining: { title: string; paras: string[] };
  bagsAndPrice: { title: string; rows: { label: string; value: string }[]; priceLabel: string; price: string; notes: string[] };
  whatNext: { title: string; menuLabel: string; buttonLabel: string; buttonHref: string };
};

const BAG = [
  { label: "Bag size", value: "50 litres" },
  { label: "Estimated coverage", value: "Approx. 1.5 m² per bag" },
];
const PACK = { title: "Packaging, Coverage and Price", priceLabel: "Price per bag" };
const MULCH_FURTHER = {
  title: "What Would You Like to Do Next?",
  menuLabel: "Explore Other Mulches",
  buttonLabel: "Continue to Ordering",
  buttonHref: `${MULCHES}/getting-started#submit-order`,
};
const VARIES = "Actual coverage varies depending on planting arrangement, terrain and application depth.";

export const MULCH_PRODUCTS: Record<string, MulchProduct> = {
  "shredded-bark-mulch": {
    overview: {
      title: "Shredded Bark Mulch",
      paras: [
        "Shredded Bark Mulch is made from recovered tree bark, primarily pine and cypress, processed into a light, fibrous material with a natural brown appearance.",
      ],
      photos: [
        photo("bark-main", "Shredded Bark Mulch", "A pile of reddish-brown shredded bark mulch"),
        photo(OWN.cardBark, "Fibrous Texture", "Close-up of the loose fibres in shredded bark mulch"),
      ],
    },
    keyCharacteristics: {
      title: "Key Characteristics",
      paras: [
        "Freshly shredded bark has a light brown colour and a loose, fibrous texture.",
        "As it weathers outdoors, it gradually develops a richer, golden-brown colour. With continued exposure to the elements, particularly rainfall, it can deepen further to a darker brown.",
      ],
      photos: [
        photo(OWN.barkFresh, "Freshly Shredded", "Light brown, freshly shredded bark spread over a bed"),
        photo(OWN.barkWeathered, "After Weathering", "Shredded bark that has weathered to a deep reddish brown"),
      ],
    },
    recommendedUses: {
      title: "Recommended Uses",
      intro: "",
      groups: [
        {
          title: "",
          paras: [
            "We recommend Shredded Bark Mulch for decorative landscaping, particularly in flower beds with upright, individually spaced plants that leave the soil exposed.",
            "Its natural brown colour and fibrous texture give flower beds a neat, attractive finish while providing protective soil cover.",
            "It can be used when establishing new flower beds or covering exposed soil in existing ones.",
          ],
          photos: [
            photo(OWN.barkNewBed, "Newly Established Flower Bed", "Young plants spaced out in a new bed covered with bark mulch"),
            photo(OWN.barkOldBed, "Established Flower Bed", "Purple verbena flowering in a bed covered with bark mulch"),
          ],
        },
        {
          title: "Using Shredded Bark Mulch as a Finishing Layer",
          paras: [
            "Where greater durability is desired, Wood Chips Mulch can be applied as a base layer, followed by a finishing layer of Shredded Bark Mulch.",
            "This combines the durability of wood chips with the softer, more natural, soil-like appearance of shredded bark.",
          ],
          photos: [
            photo("bark-base", "Wood Chips Base Layer", "A base layer of light wood chips in a garden bed"),
            photo("bark-finish", "Shredded Bark Finishing Layer", "Brown shredded bark spread over the wood chips in the same bed"),
          ],
        },
      ],
    },
    maintaining: {
      title: "Maintaining Your Mulch",
      paras: [
        "**Check your flower beds** periodically for thin spots and weeds. Allow a week or so for freshly applied mulch to settle, then check the coverage again after heavy rain.",
        "**Remove weeds by hand.** If necessary, move the mulch aside to lift out the roots, then spread it back over the soil.",
        "**Keep a little extra mulch for thin spots.** As a general guide, you may need a light top-up every three to six months, depending on how well the soil stays covered.",
      ],
    },
    bagsAndPrice: {
      ...PACK,
      rows: BAG,
      price: "KSh 800",
      notes: ["Actual coverage varies with planting arrangement, terrain and application depth."],
    },
    whatNext: MULCH_FURTHER,
  },
  "wood-chips-mulch": {
    overview: {
      title: "Wood Chips Mulch",
      paras: [
        "Wood Chips Mulch is made from recovered timber offcuts, primarily pine and cypress, processed into wood chips that provide a durable, natural soil cover.",
        "We produce Wood Chips Mulch in two grades — Medium and Small.",
      ],
      photos: [
        photo("chips-main", "Medium and Small Wood Chips", "Two piles of wood chips, one medium and one small"),
        photo("chips-sizes", "Comparing Chip Sizes", "Medium and small wood chips side by side"),
      ],
    },
    keyCharacteristics: {
      title: "Key Characteristics",
      paras: [
        "Medium Wood Chips are larger and coarser, giving the mulch a more pronounced, chunky texture.",
        "Small Wood Chips are finer and more uniform, creating a more even surface when applied.",
        "When freshly applied, both grades have the light, natural colour of timber. As they weather outdoors, particularly with exposure to rainfall, they gradually develop a softer, greyish-brown colour.",
        "Wood Chips Mulch is particularly durable and maintains effective soil cover over an extended period.",
      ],
      photos: [
        photo(OWN.cardChips, "Freshly Applied", "Fresh, light-coloured wood chips held in two hands"),
        photo("chips-weathered", "After Weathering", "Wood chips that have weathered to a greyish brown"),
      ],
    },
    recommendedUses: {
      title: "Recommended Uses",
      intro: "",
      groups: [
        {
          title: "Medium Wood Chips",
          paras: [
            "We recommend Medium Wood Chips for covering exposed soil around trees and for creating natural garden pathways.",
            "Their larger size and coarse texture make them particularly suitable for applications where durability and long-lasting ground cover are important.",
          ],
          photos: [
            photo(OWN.chipsTree, "Around Trees", "Medium wood chips in a ring around a young tree"),
            photo(OWN.chipsPath, "Garden Pathways", "A garden path surfaced with wood chips"),
          ],
        },
        {
          title: "Small Wood Chips",
          paras: [
            "We recommend Small Wood Chips for covering exposed soil in flower beds and beneath shrubs and hedges, both when establishing new plantings and in existing ones.",
            "Their finer texture provides a neater, more uniform finish while retaining the durability of wood-based mulch.",
          ],
          photos: [
            photo(OWN.chipsBed, "Flower Beds", "Small wood chips covering the soil in a planted bed beside a rock"),
            photo(OWN.chipsHedge, "Beneath Shrubs and Hedges", "Small wood chips covering the soil beneath climbing shrubs"),
          ],
        },
        {
          title: "Combining Wood Chips with Shredded Bark Mulch",
          paras: [
            "Where a softer, more natural, soil-like appearance is preferred, Shredded Bark Mulch can be applied as a finishing layer over Wood Chips Mulch.",
            "This combines the durability of wood chips with the decorative qualities of shredded bark.",
          ],
          photos: [
            photo("chips-base", "Wood Chips Base Layer", "A base layer of light wood chips in a garden bed"),
            photo("chips-finish", "Shredded Bark Finishing Layer", "Brown shredded bark spread over the wood chips in the same bed"),
          ],
        },
      ],
    },
    maintaining: {
      title: "Maintaining Your Mulch",
      paras: [
        "**Check your mulch** periodically for thin spots, exposed soil and weeds. Wood chips may settle or become displaced over time, particularly along garden pathways.",
        "**Remove weeds by hand.** Where necessary, move the wood chips aside to remove the roots, then spread the mulch back over the soil.",
        "**Redistribute and replenish as needed.** In some cases, redistributing the existing wood chips may be sufficient to restore an even layer of soil cover.",
        "Given their durability, we recommend assessing the need for a top-up approximately once a year.",
      ],
    },
    bagsAndPrice: {
      ...PACK,
      rows: [{ label: "Available grades", value: "Medium and Small" }, ...BAG],
      price: "KSh 700",
      notes: ["The same price applies to both grades.", VARIES],
    },
    whatNext: MULCH_FURTHER,
  },
  "miwa-mulch": {
    overview: {
      title: "Miwa Mulch",
      paras: [
        "Miwa Mulch is made from recovered sugarcane peels, processed into a light, fibrous material with a natural, straw-like appearance.",
      ],
      photos: [
        photo("miwa-main", "Miwa Mulch", "A pile of pale, straw-like Miwa mulch"),
        photo(OWN.cardMiwa, "Fibrous Texture", "Close-up of the fibres in Miwa mulch"),
      ],
    },
    keyCharacteristics: {
      title: "Key Characteristics",
      paras: [
        "Freshly processed Miwa Mulch has a light cream colour and a loose, fibrous texture that allows it to be spread in layers of varying thickness.",
        "As it weathers outdoors, it gradually develops a greyish appearance, particularly in damp, shaded conditions. This change in appearance does not necessarily mean that the mulch has stopped providing effective soil cover.",
        "Miwa Mulch breaks down more quickly than wood-based mulches, gradually adding organic matter to the soil as it decomposes.",
      ],
      photos: [
        photo("miwa-fresh", "Freshly Applied", "Cream-coloured, freshly applied Miwa mulch"),
        photo("miwa-weathered", "After Weathering", "Miwa mulch that has weathered to grey"),
      ],
    },
    recommendedUses: {
      title: "Recommended Uses",
      intro: "",
      groups: [
        {
          title: "Establishing Lawns and Ground Cover",
          paras: [
            "Miwa Mulch helps protect exposed soil and reduce moisture loss while newly planted grass and ground cover plants become established.",
            "Apply about 2.5–5 cm (1–2 inches) between newly planted grass cuttings and 5–8 cm (2–3 inches) between ground cover plants.",
          ],
          photos: [
            photo("miwa-lawn", "Establishing a Lawn", "Young tufts of grass growing through Miwa mulch"),
            photo(OWN.miwaGround, "Establishing Ground Cover", "Low ground cover plants with pink flowers spreading over Miwa mulch"),
          ],
        },
        {
          title: "Establishing Seedlings and Mulching Kitchen Gardens",
          paras: [
            "When sowing seeds, a very light sprinkling of Miwa Mulch can help shade the soil and reduce moisture loss. Suitability depends on the type of seed.",
            "Apply 5–8 cm (2–3 inches) around transplanted kale or spinach, keeping the base of each plant clear.",
            "Miwa Mulch also suits lower-growing crops such as parsley and coriander (dhania).",
          ],
          photos: [
            photo(OWN.miwaSeedlings, "Establishing Seedlings", "Young herb plants growing through a layer of Miwa mulch"),
            photo(OWN.miwaKitchen, "Mulching Kitchen Gardens", "Leafy vegetables in a kitchen garden bed mulched with Miwa mulch"),
          ],
        },
      ],
    },
    maintaining: {
      title: "Maintaining Your Mulch",
      paras: [
        "**Check your mulch** periodically for exposed soil, thin spots and weeds. Remove weeds by hand and redistribute the mulch where necessary.",
        "When establishing lawns and ground cover, replenish the mulch as needed. As the plants spread and cover the soil, the need for additional mulch diminishes.",
        "In kitchen gardens, replenish the mulch as it decomposes or when establishing new crops. Depending on exposure to outdoor conditions and the thickness of the applied layer, you may notice considerable decomposition within **two to three months**.",
      ],
    },
    bagsAndPrice: {
      ...PACK,
      rows: BAG,
      price: "KSh 600",
      notes: [`${VARIES} Thinner applications may allow a bag to cover a larger area.`],
    },
    whatNext: MULCH_FURTHER,
  },
  "coco-mulch": {
    overview: {
      title: "Coco Mulch",
      paras: [
        "Coco Mulch is made from recovered green coconut husks, processed into a light, fluffy material composed of long, intertwined fibres with a natural brown appearance.",
      ],
      photos: [
        photo("cocom-main", "Coco Mulch", "A pile of brown coconut fibre mulch"),
        photo(OWN.cardCoco, "Long, Intertwined Fibres", "Close-up of long, tangled coconut fibres"),
      ],
    },
    keyCharacteristics: {
      title: "Key Characteristics",
      paras: [
        "Coco Mulch has a medium to dark brown colour that it largely retains as it weathers outdoors.",
        "Its long, flexible fibres are easy to shape around individual plants and hold together sufficiently for the mulch to be lifted, moved aside and returned to the soil.",
        "Coco Mulch decomposes slowly, making it a durable soil cover that can be reused across multiple growing cycles.",
      ],
      photos: [
        photo("cocom-shaping", "Shaping Coco Mulch", "A hand shaping coco mulch around the base of a kale plant"),
        photo("cocom-lifting", "Lifting Coco Mulch", "A hand lifting a mat of coco mulch off the soil"),
      ],
    },
    recommendedUses: {
      title: "Recommended Uses",
      intro: "We recommend Coco Mulch for urban kitchen gardens, particularly around established crops and between planting cycles.",
      groups: [
        {
          title: "Mulching Around Established Crops",
          paras: [
            "Shape the fibres around established kale, spinach, tomatoes or capsicum. They help conserve moisture, suppress weeds and reduce soil splash, keeping vegetables cleaner.",
            "Apply a loose layer of 7.5–10 cm (3–4 inches), keeping stems clear. It may settle to 5–8 cm (2–3 inches).",
          ],
          photos: [
            photo(OWN.cocoLeafy, "Around Leafy Vegetables", "Leafy vegetables growing in a bed covered with coco mulch"),
            photo("cocom-fruiting", "Around Fruiting Vegetables", "Tomatoes ripening on a plant mulched with coco mulch"),
          ],
        },
        {
          title: "Covering Soil Between Planting Cycles",
          paras: [
            "After harvesting, redistribute Coco Mulch to conserve moisture and suppress weeds. Lift it off to prepare the bed and return it once the new plants are established.",
          ],
          photos: [
            photo("cocom-between", "Between Planting Cycles", "An empty raised bed covered with coco mulch"),
            photo("cocom-reusing", "Reusing Coco Mulch", "A gardener placing coco mulch back around leafy vegetables"),
          ],
        },
        {
          title: "Combining Miwa Mulch and Coco Mulch",
          paras: [
            "Avoid thick layers of Coco Mulch over newly sown seeds or very young seedlings, as these may hinder emergence and growth.",
            "Start with a light layer of Miwa Mulch around young seedlings. Once the plants are established, add Coco Mulch over the remaining Miwa Mulch for durable, reusable soil cover.",
          ],
          photos: [
            photo("cocom-seedlings", "Seedlings with Miwa Mulch", "Young seedlings growing through pale Miwa mulch"),
            photo("cocom-introducing", "Introducing Coco Mulch", "Established kale with brown coco mulch added around it"),
          ],
        },
      ],
    },
    maintaining: {
      title: "Maintaining Your Mulch",
      paras: [
        "**Check your mulch** periodically for exposed soil, thin spots and weeds. Remove weeds by hand while they are still small to reduce the likelihood of their roots becoming entangled in the fibres.",
        "**Lift and reposition as needed.** Move the fibres aside to water the soil directly, apply compost or carry out other gardening activities, then return them to their original position.",
        "**Reuse and replenish.** Coco Mulch can be reused across successive planting cycles. As a general guide, we recommend assessing the need for a top-up every six to eight months to maintain adequate soil cover.",
      ],
    },
    bagsAndPrice: { ...PACK, rows: BAG, price: "KSh 600", notes: [VARIES] },
    whatNext: MULCH_FURTHER,
  },
};

/* ─────────────────────────── planter topping pages ─────────────────────────── */

export type ToppingProduct = {
  overview: { title: string; paras: string[]; photos: CaptionedPhoto[] };
  comparison: {
    title: string;
    text: string;
    beforeLabel: string;
    afterLabel: string;
    plants: { name: string; beforeImage: string; beforeAlt: string; afterImage: string; afterAlt: string }[];
  };
  sizes: { title: string; rows: { label: string; value: string }[] };
  whatNext: { title: string; menuLabel: string; buttonLabel: string; buttonHref: string };
};

function topping(
  key: string,
  name: string,
  text: string,
  rows: { label: string; value: string }[],
  texture: string,
): ToppingProduct {
  const plant = (id: string, label: string) => ({
    name: label,
    beforeImage: img(`top-${key}-${id}-before`),
    beforeAlt: `A ${label.toLowerCase()} in a planter with its growing medium exposed`,
    afterImage: img(`top-${key}-${id}-after`),
    afterAlt: `The same ${label.toLowerCase()} with ${name} covering the growing medium`,
  });
  return {
    overview: {
      title: name,
      paras: [text],
      photos: [
        photo(`top-${key}-main`, name, `A pile of ${name}`),
        photo(texture, "Colour and texture", `Close-up showing the colour and texture of ${name}`),
      ],
    },
    comparison: {
      title: `${name} in Use`,
      text: `Compare each planter before and after adding ${name} to cover the exposed growing medium.`,
      beforeLabel: "Before",
      afterLabel: "After",
      plants: [plant("jade", "Jade plant"), plant("snake", "Snake plant"), plant("pothos", "Golden pothos")],
    },
    sizes: { title: "Package Sizes and Prices", rows },
    whatNext: {
      title: "What Would You Like to Do Next?",
      menuLabel: "Explore Other Planter Toppings",
      buttonLabel: "Proceed to Order Request",
      buttonHref: `${TOPPINGS}/getting-started#submit-order`,
    },
  };
}

const SMALL = [
  { label: "5 litres", value: "KSh 300" },
  { label: "10 litres", value: "KSh 500" },
];
const LARGE = [
  { label: "10 litres", value: "KSh 500" },
  { label: "20 litres", value: "KSh 900" },
];

export const TOPPING_PRODUCTS: Record<string, ToppingProduct> = {
  "coco-chips": topping(
    "chips",
    "Coco Chips",
    "Coco Chips are small pieces of coconut shell recovered from green coconut husks. Their warm brown colour and irregular shapes give planters a chunky, textured finish.",
    SMALL,
    OWN.cardCocoChips,
  ),
  "pine-cone-flakes": topping(
    "pine",
    "Pine Cone Flakes",
    "Pine Cone Flakes are woody flakes made from recovered pine cones. Their rich, earthy brown tones blend with the growing medium, giving planters a subtle, natural finish.",
    SMALL,
    OWN.cardPineCone,
  ),
  "coco-fiber": topping(
    "fiber",
    "Coco Fiber",
    "Coco Fiber is a soft, lightweight material made from recovered green coconut husks. Its fine, delicate fibres give planters a light, airy and natural-looking finish.",
    LARGE,
    OWN.cardCocoFiber,
  ),
  "bark-fiber": topping(
    "bark",
    "Bark Fiber",
    "Bark Fiber is made from recovered tree bark. Its fine, stringy texture and distinctive reddish-brown colour give planters a warm, natural finish.",
    LARGE,
    OWN.cardBarkFiber,
  ),
};

/* ─────────────────────────── campaign ─────────────────────────── */

export const OSC_CAMPAIGN = {
  about: {
    _label: "Top of page",
    title: "Say No to Bare Soil",
    paras: [
      "Bare soil is a common sight in our urban gardens and landscapes. Yet leaving soil exposed can contribute to moisture loss, erosion and poor growing conditions for plants.",
      "Despite the benefits of keeping soil covered, its importance is often overlooked in everyday gardening and landscaping practices.",
      "Through the Say No to Bare Soil campaign, EcoMulch seeks to raise awareness and encourage the adoption of appropriate soil-cover practices, from using organic mulches and grass clippings to establishing living groundcovers.",
    ],
    image: img("snbs-intro"),
    imageAlt: "Young flowering shrubs spaced out in a wide bed of bare red soil beside a path",
  },
  joinIn: {
    _label: "Be a part of the movement",
    title: "Be a Part of the Movement",
    text: "Whether you own, manage or maintain a green space, here are two ways you can help protect the soil.",
  },
  advocate: {
    _label: "1 Learn. Practice. Advocate.",
    title: "Learn. Practice. Advocate.",
    items: [
      {
        icon: "youtube",
        title: "Learn",
        text: "Follow EcoMulch’s Say No to Bare Soil YouTube playlist to understand the challenges associated with exposed soil and explore practical ways to keep it covered.",
      },
      {
        icon: "sprout",
        title: "Practice",
        text: "Apply what you learn in the gardens and landscapes you care for. Start small, observe the results and look for other opportunities to protect exposed soil.",
      },
      {
        icon: "megaphone",
        title: "Advocate",
        text: "Share what you learn with others. Encourage those who make decisions about gardens and landscapes, as well as those who maintain them, to make soil protection part of everyday practice.",
      },
    ],
    buttonLabel: "Explore Our YouTube Playlist",
    buttonHref: "{snbsPlaylist}",
    image: img("snbs-learn"),
    imageAlt: "A phone showing the Say No to Bare Soil playlist on YouTube",
  },
  merchandise: {
    _label: "2 Spread the Message",
    title: "Spread the Message",
    paras: [
      "Help make the Say No to Bare Soil message more visible in your community and start conversations about the importance of keeping soil covered.",
    ],
    listTitle: "Our campaign merchandise includes",
    list: ["A safari hat", "A T-shirt", "A polo shirt"],
    after: ["By wearing our campaign merchandise, you can help spread the message and support EcoMulch’s awareness and education efforts."],
    buttonLabel: "View Merchandise on WhatsApp",
    buttonHref: "{catalogue}",
    image: img("snbs-merch"),
    imageAlt: "A safari hat, a T-shirt and a polo shirt printed with Say No to Bare Soil",
  },
};
