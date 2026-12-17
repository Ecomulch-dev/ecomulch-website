import type { Metadata } from "next";
import {
  StoryNext,
  StoryNote,
  StoryPage,
  StoryRow,
  StoryTitle,
  storyBody,
  storyHeading,
  storyHighlight,
} from "@/components/who/story";
import { getPageContent } from "@/lib/content/store";
import { WHO_WHY } from "@/lib/content/defaults/who-why";
import { Paras } from "@/lib/content/rich";

// Served ready-made; an admin save rebuilds it at once (see the admin API
// routes), and this refresh is only a safety net.
export const revalidate = 600;

export const metadata: Metadata = {
  title: "Our Why",
  description:
    "Why sustainable urban greening matters: preserving and adding greenery as our towns and cities grow, and putting urban green waste to good use.",
};

export default async function OurWhyPage() {
  const { top, room, materials, definition, next } = await getPageContent("who-we-are--our-why", WHO_WHY);

  return (
    <StoryPage
      crumbs={[
        { label: "Home", href: "/" },
        { label: "Who We Are", href: "/who-we-are" },
        { label: "Our Why" },
      ]}
    >
      <StoryRow first image={top.image} imageAlt={top.imageAlt}>
        <StoryTitle>{top.pageTitle}</StoryTitle>
        <h2 className={`mt-4 ${storyHeading}`}>{top.title}</h2>
        <div className={`mt-3 ${storyBody}`}>
          <Paras items={top.paras} />
        </div>
      </StoryRow>

      <StoryRow flip image={room.image} imageAlt={room.imageAlt}>
        <h2 className={storyHeading}>{room.title}</h2>
        <div className={`mt-4 ${storyBody}`}>
          <Paras items={room.paras} />
          {room.highlight && <p className={storyHighlight}>{room.highlight}</p>}
          {room.after && <p>{room.after}</p>}
        </div>
      </StoryRow>

      <StoryRow image={materials.image} imageAlt={materials.imageAlt}>
        <h2 className={storyHeading}>{materials.title}</h2>
        <div className={`mt-4 ${storyBody}`}>
          <Paras items={materials.paras} />
        </div>
      </StoryRow>

      {definition.text && <StoryNote>{definition.text}</StoryNote>}

      <StoryNext question={next.question} label={next.buttonLabel} href={next.buttonHref} />
    </StoryPage>
  );
}
