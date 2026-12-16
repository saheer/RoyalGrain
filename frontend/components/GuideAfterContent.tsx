import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { playfair } from "@/app/fonts";
import ExpertiseIcon from "@/components/ExpertiseIcon";
import { hotspotPosition } from "@/components/GuideCard";
import PortableTextBody from "@/components/PortableTextBody";

type Hotspot = { x: number; y: number } | null | undefined;

export type GuideAfterPost = {
  showcase?: {
    image?: string | null;
    alt?: string | null;
    hotspot?: Hotspot;
    caption?: string | null;
  }[];
  showcaseImages?: {
    _key?: string;
    image?: string | null;
    alt?: string | null;
    hotspot?: Hotspot;
    caption?: string | null;
  }[];
  tipsMode?: "none" | "tips" | "content" | null;
  tipsHeading?: string | null;
  tipsIntro?: string | null;
  tipsItems?: {
    _key?: string;
    icon?: string | null;
    iconImage?: string | null;
    title?: string | null;
    description?: string | null;
  }[];
  tipsContent?: unknown[] | null;
  tipsClosing?: string | null;
  ctaHide?: boolean | null;
  ctaEyebrow?: string | null;
  ctaHeading?: string | null;
  ctaText?: string | null;
  ctaButtonLabel?: string | null;
  ctaLink?: string | null;
};

// Presets of the "Icon" dropdown in Sanity (Design Guide > tips). The first three are drawn here,
// the others come from ExpertiseIcon.
const CARE_ICONS: Record<string, ReactNode> = {
  drop: <path d="M12 3c3.5 4.4 6 7.5 6 10.5a6 6 0 0 1-12 0C6 10.5 8.5 7.4 12 3z" />,
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6" />
    </>
  ),
  brush: (
    <>
      <path d="M14.5 4.5 19.5 9.5 11 18l-5-5z" />
      <path d="M6 13c-1.8.3-3 1.7-3 4 0 1.8-.6 2.8-1 3.5 3.5.4 7-.6 8-3.5" />
    </>
  ),
};

function TipIcon({ name, image }: { name?: string | null; image?: string | null }) {
  if (image) {
    return (
      <Image src={image} alt="" width={28} height={28} className="h-7 w-7 object-contain" />
    );
  }
  if (name && CARE_ICONS[name]) {
    return (
      <svg
        viewBox="0 0 24 24"
        className="h-7 w-7"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        {CARE_ICONS[name]}
      </svg>
    );
  }
  return <ExpertiseIcon name={name || "leaf"} className="h-7 w-7" />;
}

const DEFAULT_CTA = {
  eyebrow: "Crafted with heritage",
  heading: "Where Craftsmanship Meets Royal Elegance.",
  text: "Discover timeless teakwood pieces, handcrafted in Kerala and made to be treasured for generations.",
  button: "Explore Collections",
  link: "/contact-us",
};

// Everything below the article of a Design Guide post: two showcase photos, the tips strip (or
// free paragraphs), a closing paragraph and the dark call-to-action banner. Each part only
// appears when it has content; the banner has built-in defaults.
export default function GuideAfterContent({ post }: { post: GuideAfterPost }) {
  // Only photos that are really uploaded: the two fixed slots first, then the older list
  const photos = [...(post.showcase ?? []), ...(post.showcaseImages ?? [])]
    .filter((s) => s?.image)
    .slice(0, 2);
  const tips = (post.tipsItems ?? []).filter((t) => t?.title?.trim());
  const content = post.tipsContent ?? [];
  // "None" hides the section; posts saved before the selector existed use what they have
  const mode =
    post.tipsMode ?? (tips.length ? "tips" : content.length ? "content" : "none");
  const heading = mode === "none" ? undefined : post.tipsHeading?.trim();
  const intro = mode === "none" ? undefined : post.tipsIntro?.trim();
  const closing = post.tipsClosing?.trim();

  const hasTips = mode === "tips" && tips.length > 0;
  const hasContent = mode === "content" && content.length > 0;
  const hasSection = !!heading || !!intro || hasTips || hasContent;

  const cta = {
    eyebrow: post.ctaEyebrow?.trim() || DEFAULT_CTA.eyebrow,
    heading: post.ctaHeading?.trim() || DEFAULT_CTA.heading,
    text: post.ctaText?.trim() || DEFAULT_CTA.text,
    button: post.ctaButtonLabel?.trim() || DEFAULT_CTA.button,
    link: post.ctaLink?.trim() || DEFAULT_CTA.link,
  };
  const external = /^https?:\/\//i.test(cta.link);
  const btnCls =
    "inline-flex shrink-0 items-center gap-2 rounded-full bg-[#D68921] px-7 py-3 text-sm font-semibold text-[#2B1000] transition-colors duration-300 hover:bg-[#E3A035] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E3A035]";
  const btnInner = (
    <>
      {cta.button}
      <span aria-hidden>→</span>
    </>
  );

  const perRow = tips.length === 3 || tips.length >= 5 ? 3 : tips.length === 1 ? 1 : 2;
  const cols = tips.length === 3 || tips.length >= 5 ? "sm:grid-cols-3" : tips.length === 1 ? "" : "sm:grid-cols-2";

  return (
    <div className="mx-auto max-w-[1040px] px-6">
      {photos.length > 0 && (
        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {photos.map((p, i) => (
            <figure key={i} className="min-w-0">
              <div className="relative aspect-[2/1] overflow-hidden rounded-xl bg-[#EBD3AE]">
                <Image
                  src={p.image!}
                  alt={p.alt || p.caption || ""}
                  fill
                  sizes="(min-width: 1090px) 496px, (min-width: 640px) 45vw, 100vw"
                  style={hotspotPosition(p.hotspot)}
                  className="object-cover"
                />
              </div>
              {p.caption?.trim() && (
                <figcaption className="mt-3 break-words text-center text-[14px] leading-snug text-[#432115]/80">
                  {p.caption.trim()}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      )}

      {hasSection && (
        <section className="mt-14">
          {heading && (
            <h2
              className={`${playfair.className} break-words text-[1.7rem] font-bold leading-tight text-[#2F1200] lg:text-[2rem]`}
            >
              {heading}
            </h2>
          )}
          {intro && (
            <p className="mt-3 max-w-[680px] text-[17px] leading-[1.8] text-[#432115]">{intro}</p>
          )}

          {hasTips && (
            <ul
              className={`mt-6 grid overflow-hidden rounded-2xl border border-[#EBD3AE] bg-[#FBF1E4]/80 ${cols}`}
            >
              {tips.map((t, i) => (
                <li
                  key={t._key ?? i}
                  className={`${i >= perRow ? "sm:border-t sm:border-[#EBD3AE] " : ""}${i % perRow === 0 ? "sm:before:hidden " : ""}relative flex min-w-0 flex-col items-center px-6 py-7 text-center before:absolute before:inset-x-10 before:top-0 before:h-px before:bg-[#EBD3AE] first:before:hidden sm:before:inset-x-auto sm:before:bottom-6 sm:before:left-0 sm:before:top-6 sm:before:h-auto sm:before:w-px`}
                >
                  <span className="flex h-10 w-10 items-center justify-center text-[#6B2E0F]">
                    <TipIcon name={t.icon} image={t.iconImage} />
                  </span>
                  <h3
                    className={`${playfair.className} mt-3 break-words text-[1.15rem] font-bold leading-snug text-[#2F1200]`}
                  >
                    {t.title}
                  </h3>
                  {t.description?.trim() && (
                    <p className="mt-2 max-w-[220px] break-words text-[13.5px] leading-[1.6] text-[#432115]/85">
                      {t.description.trim()}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          )}

          {hasContent && (
            <div className={`max-w-[680px] ${heading || intro ? "mt-6" : ""}`}>
              <PortableTextBody value={content} />
            </div>
          )}
        </section>
      )}

      {closing && (
        <p className="mt-10 max-w-[680px] whitespace-pre-line text-[17px] leading-[1.9] text-[#432115]">
          {closing}
        </p>
      )}

      {!post.ctaHide && (
        <aside className="mt-14 flex flex-col items-start gap-7 rounded-2xl bg-[#301200] px-7 py-8 shadow-[0_18px_40px_-24px_rgba(47,18,0,0.6)] sm:px-10 md:flex-row md:items-center md:justify-between">
          <div className="flex min-w-0 items-center gap-5">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#D68921]/70 text-[#D68921]">
              <ExpertiseIcon name="tree" className="h-7 w-7" />
            </span>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#D68921]">
                {cta.eyebrow}
              </p>
              <h2
                className={`${playfair.className} mt-2 break-words text-2xl font-bold leading-tight text-[#FBF1E4] lg:text-[1.9rem]`}
              >
                {cta.heading}
              </h2>
              <p className="mt-2 max-w-[560px] text-sm leading-[1.7] text-[#EADBC8]">{cta.text}</p>
            </div>
          </div>
          {external ? (
            <a href={cta.link} target="_blank" rel="noopener noreferrer" className={btnCls}>
              {btnInner}
            </a>
          ) : (
            <Link href={cta.link} className={btnCls}>
              {btnInner}
            </Link>
          )}
        </aside>
      )}
    </div>
  );
}
