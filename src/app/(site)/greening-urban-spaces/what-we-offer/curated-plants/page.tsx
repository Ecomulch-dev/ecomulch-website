import type { Metadata } from "next";
import { Box, COPY, HEADING, Key, KEY, NoteBox, PageTitle, Photo, PillarPage, PinLine, Pill, Rule, Steps, StoryBlock, SUBHEAD, Text } from "@/components/pillar/parts";
import { CURATED_PLANTS } from "@/lib/content/defaults/pillar-gus";
import { linkFor } from "@/lib/content/page-helpers";
import { getPageContent, linkSettings } from "@/lib/content/store";
import { pageMetadata } from "@/lib/content/seo";

// Served ready-made; an admin save rebuilds it at once (see the admin API
// routes), and this refresh is only a safety net.
export const revalidate = 600;

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("greening-urban-spaces--what-we-offer--curated-plants");
}

/** Card anchors behind the short addresses printed on labels (next.config.mjs). */
const ANCHORS = ["indoor", "patio", "baskets", "succulents"];

export default async function CuratedPlantsPage() {
  const [c, links] = await Promise.all([
    getPageContent("greening-urban-spaces--what-we-offer--curated-plants", CURATED_PLANTS),
    linkSettings(),
  ]);
  return (
    <PillarPage
      phone="parent"
      trail={[
        { label: "Home", href: "/" },
        { label: "Greening Urban Spaces", href: "/greening-urban-spaces" },
        { label: "Curated Indoor & Patio Plants" },
      ]}
    >
      <StoryBlock
        first
        image={c.overview.image}
        imageAlt={c.overview.imageAlt}
        paras={c.overview.paras}
        head={
          <>
            <PageTitle>{c.overview.title}</PageTitle>
            <p className={`mt-3 ${HEADING} !text-brand-600`}>{c.overview.question}</p>
          </>
        }
      >
        <Key>{c.overview.highlight}</Key>
      </StoryBlock>

      <Box className="mt-10 lg:mt-14">
        <h2 className={HEADING}>{c.howWeCurate.title}</h2>
        <Text items={c.howWeCurate.paras} className="mt-3 max-w-[66rem]" />
        <div className="mt-7 lg:mt-9">
          <Steps items={c.howWeCurate.steps} columns={3} />
        </div>
      </Box>

      <StoryBlock
        flip
        image={c.growingMedia.image}
        imageAlt={c.growingMedia.imageAlt}
        paras={c.growingMedia.paras}
        head={<h2 className={HEADING}>{c.growingMedia.title}</h2>}
      >
        <NoteBox>{c.growingMedia.note}</NoteBox>
      </StoryBlock>

      <section id="collections" className="mt-12 lg:mt-16">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1fr)] lg:gap-0">
          <div className="lg:border-r lg:border-brand-200 lg:pr-10">
            <h2 className={HEADING}>{c.collections.title}</h2>
            <Rule className="mt-4" />
            <Key className="mt-5 hidden lg:block">{c.collections.highlight}</Key>
            <PinLine className={`mt-4 hidden lg:flex ${KEY}`}>{c.collections.availability}</PinLine>
          </div>
          <div className="lg:pl-10">
            <Text items={c.collections.paras} />
            <Key className="mt-5 lg:hidden">{c.collections.highlight}</Key>
            <PinLine className={`mt-4 lg:hidden ${KEY}`}>{c.collections.availability}</PinLine>
          </div>
        </div>
        <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:mt-10 lg:gap-8">
          {c.collections.cards.map((card, i) => (
            <li
              key={i}
              id={ANCHORS[i]}
              className="flex scroll-mt-5 flex-col rounded-2xl bg-white p-3.5 shadow-float target:ring-4 target:ring-brand-400/70 sm:p-4 lg:rounded-3xl"
            >
              <Photo image={card.image} alt={card.imageAlt} className="rounded-xl lg:rounded-2xl" />
              <div className="flex flex-1 flex-col px-1.5 pb-2 pt-5 sm:px-3">
                <h3 className={SUBHEAD}>{card.title}</h3>
                <p className={`mb-5 mt-2 flex-1 ${COPY}`}>{card.text}</p>
                <Pill whatsapp href={linkFor(card.buttonHref, links)} className="sm:w-full">
                  {card.buttonLabel}
                </Pill>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <Box tone="cream" className="mt-10 lg:mt-14 lg:grid lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1fr)]">
        <div className="lg:border-r lg:border-glyph-amber/30 lg:pr-10">
          <h2 className={HEADING}>{c.delivery.title}</h2>
          <Pill whatsapp href={linkFor(c.delivery.buttonHref, links)} className="mt-6 hidden lg:inline-flex">
            {c.delivery.buttonLabel}
          </Pill>
        </div>
        <div className="mt-4 lg:mt-0 lg:pl-10">
          <Text items={c.delivery.paras} />
          <Pill whatsapp href={linkFor(c.delivery.buttonHref, links)} className="mt-6 lg:hidden">
            {c.delivery.buttonLabel}
          </Pill>
        </div>
      </Box>
    </PillarPage>
  );
}
