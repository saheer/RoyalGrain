import BannerEdge, { BANNER_MIN_H } from "@/components/BannerEdge";
import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import { playfair } from "@/app/fonts";
import { formatGuideDate, hotspotPosition } from "@/components/GuideCard";
import PortableTextBody from "@/components/PortableTextBody";
import GuideAfterContent from "@/components/GuideAfterContent";
import { getGuidePost, getGuideSlugs } from "@/sanity/lib/getDesignGuide";
import { buildMetadata } from "@/sanity/lib/seo";

type Props = { params: Promise<{ slug: string }> };

// Prerender every post at build time; with Cache Components this must return at
// least one param, so a placeholder is used while the CMS has no posts yet (the page
// below answers it with a 404). New posts published later are rendered on first visit.
export async function generateStaticParams() {
  const slugs = (await getGuideSlugs()).filter((s) => s?.slug);
  return slugs.length > 0 ? slugs : [{ slug: "no-posts-yet" }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getGuidePost(slug);
  if (!post)
    return {
      title: "Post not found | Royal Grain",
      robots: { index: false },
    };

  return buildMetadata({
    seo: post.seo,
    path: `/design-guide/${slug}`,
    fallback: {
      title: post.title,
      // The excerpt, otherwise the opening of the article text
      description: post.excerpt?.trim() || post.body,
      keywords: ["interior design ideas Kerala", "teakwood furniture", "woodcraft tips", "home interiors Malappuram"],
      image: post.image,
      type: "article",
      publishedTime: post.publishedAt,
    },
  });
}

// NOT async: `params` is URL data, so it is passed down as a promise and only awaited inside
// <Suspense> (required with cacheComponents + partial prefetching). The header is static
// (plain links, no data), so it needs no boundary.
export default function GuidePostPage({ params }: Props) {
  return (
    <>
      <Header />
      <main>
        <Suspense fallback={<GuidePostSkeleton />}>
          <GuidePostContent params={params} />
        </Suspense>
      </main>
    </>
  );
}

// Roughly the size of the real banner, so nothing jumps when the article streams in
function GuidePostSkeleton() {
  return (
    <>
      <div aria-hidden className={`${BANNER_MIN_H} bg-[#2F1200]`} />
      <div aria-hidden className="min-h-[60vh] bg-[#FEF8F0]" />
    </>
  );
}

async function GuidePostContent({ params }: Props) {
  const { slug } = await params;
  const post = await getGuidePost(slug);
  if (!post) notFound();

  const date = formatGuideDate(post.publishedAt);

  const heading = post.contentHeading?.trim();
  const intro: unknown[] = post.contentIntro ?? [];
  const quote = post.quoteText?.trim();
  const closing: unknown[] = post.contentClosing ?? [];
  const hasStructured = !!(heading || intro.length || quote || closing.length);

  return (
    <>
        {/* Hero: main image under a wood-brown tint, breadcrumb, title, excerpt, date */}
        <section className={`relative isolate flex ${BANNER_MIN_H} items-center overflow-hidden bg-[#2F1200]`}>
          {post.image && (
            <Image
              src={post.image}
              alt={post.imageAlt || ""}
              fill
              priority
              sizes="100vw"
              style={hotspotPosition(post.hotspot)}
              className="object-cover"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-[#2F1200]/95 via-[#2F1200]/70 to-[#2F1200]/30" />

          <div className="relative z-10 mx-auto w-full max-w-[1338px] px-6 pb-16 pt-36 lg:px-12 lg:pb-[4.5rem] lg:pt-[10.25rem]">
            <span aria-hidden className="mb-7 block h-[3px] w-14 rounded-full bg-[#D68921]" />
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-[11px] font-medium uppercase tracking-[0.25em] text-[#f2e9dd]/60"
            >
              <Link
                href="/design-guide"
                className="transition-colors hover:text-[#f2e9dd] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400"
              >
                Resources
              </Link>
              {post.category && (
                <>
                  <span aria-hidden>/</span>
                  <span aria-current="page" className="text-brand-gold">
                    {post.category}
                  </span>
                </>
              )}
            </nav>

            <h1
              className={`${playfair.className} mt-8 max-w-[900px] text-4xl font-bold leading-[1.05] tracking-[-0.01em] text-[#f2e9dd] sm:text-5xl lg:text-[4rem]`}
            >
              {post.title}
            </h1>
            {post.excerpt && (
              <p className="mt-6 max-w-[680px] text-[15.5px] leading-[1.7] text-[#f2e9dd]/75">
                {post.excerpt}
              </p>
            )}
            {date && post.publishedAt && (
              <time
                dateTime={post.publishedAt}
                className="mt-6 block text-[12px] font-medium uppercase tracking-[0.2em] text-[#f2e9dd]/50"
              >
                {date}
              </time>
            )}
          </div>
          <BannerEdge color="#FEF8F0" />
        </section>

        {/* Article body */}
        <article className="bg-[#FEF8F0] pb-20 pt-14 lg:pb-28 lg:pt-16">
          <div className="mx-auto max-w-[1040px] px-6">
            {/* Structured content (heading, paragraphs, quote card, closing paragraphs): only the
                parts that are filled in are shown; the free-form Body continues after it */}
            {hasStructured && (
              <div className="mb-2">
                {heading && (
                  <h2
                    className={`${playfair.className} break-words text-[1.7rem] font-bold leading-tight tracking-[-0.005em] text-[#2F1200] lg:text-[2rem]`}
                  >
                    {heading}
                  </h2>
                )}
                {intro.length > 0 && (
                  <div className={`max-w-[680px] ${heading ? "mt-5" : ""}`}>
                    <PortableTextBody value={intro} />
                  </div>
                )}
                {quote && (
                  <figure className="mt-10 flex items-stretch gap-5 rounded-2xl bg-[#301200] px-6 py-7 shadow-[0_18px_40px_-24px_rgba(47,18,0,0.6)] sm:gap-7 sm:px-9 sm:py-8">
                    <span
                      aria-hidden
                      className={`${playfair.className} shrink-0 self-start text-[4.25rem] font-bold leading-[0.8] text-[#D68921] sm:text-[5rem]`}
                    >
                      &ldquo;
                    </span>
                    <span aria-hidden className="w-px shrink-0 bg-[#D68921]/70" />
                    <div className="min-w-0">
                      <blockquote className="break-words text-lg italic leading-[1.6] text-[#FBF1E4] sm:text-[1.35rem]">
                        {quote}
                      </blockquote>
                      {post.quoteAuthor?.trim() && (
                        <figcaption className="mt-3 text-sm font-medium text-[#EADBC8]">
                          — {post.quoteAuthor.trim()}
                        </figcaption>
                      )}
                    </div>
                  </figure>
                )}
                {closing.length > 0 && (
                  <div className={`max-w-[680px] ${quote || heading || intro.length ? "mt-10" : ""}`}>
                    <PortableTextBody value={closing} />
                  </div>
                )}
              </div>
            )}

            {post.body?.length > 0 && (
              <div className={hasStructured ? "mt-10" : ""}>
                <PortableTextBody value={post.body} />
              </div>
            )}

          </div>

          {/* Showcase photos, tips / content, closing paragraph and call-to-action banner */}
          <GuideAfterContent post={post} />

          <div className="mx-auto max-w-[1040px] px-6">
            <div className="mt-16 border-t border-[#EBD3AE] pt-8">
              <Link
                href="/design-guide"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#2F1200] transition-colors hover:text-[#432115] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D68921]"
              >
                <span aria-hidden>←</span>
                Back to Design Guide
              </Link>
            </div>
          </div>
        </article>
    </>
  );
}
