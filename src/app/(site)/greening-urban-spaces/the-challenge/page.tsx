import type { Metadata } from "next";
import { Box, COPY, HEADING, Key, NoteBox, NumberDisc, PageTitle, PillarPage, Pill, StoryBlock, SUBHEAD, Text } from "@/components/pillar/parts";
import { GUS_CHALLENGE } from "@/lib/content/defaults/pillar-gus";
import { getPageContent } from "@/lib/content/store";
import { pageMetadata } from "@/lib/content/seo";

// Served ready-made; an admin save rebuilds it at once (see the admin API
// routes), and this refresh is only a safety net.
export const revalidate = 600;

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("greening-urban-spaces--the-challenge");
}

export default async function UrbanGreeningChallengePage() {
  const c = await getPageContent("greening-urban-spaces--the-challenge", GUS_CHALLENGE);
  return (
    <PillarPage
      trail={[
        { label: "Home", href: "/" },
        { label: "Greening Urban Spaces", href: "/greening-urban-spaces" },
        { label: "The Challenge" },
      ]}
    >
      <StoryBlock
        first
        image={c.makeRoom.image}
        imageAlt={c.makeRoom.imageAlt}
        paras={c.makeRoom.paras}
        head={
          <>
            <PageTitle>{c.makeRoom.title}</PageTitle>
            <h2 className={`mt-4 ${HEADING} !text-brand-600`}>{c.makeRoom.question}</h2>
          </>
        }
      >
        <Key>{c.makeRoom.highlight}</Key>
      </StoryBlock>

      <section className="mt-12 lg:mt-16">
        <h2 className={HEADING}>{c.whatMakes.title}</h2>
        <Text items={c.whatMakes.paras} className="mt-3 max-w-[66rem]" />
        {c.whatMakes.situations.map((s, i) => (
          <StoryBlock
            key={i}
            className="mt-9 lg:mt-14"
            flip={i % 2 === 0}
            image={s.image}
            imageAlt={s.imageAlt}
            paras={s.paras}
            head={
              <h3 className={`flex items-center gap-4 ${SUBHEAD} !text-brand-600 lg:!text-[1.75rem]`}>
                <NumberDisc n={i + 1} />
                {s.title}
              </h3>
            }
          />
        ))}
      </section>

      <NoteBox center className="mt-10 lg:mt-14">
        {c.takeaway.text}
      </NoteBox>

      <Box tone="cream" className="mt-10 lg:mt-14">
        <h2 className={HEADING}>{c.responding.title}</h2>
        <Text items={c.responding.paras} className="mt-3 max-w-[66rem]" />
        <ul className="mt-6 grid gap-5 lg:grid-cols-2 lg:gap-6">
          {c.responding.areas.map((a, i) => (
            <li key={i} className="flex flex-col rounded-2xl bg-white p-5 shadow-float sm:p-6 lg:rounded-3xl lg:p-8">
              <h3 className={`flex items-center gap-4 ${SUBHEAD}`}>
                <NumberDisc n={i + 1} />
                {a.title}
              </h3>
              <p className={`mb-5 mt-3 flex-1 ${COPY}`}>{a.text}</p>
              <Pill href={a.buttonHref} className="sm:w-full">
                {a.buttonLabel}
              </Pill>
            </li>
          ))}
        </ul>
      </Box>
    </PillarPage>
  );
}
