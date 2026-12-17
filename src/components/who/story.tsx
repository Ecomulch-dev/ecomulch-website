import Image from "@/components/smart-image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LeafSpray } from "@/components/home/sections";
import { CrumbBar, type Crumb } from "@/components/who/sub-parts";
import { parseImageValue, objectPosition } from "@/lib/image-value";

// next/image `sizes` must be a media query in px.
const PHOTO_SIZES = "(max-width: 1024px) 100vw, 50vw"; // ds-allow-hardcode

/**
 * Shared layout for the Who We Are story pages (How We Started, Our Why,
 * Our Approach): a light-green page with leaf watermarks, no photo hero.
 */
export function StoryPage({ crumbs, children }: { crumbs: Crumb[]; children: React.ReactNode }) {
  return (
    <div className="relative isolate overflow-hidden bg-sage">
      <CrumbBar wide items={crumbs} />
      <LeafSpray className="-right-10 top-2 -z-10 h-40 w-auto text-pine/[0.07] lg:h-56" />
      <LeafSpray className="-left-14 bottom-0 -z-10 h-44 w-auto -scale-x-100 text-pine/[0.07] lg:h-64" />
      <LeafSpray className="-right-14 bottom-0 -z-10 h-44 w-auto text-pine/[0.07] lg:h-64" />
      <div className="container-site pb-16 pt-8 lg:pb-24 lg:pt-12">{children}</div>
    </div>
  );
}

/** Page title with the short green rule above it. */
export function StoryTitle({ children }: { children: React.ReactNode }) {
  return (
    <>
      <span aria-hidden="true" className="block h-1 w-16 rounded-full bg-brand-600 lg:h-1.5 lg:w-20" />
      <h1 className="mt-4 text-[2.4rem] font-800 leading-[1.05] tracking-[-0.02em] text-ink sm:text-[2.8rem] lg:text-[3.3rem]">
        {children}
      </h1>
    </>
  );
}

export const storyHeading =
  "text-[1.65rem] font-800 leading-[1.15] tracking-[-0.015em] text-ink sm:text-[1.9rem] lg:text-[2.25rem]";
export const storyBody = "space-y-3 text-[1.02rem] leading-[1.5] text-ink-light sm:text-[1.08rem] lg:text-[1.2rem]";
export const storyHighlight =
  "text-[1.08rem] font-800 leading-[1.35] text-brand-600 sm:text-[1.15rem] lg:text-[1.28rem]";

/**
 * One text + photo row. Phones: text, then the photo below it.
 * Desktop: two columns; `flip` puts the photo on the left.
 */
export function StoryRow({
  image,
  imageAlt,
  flip = false,
  first = false,
  children,
}: {
  image: string;
  imageAlt: string;
  flip?: boolean;
  first?: boolean;
  children: React.ReactNode;
}) {
  const { src, focus } = parseImageValue(image);
  return (
    <section
      className={`grid items-center gap-6 lg:grid-cols-2 lg:gap-12 xl:gap-16 ${first ? "" : "mt-10 lg:mt-12"}`}
    >
      <div className={flip ? "lg:order-2" : ""}>{children}</div>
      {src && (
        <div
          className={`relative aspect-[12/5] overflow-hidden rounded-2xl shadow-[0_14px_30px_-18px_rgba(12,36,27,0.35)] lg:aspect-[16/7] lg:rounded-3xl ${
            flip ? "lg:order-1" : ""
          } ${first ? "lg:self-start" : ""}`}
        >
          <Image
            src={src}
            alt={imageAlt}
            fill
            sizes={PHOTO_SIZES}
            className="object-cover"
            style={{ objectPosition: objectPosition(focus) }}
          />
        </div>
      )}
    </section>
  );
}

/** Pale green box holding one key sentence. */
export function StoryNote({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-10 rounded-2xl bg-brand-100/70 px-5 py-5 text-center text-[1.08rem] font-800 leading-[1.4] text-brand-700 sm:px-8 lg:mt-14 lg:py-6 lg:text-[1.3rem]">
      {children}
    </p>
  );
}

/** Closing question and the button to the next story page. */
export function StoryNext({ question, label, href }: { question: string; label: string; href: string }) {
  return (
    <div className="mt-10 text-center lg:mt-14">
      {question && (
        <h2 className="mx-auto max-w-[72rem] text-[1.35rem] font-800 leading-[1.25] text-ink sm:text-[1.6rem] lg:text-[2.05rem]">
          {question}
        </h2>
      )}
      {label && href && (
        <Link
          href={href}
          className="group mt-5 inline-flex w-full items-center justify-center gap-3 rounded-full bg-pine px-9 py-4 text-[1.1rem] font-800 text-white shadow-md transition-colors hover:bg-pine-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 sm:w-auto lg:mt-6 lg:px-24 lg:py-[1.1rem] lg:text-[1.3rem]"
        >
          {label}
          <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1 lg:h-6 lg:w-6" strokeWidth={2.2} />
        </Link>
      )}
    </div>
  );
}
