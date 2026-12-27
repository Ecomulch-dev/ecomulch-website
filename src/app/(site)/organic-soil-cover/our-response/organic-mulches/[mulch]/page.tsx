import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Box, COPY, FactTable, PageTitle, PhotoPair, PillarPage, SUBHEAD, Text } from "@/components/pillar/parts";
import { IconHead, WhatNext } from "@/components/pillar/product-parts";
import { MULCH_PRODUCTS } from "@/lib/content/defaults/pillar-osc";
import { ic } from "@/lib/content/page-helpers";
import { getPageContent } from "@/lib/content/store";
import { pageMetadata } from "@/lib/content/seo";

// Served ready-made; an admin save rebuilds it at once (see the admin API
// routes), and this refresh is only a safety net.
export const revalidate = 600;

const MULCHES = "/organic-soil-cover/our-response/organic-mulches";

type Params = { params: Promise<{ mulch: string }> };

export function generateStaticParams() {
  return Object.keys(MULCH_PRODUCTS).map((mulch) => ({ mulch }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { mulch } = await params;
  return pageMetadata(`organic-soil-cover--our-response--organic-mulches--${mulch}`);
}

export default async function MulchPage({ params }: Params) {
  const { mulch } = await params;
  const defaults = MULCH_PRODUCTS[mulch];
  if (!defaults) notFound();
  const c = await getPageContent(`organic-soil-cover--our-response--organic-mulches--${mulch}`, defaults);
  const others = Object.entries(MULCH_PRODUCTS)
    .filter(([slug]) => slug !== mulch)
    .map(([slug, d]) => ({ label: d.overview.title, href: `${MULCHES}/${slug}` }));
  const split = "grid gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] lg:items-center lg:gap-10";

  return (
    <PillarPage
      phone="back"
      trail={[
        { label: "Organic Soil Cover", href: "/organic-soil-cover" },
        { label: "Organic Mulches", href: MULCHES },
        { label: c.overview.title },
      ]}
    >
      <header className={split}>
        <div>
          <PageTitle ruleBelow>{c.overview.title}</PageTitle>
          <Text items={c.overview.paras} className="mt-5" />
        </div>
        <PhotoPair priority items={c.overview.photos} />
      </header>

      <Box className={`mt-8 lg:mt-10 ${split}`}>
        <div>
          <IconHead icon={ic("layers")}>{c.keyCharacteristics.title}</IconHead>
          <Text items={c.keyCharacteristics.paras} className="mt-4" />
        </div>
        <PhotoPair items={c.keyCharacteristics.photos} />
      </Box>

      <Box tone="cream" className="mt-6 lg:mt-8">
        <IconHead icon={ic("sprout")}>{c.recommendedUses.title}</IconHead>
        {c.recommendedUses.intro && <p className={`mt-3 max-w-[62rem] ${COPY}`}>{c.recommendedUses.intro}</p>}
        {c.recommendedUses.groups.map((g, i) => (
          <div key={i} className={`${split} ${i > 0 ? "mt-7 border-t border-glyph-amber/25 pt-7 lg:mt-9 lg:pt-9" : "mt-4"}`}>
            <div>
              {g.title && <h3 className={`mb-3 ${SUBHEAD}`}>{g.title}</h3>}
              <Text items={g.paras} />
            </div>
            <PhotoPair items={g.photos} />
          </div>
        ))}
      </Box>

      <div className="mt-6 grid gap-6 lg:mt-8 lg:grid-cols-2 lg:gap-8">
        <Box>
          <IconHead icon={ic("leaf-pair")}>{c.maintaining.title}</IconHead>
          <Text items={c.maintaining.paras} className="mt-4" />
        </Box>
        <Box>
          <IconHead icon={ic("sack")}>{c.bagsAndPrice.title}</IconHead>
          <FactTable
            className="mt-3"
            rows={[...c.bagsAndPrice.rows, { label: c.bagsAndPrice.priceLabel, value: c.bagsAndPrice.price, big: true }]}
          />
          <Text items={c.bagsAndPrice.notes} className="border-t border-brand-200/80 pt-4 !text-[1rem]" />
        </Box>
      </div>

      <WhatNext content={c.whatNext} others={others} />
    </PillarPage>
  );
}
