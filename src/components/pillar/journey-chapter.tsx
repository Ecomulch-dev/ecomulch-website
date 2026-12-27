import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Closing, HEADING, Key, NoteBox, PageTitle, PillarPage, Pill, Rule, StoryBlock, SUBHEAD, Text, TITLE } from "./parts";
import type { JourneyChapter } from "@/lib/content/defaults/pillar-rgw";

/** One chapter of Our Recycling Journey. */
export function JourneyChapterPage({ content: c }: { content: JourneyChapter }) {
  const intro = Boolean(c.overview.title);
  const Chapter = intro ? "h2" : "h1";
  const Story = intro ? "h3" : "h2";
  return (
    <PillarPage
      trail={[
        { label: "Home", href: "/" },
        { label: "Recycling Green Waste", href: "/recycling-green-waste" },
        { label: "Our Journey" },
      ]}
    >
      {intro && (
        <header className="mb-8 border-b border-brand-200 pb-7 lg:mb-10 lg:pb-9">
          <PageTitle>{c.overview.title}</PageTitle>
          <Text items={c.overview.paras} className="mt-4 max-w-[62rem]" />
          <Key>{c.overview.highlight}</Key>
        </header>
      )}
      {c.stories.map((s, i) => (
        <StoryBlock
          key={i}
          first={i === 0}
          flip={i % 2 === 1}
          image={s.image}
          imageAlt={s.imageAlt}
          paras={s.paras}
          // The opening story is told around its photo on phones.
          photoAfter={i === 0 ? Math.min(intro ? 1 : 2, s.paras.length) : undefined}
          head={
            <>
              {i === 0 && (
                <div className="mb-5">
                  {!intro && <Rule className="mb-4" />}
                  <p className="text-[0.95rem] font-800 uppercase tracking-[0.03em] text-brand-600 lg:text-[1.05rem]">{c.chapter.kicker}</p>
                  <Chapter className={`mt-1 ${intro ? HEADING : TITLE}`}>{c.chapter.title}</Chapter>
                  <p className="mt-2 text-[1.12rem] font-800 leading-[1.3] text-brand-600 lg:text-[1.3rem]">{c.chapter.tagline}</p>
                </div>
              )}
              <Story className={i === 0 ? SUBHEAD : HEADING}>{s.title}</Story>
            </>
          }
        >
          <NoteBox italic>{s.quote}</NoteBox>
          <Key>{s.highlight}</Key>
        </StoryBlock>
      ))}
      <Closing title={c.ending.title} paras={c.ending.paras}>
        {c.ending.note && (
          <NoteBox italic center className="mb-2">
            {c.ending.note}
          </NoteBox>
        )}
        {c.ending.question && (
          <p className="mb-2 text-balance text-[1.12rem] font-800 leading-[1.35] text-ink lg:text-[1.35rem]">{c.ending.question}</p>
        )}
        <Pill href={c.ending.buttonHref}>{c.ending.buttonLabel}</Pill>
        {c.ending.backLabel && c.ending.backHref && (
          <Link
            href={c.ending.backHref}
            className="inline-flex min-h-11 items-center gap-2 text-[1rem] font-800 text-brand-700 hover:text-brand-500 hover:underline"
          >
            <ArrowLeft aria-hidden="true" className="h-5 w-5" strokeWidth={2.2} />
            {c.ending.backLabel}
          </Link>
        )}
      </Closing>
    </PillarPage>
  );
}
