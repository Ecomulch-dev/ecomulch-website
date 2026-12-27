import type { Metadata } from "next";
import { Closing, HEADING, Key, NoteBox, PageTitle, PillarPage, Pill, StoryBlock } from "@/components/pillar/parts";
import { RGW_CHALLENGE } from "@/lib/content/defaults/pillar-rgw";
import { getPageContent } from "@/lib/content/store";
import { pageMetadata } from "@/lib/content/seo";

// Served ready-made; an admin save rebuilds it at once (see the admin API
// routes), and this refresh is only a safety net.
export const revalidate = 600;

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("recycling-green-waste--the-challenge");
}

export default async function GreenWasteChallengePage() {
  const c = await getPageContent("recycling-green-waste--the-challenge", RGW_CHALLENGE);
  return (
    <PillarPage
      trail={[
        { label: "Home", href: "/" },
        { label: "Recycling Green Waste", href: "/recycling-green-waste" },
        { label: "The Challenge" },
      ]}
    >
      <StoryBlock
        first
        image={c.whatIs.image}
        imageAlt={c.whatIs.imageAlt}
        paras={c.whatIs.paras}
        head={
          <>
            <PageTitle>{c.whatIs.title}</PageTitle>
            <h2 className={`mt-4 ${HEADING} !text-brand-600`}>{c.whatIs.question}</h2>
          </>
        }
      >
        <Key>{c.whatIs.highlight}</Key>
      </StoryBlock>
      <StoryBlock
        flip
        image={c.growingChallenge.image}
        imageAlt={c.growingChallenge.imageAlt}
        paras={c.growingChallenge.paras}
        head={<h2 className={HEADING}>{c.growingChallenge.title}</h2>}
      >
        <Key>{c.growingChallenge.highlight}</Key>
      </StoryBlock>
      <StoryBlock
        image={c.rethink.image}
        imageAlt={c.rethink.imageAlt}
        paras={c.rethink.paras}
        head={<h2 className={HEADING}>{c.rethink.title}</h2>}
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
