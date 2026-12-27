/**
 * Seed content — the starting point for each page and for global settings.
 *
 * This mirrors exactly what was previously hardcoded in the page files, so the
 * site looks identical before anyone edits anything. When a page has never been
 * saved in the CMS, the store serves the seed; the first save in the admin
 * persists it to the repository, after which the saved copy wins.
 */
import type { Page, SiteSettings } from "./types";

export const SEED_SETTINGS: SiteSettings = {
  whatsappNumber: "254740209770",
  whatsappMessage:
    "Hello EcoMulch, I'd like to learn more about sustainable urban greening.",
  whatsappCatalogueUrl: "https://wa.me/c/254740209770",
  flowerBedsYoutubeUrl: "https://www.youtube.com/",
  snbsPlaylistUrl: "",
  nav: [
    { label: "Home", href: "/" },
    { label: "Who We Are", href: "/who-we-are" },
    { label: "Recycling Green Waste", href: "/recycling-green-waste" },
    { label: "Organic Soil Cover", href: "/organic-soil-cover" },
    { label: "Greening Urban Spaces", href: "/greening-urban-spaces" },
    { label: "Blog", href: "/blog" },
  ],
  footerTagline:
    "Turning everyday green waste into healthier soil, thriving plants and more liveable urban spaces in Kiambu and beyond.",
  location: "Kiambu, Kenya",
  phone: "+254 740 209 770",
  email: "inquiry@ecomulch.co.ke",
  instagramUrl: "https://www.instagram.com/ecomulch.ke",
  linkedinUrl: "https://www.linkedin.com/company/ecomulchke/",
  youtubeUrl: "",
  facebookUrl: "https://www.facebook.com/share/12Dio55q9hD/",
  logo: "",
  footerLogo: "",
  footerExplore: [
    { label: "Home", href: "/" },
    { label: "Who We Are", href: "/who-we-are" },
    { label: "Recycling Green Waste", href: "/recycling-green-waste" },
    { label: "Organic Soil Cover", href: "/organic-soil-cover" },
    { label: "Greening Urban Spaces", href: "/greening-urban-spaces" },
    { label: "Blog", href: "/blog" },
  ],
  footerSolutions: [
    { label: "Organic Mulches", href: "/organic-soil-cover/our-response/organic-mulches" },
    { label: "Planter Toppings", href: "/organic-soil-cover/our-response/planter-toppings" },
    { label: "Flower Bed Transformations", href: "/greening-urban-spaces/what-we-offer/flower-beds" },
    { label: "Indoor & Patio Plants", href: "/greening-urban-spaces/what-we-offer/curated-plants" },
  ],
  text: {},
};

export const SEED_PAGES: Record<string, Page> = {
  home: {
    slug: "home",
    title: "Home page",
    path: "/",
    blocks: [
      {
        id: "home-landing",
        type: "home-landing",
        data: {
          image: "/images/home-hero-mulch.jpg",
          imageAlt: "A flower bed of tropical shrubs and flowers, finished with a deep layer of bark mulch beside a paved edge",
          title: "Turning everyday green waste into healthier soil, thriving plants and more livable urban spaces.",
          buttons: [
            { label: "About EcoMulch", target: "#about", tone: "cream", icon: "people" },
            { label: "Our Work", target: "#our-work", tone: "mint", icon: "leaf-outline" },
            { label: "Our Solutions", target: "#our-solutions", tone: "blush", icon: "sprout" },
          ],
        },
      },
      {
        id: "home-about",
        type: "home-about",
        data: {
          anchor: "about",
          eyebrow: "",
          heading: "About EcoMulch",
          lead: "EcoMulch is a sustainable urban greening company based in Kiambu, Kenya.",
          paragraphs: [
            { text: "We explore practical ways to make urban spaces greener and healthier by recovering useful resources from green waste, protecting soil, and developing thoughtful solutions for growing plants in built-up environments." },
            { text: "Our work brings together experimentation, learning and practical action to help people and plants thrive together." },
            { text: "Discover how EcoMulch started, why we do what we do, and the approach guiding our work." },
          ],
          buttonLabel: "Get to Know EcoMulch",
          buttonHref: "/who-we-are",
          image: "/images/home-about.jpg",
          imageAlt: "Three members of the EcoMulch team in green uniforms working with mulch in a raised bed",
        },
      },
      {
        id: "home-work",
        type: "home-cards",
        data: {
          anchor: "our-work",
          eyebrow: "",
          heading: "Our Work",
          intro: "Our work is guided by three connected priorities that address real challenges and opportunities in today’s urban environments.",
          cards: [
            {
              image: "/images/home-work-recycling-clean.jpg",
              imageAlt: "A pile of fresh garden prunings and leaves",
              title: "Recycling Green Waste",
              body: "Exploring how organic materials generated in urban areas can be recovered and transformed into useful resources.",
              linkLabel: "Learn more",
              href: "/recycling-green-waste",
            },
            {
              image: "/images/home-work-soil-clean.jpg",
              imageAlt: "A leafy plant growing in mulched soil",
              title: "Organic Soil Cover",
              body: "Encouraging a different approach to landscaped spaces, where protecting exposed soil becomes a basic part of growing healthy plants.",
              linkLabel: "Learn more",
              href: "/organic-soil-cover",
            },
            {
              image: "/images/home-work-urban-clean.jpg",
              imageAlt: "A tree-lined, planted walkway beside apartment buildings",
              title: "Greening Urban Spaces",
              body: "Understanding the challenges and opportunities of growing plants in increasingly built-up environments.",
              linkLabel: "Learn more",
              href: "/greening-urban-spaces",
            },
          ],
        },
      },
      {
        id: "home-solutions",
        type: "home-cards",
        data: {
          anchor: "our-solutions",
          eyebrow: "",
          heading: "Our Solutions",
          intro: "We offer a range of practical solutions to help homes, businesses, institutions and communities create healthier, greener and more welcoming urban spaces.",
          cards: [
            {
              group: "Organic Soil Cover",
              image: "/images/home-sol-mulch-bed.jpg",
              imageAlt: "A planted bed covered with reddish-brown organic mulch beside a white wall",
              title: "Organic Mulches",
              body: "Protect exposed soil and improve growing conditions with organic mulches made from recovered green waste.",
              linkLabel: "Explore",
              href: "/organic-soil-cover/our-response/organic-mulches",
            },
            {
              group: "Organic Soil Cover",
              image: "/images/home-sol2-toppings.jpg",
              imageAlt: "A leafy plant in a planter finished with an organic topping",
              title: "Organic Planter Toppings",
              body: "Give your planters a natural finishing layer that enhances their appearance and helps protect the growing medium.",
              linkLabel: "Explore",
              href: "/organic-soil-cover/our-response/planter-toppings",
            },
            {
              group: "Greening Urban Spaces",
              image: "/images/home-sol-plants-clean.jpg",
              imageAlt: "Potted indoor plants on a sunny patio",
              title: "Curated Indoor & Patio Plants",
              body: "Discover curated plants and arrangements suited to your home, patio or balcony and growing conditions.",
              linkLabel: "Explore",
              href: "/greening-urban-spaces/what-we-offer/curated-plants",
            },
            {
              group: "Greening Urban Spaces",
              image: "/images/home-sol-beds-clean.jpg",
              imageAlt: "A flower bed full of pink and white flowers",
              title: "Flower Bed Transformations",
              body: "Bring new life to ordinary or struggling flower beds through thoughtful design, plant selection and care.",
              linkLabel: "Explore",
              href: "/greening-urban-spaces/what-we-offer/flower-beds",
            },
          ],
        },
      },
    ],
  },

  "who-we-are": {
    slug: "who-we-are",
    title: "Who We Are",
    path: "/who-we-are",
    blocks: [
      {
        id: "wwa-hero",
        type: "team-hero",
        data: {
          image: "/images/who-hero-team-sharp.jpg",
          mobileImage: "/images/who-hero-team-mobile.jpg",
          imageAlt: "The EcoMulch team standing together in their green EcoMulch overalls",
          heading:
            "We are a sustainable urban greening company based in Kiambu, Kenya.",
        },
      },
      {
        id: "wwa-pillars",
        type: "pillar-cards",
        data: {
          heading: "Discover Our Story",
          items: [
            {
              icon: "leaf-outline",
              eyebrow: "Our Origin",
              title: "How We Started",
              body: "Our journey began in 2024 with an interest in Africa’s rapidly growing towns and cities. What began as a simple question led us to explore soil health, waste, plants and living environments—opening the door to a much wider exploration of sustainable urban greening.",
              cta: "Read our story",
              href: "/who-we-are/how-we-started",
            },
            {
              icon: "heart-outline",
              eyebrow: "Why It Matters",
              title: "Our Why",
              body: "As towns and cities grow, we can create places that are healthier, greener and more resilient for people and nature. Sustainable urban greening helps us build living systems that thrive alongside urban development.",
              cta: "Read more",
              href: "/who-we-are/our-why",
            },
            {
              icon: "approach",
              eyebrow: "Our Approach",
              title: "Sustainable Urban Greening Principles",
              body: "There is no single formula. Our 12 Sustainable Urban Greening Principles guide how we think, design and steward living environments that support healthy soils, water, plants, people and biodiversity.",
              cta: "Explore our principles",
              href: "/who-we-are/principles",
            },
          ],
        },
      },
    ],
  },
};

/** Pages listed in the admin even before they've been saved. */
export { SITE_MAP as PAGE_INDEX } from "./site-map";
