"use client";

/**
 * The blog listing: category buttons, article cards and "Load More". Changing
 * category or loading more keeps the visitor on the page; both are kept in
 * the web address so the Back button returns to the same view.
 */
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useLayoutEffect } from "react";
import { ArrowDown, ArrowRight, CalendarDays, Clock } from "lucide-react";
import Image from "@/components/smart-image";
import { toTheme, type Theme } from "@/lib/blog/themes";
import { rememberList, takeRestorePoint } from "./blog-list-link";

export type ArticleCard = {
  slug: string;
  title: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  category: string;
  categoryName: string;
  date: string;
  dateText: string;
  minutes: number;
};

const PAGE = 6;

export function ArticleList({
  articles,
  categories,
  labels,
}: {
  articles: ArticleCard[];
  /** Only categories with published articles. */
  categories: Theme[];
  labels: { all: string; read: string; more: string; empty: string };
}) {
  const params = useSearchParams();
  const wanted = toTheme(params.get("category") ?? params.get("theme"));
  const active = categories.find((c) => c.slug === wanted)?.slug ?? null;
  const shown = Math.max(PAGE, Number(params.get("show")) || PAGE);
  const matching = active ? articles.filter((a) => a.category === active) : articles;
  const listed = matching.slice(0, shown);

  // Coming back from an article: return to the same place on the page.
  useLayoutEffect(() => {
    const y = takeRestorePoint();
    if (y !== null) window.scrollTo({ top: y, behavior: "instant" });
  }, []);

  const update = (category: string | null, show: number) => {
    const q = new URLSearchParams();
    if (category) q.set("category", category);
    if (show > PAGE) q.set("show", String(show));
    const s = q.toString();
    window.history.replaceState(null, "", s ? `/blog?${s}` : "/blog");
  };

  return (
    <>
      <div role="group" aria-label="Filter articles by category" className="mx-auto mt-6 grid max-w-[62rem] grid-cols-2 gap-3 md:flex md:flex-wrap md:justify-center md:gap-4">
        {[{ slug: null, name: labels.all }, ...categories].map((c) => {
          const on = active === c.slug;
          return (
            <button
              key={c.slug ?? "all"}
              type="button"
              aria-pressed={on}
              onClick={() => update(c.slug, PAGE)}
              className={`min-h-12 rounded-2xl border-2 px-4 py-2.5 text-[1rem] font-800 leading-[1.2] transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-400/60 md:rounded-full md:px-7 md:text-[1.05rem] ${
                on ? "border-brand-600 bg-brand-600 text-white" : "border-ink/70 bg-white text-ink hover:border-brand-600 hover:text-brand-700"
              }`}
            >
              {c.name}
            </button>
          );
        })}
      </div>
      <p aria-live="polite" className="sr-only">
        Showing {listed.length} of {matching.length} {matching.length === 1 ? "article" : "articles"}
      </p>

      {listed.length === 0 ? (
        <p className="mt-10 text-center text-[1.08rem] text-ink-light">{labels.empty}</p>
      ) : (
        <ul className="mt-7 grid gap-5 sm:grid-cols-2 lg:mt-9 lg:grid-cols-3 lg:gap-6">
          {listed.map((a, i) => (
            <li key={a.slug}>
              <Link
                href={`/blog/${a.slug}`}
                onClick={rememberList}
                className="group flex h-full flex-col rounded-2xl bg-white p-3 shadow-float transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-400/60 motion-reduce:hover:translate-y-0 lg:rounded-3xl lg:p-3.5"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-wash-mint-deep lg:rounded-2xl">
                  <Image
                    src={a.image}
                    alt={a.imageAlt}
                    fill
                    priority={i === 0}
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw" /* ds-allow-hardcode: srcset hint */
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col px-2.5 pb-2 pt-4 lg:px-3.5">
                  <span className="self-start rounded-full bg-gradient-to-br from-disc-lime to-wash-mint-deep px-3.5 py-1.5 text-[0.8rem] font-800 uppercase leading-none tracking-[0.02em] text-brand-700">
                    {a.categoryName}
                  </span>
                  <h3 className="mt-3 text-[1.45rem] font-800 leading-[1.15] tracking-[-0.01em] text-ink">{a.title}</h3>
                  <p className="mt-2.5 text-[1.02rem] leading-[1.5] text-ink-light">{a.excerpt}</p>
                  <p className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 pt-4 text-[0.95rem] text-ink-light">
                    <span className="flex items-center gap-2">
                      <CalendarDays aria-hidden="true" className="h-[1.15rem] w-[1.15rem] text-brand-600" strokeWidth={2} />
                      <time dateTime={a.date}>{a.dateText}</time>
                    </span>
                    <span aria-hidden="true" className="h-4 w-px bg-brand-300" />
                    <span className="flex items-center gap-2">
                      <Clock aria-hidden="true" className="h-[1.15rem] w-[1.15rem] text-brand-600" strokeWidth={2} />
                      {a.minutes} min read
                    </span>
                  </p>
                  <span className="mt-3.5 flex items-center gap-2.5 text-[1.08rem] font-800 text-brand-700">
                    {labels.read}
                    <ArrowRight aria-hidden="true" className="h-5 w-5 transition-transform group-hover:translate-x-1" strokeWidth={2.4} />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}

      {matching.length > listed.length && (
        <div className="mt-9 flex justify-center">
          <button
            type="button"
            onClick={() => update(active, shown + PAGE)}
            className="inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-full border-2 border-brand-600 bg-white px-10 py-3 text-[1.08rem] font-800 text-brand-700 transition-colors hover:bg-wash-mint focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-400/60 sm:w-auto"
          >
            {labels.more}
            <ArrowDown aria-hidden="true" className="h-5 w-5" strokeWidth={2.4} />
          </button>
        </div>
      )}
    </>
  );
}
