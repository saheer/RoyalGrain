import Image from "next/image";
import { playfair } from "@/app/fonts";
import { DEFAULT_SOCIAL_LINKS, SOCIAL_ICONS } from "@/components/social";
import { getFooterContent } from "@/sanity/lib/getFooter";

type SocialLink = { platform?: string | null; url?: string | null };

// Fields of "Instagram Feed > Stay Connected Banner" in the Studio; every one is optional
export type StayConnectedContent = {
  headingPrefix?: string | null;
  headingHighlight?: string | null;
  subtitle?: string | null;
  instagramButtonLabel?: string | null;
  instagramUrl?: string | null;
  facebookButtonLabel?: string | null;
  facebookUrl?: string | null;
  youtubeButtonLabel?: string | null;
  youtubeUrl?: string | null;
  footerCaption?: string | null;
} | null;

// Shown while the matching field is empty
const DEFAULTS = {
  headingPrefix: "Stay Connected with",
  headingHighlight: "Royal Grain",
  subtitle:
    "Follow our journey for fresh inspiration, workshop moments and a closer look at the craftsmanship behind every creation.",
  instagramButtonLabel: "Follow on Instagram",
  facebookButtonLabel: "Follow on Facebook",
  youtubeButtonLabel: "Subscribe on YouTube",
  footerCaption: "Discover more from Royal Grain Woodcraft & Interiors.",
};

const PLATFORMS = ["instagram", "facebook", "youtube"] as const;

function Rule({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`h-0.5 rounded-full bg-[#D68921] ${className}`}
    />
  );
}

// "Stay Connected with Royal Grain" banner. Wording and links come from the "Instagram Feed"
// document; an empty link falls back to "Footer (all pages)", the same one the footer icons use.
export default async function StayConnectedSection({
  data,
}: {
  data?: StayConnectedContent;
}) {
  const text = (key: keyof typeof DEFAULTS) =>
    data?.[key]?.trim() || DEFAULTS[key];
  const headingHighlight = text("headingHighlight");

  const content = await getFooterContent().catch(() => null);
  const saved: SocialLink[] = content?.footer?.socialLinks ?? [];

  const urlFor = (platform: (typeof PLATFORMS)[number]) => {
    const own = data?.[`${platform}Url`]?.trim();
    if (own) return own;
    const matches = (l: SocialLink) =>
      l.platform?.toLowerCase() === platform && !!l.url?.trim();
    return (
      saved.find(matches) ?? DEFAULT_SOCIAL_LINKS.find(matches)
    )?.url?.trim();
  };

  return (
    <section
      aria-labelledby="stay-connected-heading"
      className="relative isolate overflow-hidden bg-gradient-to-b from-[#FEF8F0] to-[#FDF2E2] px-6 pb-20 text-center text-[#2F1200] md:pb-24"
    >
      {/* Leaf corners, behind the content */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 select-none"
      >
        <Image
          src="/leaves/leaf-1.webp"
          alt=""
          width={1000}
          height={722}
          sizes="(min-width: 1280px) 256px, 160px"
          className="absolute bottom-6 right-0 h-auto w-24 opacity-70 mix-blend-multiply md:w-40 xl:w-64"
        />
      </div>

      {/* Gold wave along the bottom edge */}
      <svg
        aria-hidden
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-16 w-full md:h-24"
      >
        <path
          d="M0 30C260 100 520 124 820 100S1260 40 1440 62V120H0Z"
          fill="#F6E2C0"
          opacity="0.35"
        />
        <path
          d="M0 16C250 92 540 118 830 96S1240 34 1440 48"
          fill="none"
          stroke="#D68921"
          strokeWidth="1.5"
          opacity="0.75"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <div className="mx-auto max-w-4xl">
        <div className="flex items-center justify-center gap-6">
          <Rule className="hidden w-12 shrink-0 lg:block xl:w-24" />
          <h2
            id="stay-connected-heading"
            className={`${playfair.className} text-3xl font-bold leading-tight tracking-tight md:text-[2.6rem]`}
          >
            {text("headingPrefix")}{" "}
            {/* a short highlight stays on one line; a long one may wrap */}
            <span
              className={`text-[#C87F1E] ${headingHighlight.length <= 16 ? "whitespace-nowrap" : ""}`}
            >
              {headingHighlight}
            </span>
          </h2>
          <Rule className="hidden w-12 shrink-0 lg:block xl:w-24" />
        </div>

        <p
          className={`${playfair.className} mx-auto mt-4 max-w-2xl text-balance text-[17px] leading-relaxed text-[#432115] md:text-xl`}
        >
          {text("subtitle")}
        </p>

        <ul className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row sm:flex-wrap md:gap-6">
          {PLATFORMS.map((platform) => {
            const label = text(`${platform}ButtonLabel`);
            const url = urlFor(platform);
            const brand = SOCIAL_ICONS[platform];
            if (!url) return null;
            return (
              <li key={platform} className="w-full max-w-xs sm:w-auto">
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${playfair.className} flex min-h-16 items-center gap-4 rounded-full border border-[#D68921]/70 bg-[#FFFBF5] py-2.5 pl-5 pr-7 text-[17px] font-semibold shadow-[0_10px_24px_-14px_rgba(120,70,10,0.45)] transition duration-300 hover:-translate-y-0.5 hover:border-[#D68921] hover:shadow-[0_14px_28px_-14px_rgba(120,70,10,0.6)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D68921] motion-reduce:transition-none motion-reduce:hover:translate-y-0`}
                >
                  <span
                    aria-hidden
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white ${brand.bg}`}
                  >
                    <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current">
                      {brand.icon}
                    </svg>
                  </span>
                  <span>
                    {label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>

        {/* Lotus divider */}
        <div
          aria-hidden
          className="mt-9 flex items-center justify-center gap-3"
        >
          <Rule className="w-20 opacity-80 md:w-24" />
          <svg viewBox="0 0 64 32" className="h-7 w-14 fill-[#D68921]">
            <path d="M32 2C26 10 25 20 32 30c7-10 6-20 0-28Z" />
            <path
              d="M14 12c1 11 7 17 16 18-1-10-7-16-16-18ZM50 12c-1 11-7 17-16 18 1-10 7-16 16-18Z"
              opacity="0.85"
            />
            <path
              d="M3 23c6 8 16 10 25 8-7-7-16-10-25-8ZM61 23c-6 8-16 10-25 8 7-7 16-10 25-8Z"
              opacity="0.7"
            />
          </svg>
          <Rule className="w-20 opacity-80 md:w-24" />
        </div>

        <p
          className={`${playfair.className} mt-3 text-[16px] text-[#432115] md:text-lg`}
        >
          {text("footerCaption")}
        </p>
      </div>
    </section>
  );
}
