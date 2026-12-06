import Image from "next/image";
import { playfair } from "@/app/fonts";
import LeafAccent from "@/components/LeafAccent";
import { hotspotStyle, type Hotspot } from "@/lib/collections";
import { INTRO_BG } from "@/lib/collectionIntro";
import { getCraftDefaults, type CraftStat } from "@/lib/collectionCraft";
import { titleParts } from "@/lib/expertisePages";

type Props = {
  slug: string;
  heading?: string | null;
  headingGold?: string | null;
  text?: string | null;
  image?: string | null;
  imageAlt?: string | null;
  hotspot?: Hotspot;
  stats?: CraftStat[] | null;
  /** used while no photo is uploaded */
  fallbackImage?: string | null;
  fallbackImageAlt?: string | null;
  fallbackHotspot?: Hotspot;
};

// Third section of /explore-collections/<slug>: photo on the left; gold rule, heading,
// paragraph and three numbers on the right. Editable in Sanity > Collections >
// "2d · Experience section"; empty fields use the built-in content of lib/collectionCraft.ts.
export default function CollectionCraft({
  slug,
  heading,
  headingGold,
  text,
  image,
  imageAlt,
  hotspot,
  stats,
  fallbackImage,
  fallbackImageAlt,
  fallbackHotspot,
}: Props) {
  const d = getCraftDefaults(slug);

  const h = heading?.trim() || d?.heading || "";
  // the built-in gold part only goes with the built-in heading; no gold part = plain heading
  const gold = heading?.trim() ? headingGold?.trim() : headingGold?.trim() || d?.gold;
  const body = text?.trim() || d?.text || "";
  const own = (stats ?? []).filter((s) => s?.value?.trim());
  const items: CraftStat[] =
    own.length > 0 ? own : (d?.stats ?? []).map(([value, label]) => ({ value, label }));

  const photo = image || fallbackImage;
  const photoAlt = image ? imageAlt : fallbackImageAlt;
  const photoHotspot = image ? hotspot : fallbackHotspot;

  if (!h && !body && !photo && items.length === 0) return null;

  const parts = h ? (gold ? titleParts(h, gold) : [{ text: h, gold: false }]) : [];

  return (
    <section
      style={{ backgroundColor: INTRO_BG }}
      className="relative isolate overflow-hidden py-12 lg:py-16"
    >
      <LeafAccent corner="top-right" />

      <div className="mx-auto w-full max-w-[1338px] px-6 lg:px-12">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-14">
          {photo && (
            <div className="relative aspect-[16/11] w-full overflow-hidden rounded-3xl bg-[#e9d9c2] shadow-[0_18px_40px_-18px_rgba(47,18,0,0.45)]">
              <Image
                src={photo}
                alt={photoAlt || ""}
                fill
                sizes="(min-width: 1024px) 640px, 100vw"
                style={hotspotStyle(photoHotspot)}
                className="object-cover"
              />
            </div>
          )}

          <div className="min-w-0">
            <span aria-hidden className="mb-6 block h-[3px] w-14 rounded-full bg-[#D68921]" />
            {h && (
              <h2
                className={`${playfair.className} max-w-[560px] break-words text-3xl font-bold leading-[1.15] tracking-[-0.01em] text-[#2F1200] sm:text-4xl lg:text-[2.4rem]`}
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
            {body && (
              <p className="mt-5 max-w-[560px] text-[15px] leading-[1.75] text-[#2F1200]/80 lg:text-base">
                {body}
              </p>
            )}

            {items.length > 0 && (
              <ul className="mt-8 grid max-w-[560px] grid-cols-3">
                {items.map((s, i) => (
                  <li
                    key={s._key ?? `${s.value}-${i}`}
                    className="min-w-0 border-l border-[#D68921]/40 px-2 text-center first:border-l-0 sm:px-4"
                  >
                    <p
                      className={`${playfair.className} break-words text-2xl font-bold leading-none text-[#2F1200] sm:text-3xl`}
                    >
                      {s.value}
                    </p>
                    {s.label && (
                      <p className="mt-2 text-xs leading-snug text-[#2F1200]/75 sm:text-sm">
                        {s.label}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
