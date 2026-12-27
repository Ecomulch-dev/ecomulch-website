import type { Metadata } from "next";
import { Closing, HEADING, Key, NoteBox, PageTitle, PillarPage, Pill, StoryBlock } from "@/components/pillar/parts";
import { OSC_CHALLENGE } from "@/lib/content/defaults/pillar-osc";
import { getPageContent } from "@/lib/content/store";
import { pageMetadata } from "@/lib/content/seo";

// Served ready-made; an admin save rebuilds it at once (see the admin API
// routes), and this refresh is only a safety net.
export const revalidate = 600;

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("organic-soil-cover--the-challenge");
}

export default async function OrganicSoilCoverChallengePage() {
  const c = await getPageContent("organic-soil-cover--the-challenge", OSC_CHALLENGE);
  return (
    <PillarPage
      trail={[
        { label: "Home", href: "/" },
        { label: "Organic Soil Cover", href: "/organic-soil-cover" },
        { label: "The Challenge" },
      ]}
    >
      <StoryBlock
        first
        image={c.whyCommon.image}
        imageAlt={c.whyCommon.imageAlt}
        paras={c.whyCommon.paras}
        head={
          <>
            <PageTitle>{c.whyCommon.title}</PageTitle>
            <h2 className={`mt-4 ${HEADING} !text-brand-600`}>{c.whyCommon.question}</h2>
          </>
        }
      >
        <Key>{c.whyCommon.highlight}</Key>
      </StoryBlock>
      <StoryBlock
        flip
        image={c.whyMatters.image}
        imageAlt={c.whyMatters.imageAlt}
        paras={c.whyMatters.paras}
        head={<h2 className={HEADING}>{c.whyMatters.title}</h2>}
      >
        <Key>{c.whyMatters.highlight}</Key>
      </StoryBlock>
      <StoryBlock
        image={c.rethinkCover.image}
        imageAlt={c.rethinkCover.imageAlt}
        paras={c.rethinkCover.paras}
        head={<h2 className={HEADING}>{c.rethinkCover.title}</h2>}
      />
      <NoteBox center className="mt-10 lg:mt-14">
        {c.takeaway.text}
      </NoteBox>
      <Closing title={c.onward.question}>
        <Pill href={c.onward.buttonHref}>{c.onward.buttonLabel}</Pill>
      </Closing>
    </PillarPage>
  );
}
