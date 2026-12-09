import Image from "next/image";
import { playfair } from "@/app/fonts";
import CollectionIcon from "@/components/collection/CollectionIcon";
import { titleParts } from "@/lib/expertisePages";

type Item = {
  _key: string;
  title?: string | null;
  description?: string | null;
  icon?: unknown;
  /** uploaded icon / image (preferred over `icon`) */
  iconImage?: string | null;
};

const SVG =
  '<svg viewBox="0 0 64 64" fill="none" stroke="#E0A247" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">';

// Gold line-art icons, used for cards whose icon has not been entered in Sanity:
// stacked logs, a craftsman planing timber, a house with sofa, plant and pendant lamp
const GOLD_ICONS = [
  `${SVG}<path d="M31 15h13a8 8 0 0 1 0 16H31"/><path d="M23 34h14a8 8 0 0 1 0 16H23"/><path d="M42 34h4a8 8 0 0 1 0 16h-4"/><circle cx="31" cy="23" r="8"/><circle cx="31" cy="23" r="4.8"/><circle cx="31" cy="23" r="1.6"/><circle cx="19" cy="42" r="8"/><circle cx="19" cy="42" r="4.8"/><circle cx="19" cy="42" r="1.6"/><circle cx="39" cy="42" r="8"/><circle cx="39" cy="42" r="4.8"/><circle cx="39" cy="42" r="1.6"/></svg>`,
  `${SVG}<circle cx="37" cy="11" r="5.5"/><path d="M33 8c1-3 6-4 8-1"/><path d="M33 17c-7 3-13 11-15 20l-3 10"/><path d="M41 17c4 5 8 11 11 18"/><path d="M26 28c-3 6-5 11-5 19M44 23c4 2 7 5 8 8"/><path d="M10 51h46M14 51v-5h38v5"/><path d="M33 46l5-5h13"/><path d="M52 38c3-2 5 0 4 3"/></svg>`,
  `${SVG}<path d="M8 31 32 10l24 21"/><path d="M45 20v-7h6v13"/><path d="M13 28v26M51 28v26"/><path d="M6 54h52"/><path d="M32 17v7"/><path d="M28 31a4 4 0 0 1 8 0z"/><path d="M23 50v-6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v6M21 50h22M25 50v3M39 50v3"/><path d="M19 50V40M19 44c-3-1-5-4-5-6 3 0 5 3 5 6zM19 42c3-1 5-4 5-6-3 0-5 3-5 6z"/><rect x="45" y="44" width="5" height="6"/></svg>`,
];

// Shown until the strengths are entered in Sanity, so the section never disappears
const DEFAULT_ITEMS: Item[] = [
  {
    _key: "teak",
    title: "100% Pure Teakwood",
    description:
      "Authentic, premium solid teakwood selected for lasting strength and natural beauty.",
  },
  {
    _key: "craft",
    title: "Master Craftsmanship",
    description:
      "Rooted in traditional craft, refined with modern precision by skilled artisans.",
  },
  {
    _key: "bespoke",
    title: "Bespoke Interiors",
    description:
      "Custom-built furniture and interiors, thoughtfully tailored to your space.",
  },
];

// Editable in Sanity > Collections > "7 · Why Choose" (this collection) or, for every
// collection at once, Explore Collections Page > "Shared: Why Choose".
export default function WhyChooseSection({
  heading,
  headingGold,
  items,
}: {
  heading?: string | null;
  headingGold?: string | null;
  items?: Item[] | null;
}) {
  const fromCms = (items ?? []).filter((i) => i?.title?.trim());
  const cards = fromCms.length > 0 ? fromCms : DEFAULT_ITEMS;
  // "Royal Grain" (the last two words) is gold, as on every other heading
  const parts = titleParts(
    heading?.trim() || "Why Choose Royal Grain",
    headingGold,
  );

  return (
    <section
      aria-labelledby="why-choose-heading"
      className="relative isolate overflow-hidden bg-[#FBF1E4] py-16 lg:py-24"
    >
      {/* soft leaf branch in the top-left corner: behind the content, clipped by the section,
          hidden on small screens (same artwork as the other corner accents) */}
      <Image
        src="/leaves/leaf-2.webp"
        alt=""
        aria-hidden
        width={1000}
        height={946}
        priority={false}
        className="pointer-events-none absolute left-0 top-0 -z-10 hidden w-40 select-none opacity-75 md:block lg:w-56 xl:w-64"
        style={{
          WebkitMaskImage:
            "radial-gradient(ellipse 110% 110% at 0% 0%, #000 50%, transparent 100%)",
          maskImage:
            "radial-gradient(ellipse 110% 110% at 0% 0%, #000 50%, transparent 100%)",
        }}
      />

      <div className="mx-auto max-w-[1338px] px-6 lg:px-12">
        <h2
          id="why-choose-heading"
          className={`${playfair.className} break-words text-center text-3xl font-bold leading-[1.1] tracking-tight text-[#2C1508] sm:text-4xl lg:whitespace-nowrap lg:text-[2.75rem]`}
        >
          {parts.map((p, i) =>
            p.gold ? (
              <span key={i} className="text-[#C67D1B]">
                {p.text}
              </span>
            ) : (
              <span key={i}>{p.text}</span>
            ),
          )}
        </h2>

        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-7">
          {cards.map((c, i) => (
            <li
              key={c._key}
              className="relative flex min-w-0 flex-col items-center overflow-hidden rounded-2xl border border-[#C67D1B]/80 bg-[linear-gradient(145deg,#341503_0%,#2D1102_55%,#260E01_100%)] px-6 py-9 text-center shadow-[0_24px_40px_-20px_rgba(38,14,1,0.75)] lg:px-8 lg:py-11"
            >
              {/* warm light flare from the top-left corner */}
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_75%_at_0%_0%,rgba(224,162,71,0.38)_0%,rgba(224,162,71,0.1)_38%,transparent_65%)]"
              />
              {/* brighter gold edge along the top and left */}
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 rounded-2xl border border-transparent border-l-[#EDBB6B]/80 border-t-[#EDBB6B]/80"
              />
              <CollectionIcon
                src={c.iconImage || c.icon || GOLD_ICONS[i % GOLD_ICONS.length]}
                className="relative h-16 w-16"
              />
              <span
                aria-hidden
                className="relative mt-3 h-px w-36 bg-gradient-to-r from-transparent via-[#D4933B] to-transparent"
              />
              <h3 className="relative mt-6 break-words text-[18px] font-semibold leading-snug text-[#F5E6D3] lg:text-[20px]">
                {c.title}
              </h3>
              {c.description && (
                <p className="relative mx-auto mt-3 max-w-[320px] text-[13.5px] leading-[1.65] text-[#EADBC8] lg:text-[14px]">
                  {c.description}
                </p>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
