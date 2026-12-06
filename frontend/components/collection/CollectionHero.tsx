import Image from "next/image";
import { playfair } from "@/app/fonts";
import BannerEdge, { BANNER_MIN_H } from "@/components/BannerEdge";
import { hotspotStyle, type Hotspot } from "@/lib/collections";
import { titleParts } from "@/lib/expertisePages";

type Props = {
  title: string;
  titleGold?: string | null;
  titleWhite?: string | null;
  titleBlue?: string | null;
  subtitle?: string | null;
  image?: string | null;
  imageAlt?: string | null;
  hotspot?: Hotspot;
  features?: string[] | null;
  /** colour of the section right below the banner (the wave edge blends into it) */
  edgeColor?: string;
};

export default function CollectionHero({
  title,
  titleGold,
  titleWhite,
  titleBlue,
  subtitle,
  image,
  imageAlt,
  hotspot,
  features,
  edgeColor = "#FEF8F0",
}: Props) {
  // Banner heading + gold part of the banner heading (Sanity > Collections > "2 · Page hero"),
  // independent of the collection Title (card, menu, URL). Gold part inside the heading:
  // highlighted there; not inside: added after it in gold; empty: the last two words.
  // Empty banner heading -> the collection Title; the older "Title: gold part" is only used then.
  const heading = titleWhite?.trim();
  const parts = titleParts(
    heading || title,
    titleBlue?.trim() || (heading ? null : titleGold?.trim()) || null,
  );
  const tags = (features ?? []).filter((f) => f?.trim());

  return (
    <section className={`relative isolate flex ${BANNER_MIN_H} items-center overflow-hidden bg-[#2F1200]`}>
      {image && (
        <Image
          src={image}
          alt={imageAlt || ""}
          fill
          loading="eager"
          fetchPriority="high"
          sizes="100vw"
          style={hotspotStyle(hotspot)}
          className="object-cover"
        />
      )}
      {/* same scrim as the Our Expertise banner: strong behind the text, light over the photo */}
      <div className="absolute inset-0 bg-[#280F01]/55 lg:bg-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#280F01]/90 via-[#280F01]/55 to-[#280F01]/5" />
      <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-[#280F01]/70 to-transparent" />

      <div className="relative z-10 mx-auto w-full max-w-[1338px] px-6 pb-16 pt-36 lg:px-12 lg:pb-20 lg:pt-[10rem]">
       <div className="w-full max-w-[690px]">
        <span aria-hidden className="mb-7 block h-[3px] w-14 rounded-full bg-[#D68921]" />
        <h1
          className={`${playfair.className} max-w-full animate-fade-up text-4xl font-bold leading-[1.05] tracking-[-0.01em] text-[#f2e9dd] motion-reduce:animate-none sm:text-5xl lg:text-[3.75rem]`}
        >
          {parts.map((p, i) =>
            p.gold ? (
              <span key={i} className="text-[#D68921]">
                {p.text}
              </span>
            ) : (
              <span key={i}>{p.text}</span>
            ),
          )}
        </h1>

        {subtitle && (
          <p
            style={{ animationDelay: "150ms" }}
            className="mt-6 max-w-[520px] animate-fade-up text-[15px] leading-[1.7] text-[#f2e9dd]/75 motion-reduce:animate-none"
          >
            {subtitle}
          </p>
        )}
       </div>

        {tags.length > 0 && (
          <ul className="mt-12 grid gap-x-8 gap-y-3 border-t border-white/15 pt-6 sm:grid-cols-2 lg:grid-cols-4">
            {tags.map((t) => (
              <li
                key={t}
                className="flex items-center gap-2.5 text-[13px] text-[#f2e9dd]/80"
              >
                <span
                  aria-hidden
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-gold"
                />
                {t}
              </li>
            ))}
          </ul>
        )}
      </div>
      <BannerEdge color={edgeColor} />
    </section>
  );
}
