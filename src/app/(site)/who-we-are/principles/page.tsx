import type { Metadata } from "next";
import { LeafFlourish } from "@/components/icons";
import { PrinciplesExplorer } from "@/components/principles/principles-explorer";
import { StoryNext, StoryNote, StoryPage, StoryTitle, storyBody, storyHighlight } from "@/components/who/story";
import { getPageContent } from "@/lib/content/store";
import { WHO_PRINCIPLES } from "@/lib/content/defaults/who-principles";
import { Paras } from "@/lib/content/rich";

// Served ready-made; an admin save rebuilds it at once (see the admin API
// routes), and this refresh is only a safety net.
export const revalidate = 600;

export const metadata: Metadata = {
  title: "Our Approach",
  description:
    "The sustainable urban greening principles that guide how EcoMulch approaches greener, healthier and more resilient urban spaces.",
};

export default async function PrinciplesPage() {
  const { opening, principleList, evolve, next } = await getPageContent("who-we-are--principles", WHO_PRINCIPLES);

  return (
    <StoryPage
      crumbs={[
        { label: "Home", href: "/" },
        { label: "Who We Are", href: "/who-we-are" },
        { label: "Our Approach" },
      ]}
    >
      <section className="max-w-[66rem]">
        <StoryTitle>{opening.title}</StoryTitle>
        <div className={`mt-4 ${storyBody}`}>
          <Paras items={opening.paras} />
          {opening.highlight && <p className={storyHighlight}>{opening.highlight}</p>}
        </div>
      </section>

      <section className="mt-10 lg:mt-12">
        <div className="text-center">
          <div className="flex items-center justify-center gap-3 sm:gap-6">
            <LeafFlourish className="h-4 w-10 shrink-0 text-brand-600 sm:w-12" />
            <h2 className="text-[1.5rem] font-800 leading-[1.15] text-ink sm:text-[1.75rem] lg:text-[2rem]">
              {principleList.title}
            </h2>
            <LeafFlourish flip className="h-4 w-10 shrink-0 text-brand-600 sm:w-12" />
          </div>
          {principleList.lede && (
            <p
              className={`mt-2 text-[1rem] leading-[1.4] text-ink-light lg:text-[1.08rem] ${
                principleList.ledePhone ? "hidden md:block" : ""
              }`}
            >
              {principleList.lede}
            </p>
          )}
          {principleList.ledePhone && (
            <p className="mt-2 text-[1rem] leading-[1.4] text-ink-light md:hidden">{principleList.ledePhone}</p>
          )}
        </div>
        <div className="mt-5">
          <PrinciplesExplorer items={principleList.principles} />
        </div>
      </section>

      {evolve.text && <StoryNote>{evolve.text}</StoryNote>}

      <StoryNext question={next.question} label={next.buttonLabel} href={next.buttonHref} />
    </StoryPage>
  );
}
