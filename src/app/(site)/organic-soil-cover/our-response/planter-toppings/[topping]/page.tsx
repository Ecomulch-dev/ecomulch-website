import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Box, COPY, HEADING, PageTitle, PhotoPair, PillarPage, Rule, SUBHEAD, Text } from "@/components/pillar/parts";
import { WhatNext } from "@/components/pillar/product-parts";
import { TOPPING_PRODUCTS } from "@/lib/content/defaults/pillar-osc";
import { getPageContent } from "@/lib/content/store";
import { pageMetadata } from "@/lib/content/seo";

// Served ready-made; an admin save rebuilds it at once (see the admin API
// routes), and this refresh is only a safety net.
export const revalidate = 600;

const TOPPINGS = "/organic-soil-cover/our-response/planter-toppings";

type Params = { params: Promise<{ topping: string }> };

export function generateStaticParams() {
  return Object.keys(TOPPING_PRODUCTS).map((topping) => ({ topping }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { topping } = await params;
  return pageMetadata(`organic-soil-cover--our-response--planter-toppings--${topping}`);
}

export default async function ToppingPage({ params }: Params) {
  const { topping } = await params;
  const defaults = TOPPING_PRODUCTS[topping];
  if (!defaults) notFound();
  const c = await getPageContent(`organic-soil-cover--our-response--planter-toppings--${topping}`, defaults);
  const others = Object.entries(TOPPING_PRODUCTS)
    .filter(([slug]) => slug !== topping)
    .map(([slug, d]) => ({ label: d.overview.title, href: `${TOPPINGS}/${slug}` }));

  return (
    <PillarPage
      phone="back"
      trail={[
        { label: "Organic Soil Cover", href: "/organic-soil-cover" },
        { label: "Planter Toppings", href: TOPPINGS },
        { label: c.overview.title },
      ]}
    >
      <header className="grid gap-6 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1fr)] lg:items-center lg:gap-10">
        <div>
          <PageTitle>{c.overview.title}</PageTitle>
          <Text items={c.overview.paras} className="mt-4" />
        </div>
        <Box className="!p-3 sm:!p-5">
          <PhotoPair priority items={c.overview.photos} />
        </Box>
      </header>

      <section className="mt-10 lg:mt-14">
        <h2 className={HEADING}>{c.comparison.title}</h2>
        <Rule className="mt-3" />
        <p className={`mt-4 ${COPY}`}>{c.comparison.text}</p>
        <ul className="mt-5 grid gap-5 lg:grid-cols-3">
          {c.comparison.plants.map((p, i) => (
            <li key={i}>
              <Box className="h-full !p-3.5 sm:!p-5">
                <h3 className={`mb-3 ${SUBHEAD} lg:!text-[1.35rem]`}>{p.name}</h3>
                <PhotoPair
                  className="!gap-x-2.5"
                  items={[
                    { image: p.beforeImage, imageAlt: p.beforeAlt, caption: c.comparison.beforeLabel },
                    { image: p.afterImage, imageAlt: p.afterAlt, caption: c.comparison.afterLabel },
                  ]}
                />
              </Box>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1fr)] lg:items-end lg:gap-10">
        <section>
          <h2 className={`${HEADING} lg:!text-[1.9rem]`}>{c.sizes.title}</h2>
          <Rule className="mt-3" />
          <dl className="mt-5 space-y-1 overflow-hidden rounded-2xl">
            {c.sizes.rows.map((r, i) => (
              <div key={i} className="grid grid-cols-2 gap-1 text-[1.08rem] font-700 text-ink lg:text-[1.15rem]">
                <dt className="bg-wash-mint-deep px-5 py-3.5">{r.label}</dt>
                <dd className="bg-wash-mint-deep px-5 py-3.5 text-center">{r.value}</dd>
              </div>
            ))}
          </dl>
        </section>
        <WhatNext stacked className="" content={c.whatNext} others={others} />
      </div>
    </PillarPage>
  );
}
