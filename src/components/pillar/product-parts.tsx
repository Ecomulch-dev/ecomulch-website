/**
 * Page layouts shared by the organic mulch and planter topping pages: the
 * range page with its five-step ordering process, the ordering guide's tiles
 * and "What would you like to do next?" bar.
 */
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { SmartLink } from "@/components/section/explore";
import type { IconComponent } from "@/components/icons";
import type { ProductHub } from "@/lib/content/defaults/pillar-osc";
import { ic } from "@/lib/content/page-helpers";
import { Box, Closing, COPY, HEADING, Key, PageTitle, Photo, PillarPage, Pill, Steps, SUBHEAD, Text, type TrailItem } from "./parts";

/** "Our Organic Mulches" / "Our Organic Planter Toppings". */
export function ProductRangePage({ content: c, trail }: { content: ProductHub; trail: TrailItem[] }) {
  return (
    <PillarPage trail={trail}>
      <header className="max-w-[66rem]">
        <PageTitle>{c.overview.title}</PageTitle>
        <Text items={c.overview.paras} className="mt-4" />
        <Key>{c.overview.highlight}</Key>
      </header>

      <Box className="mt-6 !p-3.5 sm:!p-6 lg:mt-8">
        <ul className="grid grid-cols-2 gap-x-3.5 gap-y-6 sm:gap-x-6 lg:grid-cols-4">
          {c.productCards.items.map((p, i) => (
            <li key={p.href + i}>
              <Link href={p.href} className="group block h-full rounded-xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-400/60">
                <Photo
                  image={p.image}
                  alt={p.imageAlt}
                  className="rounded-xl lg:rounded-2xl"
                  sizes="(max-width: 1023px) 50vw, 25vw" /* ds-allow-hardcode: srcset hint */
                />
                <h2 className="mt-3 text-[1.08rem] font-800 leading-[1.2] text-ink underline-offset-4 group-hover:text-brand-700 group-hover:underline sm:text-[1.25rem]">
                  {p.name}
                </h2>
                <p className="mt-1.5 text-[0.96rem] leading-[1.45] text-ink-light sm:text-[1.04rem]">{p.text}</p>
              </Link>
            </li>
          ))}
        </ul>
      </Box>

      <Box className="mt-8 lg:mt-10">
        <h2 className={HEADING}>{c.ordering.title}</h2>
        <p className={`mt-2 ${COPY}`}>{c.ordering.text}</p>
        <div className="mt-6 lg:mt-8">
          <Steps items={c.ordering.steps} columns={5} />
        </div>
      </Box>

      <Closing title={c.getStarted.title} paras={[c.getStarted.text]} className="mt-10 lg:mt-14">
        <Pill href={c.getStarted.buttonHref}>{c.getStarted.buttonLabel}</Pill>
      </Closing>
    </PillarPage>
  );
}

/** Outlined tiles linking to each product, two per row on phones. */
export function ProductTiles({ items }: { items: { icon: string; label: string; href: string }[] }) {
  return (
    <ul className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
      {items.map((t, i) => {
        const Icon = ic(t.icon);
        return (
          <li key={i}>
            <Link
              href={t.href}
              className="flex h-full min-h-[4.5rem] items-center gap-3 rounded-2xl border-2 border-brand-600 bg-white px-3 py-3 text-[1rem] font-800 leading-[1.2] text-ink transition-colors hover:bg-wash-mint hover:text-brand-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-400/60 sm:px-4 sm:text-[1.08rem]"
            >
              <Icon className="h-9 w-9 shrink-0 text-brand-600" strokeWidth={1.8} />
              {t.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

/** Green step heading used by the ordering guides. */
export function StepHead({ kicker, title }: { kicker: string; title: string }) {
  return (
    <>
      <p className="text-[0.95rem] font-800 uppercase tracking-[0.03em] text-brand-600 lg:text-[1.05rem]">{kicker}</p>
      <h2 className={`mt-1.5 ${HEADING}`}>{title}</h2>
    </>
  );
}

/** Panel heading with a leading line icon. */
export function IconHead({ icon: Icon, children }: { icon: IconComponent; children: React.ReactNode }) {
  return (
    <h2 className={`flex items-center gap-3 ${HEADING} lg:!text-[1.9rem]`}>
      <Icon className="h-9 w-9 shrink-0 text-brand-600 lg:h-11 lg:w-11" strokeWidth={1.8} />
      {children}
    </h2>
  );
}

/** "What Would You Like to Do Next?" with the other products and the order step. */
export function WhatNext({
  content: c,
  others,
  className = "mt-6 lg:mt-8",
  stacked = false,
}: {
  content: { title: string; menuLabel: string; buttonLabel: string; buttonHref: string };
  others: { label: string; href: string }[];
  className?: string;
  /** Heading above the buttons at every size. */
  stacked?: boolean;
}) {
  const Layers = ic("layers");
  return (
    <section
      className={`rounded-2xl bg-gradient-to-br from-wash-mint-from to-wash-mint-mid p-5 sm:p-7 lg:rounded-3xl ${
        stacked ? "" : "lg:flex lg:items-center lg:justify-between lg:gap-6"
      } ${className}`}
    >
      <h2 className={`flex items-center gap-3 ${SUBHEAD}`}>
        <Layers className="h-9 w-9 shrink-0 text-brand-600" strokeWidth={1.8} />
        {c.title}
      </h2>
      <div className={`mt-4 flex flex-col gap-3 sm:flex-row ${stacked ? "sm:[&>*]:flex-1" : "lg:mt-0"}`}>
        <MenuButton label={c.menuLabel} items={others} />
        <Pill href={c.buttonHref} className="whitespace-nowrap">
          {c.buttonLabel}
        </Pill>
      </div>
    </section>
  );
}

/** Outlined menu button listing related pages ("Explore Other Mulches"). */
function MenuButton({
  label,
  icon: Icon,
  items,
}: {
  label: string;
  icon?: IconComponent;
  items: { label: string; href: string }[];
}) {
  return (
    <details className="group/menu relative">
      <summary className="flex cursor-pointer list-none items-center justify-center gap-3 rounded-full border-2 border-brand-600 bg-white px-5 py-[0.7rem] text-center text-[1rem] font-800 leading-[1.2] text-brand-700 transition-colors hover:bg-wash-mint sm:text-[1.05rem] [&::-webkit-details-marker]:hidden">
        {Icon && <Icon className="hidden h-6 w-6 shrink-0 sm:block" strokeWidth={1.9} />}
        <span>{label}</span>
        <ChevronDown className="h-5 w-5 shrink-0 transition-transform group-open/menu:rotate-180" strokeWidth={2.4} />
      </summary>
      <ul className="absolute bottom-full left-0 right-0 z-20 mb-2 overflow-hidden rounded-2xl border border-line bg-white py-1 shadow-float">
        {items.map((it) => (
          <li key={it.href}>
            <SmartLink
              href={it.href}
              className="flex items-center justify-between gap-3 px-5 py-3 text-[1rem] font-700 text-pine-deep transition-colors hover:bg-wash-mint hover:text-brand-700"
            >
              {it.label}
              <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={2.4} />
            </SmartLink>
          </li>
        ))}
      </ul>
    </details>
  );
}
