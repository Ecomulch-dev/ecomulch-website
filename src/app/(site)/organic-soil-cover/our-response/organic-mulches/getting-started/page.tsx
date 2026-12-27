import type { Metadata } from "next";
import { Box, HEADING, Key, NoteBox, PageTitle, PillarPage, Pill, Text } from "@/components/pillar/parts";
import { ProductTiles, StepHead } from "@/components/pillar/product-parts";
import { OSC_MULCH_START } from "@/lib/content/defaults/pillar-osc";
import { linkFor } from "@/lib/content/page-helpers";
import { getPageContent, linkSettings } from "@/lib/content/store";
import { pageMetadata } from "@/lib/content/seo";

// Served ready-made; an admin save rebuilds it at once (see the admin API
// routes), and this refresh is only a safety net.
export const revalidate = 600;

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("organic-soil-cover--our-response--organic-mulches--getting-started");
}

export default async function MulchGettingStartedPage() {
  const [c, links] = await Promise.all([
    getPageContent("organic-soil-cover--our-response--organic-mulches--getting-started", OSC_MULCH_START),
    linkSettings(),
  ]);
  return (
    <PillarPage
      narrow
      phone="back"
      trail={[
        { label: "Organic Soil Cover", href: "/organic-soil-cover" },
        { label: "Organic Mulches", href: "/organic-soil-cover/our-response/organic-mulches" },
        { label: "Getting Started" },
      ]}
    >
      <PageTitle>{c.overview.title}</PageTitle>
      <Text items={c.overview.paras} className="mt-4" />
      <Key>{c.overview.highlight}</Key>

      <Box className="mt-7 lg:mt-9">
        <StepHead kicker={c.chooseProduct.kicker} title={c.chooseProduct.title} />
        <Text items={c.chooseProduct.paras} className="mt-3" />
        <Key>{c.chooseProduct.highlight}</Key>
        <ProductTiles items={c.chooseProduct.tiles} />
      </Box>

      <section className="mt-9 lg:mt-12">
        <h2 className={HEADING}>{c.howMuch.title}</h2>
        <Text items={c.howMuch.paras} className="mt-3" />
        <NoteBox>{c.howMuch.note}</NoteBox>
        <Text items={c.howMuch.after} className="mt-5" />
      </section>

      <Box id="submit-order" className="mt-9 scroll-mt-6 lg:mt-12">
        <StepHead kicker={c.request.kicker} title={c.request.title} />
        <Text items={c.request.paras} className="mt-3" />
        <Pill whatsapp href={linkFor(c.request.buttonHref, links)} className="mt-6">
          {c.request.buttonLabel}
        </Pill>
      </Box>
    </PillarPage>
  );
}
