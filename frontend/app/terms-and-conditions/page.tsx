import type { Metadata } from "next";
import Header from "@/components/Header";
import InstagramHero from "@/components/InstagramHero";
import LeafAccent from "@/components/LeafAccent";
import PortableTextBody from "@/components/PortableTextBody";
import { getTerms } from "@/sanity/lib/getTerms";
import { buildMetadata } from "@/sanity/lib/seo";
import {
  TERMS_CONTENT,
  TERMS_LAST_UPDATED,
  TERMS_PENDING_NOTE,
  TERMS_TITLE,
} from "@/sanity/schemaTypes/termsAndConditionsDefault";

// Tighter spacing than the Design Guide posts, which share PortableTextBody
const COMPACT_TEXT = [
  "[&_p]:mt-3.5 md:[&_p]:mt-4 [&_p]:leading-[1.75]",
  "[&_h2]:mt-8 md:[&_h2]:mt-10",
  "[&_h3]:mt-6 [&_h4]:mt-5 [&_blockquote]:mt-5",
  "[&_ul]:mt-3 [&_ul]:space-y-1 [&_ul]:leading-[1.7]",
  "[&_ol]:mt-3 [&_ol]:space-y-1 [&_ol]:leading-[1.7]",
].join(" ");

const DESCRIPTION =
  "The terms for using the Royal Grain Woodcraft & Interiors website, enquiries and quotations.";

export async function generateMetadata(): Promise<Metadata> {
  const terms = await getTerms().catch(() => null);
  return buildMetadata({
    seo: terms?.seo,
    path: "/terms-and-conditions/",
    fallback: {
      title: `${terms?.title?.trim() || TERMS_TITLE} | Royal Grain`,
      description: DESCRIPTION,
    },
  });
}

// "2026-12-29" -> "29 December 2026" (UTC, so the day never shifts with the server's time zone)
const formatDate = (value: string) =>
  new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${value}T00:00:00Z`));

export default async function TermsAndConditionsPage() {
  // Until the document is published (or if Sanity cannot be reached) the starting text is shown
  const terms = await getTerms().catch(() => null);
  const title = terms?.title?.trim() || TERMS_TITLE;
  const date = terms?.lastUpdated || TERMS_LAST_UPDATED;
  const content = terms?.content?.length
    ? terms.content
    : [...TERMS_CONTENT, TERMS_PENDING_NOTE];

  // Last word of the title in gold, like the other banners
  const words = title.split(/\s+/);
  const goldWord = words.length > 1 ? words.pop() : undefined;

  return (
    <>
      <Header />
      <main>
        <InstagramHero
          eyebrow="Legal"
          headingWhite={words.join(" ")}
          headingBlue={goldWord}
          description={DESCRIPTION}
        />

        <section
          aria-label={title}
          className="relative isolate bg-[#FEF8F0] pb-14 pt-8 md:pb-20 md:pt-12"
        >
          {/* Leaf only on wide screens, where the margin beside the text is wide enough for it */}
          <div className="hidden xl:block">
            <LeafAccent corner="top-right" />
          </div>
          <div className="mx-auto max-w-4xl px-6">
            <article className="break-words">
              <span aria-hidden className="mb-4 block h-0.5 w-12 bg-[#D68921]" />
              <p className="mb-3.5 text-[17px] text-[#432115] md:mb-4">
                <strong className="font-semibold text-[#2F1200]">Last Updated:</strong>{" "}
                <time dateTime={date}>{formatDate(date)}</time>
              </p>
              <div className={COMPACT_TEXT}>
                <PortableTextBody value={content} />
              </div>
            </article>
          </div>
        </section>
      </main>
    </>
  );
}
