import Image from "next/image";
import LeafAccent from "@/components/LeafAccent";
import { SmartLink, ArrowIcon } from "@/components/FeaturedParts";
import { titleParts } from "@/lib/expertisePages";
import { hotspotStyle } from "@/lib/collections";
import { playfair } from "@/app/fonts";

type Step = {
  _key?: string | null;
  number?: string | null;
  title?: string | null;
  description?: string | null;
};

type Props = {
  heading?: string | null;
  accent?: string | null;
  subheading?: string | null;
  body?: string | null;
  buttonLabel?: string | null;
  buttonLink?: string | null;
  image?: string | null;
  imageAlt?: string | null;
  hotspot?: { x: number; y: number } | null;
  steps?: Step[] | null;
};

// Managed in Sanity ("Our Expertise Page" > "The Art Behind Our Craft"). These values are the
// fallback shown until that document has its own text.
const DEFAULTS = {
  heading: "The Art Behind Our Craft",
  accent: "Our Craft",
  subheading: "Thoughtful design. Honest materials. Exceptional craftsmanship.",
  body: "At Royal Grain, every creation begins with an idea and takes shape through careful planning, skilled craftsmanship and an eye for detail. We bring together traditional woodworking knowledge and contemporary design to create spaces that stand the test of time.",
  buttonLabel: "Our Design Philosophy",
  buttonLink: "/design-guide",
  steps: [
    {
      number: "01",
      title: "Understanding Your Vision",
      description:
        "Every project begins with understanding your ideas, lifestyle, preferences and the purpose behind the space.",
    },
    {
      number: "02",
      title: "Thoughtful Design Planning",
      description:
        "We carefully consider proportions, materials, functionality and aesthetics to create designs that feel naturally yours.",
    },
    {
      number: "03",
      title: "Precision in Every Detail",
      description:
        "Skilled artisans bring each design to life through precise measurements, traditional joinery and meticulous woodworking.",
    },
    {
      number: "04",
      title: "Finishing That Lasts",
      description:
        "Every detail is refined with care, ensuring a beautiful finish, lasting durability and timeless appeal.",
    },
  ] as Step[],
};

export default function CraftSection({
  heading,
  accent,
  subheading,
  body,
  buttonLabel,
  buttonLink,
  image,
  imageAlt,
  hotspot,
  steps,
}: Props) {
  const title = heading?.trim() || DEFAULTS.heading;
  // The default gold part only goes with the default heading
  const gold = accent?.trim() || (heading?.trim() ? null : DEFAULTS.accent);
  const list = (steps ?? []).filter(
    (s) => s?.title?.trim() && s?.description?.trim(),
  );
  const items = list.length > 0 ? list : DEFAULTS.steps;

  return (
    <section
      id="our-craft"
      aria-labelledby="craft-heading"
      className="relative isolate scroll-mt-24 overflow-hidden bg-[#FCF1E2] py-16 lg:py-24"
    >
      <LeafAccent corner="top-right" variant={3} />

      <div className="mx-auto max-w-[1338px] px-6 lg:px-12">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:gap-14">
          <div>
            <span aria-hidden className="mb-7 block h-[3px] w-14 rounded-full bg-[#D68921]" />
            <h2
              id="craft-heading"
              className={`${playfair.className} text-4xl font-bold leading-[1.08] tracking-[-0.01em] text-[#2F1200] sm:text-5xl lg:text-[3.4rem]`}
            >
              {titleParts(title, gold).map((p, i) =>
                p.gold ? (
                  <span key={i} className="block text-[#D68921]">
                    {p.text.trim()}
                  </span>
                ) : (
                  <span key={i}>{p.text}</span>
                ),
              )}
            </h2>
            <p
              className={`${playfair.className} mt-7 max-w-[30rem] text-xl font-bold leading-snug text-[#2F1200] lg:text-[1.65rem]`}
            >
              {subheading?.trim() || DEFAULTS.subheading}
            </p>
            <p className="mt-5 max-w-[34rem] text-[15px] leading-[1.75] text-[#432115]">
              {body?.trim() || DEFAULTS.body}
            </p>
            <SmartLink
              href={buttonLink?.trim() || DEFAULTS.buttonLink}
              className="group/cta mt-8 inline-flex items-center gap-2.5 rounded-full border border-[#D68921] px-7 py-3.5 text-sm font-semibold text-[#2F1200] transition-colors duration-300 hover:bg-[#D68921] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D68921]"
            >
              {buttonLabel?.trim() || DEFAULTS.buttonLabel}
              <ArrowIcon className="h-4 w-4 transition-transform duration-300 group-hover/cta:translate-x-1" />
            </SmartLink>
          </div>

          <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-[#5a2d14] via-[#3b1a08] to-[#280F01]">
            {image && (
              <Image
                src={image}
                alt={imageAlt || ""}
                fill
                sizes="(min-width: 1024px) 55vw, 100vw"
                style={hotspotStyle(hotspot)}
                className="object-cover"
              />
            )}
          </div>
        </div>

        {/* 01 - 04: thin vertical dividers between columns on desktop */}
        <ol className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-x-0">
          {items.map((s, i) => (
            <li
              key={s._key ?? `${s.title}-${i}`}
              className={`min-w-0 ${i > 0 ? "lg:border-l lg:border-[#D68921]/50" : ""} ${
                i > 0 ? "lg:pl-8" : "lg:pr-8"
              } lg:pr-8`}
            >
              <span
                className={`${playfair.className} block text-5xl font-bold leading-none text-[#D68921]`}
              >
                {s.number?.trim() || String(i + 1).padStart(2, "0")}
              </span>
              <h3
                className={`${playfair.className} mt-4 text-[1.35rem] font-bold leading-snug text-[#2F1200]`}
              >
                {s.title}
              </h3>
              <p className="mt-3 text-[15px] leading-[1.7] text-[#432115]">
                {s.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
