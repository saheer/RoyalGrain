import Image from "next/image";
import { playfair } from "@/app/fonts";
import ExpertiseIcon from "@/components/ExpertiseIcon";
import LeafAccent from "@/components/LeafAccent";
import { hotspotStyle, type Hotspot } from "@/lib/collections";
import { INTRO_BG, getIntroDefaults, type IntroFeature } from "@/lib/collectionIntro";
import { titleParts } from "@/lib/expertisePages";

type Props = {
  slug: string;
  heading?: string | null;
  headingGold?: string | null;
  text?: string | null;
  image?: string | null;
  imageAlt?: string | null;
  hotspot?: Hotspot;
  features?: IntroFeature[] | null;
  /** used while no showcase photo is uploaded */
  fallbackImage?: string | null;
  fallbackImageAlt?: string | null;
  fallbackHotspot?: Hotspot;
};

// Section right below the banner of /explore-collections/<slug>: heading + paragraph with a
// rounded photo, then a strip of four features. Everything is editable in Sanity > Collections >
// "2b · Intro (below banner)"; empty fields use the built-in content of lib/collectionIntro.ts.
export default function CollectionIntro({
  slug,
  heading,
  headingGold,
  text,
  image,
  imageAlt,
  hotspot,
  features,
  fallbackImage,
  fallbackImageAlt,
  fallbackHotspot,
}: Props) {
  const d = getIntroDefaults(slug);

  const h = heading?.trim() || d?.heading || "";
  // the built-in gold part only goes with the built-in heading
  const gold = heading?.trim() ? headingGold?.trim() : headingGold?.trim() || d?.gold;
  const body = text?.trim() || d?.text || "";
  const cards = (features ?? []).filter((f) => f?.title?.trim());
  const items = cards.length > 0 ? cards : d?.features ?? [];

  const photo = image || fallbackImage;
  const photoAlt = image ? imageAlt : fallbackImageAlt;
  const photoHotspot = image ? hotspot : fallbackHotspot;

  if (!h && !body && !photo && items.length === 0) return null;

  const parts = h ? titleParts(h, gold) : [];

  return (
    <section
      style={{ backgroundColor: INTRO_BG }}
      className="relative isolate overflow-hidden py-14 lg:py-20"
    >
      <LeafAccent corner="top-right" />
      <LeafAccent corner="bottom-left" />

      <div className="mx-auto w-full max-w-[1338px] px-6 lg:px-12">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="min-w-0">
            <span aria-hidden className="mb-6 block h-[3px] w-14 rounded-full bg-[#D68921]" />
            {h && (
              <h2
                className={`${playfair.className} max-w-full break-words text-3xl font-bold leading-[1.15] tracking-[-0.01em] text-[#2F1200] sm:text-4xl lg:text-[2.6rem]`}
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
              <p className="mt-6 max-w-[560px] text-[15px] leading-[1.8] text-[#2F1200]/80 lg:text-base">
                {body}
              </p>
            )}
          </div>

          {photo && (
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl bg-[#e9d9c2] shadow-[0_18px_40px_-18px_rgba(47,18,0,0.45)]">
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
        </div>

        {items.length > 0 && (
          <ul className="mt-12 grid overflow-hidden rounded-3xl bg-white/45 shadow-[0_10px_30px_-18px_rgba(47,18,0,0.35)] sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
            {items.map((f, i) => (
              <li
                key={f._key ?? `${f.title}-${i}`}
                className="flex min-w-0 flex-col items-center border-t border-[#D68921]/25 px-6 py-7 text-center first:border-t-0 sm:border-t-0 sm:[&:nth-child(n+3)]:border-t lg:border-t-0 lg:border-l lg:first:border-l-0 lg:[&:nth-child(n+3)]:border-t-0"
              >
                {f.customIcon ? (
                  <Image
                    src={f.customIcon}
                    alt={f.customIconAlt || ""}
                    width={44}
                    height={44}
                    className="h-11 w-11 object-contain"
                  />
                ) : (
                  <ExpertiseIcon name={f.icon} className="h-10 w-10 text-[#B8651B]" />
                )}
                <h3 className="mt-4 break-words text-[17px] font-semibold leading-snug text-[#2F1200]">
                  {f.title}
                </h3>
                {f.description && (
                  <p className="mt-2 max-w-[260px] text-sm leading-relaxed text-[#2F1200]/70">
                    {f.description}
                  </p>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
