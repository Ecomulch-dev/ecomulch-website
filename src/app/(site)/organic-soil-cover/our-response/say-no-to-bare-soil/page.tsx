import type { Metadata } from "next";
import { CircleCheck } from "lucide-react";
import { Box, COPY, HEADING, NumberDisc, PageTitle, Photo, PillarPage, Pill, StoryBlock, Text } from "@/components/pillar/parts";
import { OSC_CAMPAIGN } from "@/lib/content/defaults/pillar-osc";
import { ic, linkFor } from "@/lib/content/page-helpers";
import { getPageContent, linkSettings } from "@/lib/content/store";
import { pageMetadata } from "@/lib/content/seo";

// Served ready-made; an admin save rebuilds it at once (see the admin API
// routes), and this refresh is only a safety net.
export const revalidate = 600;

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("organic-soil-cover--our-response--say-no-to-bare-soil");
}

const SPLIT = "mt-6 grid gap-6 lg:mt-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-center lg:gap-10";

export default async function SayNoToBareSoilPage() {
  const [c, links] = await Promise.all([
    getPageContent("organic-soil-cover--our-response--say-no-to-bare-soil", OSC_CAMPAIGN),
    linkSettings(),
  ]);
  return (
    <PillarPage
      phone="back"
      trail={[
        { label: "Organic Soil Cover", href: "/organic-soil-cover" },
        { label: "Our Response", href: "/organic-soil-cover/our-response" },
        { label: "Say No to Bare Soil" },
      ]}
    >
      <StoryBlock
        first
        photoAfter={1}
        image={c.about.image}
        imageAlt={c.about.imageAlt}
        paras={c.about.paras}
        head={<PageTitle>{c.about.title}</PageTitle>}
      />

      <Box tone="cream" className="mt-10 text-center lg:mt-12">
        <h2 className={`${HEADING} !text-brand-600`}>{c.joinIn.title}</h2>
        <p className={`mt-2 ${COPY}`}>{c.joinIn.text}</p>
      </Box>

      <Box className={SPLIT}>
        <div>
          <h2 className={`flex items-center gap-4 ${HEADING}`}>
            <NumberDisc n={1} />
            {c.advocate.title}
          </h2>
          <ul className="mt-5 space-y-5">
            {c.advocate.items.map((it, i) => {
              const Icon = ic(it.icon);
              return (
                <li key={i}>
                  <h3 className="flex items-center gap-3 text-[1.2rem] font-800 text-brand-700 lg:text-[1.35rem]">
                    <Icon className={`h-8 w-8 shrink-0 ${it.icon === "youtube" ? "text-glyph-red" : "text-brand-600"}`} strokeWidth={1.9} />
                    {it.title}
                  </h3>
                  <p className={`mt-1.5 ${COPY}`}>{it.text}</p>
                </li>
              );
            })}
          </ul>
          <Pill icon={ic("play")} href={linkFor(c.advocate.buttonHref, links)} className="mt-6">
            {c.advocate.buttonLabel}
          </Pill>
        </div>
        <Photo image={c.advocate.image} alt={c.advocate.imageAlt} />
      </Box>

      <Box tone="cream" className={SPLIT}>
        <div>
          <h2 className={`flex items-center gap-4 ${HEADING}`}>
            <NumberDisc n={2} />
            {c.merchandise.title}
          </h2>
          <Text items={c.merchandise.paras} className="mt-4" />
          <p className={`mt-4 ${COPY} font-700`}>{c.merchandise.listTitle}</p>
          <ul className="mt-3 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:gap-x-7">
            {c.merchandise.list.map((m, i) => (
              <li key={i} className="flex items-center gap-2.5 text-[1.05rem] font-800 text-brand-700 lg:text-[1.12rem]">
                <CircleCheck aria-hidden="true" className="h-6 w-6 shrink-0 fill-brand-600 text-white" strokeWidth={2.2} />
                {m}
              </li>
            ))}
          </ul>
          <Text items={c.merchandise.after} className="mt-4" />
          <Pill whatsapp href={linkFor(c.merchandise.buttonHref, links)} className="mt-6">
            {c.merchandise.buttonLabel}
          </Pill>
        </div>
        <Photo image={c.merchandise.image} alt={c.merchandise.imageAlt} />
      </Box>
    </PillarPage>
  );
}
