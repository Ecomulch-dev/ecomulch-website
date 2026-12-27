/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Keep resized copies for 31 days. Uploaded files get a unique name, so a
    // changed photo is a new URL and never shows a stale copy.
    minimumCacheTTL: 2678400,
    // Photos uploaded in the admin are stored in the Supabase "media" bucket.
    // Next.js only resizes images from approved hosts, so allow public files
    // from Supabase storage (and nothing else from that domain).
    remotePatterns: [
      { protocol: "https", hostname: "*.supabase.co", pathname: "/storage/v1/object/public/**" },
    ],
  },
  async headers() {
    // Until go-live (ALLOW_INDEXING=true) ask search engines not to index
    // anything, images included. See src/lib/indexing.ts.
    if (process.env.ALLOW_INDEXING === "true") return [];
    return [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }];
  },
  async redirects() {
    // November 2026: "Say No to Bare Soil" became a campaign inside the new
    // Organic Soil Cover pillar. Keep old links working.
    const osc = "/organic-soil-cover";
    // Short addresses for printed labels, signs and QR codes. The addresses
    // are permanent; where they lead can be changed here at any time, so the
    // redirects stay temporary (browsers don't remember the old destination).
    const plants = "/greening-urban-spaces/what-we-offer/curated-plants";
    return [
      { source: "/indoor", destination: `${plants}#indoor`, permanent: false },
      { source: "/patio", destination: `${plants}#patio`, permanent: false },
      { source: "/baskets", destination: `${plants}#baskets`, permanent: false },
      { source: "/succulents", destination: `${plants}#succulents`, permanent: false },
      // December 2026: the third journey chapter became "Tree Bark", and the
      // Greening Urban Spaces page now links straight to both services.
      {
        source: "/recycling-green-waste/our-journey/pine-bark",
        destination: "/recycling-green-waste/our-journey/tree-bark",
        permanent: true,
      },
      { source: "/greening-urban-spaces/what-we-offer", destination: "/greening-urban-spaces", permanent: false },
      { source: "/say-no-to-bare-soil", destination: `${osc}/our-response/say-no-to-bare-soil`, permanent: false },
      { source: "/say-no-to-bare-soil/the-challenge", destination: `${osc}/the-challenge`, permanent: false },
      { source: "/say-no-to-bare-soil/our-response", destination: `${osc}/our-response`, permanent: false },
      {
        source: "/say-no-to-bare-soil/our-response/help-build-the-movement",
        destination: `${osc}/our-response/say-no-to-bare-soil`,
        permanent: false,
      },
      {
        source: "/say-no-to-bare-soil/our-response/mulching-your-home",
        destination: `${osc}/our-response/organic-mulches`,
        permanent: false,
      },
      { source: "/say-no-to-bare-soil/:rest*", destination: osc, permanent: false },
    ];
  },
};

export default nextConfig;
