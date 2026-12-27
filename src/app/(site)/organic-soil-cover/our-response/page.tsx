import type { Metadata } from "next";
import { Box, COPY, HEADING, Key, PageTitle, PillarPage, Pill, StoryBlock, SUBHEAD, Text } from "@/components/pillar/parts";
import { OSC_RESPONSE } from "@/lib/content/defaults/pillar-osc";
import { ic } from "@/lib/content/page-helpers";
import { getPageContent } from "@/lib/content/store";
import { pageMetadata } from "@/lib/content/seo";

// Served ready-made; an admin save rebuilds it at once (see the admin API
// routes), and this refresh is only a safety net.
export const revalidate = 600;

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("organic-soil-cover--our-response");
}

const NUMBER = "grid h-12 w-12 shrink-0 place-items-center rounded-full text-[1.2rem] font-800 lg:h-14 lg:w-14 lg:text-[1.35rem]";

export default async function OrganicSoilCoverResponsePage() {
  const c = await getPageContent("organic-soil-cover--our-response", OSC_RESPONSE);
  return (
    <PillarPage
      trail={[
        { label: "Home", href: "/" },
        { label: "Organic Soil Cover", href: "/organic-soil-cover" },
        { label: "Our Response" },
      ]}
    >
      <StoryBlock
        first
        image={c.overview.image}
        imageAlt={c.overview.imageAlt}
        paras={c.overview.paras}
        head={<PageTitle>{c.overview.title}</PageTitle>}
      >
        <Key>{c.overview.highlight}</Key>
      </StoryBlock>

      <Box className="mt-10 lg:mt-14">
        <h2 className={`flex items-center gap-4 ${HEADING}`}>
          <span aria-hidden="true" className={`${NUMBER} bg-disc-lime text-brand-700`}>01</span>
          {c.solutions.title}
        </h2>
        <Text items={c.solutions.paras} className="mt-4" />
        <Key>{c.solutions.highlight}</Key>
        <ul className="mt-6 grid gap-5 md:grid-cols-2 lg:gap-6">
          {c.solutions.cards.map((card, i) => {
            const Icon = ic(card.icon);
            return (
              <li key={i} className="flex flex-col rounded-2xl bg-white p-5 shadow-float sm:p-6 lg:rounded-3xl lg:p-8">
                <h3 className={`flex items-center gap-4 ${SUBHEAD}`}>
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-disc-mint lg:h-16 lg:w-16">
                    <Icon className="h-8 w-8 text-brand-600 lg:h-9 lg:w-9" strokeWidth={1.8} />
                  </span>
                  {card.title}
                </h3>
                <p className={`mb-5 mt-4 flex-1 ${COPY}`}>{card.body}</p>
                <Pill href={card.buttonHref} className="sm:w-full">
                  {card.buttonLabel}
                </Pill>
              </li>
            );
          })}
        </ul>
      </Box>

      <Box tone="cream" className="mt-6 lg:mt-8">
        <h2 className={`flex items-center gap-4 ${HEADING}`}>
          <span aria-hidden="true" className={`${NUMBER} bg-wash-cream-deep text-glyph-amber`}>02</span>
          {c.promoting.title}
        </h2>
        <div className="mt-4 gap-10 lg:flex lg:items-center lg:justify-between">
          <Text items={c.promoting.paras} bold="font-800 text-brand-600" className="max-w-[56rem]" />
          <Pill href={c.promoting.buttonHref} className="mt-6 shrink-0 lg:mt-0">
            {c.promoting.buttonLabel}
          </Pill>
        </div>
      </Box>
    </PillarPage>
  );
}
