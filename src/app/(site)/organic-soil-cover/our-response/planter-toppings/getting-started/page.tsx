import type { Metadata } from "next";
import { Box, COPY, FactTable, HEADING, Key, NoteBox, PageTitle, PillarPage, Pill, Text } from "@/components/pillar/parts";
import { ProductTiles, StepHead } from "@/components/pillar/product-parts";
import { OSC_TOPPING_START } from "@/lib/content/defaults/pillar-osc";
import { linkFor } from "@/lib/content/page-helpers";
import { getPageContent, linkSettings } from "@/lib/content/store";
import { pageMetadata } from "@/lib/content/seo";

// Served ready-made; an admin save rebuilds it at once (see the admin API
// routes), and this refresh is only a safety net.
export const revalidate = 600;

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("organic-soil-cover--our-response--planter-toppings--getting-started");
}

export default async function ToppingGettingStartedPage() {
  const [c, links] = await Promise.all([
    getPageContent("organic-soil-cover--our-response--planter-toppings--getting-started", OSC_TOPPING_START),
    linkSettings(),
  ]);
  return (
    <PillarPage
      narrow
      phone="back"
      trail={[
        { label: "Organic Soil Cover", href: "/organic-soil-cover" },
        { label: "Planter Toppings", href: "/organic-soil-cover/our-response/planter-toppings" },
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

      <div className="mt-9 grid gap-9 lg:mt-12 lg:grid-cols-2 lg:gap-0">
        <section className="lg:border-r lg:border-brand-200 lg:pr-8">
          <h2 className={`${HEADING} lg:!text-[1.75rem]`}>{c.sizes.title}</h2>
          <p className={`mt-3 ${COPY}`}>{c.sizes.text}</p>
          <div className="mt-5 space-y-4">
            {c.sizes.tables.map((t, i) => (
              <div key={i} className="overflow-hidden rounded-2xl border border-brand-200 bg-white">
                <h3 className="bg-wash-mint-deep px-4 py-2.5 text-[1.05rem] font-800 text-brand-700">{t.name}</h3>
                <FactTable rows={t.rows} className="px-4" />
              </div>
            ))}
          </div>
        </section>
        <section className="lg:pl-8">
          <h2 className={`${HEADING} lg:!text-[1.75rem]`}>{c.howMuch.title}</h2>
          <Text items={c.howMuch.paras} className="mt-3" />
          <NoteBox>{c.howMuch.note}</NoteBox>
          <Text items={c.howMuch.after} className="mt-5" />
        </section>
      </div>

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
