import Image from "next/image";
import { playfair } from "@/app/fonts";
import { ArrowIcon, SmartLink } from "@/components/FeaturedParts";
import LeafAccent from "@/components/LeafAccent";
import { hotspotStyle, type Hotspot } from "@/lib/collections";
import { INTRO_BG } from "@/lib/collectionIntro";
import { getStyleDefaults, type StyleCard } from "@/lib/collectionStyles";
import { titleParts } from "@/lib/expertisePages";

type Props = {
  slug: string;
  heading?: string | null;
  headingGold?: string | null;
  cards?: StyleCard[] | null;
  /** photos of the collection, handed out one by one to cards that have none of their own */
  fallbackImages?: { src: string; alt?: string | null; hotspot?: Hotspot }[];
};

// the caption grows to fill the card, so every card in a row ends at the same height
const CAPTION = "flex flex-1 flex-col bg-[#2F1200] px-5 py-4 text-[#f2e9dd] lg:px-6 lg:py-5";

// Second section of /explore-collections/<slug>: heading + a row of photo cards with a dark
// teakwood caption. Editable in Sanity > Collections > "2c · Style cards"; empty fields use the
// built-in content of lib/collectionStyles.ts.
export default function CollectionStyles({
  slug,
  heading,
  headingGold,
  cards,
  fallbackImages = [],
}: Props) {
  const d = getStyleDefaults(slug);

  const h = heading?.trim() || d?.heading || "";
  // the built-in gold part only goes with the built-in heading; no gold part = plain heading
  const gold = heading?.trim() ? headingGold?.trim() : headingGold?.trim() || d?.gold;
  const own = (cards ?? []).filter((c) => c?.title?.trim());
  const items: StyleCard[] =
    own.length > 0
      ? own
      : (d?.cards ?? []).map(([title, description]) => ({ title, description }));

  if (items.length === 0) return null;

  const parts = h ? (gold ? titleParts(h, gold) : [{ text: h, gold: false }]) : [];

  return (
    <section
      style={{ backgroundColor: INTRO_BG }}
      className="relative isolate overflow-hidden pb-14 pt-4 lg:pb-20 lg:pt-6"
    >
      <LeafAccent corner="top-right" />

      <div className="mx-auto w-full max-w-[1338px] px-6 lg:px-12">
        <span aria-hidden className="mb-6 block h-[3px] w-14 rounded-full bg-[#D68921]" />
        {h && (
          <h2
            className={`${playfair.className} max-w-[640px] break-words text-3xl font-bold leading-[1.15] tracking-[-0.01em] text-[#2F1200] sm:text-4xl lg:text-[2.4rem]`}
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
          </h2>
        )}

        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4 lg:gap-6">
          {items.map((c, i) => {
            // own photo first; otherwise a different collection photo per card (no repeats while
            // the collection has enough photos)
            const spare = fallbackImages.length
              ? fallbackImages[i % fallbackImages.length]
              : null;
            const photo = c.image || spare?.src;
            const alt = c.image ? c.imageAlt : spare?.alt;
            const pos = c.image ? c.hotspot : spare?.hotspot;
            const link = c.link?.trim();
            const body = (
              <>
                <div className="relative aspect-[4/3.2] w-full shrink-0 bg-[#e9d9c2]">
                  {photo && (
                    <Image
                      src={photo}
                      alt={alt || ""}
                      fill
                      sizes="(min-width: 1024px) 320px, (min-width: 640px) 50vw, 100vw"
                      style={hotspotStyle(pos)}
                      className="object-cover transition-transform duration-500 group-hover/card:scale-[1.03] motion-reduce:transition-none"
                    />
                  )}
                </div>
                <div className={CAPTION}>
                  <div className="flex items-start justify-between gap-3">
                    <span className="min-w-0 break-words text-[16px] font-medium leading-snug lg:text-[17px]">
                      {c.title}
                    </span>
                    <ArrowIcon className="mt-1 h-4 w-4 shrink-0 text-[#D68921] transition-transform duration-300 group-hover/card:translate-x-1 motion-reduce:transition-none" />
                  </div>
                  {c.description?.trim() && (
                    <p className="mt-2 text-[13.5px] leading-[1.6] text-[#f2e9dd]/70">
                      {c.description}
                    </p>
                  )}
                </div>
              </>
            );
            const card =
              "group/card flex h-full min-w-0 flex-col overflow-hidden rounded-3xl shadow-[0_14px_30px_-16px_rgba(47,18,0,0.5)]";
            return (
              <li key={c._key ?? `${c.title}-${i}`} className="flex min-w-0">
                {link ? (
                  <SmartLink
                    href={link}
                    className={`${card} w-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D68921]`}
                  >
                    {body}
                  </SmartLink>
                ) : (
                  <div className={`${card} w-full`}>{body}</div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
