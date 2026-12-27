import type { Metadata } from "next";
import { Play } from "lucide-react";
import { Box, COPY, HEADING, Key, PageTitle, Photo, PillarPage, PinLine, Pill, Steps, Text, TextLink } from "@/components/pillar/parts";
import { PhotoGallery } from "@/components/pillar/photo-gallery";
import { SmartLink } from "@/components/section/explore";
import { FLOWER_BEDS } from "@/lib/content/defaults/pillar-gus";
import { linkFor } from "@/lib/content/page-helpers";
import { getPageContent, linkSettings } from "@/lib/content/store";
import { pageMetadata } from "@/lib/content/seo";

// Served ready-made; an admin save rebuilds it at once (see the admin API
// routes), and this refresh is only a safety net.
export const revalidate = 600;

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("greening-urban-spaces--what-we-offer--flower-beds");
}

export default async function FlowerBedsPage() {
  const [c, links] = await Promise.all([
    getPageContent("greening-urban-spaces--what-we-offer--flower-beds", FLOWER_BEDS),
    linkSettings(),
  ]);
  const video = linkFor(c.inPractice.buttonHref, links);
  return (
    <PillarPage
      phone="parent"
      trail={[
        { label: "Home", href: "/" },
        { label: "Greening Urban Spaces", href: "/greening-urban-spaces" },
        { label: "Flower Bed Transformations" },
      ]}
    >
      <header className="grid gap-7 lg:grid-cols-2 lg:gap-12 xl:gap-16">
        <div>
          <PageTitle>{c.overview.title}</PageTitle>
          <p className={`mt-3 ${HEADING} !text-brand-600`}>{c.overview.question}</p>
          <Text items={c.overview.paras} className="mt-4" />
          <Key className="mt-5 hidden lg:block">{c.overview.highlight}</Key>
        </div>
        <div className="lg:pt-2">
          <PhotoGallery photos={c.gallery.photos} />
          <Key className="mt-6 lg:hidden">{c.overview.highlight}</Key>
        </div>
      </header>

      <Box className="mt-10 lg:mt-14">
        <div className="lg:text-center">
          <h2 className={HEADING}>{c.sixSteps.title}</h2>
          <p className={`mt-2 ${COPY}`}>{c.sixSteps.text}</p>
        </div>
        <div className="mt-6 lg:mt-9">
          <Steps items={c.sixSteps.steps} columns={3} />
        </div>
      </Box>

      <div className="mt-10 grid gap-8 lg:mt-12 lg:grid-cols-2 lg:gap-10">
        <section>
          <h2 className={HEADING}>{c.inPractice.title}</h2>
          <SmartLink
            href={video}
            ariaLabel={`${c.inPractice.title}: watch on YouTube`}
            className="group mt-5 block rounded-2xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-400 lg:rounded-3xl"
          >
            <Photo image={c.inPractice.image} alt={c.inPractice.imageAlt} ratio="aspect-video">
              <span aria-hidden="true" className="absolute inset-0 grid place-items-center">
                <span className="grid h-14 w-20 place-items-center rounded-2xl bg-glyph-red text-white shadow-float transition-transform group-hover:scale-105">
                  <Play className="h-7 w-7 fill-current" strokeWidth={2} />
                </span>
              </span>
            </Photo>
          </SmartLink>
          <p className={`mb-5 mt-4 ${COPY}`}>{c.inPractice.text}</p>
          <Pill outline href={video} className="sm:w-full">
            {c.inPractice.buttonLabel}
          </Pill>
        </section>
        <Box tone="cream" className="self-start">
          <h2 className={HEADING}>{c.enquire.title}</h2>
          <Text items={c.enquire.paras} className="mt-4" />
          <Pill whatsapp href={linkFor(c.enquire.buttonHref, links)} className="mt-6 sm:w-full">
            {c.enquire.buttonLabel}
          </Pill>
          <PinLine className={`mt-4 ${COPY}`}>{c.enquire.availability}</PinLine>
        </Box>
      </div>

      <div className="mt-10 text-center lg:mt-12">
        <TextLink href={c.onward.linkHref} className="lg:!text-[1.3rem]">
          {c.onward.linkLabel}
        </TextLink>
      </div>
    </PillarPage>
  );
}
