/**
 * Shared parts for the December 2026 pillar pages (Recycling Green Waste,
 * Organic Soil Cover, Greening Urban Spaces): landing heroes, the "Explore
 * and Learn" cards, breadcrumb strip, text-and-photo rows, captioned photo
 * pairs, numbered steps, price tables and buttons.
 *
 * Photo shapes follow the client's standard: 4:3 for content photos and
 * cards, a portrait (3:4) photo for phone heroes and a wide one for desktop.
 * Mobile first: everything stacks to one column on phones.
 */
import { getImageProps } from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ChevronRight, MapPin } from "lucide-react";
import Image from "@/components/smart-image";
import { LeafSpray } from "@/components/home/sections";
import { SmartLink } from "@/components/section/explore";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import type { IconComponent } from "@/components/icons";
import { rich } from "@/lib/content/rich";
import { objectPosition, parseImageValue } from "@/lib/image-value";

/* ─────────────────────────── text styles ─────────────────────────── */

export const TITLE =
  "text-[2.1rem] font-800 leading-[1.08] tracking-[-0.02em] text-ink sm:text-[2.6rem] lg:text-[3rem]";
export const HEADING =
  "text-[1.6rem] font-800 leading-[1.14] tracking-[-0.015em] text-ink sm:text-[1.85rem] lg:text-[2.15rem]";
export const SUBHEAD = "text-[1.25rem] font-800 leading-[1.2] tracking-[-0.01em] text-ink sm:text-[1.4rem] lg:text-[1.55rem]";
export const COPY = "text-[1.02rem] leading-[1.55] text-ink-light sm:text-[1.06rem] lg:text-[1.13rem]";
export const KEY = "text-[1.08rem] font-800 leading-[1.35] text-brand-600 sm:text-[1.14rem] lg:text-[1.22rem]";
export const ROUND = "rounded-2xl lg:rounded-3xl";
const HALF = "(max-width: 1023px) 100vw, 50vw"; // ds-allow-hardcode: srcset hint

/** Panel grounds. */
export const GROUND = {
  mint: "bg-gradient-to-br from-wash-mint-from to-wash-mint-mid",
  cream: "bg-gradient-to-br from-wash-cream-from to-wash-cream",
  white: "bg-white shadow-float",
} as const;

export function Rule({ className = "" }: { className?: string }) {
  return <span aria-hidden="true" className={`block h-1 w-16 rounded-full bg-brand-600 lg:h-[5px] lg:w-20 ${className}`} />;
}

/** Paragraphs with **bold** and [links](/path); blank ones are skipped. */
export function Text({ items, className = "", bold }: { items: string[]; className?: string; bold?: string }) {
  const shown = items.filter(Boolean);
  if (!shown.length) return null;
  return (
    <div className={`space-y-3 ${COPY} ${className}`}>
      {shown.map((p, i) => (
        <p key={i}>{rich(p, bold ?? "font-800 text-ink")}</p>
      ))}
    </div>
  );
}

/** One green key sentence. */
export function Key({ children, className = "mt-4" }: { children?: React.ReactNode; className?: string }) {
  if (!children) return null;
  return <p className={`${KEY} ${className}`}>{children}</p>;
}

/** Key sentence in a pale green box. */
export function NoteBox({
  children,
  italic = false,
  center = false,
  className = "mt-5",
}: {
  children?: React.ReactNode;
  italic?: boolean;
  center?: boolean;
  className?: string;
}) {
  if (!children) return null;
  return (
    <p
      className={`text-balance rounded-2xl bg-gradient-to-br from-disc-lime to-wash-mint-deep px-5 py-4 text-[1.08rem] font-800 leading-[1.4] text-brand-700 sm:px-6 lg:text-[1.2rem] ${
        italic ? "italic" : ""
      } ${center ? "text-center lg:py-6 lg:text-[1.35rem]" : ""} ${className}`}
    >
      {children}
    </p>
  );
}

/* ─────────────────────────── buttons ─────────────────────────── */

export function Pill({
  href,
  children,
  whatsapp = false,
  icon: Icon,
  outline = false,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  whatsapp?: boolean;
  icon?: IconComponent;
  outline?: boolean;
  className?: string;
}) {
  if (!href || !children) return null;
  return (
    <SmartLink
      href={href}
      className={`group inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-full px-6 py-3 text-center text-[1.04rem] font-800 leading-[1.2] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 sm:w-auto sm:px-8 lg:text-[1.1rem] ${
        outline
          ? "border-2 border-brand-600 bg-white text-brand-700 hover:bg-wash-mint"
          : "bg-brand-600 text-white shadow-go hover:bg-brand-700"
      } ${className}`}
    >
      {whatsapp && <WhatsAppIcon className="h-6 w-6 shrink-0" />}
      {Icon && <Icon className="h-6 w-6 shrink-0" strokeWidth={2} />}
      <span className="text-balance">{children}</span>
      <ArrowRight aria-hidden="true" className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" strokeWidth={2.4} />
    </SmartLink>
  );
}

/** Plain green text link with an arrow. */
export function TextLink({ href, children, className = "" }: { href: string; children: React.ReactNode; className?: string }) {
  if (!href || !children) return null;
  return (
    <SmartLink
      href={href}
      className={`group inline-flex min-h-11 items-center gap-2.5 text-[1.06rem] font-800 text-brand-700 transition-colors hover:text-brand-500 lg:text-[1.15rem] ${className}`}
    >
      {children}
      <ArrowRight aria-hidden="true" className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" strokeWidth={2.4} />
    </SmartLink>
  );
}

/** Location pin and a short availability line. */
export function PinLine({ children, className = "" }: { children?: React.ReactNode; className?: string }) {
  if (!children) return null;
  return (
    <p className={`flex items-start gap-2.5 ${className}`}>
      <MapPin aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" strokeWidth={2.4} />
      <span>{children}</span>
    </p>
  );
}

/* ─────────────────────────── page frame ─────────────────────────── */

export type TrailItem = { label: string; href?: string };

/**
 * Breadcrumb strip. `phone` sets what a small screen shows: the whole trail,
 * "← Parent > Page", or only a link back to the parent.
 */
export function Trail({ items, phone = "full" }: { items: TrailItem[]; phone?: "full" | "back" | "parent" }) {
  const parentIndex = items.length - 2;
  return (
    <nav aria-label="Breadcrumb" className="border-b border-brand-100/70 bg-wash-mint-deep/70">
      <ol className="container-site flex flex-wrap items-center gap-x-1.5 text-[0.88rem] font-700 text-brand-700 sm:gap-x-2.5 sm:text-[0.98rem]">
        {items.map((c, i) => {
          const isPage = i === items.length - 1;
          const hideOnPhone =
            phone === "full" ? false : phone === "back" ? i < parentIndex : i !== parentIndex;
          const showArrow = phone !== "full" && i === parentIndex;
          return (
            <li key={i} className={`min-w-0 items-center gap-1.5 sm:flex sm:gap-2.5 ${hideOnPhone ? "hidden" : "flex"}`}>
              {i > 0 && (
                <ChevronRight
                  aria-hidden="true"
                  className={`h-4 w-4 shrink-0 text-ink ${showArrow ? "hidden sm:block" : ""}`}
                  strokeWidth={2.4}
                />
              )}
              {c.href && !isPage ? (
                <Link href={c.href} className="inline-flex min-h-11 items-center gap-2 transition-colors hover:text-brand-500 hover:underline">
                  {showArrow && <ArrowLeft aria-hidden="true" className="h-5 w-5 sm:hidden" strokeWidth={2.2} />}
                  {c.label}
                </Link>
              ) : (
                <span aria-current="page" className="inline-flex min-h-11 items-center font-800">
                  {c.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export function PillarPage({
  trail,
  phone,
  narrow = false,
  children,
}: {
  trail: TrailItem[];
  phone?: "full" | "back" | "parent";
  /** One reading column, used by the ordering guides. */
  narrow?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="relative isolate overflow-hidden bg-gradient-to-b from-wash-mint-to to-white">
      <Trail items={trail} phone={phone} />
      <LeafSpray className="-right-10 top-16 -z-10 h-32 w-auto text-brand-600/[0.09] lg:h-52" />
      <LeafSpray className="-left-14 bottom-0 -z-10 h-40 w-auto -scale-x-100 text-brand-600/[0.08] lg:h-56" />
      <LeafSpray className="-right-14 bottom-0 -z-10 h-40 w-auto text-brand-600/[0.08] lg:h-56" />
      <div className="container-site pb-16 pt-7 lg:pb-24 lg:pt-10">
        <div className={narrow ? "mx-auto max-w-[58rem]" : ""}>{children}</div>
      </div>
    </div>
  );
}

/** Page title: short green rule above (or below, on the product pages). */
export function PageTitle({ children, ruleBelow = false }: { children: React.ReactNode; ruleBelow?: boolean }) {
  return (
    <>
      {!ruleBelow && <Rule className="mb-4" />}
      <h1 className={TITLE}>{children}</h1>
      {ruleBelow && <Rule className="mt-4" />}
    </>
  );
}

/** Closing question and the button to the next page. */
export function Closing({
  title,
  paras = [],
  emphasis,
  children,
  className = "mt-12 lg:mt-16",
}: {
  title?: string;
  paras?: string[];
  emphasis?: string;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto max-w-[62rem] text-center ${className}`}>
      {title && <h2 className={HEADING}>{title}</h2>}
      <Text items={paras} className="mt-3" />
      {emphasis && <p className={`mt-3 text-[1.1rem] font-800 leading-[1.35] text-ink lg:text-[1.3rem]`}>{emphasis}</p>}
      <div className="mt-6 flex flex-col items-center gap-3">{children}</div>
    </div>
  );
}

/* ─────────────────────────── photos ─────────────────────────── */

/** A photo in the standard 4:3 frame. */
export function Photo({
  image,
  alt,
  sizes = HALF,
  priority = false,
  className = "",
  ratio = "aspect-[4/3]",
  children,
}: {
  image: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  ratio?: string;
  children?: React.ReactNode;
}) {
  if (!parseImageValue(image).src) return null;
  return (
    <div className={`relative overflow-hidden bg-wash-mint-deep shadow-lift ${ratio} ${className || ROUND}`}>
      <Image src={image} alt={alt} fill priority={priority} sizes={sizes} className="object-cover" />
      {children}
    </div>
  );
}

export type Captioned = { image: string; imageAlt: string; caption: string };

/** Photos side by side with a caption under each. */
export function PhotoPair({ items, className = "", priority = false }: { items: Captioned[]; className?: string; priority?: boolean }) {
  const shown = items.filter((p) => parseImageValue(p.image).src);
  if (!shown.length) return null;
  return (
    <ul className={`grid grid-cols-2 gap-x-3 gap-y-5 sm:gap-x-5 ${className}`}>
      {shown.map((p, i) => (
        <li key={i}>
          <figure>
            <Photo
              image={p.image}
              alt={p.imageAlt}
              priority={priority}
              sizes="(max-width: 1023px) 50vw, 28vw" /* ds-allow-hardcode: srcset hint */
              className="rounded-xl lg:rounded-2xl"
            />
            {p.caption && (
              <figcaption className="mt-2 text-center text-[0.92rem] font-800 leading-[1.25] text-brand-800 sm:text-[1rem]">
                {p.caption}
              </figcaption>
            )}
          </figure>
        </li>
      ))}
    </ul>
  );
}

/**
 * Text beside a photo. Desktop: two columns, `flip` puts the photo on the
 * left. Phones: the photo follows the text, or comes after the first
 * `photoAfter` paragraphs when the story reads better that way.
 */
export function StoryBlock({
  image,
  imageAlt,
  flip = false,
  first = false,
  photoAfter,
  head,
  paras,
  children,
  className,
}: {
  image: string;
  imageAlt: string;
  flip?: boolean;
  first?: boolean;
  photoAfter?: number;
  head: React.ReactNode;
  paras: string[];
  /** Key sentence, quote box and so on, after the paragraphs. */
  children?: React.ReactNode;
  className?: string;
}) {
  const cut = photoAfter ?? paras.length;
  const split = photoAfter !== undefined;
  return (
    <section
      className={`grid gap-y-6 lg:grid-cols-2 lg:gap-x-12 xl:gap-x-16 ${split ? "lg:grid-rows-[auto_1fr] lg:gap-y-0" : "lg:items-center"} ${
        className ?? (first ? "" : "mt-12 lg:mt-16")
      }`}
    >
      <div className={flip ? "lg:order-2" : ""}>
        {head}
        <Text items={paras.slice(0, cut)} className="mt-4" />
        {!split && children}
      </div>
      <Photo
        image={image}
        alt={imageAlt}
        priority={first}
        className={`${ROUND} ${split ? "lg:row-span-2" : ""} ${first || split ? "lg:self-start" : ""} ${flip ? "lg:order-1" : ""}`}
      />
      {split && (
        <div className={flip ? "lg:order-3" : ""}>
          <Text items={paras.slice(cut)} className="lg:mt-3" />
          {children}
        </div>
      )}
    </section>
  );
}

/* ─────────────────────────── landing pages ─────────────────────────── */

/**
 * Landing-page banner: the photo with the opening line over a dark-green fade
 * at the bottom. Phones load their own portrait photo.
 */
export function LandingHero({
  title,
  text,
  image,
  mobileImage,
  imageAlt,
}: {
  /** Page name, for screen readers and search engines. */
  title: string;
  text: string;
  image: string;
  mobileImage?: string;
  imageAlt: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-grove">
      <HeroPhoto image={image} mobileImage={mobileImage} imageAlt={imageAlt} />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-grove from-[14%] via-grove/60 via-[34%] to-transparent to-[56%]" />
      <div className="container-site flex min-h-[min(133vw,42rem)] flex-col items-center justify-end pb-8 pt-56 text-center md:min-h-[clamp(25rem,36vw,38rem)] md:pb-[clamp(2rem,3vw,3.25rem)] md:pt-40">
        <h1 className="sr-only">{title}</h1>
        <p className="text-shadow-hero max-w-[24rem] text-balance text-[1.32rem] font-800 leading-[1.28] text-white sm:max-w-[36rem] sm:text-[1.6rem] lg:max-w-[60rem] lg:text-[clamp(1.75rem,2.35vw,2.4rem)]">
          {text}
        </p>
      </div>
    </section>
  );
}

/** Full-bleed photo with a separate phone version and focus points. */
export function HeroPhoto({ image, mobileImage, imageAlt }: { image: string; mobileImage?: string; imageAlt: string }) {
  const desktop = parseImageValue(image);
  const mobile = mobileImage ? parseImageValue(mobileImage) : null;
  const common = { alt: imageAlt, fill: true, priority: true, quality: 82, sizes: "100vw" } as const;
  const { props: d } = getImageProps({ ...common, src: desktop.src });
  const m = mobile?.src ? getImageProps({ ...common, src: mobile.src }).props : null;
  const position = {
    "--pos-d": objectPosition(desktop.focus) ?? "50% 0%",
    "--pos-m": objectPosition(mobile?.focus ?? desktop.focus) ?? "50% 0%",
  } as React.CSSProperties;
  return (
    <picture style={position}>
      {m && <source media="(max-width: 767px)" srcSet={m.srcSet} sizes={m.sizes} />}
      {/* eslint-disable-next-line jsx-a11y/alt-text -- alt comes from getImageProps */}
      <img {...d} className="-z-20 object-cover [object-position:var(--pos-m)] md:[object-position:var(--pos-d)]" />
    </picture>
  );
}

/** Centred green section title with a short rule, on a mint or cream band. */
export function ExploreBand({
  title,
  intro,
  tone = "mint",
  children,
}: {
  title: string;
  intro?: string;
  tone?: "mint" | "cream";
  children: React.ReactNode;
}) {
  const leaf = tone === "cream" ? "text-glyph-amber/[0.12]" : "text-brand-600/[0.12]";
  return (
    <section
      className={`relative isolate overflow-hidden ${tone === "cream" ? "bg-gradient-to-b from-wash-cream-from to-wash-cream" : "bg-gradient-to-b from-wash-mint-deep to-wash-mint"}`}
    >
      <LeafSpray className={`-left-10 -top-2 -z-10 h-28 w-auto -scale-x-100 lg:h-52 ${leaf}`} />
      <LeafSpray className={`-right-10 -top-2 -z-10 h-28 w-auto lg:h-52 ${leaf}`} />
      <div className="container-site max-w-[88rem] py-9 lg:py-14">
        <h2 className="text-center text-[1.75rem] font-800 leading-[1.15] tracking-[-0.015em] text-brand-600 sm:text-[2.1rem] lg:text-[2.6rem]">
          {title}
        </h2>
        <span aria-hidden="true" className="mx-auto mt-3 block h-1 w-16 rounded-full bg-brand-600 lg:w-24" />
        {intro && <p className={`mx-auto mt-4 max-w-[46rem] text-balance text-center ${COPY}`}>{intro}</p>}
        <div className="mt-6 lg:mt-9">{children}</div>
      </div>
    </section>
  );
}

export type ExploreItem = { icon: IconComponent; kicker?: string; title: string; body: string; cta: string; href: string };

const CARD =
  "group flex h-full flex-col rounded-2xl bg-white p-6 shadow-float transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-400/60 motion-reduce:hover:translate-y-0 lg:rounded-3xl lg:p-8";

/** White cards linking to a pillar's sub-pages; the whole card is one link. */
export function ExploreCards({ items, columns = 2 }: { items: ExploreItem[]; columns?: 2 | 3 }) {
  if (items.length === 1) return <WideCard item={items[0]} />;
  return (
    <ul className={`grid gap-4 lg:gap-6 ${columns === 3 ? "lg:grid-cols-3" : "md:grid-cols-2"}`}>
      {items.map((c) => (
        <li key={c.href + c.title}>
          <Link href={c.href} className={CARD}>
            {c.kicker ? (
              <>
                <span className="flex items-center gap-3 text-[0.92rem] font-800 uppercase tracking-[0.02em] text-brand-700 lg:text-[1.05rem]">
                  <c.icon className="h-8 w-8 shrink-0 text-brand-600 lg:h-10 lg:w-10" strokeWidth={1.8} />
                  {c.kicker}
                </span>
                <h3 className={`mt-3 ${SUBHEAD} lg:text-[1.75rem]`}>{c.title}</h3>
              </>
            ) : (
              <span className="flex items-center gap-4">
                <c.icon className="h-11 w-11 shrink-0 text-brand-600 lg:h-14 lg:w-14" strokeWidth={1.7} />
                <span aria-hidden="true" className="h-10 w-0.5 shrink-0 bg-brand-200" />
                <h3 className={`${SUBHEAD} lg:text-[1.7rem]`}>{c.title}</h3>
              </span>
            )}
            <p className={`mt-3 flex-1 ${COPY}`}>{c.body}</p>
            <CardCta>{c.cta}</CardCta>
          </Link>
        </li>
      ))}
    </ul>
  );
}

function CardCta({ children }: { children: React.ReactNode }) {
  return (
    <span className="mt-4 flex items-center gap-2.5 text-[1.06rem] font-800 text-brand-700 lg:text-[1.18rem]">
      {children}
      <ArrowRight aria-hidden="true" className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" strokeWidth={2.4} />
    </span>
  );
}

function WideCard({ item: c }: { item: ExploreItem }) {
  return (
    <Link href={c.href} className={`${CARD} mx-auto max-w-[72rem] lg:grid lg:grid-cols-[minmax(0,0.85fr)_auto_minmax(0,1fr)] lg:items-center lg:gap-10`}>
      <div>
        <span className="flex items-center gap-3 text-[0.92rem] font-800 uppercase tracking-[0.02em] text-brand-700 lg:text-[1.05rem]">
          <c.icon className="h-9 w-9 shrink-0 text-brand-600 lg:h-12 lg:w-12" strokeWidth={1.7} />
          {c.kicker}
        </span>
        <h3 className={`mt-3 ${SUBHEAD} lg:text-[2rem]`}>{c.title}</h3>
      </div>
      <span aria-hidden="true" className="hidden h-full w-px bg-brand-200 lg:block" />
      <div>
        <p className={`mt-3 lg:mt-0 ${COPY}`}>{c.body}</p>
        <CardCta>{c.cta}</CardCta>
      </div>
    </Link>
  );
}

/* ─────────────────────────── panels and steps ─────────────────────────── */

export function Box({
  tone = "mint",
  className = "",
  children,
  id,
}: {
  tone?: keyof typeof GROUND;
  className?: string;
  children: React.ReactNode;
  id?: string;
}) {
  return (
    <section id={id} className={`${ROUND} ${GROUND[tone]} p-5 sm:p-7 lg:p-9 ${className}`}>
      {children}
    </section>
  );
}

/** Solid green disc with a number. */
export function NumberDisc({ n, className = "h-10 w-10 text-[1.15rem] lg:h-12 lg:w-12 lg:text-[1.35rem]" }: { n: number; className?: string }) {
  return (
    <span aria-hidden="true" className={`grid shrink-0 place-items-center rounded-full bg-brand-600 font-800 text-white ${className}`}>
      {n}
    </span>
  );
}

export type Step = { title: string; text: string };

/** Numbered steps: a plain list on phones, dividers between columns above. */
export function Steps({ items, columns }: { items: Step[]; columns: 3 | 5 }) {
  return (
    <ol
      className={`grid gap-y-6 ${
        columns === 5 ? "md:grid-cols-2 md:gap-x-8 xl:grid-cols-5 xl:gap-x-0" : "sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-3 lg:gap-x-0 lg:gap-y-9"
      }`}
    >
      {items.map((s, i) => (
        <li
          key={i}
          className={
            columns === 5
              ? `flex gap-4 xl:block xl:px-5 xl:first:pl-0 xl:last:pr-0 ${i > 0 ? "xl:border-l xl:border-brand-200" : ""}`
              : `flex gap-4 lg:px-7 ${i % 3 > 0 ? "lg:border-l lg:border-brand-200" : "lg:pl-0"}`
          }
        >
          <NumberDisc n={i + 1} />
          <div className={columns === 5 ? "xl:mt-3" : ""}>
            <h3 className="text-[1.15rem] font-800 leading-[1.2] text-ink lg:text-[1.25rem]">{s.title}</h3>
            <p className="mt-1.5 text-[1rem] leading-[1.5] text-ink-light lg:text-[1.05rem]">{rich(s.text)}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Two-column facts table; the last value can be shown large and green. */
export function FactTable({ rows, className = "" }: { rows: { label: string; value: string; big?: boolean }[]; className?: string }) {
  return (
    <dl className={`divide-y divide-brand-200/80 ${className}`}>
      {rows
        .filter((r) => r.label && r.value)
        .map((r, i) => (
          <div key={i} className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] items-center gap-4 py-3">
            <dt className={COPY}>{r.label}</dt>
            <dd className={r.big ? "text-[1.5rem] font-800 leading-none text-brand-600 lg:text-[1.75rem]" : `${COPY} font-800 !text-ink`}>
              {r.value}
            </dd>
          </div>
        ))}
    </dl>
  );
}
