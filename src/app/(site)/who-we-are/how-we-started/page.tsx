import type { Metadata } from "next";
import Link from "next/link";
import { StoryNext, StoryPage, StoryRow, StoryTitle, storyBody, storyHeading, storyHighlight } from "@/components/who/story";
import { getPageContent } from "@/lib/content/store";
import { WHO_HOW } from "@/lib/content/defaults/who-how";
import { Paras } from "@/lib/content/rich";

// Served ready-made; an admin save rebuilds it at once (see the admin API
// routes), and this refresh is only a safety net.
export const revalidate = 600;

export const metadata: Metadata = {
  title: "How We Started",
  description:
    "EcoMulch began in 2024 with a question about making Africa's urbanisation more sustainable, and an early experiment turning sugarcane peels into mulch.",
};

export default async function HowWeStartedPage() {
  const { intro, sugarcane, greening, next } = await getPageContent("who-we-are--how-we-started", WHO_HOW);
  return (
    <StoryPage
      crumbs={[
        { label: "Home", href: "/" },
        { label: "Who We Are", href: "/who-we-are" },
        { label: "How We Started" },
      ]}
    >
      <StoryRow first image={intro.image} imageAlt={intro.imageAlt}>
        <StoryTitle>{intro.title}</StoryTitle>
        <div className={`mt-4 ${storyBody}`}>
          {intro.lead && <p>{intro.lead}</p>}
          {intro.question && (
            <p className="!mt-4 text-[1.35rem] font-800 leading-[1.2] text-brand-600 sm:text-[1.6rem] lg:text-[1.95rem]">
              {intro.question}
            </p>
          )}
          <Paras items={intro.paras} />
        </div>
      </StoryRow>

      <StoryRow flip image={sugarcane.image} imageAlt={sugarcane.imageAlt}>
        <h2 className={storyHeading}>{sugarcane.title}</h2>
        <div className={`mt-4 ${storyBody}`}>
          <Paras items={sugarcane.paras} />
        </div>
        {sugarcane.linkLabel && sugarcane.linkHref && (
          <Link
            href={sugarcane.linkHref}
            className={`mt-4 inline-block underline decoration-2 underline-offset-4 transition-colors hover:text-brand-700 ${storyHighlight}`}
          >
            {sugarcane.linkLabel} <span aria-hidden="true">→</span>
          </Link>
        )}
      </StoryRow>

      <StoryRow image={greening.image} imageAlt={greening.imageAlt}>
        <h2 className={storyHeading}>{greening.title}</h2>
        <div className={`mt-4 ${storyBody}`}>
          <Paras items={greening.paras} />
        </div>
      </StoryRow>

      <StoryNext question={next.question} label={next.buttonLabel} href={next.buttonHref} />
    </StoryPage>
  );
}
