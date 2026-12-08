import Image from "next/image";
import Link from "next/link";
import { playfair } from "@/app/fonts";
import { hotspotStyle, type Hotspot } from "@/lib/collections";
import { titleParts } from "@/lib/expertisePages";

type Props = {
  eyebrow?: string | null;
  heading?: string | null;
  /** part of the heading shown in gold (empty: the last two words) */
  headingGold?: string | null;
  text?: string | null;
  buttonLabel?: string | null;
  link?: string | null;
  image?: string | null;
  imageAlt?: string | null;
  hotspot?: Hotspot;
  /** used while no CTA photo is uploaded */
  fallbackImage?: string | null;
  fallbackImageAlt?: string | null;
  fallbackHotspot?: Hotspot;
};

const PANEL = "#301200";

// "Let's talk" call to action at the bottom of /explore-collections/<slug>: dark teak panel on the
// left, full-bleed photo on the right. Editable in Sanity > Collections > "6 · Call to action".
export default function CollectionCtaBanner({
  eyebrow,
  heading,
  headingGold,
  text,
  buttonLabel,
  link,
  image,
  imageAlt,
  hotspot,
  fallbackImage,
  fallbackImageAlt,
  fallbackHotspot,
}: Props) {
  const href = link || "/contact-us";
  const external = /^https?:\/\//i.test(href);
  const label = eyebrow?.trim() || "Let’s talk";
  const parts = titleParts(
    heading?.trim() || "Start your project with Royal Grain.",
    headingGold,
  );

  const photo = image || fallbackImage || null;
  const photoAlt = image ? imageAlt : fallbackImageAlt;
  const photoHotspot = image ? hotspot : fallbackHotspot;

  const btnCls =
    "group/btn inline-flex shrink-0 items-center gap-2 rounded-full bg-[#D68921] px-7 py-3 text-sm font-semibold text-[#2B1000] shadow-[0_10px_24px_-12px_rgba(214,137,33,0.7)] transition-colors duration-300 hover:bg-[#E3A035] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E3A035]";
  const content = (
    <>
      {buttonLabel?.trim() || "Let’s Talk"}
      <span
        aria-hidden
        className="transition-transform duration-300 group-hover/btn:translate-x-1 motion-reduce:transition-none"
      >
        →
      </span>
    </>
  );

  return (
    <section className="relative isolate overflow-hidden bg-[#FBF1E4] py-12 lg:py-16">
      {/* soft leaf in the top-left corner: behind the card, clipped by the section, hidden on small screens */}
      <Image
        src="/leaves/leaf-2.webp"
        alt=""
        aria-hidden
        width={1000}
        height={946}
        className="pointer-events-none absolute left-0 top-0 -z-10 hidden w-36 select-none opacity-70 md:block lg:w-44"
        style={{
          WebkitMaskImage:
            "radial-gradient(ellipse 110% 110% at 0% 0%, #000 50%, transparent 100%)",
          maskImage:
            "radial-gradient(ellipse 110% 110% at 0% 0%, #000 50%, transparent 100%)",
        }}
      />

      <div className="mx-auto max-w-[1338px] px-6 lg:px-12">
        <div
          style={{ backgroundColor: PANEL }}
          className={`grid overflow-hidden rounded-3xl shadow-[0_30px_60px_-28px_rgba(47,18,0,0.55)] ${
            photo ? "lg:grid-cols-2" : ""
          }`}
        >
          <div className="flex min-w-0 flex-col items-start justify-center p-8 sm:p-10 lg:p-14">
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#D68921]">
              {label}
            </p>
            <h2
              className={`${playfair.className} mt-4 max-w-[560px] break-words text-3xl font-bold leading-[1.1] tracking-tight text-[#F5E6D3] lg:text-[2.5rem]`}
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
            <p className="mt-5 max-w-[520px] text-[13.5px] leading-[1.75] text-[#EADBC8] sm:text-sm">
              {text ||
                "Talk to our team to plan the right piece for your space, budget and style."}
            </p>

            <div className="mt-8">
              {external ? (
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={btnCls}
                >
                  {content}
                </a>
              ) : (
                <Link href={href} className={btnCls}>
                  {content}
                </Link>
              )}
            </div>
          </div>

          {photo && (
            <div className="relative min-h-[240px] w-full sm:min-h-[320px] lg:min-h-full">
              <Image
                src={photo}
                alt={photoAlt || ""}
                fill
                sizes="(min-width: 1024px) 640px, 100vw"
                style={hotspotStyle(photoHotspot)}
                className="object-cover"
              />
              {/* warm dark-brown blend into the left panel (top edge when stacked) */}
              <div
                aria-hidden
                className="cta-seam pointer-events-none absolute inset-0"
              />
              <style>{`
                .cta-seam{background:linear-gradient(to bottom,#301200 0%,rgba(48,18,0,0) 30%)}
                @media (min-width:1024px){.cta-seam{background:linear-gradient(to right,#301200 0%,rgba(48,18,0,.55) 8%,rgba(48,18,0,0) 26%)}}
              `}</style>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
