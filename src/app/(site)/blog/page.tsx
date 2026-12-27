import type { Metadata } from "next";
import { Suspense } from "react";
import { ArticleList } from "@/components/blog/article-list";
import { COPY, HeroPhoto } from "@/components/pillar/parts";
import { formatDate, publishedOf, readingMinutes, visibleThemes } from "@/lib/blog/articles";
import { loadArticles } from "@/lib/blog/store";
import { getTheme } from "@/lib/blog/themes";
import { BLOG_HOME } from "@/lib/content/defaults/blog-home";
import { pageMetadata } from "@/lib/content/seo";
import { getPageContent } from "@/lib/content/store";

export const dynamic = "force-dynamic";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("blog");
}

export default async function BlogPage() {
  const [{ opening, listing }, all] = await Promise.all([getPageContent("blog", BLOG_HOME), loadArticles()]);
  const articles = publishedOf(all).map((a) => ({
    slug: a.slug,
    title: a.title,
    excerpt: a.excerpt,
    image: a.featuredImage,
    imageAlt: a.featuredAlt,
    category: a.primaryTheme,
    categoryName: getTheme(a.primaryTheme)?.name ?? "",
    date: a.date,
    dateText: formatDate(a.date),
    minutes: readingMinutes(a),
  }));

  return (
    <>
      {/* Phones: portrait photo with the words over the green fade at the
          bottom. Desktop: words on the left, photo on the right. */}
      <section className="relative isolate overflow-hidden bg-grove">
        <HeroPhoto image={opening.image} mobileImage={opening.mobileImage} imageAlt={opening.imageAlt} />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-grove from-[42%] via-grove/70 via-[52%] to-transparent to-[66%] md:bg-gradient-to-r md:from-grove md:from-[24%] md:via-grove/70 md:via-[42%] md:to-[62%]" />
        <div className="container-site flex min-h-[max(133vw,38rem)] flex-col items-center justify-end pb-9 pt-72 text-center md:min-h-[clamp(24rem,34vw,36rem)] md:items-start md:justify-center md:py-12 md:text-left">
          <div className="max-w-[24rem] sm:max-w-[30rem] md:max-w-[44%]">
            <p className="text-[0.98rem] font-800 uppercase tracking-[0.04em] text-brand-200 lg:text-[1.12rem]">{opening.kicker}</p>
            <h1 className="mt-2 text-balance text-[2rem] font-800 leading-[1.12] tracking-[-0.015em] !text-white sm:text-[2.4rem] lg:text-[clamp(2.4rem,3.3vw,3.3rem)]">
              {opening.title}
            </h1>
            <p className="mt-3 text-[1.08rem] leading-[1.5] text-white lg:text-[clamp(1.12rem,1.45vw,1.35rem)]">{opening.text}</p>
          </div>
        </div>
      </section>

      <section id="articles" className="bg-gradient-to-b from-wash-mint-deep to-wash-mint pb-14 pt-9 lg:pb-20 lg:pt-12">
        <div className="container-site">
          <h2 className="text-center text-[1.9rem] font-800 leading-[1.15] tracking-[-0.015em] text-brand-600 sm:text-[2.2rem] lg:text-[2.6rem]">
            {listing.title}
          </h2>
          <span aria-hidden="true" className="mx-auto mt-3 block h-1 w-20 rounded-full bg-brand-600 lg:w-24" />
          <p className={`mx-auto mt-4 max-w-[56rem] text-balance text-center ${COPY}`}>{listing.intro}</p>
          <Suspense>
            <ArticleList
              articles={articles}
              categories={visibleThemes(all).map(({ slug, name }) => ({ slug, name }))}
              labels={{ all: listing.allLabel, read: listing.readLabel, more: listing.loadMoreLabel, empty: listing.emptyText }}
            />
          </Suspense>
        </div>
      </section>
    </>
  );
}
