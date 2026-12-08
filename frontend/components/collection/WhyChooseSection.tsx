import { playfair } from "@/app/fonts";
import CollectionIcon from "@/components/collection/CollectionIcon";
import LeafAccent from "@/components/LeafAccent";
import { titleParts } from "@/lib/expertisePages";

type Item = {
  _key: string;
  title?: string | null;
  description?: string | null;
  icon?: unknown;
};

const SVG =
  '<svg viewBox="0 0 64 64" fill="none" stroke="#D68921" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">';

// Gold line icons for cards whose icon has not been entered in Sanity (timber, craftsman, home)
const GOLD_ICONS = [
  `${SVG}<circle cx="22" cy="42" r="10"/><circle cx="22" cy="42" r="6"/><circle cx="22" cy="42" r="2"/><circle cx="42" cy="42" r="10"/><circle cx="42" cy="42" r="6"/><circle cx="42" cy="42" r="2"/><circle cx="32" cy="23" r="10"/><circle cx="32" cy="23" r="6"/><circle cx="32" cy="23" r="2"/></svg>`,
  `${SVG}<path d="M8 46h48M13 46l4-13h29l6 13"/><path d="M26 33c0-6 4-10 8-10h7"/><path d="M31 33l4 13"/><path d="M44 22c4-4 9-2 9 2s-5 5-9 2"/></svg>`,
  `${SVG}<path d="M8 30 32 10l24 20M14 27v27h36V27"/><path d="M23 47v-6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v6M21 47h22M25 47v4M39 47v4"/></svg>`,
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

export default function WhyChooseSection({
  heading,
  items,
}: {
  heading?: string | null;
  items?: Item[] | null;
}) {
  const fromCms = (items ?? []).filter((i) => i?.title?.trim());
  const cards = fromCms.length > 0 ? fromCms : DEFAULT_ITEMS;
  // "Royal Grain" (the last two words) is gold, as on every other heading
  const parts = titleParts(heading?.trim() || "Why Choose Royal Grain");

  return (
    <section
      aria-labelledby="why-choose-heading"
      className="relative isolate overflow-hidden bg-[#FEF8F0] py-16 lg:py-24"
    >
      <LeafAccent corner="top-right" />

      <div className="mx-auto max-w-[1338px] px-6 lg:px-12">
        <h2
          id="why-choose-heading"
          className={`${playfair.className} mx-auto max-w-[760px] break-words text-center text-3xl font-bold leading-[1.1] tracking-tight text-[#2F1200] lg:text-[2.75rem]`}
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

        {/* gold rule with a small diamond in the middle */}
        <div aria-hidden className="mt-5 flex items-center justify-center gap-3">
          <span className="h-px w-24 bg-[#D68921]/70 sm:w-40" />
          <span className="h-2.5 w-2.5 rotate-45 border border-[#D68921]" />
          <span className="h-px w-24 bg-[#D68921]/70 sm:w-40" />
        </div>

        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-6">
          {cards.map((c, i) => (
            <li
              key={c._key}
              className="flex min-w-0 flex-col items-center rounded-2xl border border-[#D68921]/60 bg-[linear-gradient(145deg,#4A1F08_0%,#301200_48%,#2A0F01_100%)] px-6 py-8 text-center shadow-[0_22px_40px_-22px_rgba(47,18,0,0.75)] transition-colors duration-300 hover:border-[#D68921] lg:px-8 lg:py-9"
            >
              <CollectionIcon
                src={c.icon || GOLD_ICONS[i % GOLD_ICONS.length]}
                className="h-14 w-14"
              />
              <span
                aria-hidden
                className="mt-4 h-px w-28 bg-gradient-to-r from-transparent via-[#D68921] to-transparent"
              />
              <h3 className="mt-5 break-words text-[15px] font-semibold text-[#F3DDB0]">
                {c.title}
              </h3>
              {c.description && (
                <p className="mx-auto mt-2 max-w-[300px] text-[13px] leading-[1.6] text-[#f2e9dd]/75">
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
