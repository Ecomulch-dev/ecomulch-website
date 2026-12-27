/** Greening Urban Spaces pages (December 2026 mockups). */

const GUS = "/greening-urban-spaces";
const BEDS = `${GUS}/what-we-offer/flower-beds`;
const PLANTS = `${GUS}/what-we-offer/curated-plants`;
const img = (name: string) => `/images/v6-${name}.jpg`;

export const GUS_LANDING = {
  opening: {
    _label: "Top photo and opening line",
    text: "As our towns and cities become more built up, finding room for plants is only the beginning. We also need to create the conditions for plants and people to thrive together.",
    image: img("gus-hero"),
    mobileImage: img("gus-hero-m"),
    imageAlt: "A paved courtyard with a full flower bed on one side and large potted plants and a hanging basket on the other",
  },
  exploreLearn: {
    _label: "Explore and Learn",
    title: "Explore and Learn",
    cards: [
      {
        icon: "city-plant",
        kicker: "The Challenge",
        title: "The Urban Greening Challenge",
        body: "Explore how limited space, growing conditions, plant selection and ongoing care influence our ability to establish and sustain greenery in urban environments.",
        cta: "Understand the challenge",
        href: `${GUS}/the-challenge`,
      },
    ],
  },
  ourResponse: {
    _label: "Our Response",
    title: "Our Response",
    intro:
      "We help homeowners make better use of limited planting spaces and introduce greenery where there is little or no ground for planting.",
    cards: [
      {
        icon: "flower-stem",
        title: "Flower Bed Transformations",
        body: "Discover how we combine thoughtful design, soil improvement, plant selection and ongoing stewardship to transform ordinary or struggling flower beds into beautiful, thriving spaces.",
        cta: "Explore flower bed transformations",
        href: BEDS,
      },
      {
        icon: "potted-plant",
        title: "Curated Indoor & Patio Plants",
        body: "Explore our thoughtfully selected and prepared plants and collections for indoor spaces, patios and balconies, with care guidance and installation options for selected arrangements.",
        cta: "Explore our curated plants",
        href: PLANTS,
      },
    ],
  },
};

export const GUS_CHALLENGE = {
  makeRoom: {
    _label: "Where do we make room for greenery? (top of page)",
    title: "The Challenge of Greening Urban Spaces",
    question: "Where Do We Make Room for Greenery?",
    paras: [
      "As our towns and cities grow, buildings, roads, parking areas and other paved surfaces occupy more of the space around us. Finding room for greenery in these increasingly built-up environments is becoming more challenging.",
      "Yet greenery makes an important contribution to our quality of life. It brings colour and life to our surroundings, softens the appearance of buildings and paved surfaces, and makes the places where we live and spend time more inviting and enjoyable.",
      "Many people are making an effort to bring greenery into their homes and compounds, from planting flowers along driveways and boundary walls to introducing plants on balconies, patios and indoors.",
    ],
    highlight: "But finding room for plants is only part of the challenge. What does it take to help them thrive?",
    image: img("gus-ch-room"),
    imageAlt: "A paved access road between boundary walls and apartment blocks, with only narrow strips of planting",
  },
  whatMakes: {
    _label: "What makes greening urban spaces challenging?",
    title: "What Makes Greening Urban Spaces Challenging?",
    paras: [
      "As space for greenery becomes increasingly constrained, people often find themselves growing plants in two very different situations. Each presents its own challenges.",
      "In both situations, successfully establishing and sustaining greenery also requires knowledge, time and practical support that may not always be readily available.",
    ],
    situations: [
      {
        title: "Where ground for planting is limited",
        paras: [
          "In many urban compounds, the ground available for planting is confined to narrow flower beds and small spaces alongside buildings, driveways and boundary walls.",
          "The soil may be compacted, contaminated or disturbed by previous construction activities. Buildings, walls and roof overhangs can also limit the amount of sunlight and rainfall these spaces receive.",
          "Even where plants have been established, overcrowding, unsuitable plant combinations and poor growing conditions can make it difficult to sustain healthy, attractive flower beds.",
        ],
        image: img("gus-ch-limited"),
        imageAlt: "Struggling plants in a narrow strip of soil between a wall and a paved path",
      },
      {
        title: "Where there is no ground for planting",
        paras: [
          "People are also trying to find creative ways to introduce greenery indoors, on balconies, patios, walls and other paved or built-up spaces.",
          "In these settings, plants often depend entirely on containers and growing media for root development, water, nutrients and drainage.",
          "Finding a suitable growing medium can be a challenge. Soil can be heavy to carry indoors or up several flights of stairs. Garden soil that drains well in the ground may hold too much water in a pot, leaving little air for the roots.",
          "Finding suitable plants, identifying where to position them, accommodating containers in limited spaces and meeting their ongoing care needs can all be challenging.",
        ],
        image: img("gus-ch-noground"),
        imageAlt: "Potted plants and a hanging basket on an apartment balcony",
      },
      {
        title: "From Buying Plants to Helping Them Thrive",
        paras: [
          "Roadside nurseries offer a wide variety of plants. But faced with so many choices, how do we know which plants will thrive in our homes, which will grow well together and how much care they will require?",
          "Moving plants from a nursery into a flower bed or container, helping them establish and caring for them over time can require considerable knowledge, time and effort. The practical guidance and support needed to do this successfully may not always be readily available.",
          "For some people, the experience can be frustrating and costly, particularly when plants struggle or have to be replaced. For others, the uncertainty and effort involved may discourage them from getting started at all.",
        ],
        image: img("gus-ch-thrive"),
        imageAlt: "A shopper choosing between flowering plants at a roadside nursery",
      },
    ],
  },
  takeaway: {
    _label: "Highlighted statement",
    text: "The desire to live with more greenery is often there. Having the knowledge, time and practical support to make it happen can be a different matter.",
  },
  responding: {
    _label: "How is EcoMulch responding?",
    title: "How Is EcoMulch Responding?",
    paras: [
      "Through our work in recycling green waste and providing organic soil cover, we have come to appreciate some of the challenges people face in introducing and sustaining greenery in and around their homes.",
      "This has led us to identify two areas where we can offer practical support.",
    ],
    areas: [
      {
        title: "Flower Bed Transformations",
        text: "We help homeowners transform ordinary or struggling flower beds into beautiful, thriving spaces through thoughtful design, soil improvement, plant selection and ongoing stewardship.",
        buttonLabel: "Explore Our Flower Bed Transformation Response",
        buttonHref: BEDS,
      },
      {
        title: "Curated Indoor & Patio Plants",
        text: "We select, prepare and nurture plants suited to indoor spaces, patios and balconies, with guidance on placement and care, and installation options for selected arrangements.",
        buttonLabel: "Explore Our Curated Indoor & Patio Plants Response",
        buttonHref: PLANTS,
      },
    ],
  },
};

export const FLOWER_BEDS = {
  overview: {
    _label: "Top of page",
    title: "Flower Bed Transformations",
    question: "From Ordinary to Amazing",
    paras: [
      "Our interest in flower bed transformations grew out of our work with organic mulches.",
      "Homeowners often invited us to add mulch as a finishing touch. But in some flower beds, the soil was poorly prepared, the plants were crowded or the varieties chosen were struggling in the available light.",
      "That led us to explore how thoughtful design, soil preparation and ongoing care could help these flower beds thrive.",
    ],
    highlight: "Today, we help homeowners create new flower beds and bring struggling ones back to life.",
  },
  gallery: {
    _label: "Before and after photos",
    photos: [
      { label: "Before", image: img("beds-a-before"), imageAlt: "A sparse flower bed with bare soil along a boundary wall" },
      { label: "After", image: img("beds-a-after"), imageAlt: "The same bed along the wall filled with leafy plants and pink flowers" },
      { label: "Before", image: img("beds-b-before"), imageAlt: "An overgrown, unshaped flower bed beside a brick house" },
      { label: "After", image: img("beds-b-after"), imageAlt: "The same bed with layered purple and white flowers and a mulched edge" },
    ],
  },
  sixSteps: {
    _label: "How we approach flower bed transformations",
    title: "How We Approach Flower Bed Transformations",
    text: "Every flower bed is different. We start with your space and what you’d like to achieve.",
    steps: [
      { title: "Assess", text: "We look at the soil, sunlight, drainage and plants already growing in the space." },
      { title: "Design", text: "We plan how plants will look together, considering colour, shape, spacing and how large they’ll grow." },
      { title: "Prepare", text: "We improve the soil and prepare the bed to help roots establish." },
      { title: "Plant", text: "We introduce suitable plants and keep existing ones that work well in the design." },
      { title: "Cover", text: "We protect exposed soil with organic mulch or living groundcover." },
      {
        title: "Steward",
        text: "We discuss ongoing care and can arrange follow-up visits to see how the bed is doing and make adjustments.",
      },
    ],
  },
  inPractice: {
    _label: "See our approach in practice (video)",
    title: "See Our Approach in Practice",
    image: img("beds-video"),
    imageAlt: "An EcoMulch team member planting flowers in a garden bed",
    text: "Follow the transformation of our own flower beds as we try different plant combinations and share what we learn.",
    buttonLabel: "Watch on YouTube",
    buttonHref: "{flowerBedsVideo}",
  },
  enquire: {
    _label: "Have a flower bed you’d like to transform?",
    title: "Have a Flower Bed You’d Like to Transform?",
    paras: [
      "Whether you’re starting a new flower bed or improving an existing one, we’d love to hear about your space.",
      "Share a few photos and tell us what you’d like to achieve. We can discuss your ideas, share our observations and explore how we might help.",
    ],
    buttonLabel: "Chat with Us on WhatsApp",
    buttonHref: "{whatsapp}",
    availability: "Currently available in Nairobi and Kiambu.",
  },
  onward: {
    _label: "Link to the next page",
    linkLabel: "Explore Curated Indoor & Patio Plants",
    linkHref: PLANTS,
  },
};

export const CURATED_PLANTS = {
  overview: {
    _label: "Top of page",
    title: "Curated Indoor & Patio Plants",
    question: "Bringing Greenery Into Your Home",
    paras: [
      "A sunny balcony, a shaded patio, a windowsill or even an empty wall can offer opportunities to introduce greenery into your home.",
      "Making the most of these spaces requires careful consideration of which plants to grow, what to grow them in, where to position them and how to care for them.",
      "At EcoMulch, we bring together carefully selected plants, attractive containers, suitable growing media and practical ways of displaying them to create coordinated collections for different spaces around your home.",
    ],
    highlight: "Our aim is to make it easier for you to introduce beautiful, thriving greenery into your home, even where space is limited.",
    image: img("cur-intro"),
    imageAlt: "Potted palms and foliage plants around an open balcony door, with a flowering hanging basket",
  },
  howWeCurate: {
    _label: "How we curate our plants",
    title: "How We Curate Our Plants",
    paras: [
      "Creating a successful plant collection involves more than selecting attractive plants. We consider where the plants will grow, how they will look together, the conditions they will need and how they will be cared for over time.",
      "Our approach brings together six key considerations.",
    ],
    steps: [
      { title: "Identify Opportunities", text: "We explore how greenery can fit into homes, balconies, patios, windowsills and walls." },
      {
        title: "Select & Curate",
        text: "We bring together plants with compatible growing requirements and complementary colours, shapes and textures.",
      },
      { title: "Source & Propagate", text: "We source healthy plants or propagate our own." },
      {
        title: "Prepare & Nurture",
        text: "We select suitable growing media and attractive, practical containers, then pot and nurture our plants as they establish.",
      },
      {
        title: "Place & Present",
        text: "We consider how plants, containers and supporting accessories complement one another and how they can be arranged and displayed in your home.",
      },
      {
        title: "Guide & Steward",
        text: "We provide guidance on placement, watering and ongoing care to help your plants settle into their new surroundings and thrive.",
      },
    ],
  },
  growingMedia: {
    _label: "Why growing media matters",
    title: "Why Growing Media Matters",
    paras: [
      "Growing plants in containers presents different challenges from growing them in the ground.",
      "At EcoMulch, we use lightweight growing media prepared from cocopeat and other carefully selected ingredients to balance moisture retention, aeration and drainage.",
      "Lighter growing media also make plants easier to handle, transport and position, particularly in apartments, hanging baskets and wall-mounted displays.",
    ],
    note: "Cocopeat is one of the useful materials we recover from coconut husks through our green waste recycling work.",
    image: img("cur-media"),
    imageAlt: "Hands potting a young plant in a terracotta pot, with cocopeat and perlite beside it",
  },
  collections: {
    _label: "Plant collections",
    title: "Explore Our Curated Plant Collections",
    paras: [
      "Finding suitable plants, choosing containers, preparing growing media, repotting plants and figuring out how best to display them can require considerable time, effort and knowledge.",
      "Our curated collections bring these elements together. We carefully select, prepare and nurture complementary plants, match them with appropriate containers and provide guidance on their placement and care.",
      "For selected collections, we also provide specially designed mounting accessories and professional installation.",
    ],
    highlight: "Explore our four collections below and visit our WhatsApp catalogue to see what is currently available.",
    availability: "Currently available in and around Nairobi.",
    // The first four cards answer the short addresses /indoor, /patio,
    // /baskets and /succulents (next.config.mjs), so keep their order.
    cards: [
      {
        title: "Indoor Plants",
        text: "We select complementary plants and containers for different living spaces, from floors and corners to tables, shelves and windowsills.",
        image: img("col-indoor"),
        imageAlt: "A fiddle-leaf fig, snake plant, pothos and anthurium in pots around a sofa",
        buttonLabel: "View Indoor Plants on WhatsApp",
        buttonHref: "{catalogue}",
      },
      {
        title: "Patio & Balcony Plants",
        text: "Bring colour and texture to your patio, balcony or entrance with plants in carefully chosen outdoor containers.",
        image: img("col-patio"),
        imageAlt: "Bougainvillea, yellow flowers, a palm and agapanthus in outdoor pots on a balcony",
        buttonLabel: "View Patio Plants on WhatsApp",
        buttonHref: "{catalogue}",
      },
      {
        title: "Hanging Flower Baskets",
        text: "Brighten your entrance, balcony or patio with coordinated hanging flower baskets. We supply decorative brackets designed by EcoMulch and install the baskets for you.",
        image: img("col-baskets"),
        imageAlt: "Pink flowers trailing from hanging baskets on decorative wall brackets",
        buttonLabel: "View Hanging Baskets on WhatsApp",
        buttonHref: "{catalogue}",
      },
      {
        title: "Cute Little Succulents",
        text: "Bring greenery to your walls with succulents in our branded containers. Each collection includes a wall-mounted display and professional installation. Choose from different display configurations to suit your space.",
        image: img("col-succulents"),
        imageAlt: "Four succulents in decorated containers on a wall-mounted wooden shelf",
        buttonLabel: "View Succulents on WhatsApp",
        buttonHref: "{catalogue}",
      },
    ],
  },
  delivery: {
    _label: "Delivery and installation",
    title: "Delivery and Installation",
    paras: [
      "Our curated plant collections are currently available in and around Nairobi.",
      "We deliver to selected locations. For Hanging Flower Baskets and Cute Little Succulents, we also install the accompanying brackets and displays.",
      "Call or message us to confirm availability, arrangements and applicable charges for your location and mounting requirements.",
    ],
    buttonLabel: "Chat with Us on WhatsApp",
    buttonHref: "{whatsapp}",
  },
};
