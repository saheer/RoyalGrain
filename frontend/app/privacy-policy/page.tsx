import type { Metadata } from "next";
import Header from "@/components/Header";
import InstagramHero from "@/components/InstagramHero";
import LeafAccent from "@/components/LeafAccent";
import PortableTextBody from "@/components/PortableTextBody";
import { getPrivacyPolicy } from "@/sanity/lib/getPrivacyPolicy";
import { buildMetadata } from "@/sanity/lib/seo";
import {
  PRIVACY_POLICY_CONTENT,
  PRIVACY_POLICY_EFFECTIVE_DATE,
  PRIVACY_POLICY_TITLE,
} from "@/sanity/schemaTypes/privacyPolicyDefault";

// Tighter spacing than the Design Guide posts, which share PortableTextBody
const COMPACT_TEXT = [
  "[&_p]:mt-3.5 md:[&_p]:mt-4 [&_p]:leading-[1.75]",
  "[&_h2]:mt-8 md:[&_h2]:mt-10",
  "[&_h3]:mt-6 [&_h4]:mt-5 [&_blockquote]:mt-5",
  "[&_ul]:mt-3 [&_ul]:space-y-1 [&_ul]:leading-[1.7]",
  "[&_ol]:mt-3 [&_ol]:space-y-1 [&_ol]:leading-[1.7]",
].join(" ");

const DESCRIPTION =
  "How Royal Grain Woodcraft & Interiors collects, uses and protects your personal information.";

export async function generateMetadata(): Promise<Metadata> {
  const policy = await getPrivacyPolicy().catch(() => null);
  return buildMetadata({
    seo: policy?.seo,
    path: "/privacy-policy/",
    fallback: {
      title: `${policy?.title?.trim() || PRIVACY_POLICY_TITLE} | Royal Grain`,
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

export default async function PrivacyPolicyPage() {
  // Until the document is published (or if Sanity cannot be reached) the starting text is shown
  const policy = await getPrivacyPolicy().catch(() => null);
  const title = policy?.title?.trim() || PRIVACY_POLICY_TITLE;
  const date = policy?.effectiveDate || PRIVACY_POLICY_EFFECTIVE_DATE;
  const content = policy?.content?.length ? policy.content : PRIVACY_POLICY_CONTENT;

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
                <strong className="font-semibold text-[#2F1200]">Effective Date:</strong>{" "}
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
