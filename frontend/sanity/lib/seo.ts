import type { Metadata } from "next";

export const SITE_NAME = "Royal Grain Woodcraft & Interiors";
const BRAND_SHORT = "Royal Grain";

// Public address of the site, used for canonical URLs, sitemap, robots, JSON-LD and social images.
// ONE host only: the www address, because that is where /sitemap.xml is served from. It must be
// the same host Vercel uses as the primary domain (the other host should 308-redirect to it) and
// the same host as the Search Console property. Never a *.vercel.app address.
// NEXT_PUBLIC_SITE_URL overrides it (staging only). If it is set in Vercel, it must ALSO be the
// www address, or remove it there.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.royalgrainwoodcraft.in"
).replace(/\/+$/, "");

// Used when neither Sanity nor the page provides anything
export const DEFAULT_TITLE =
  "Royal Grain Woodcraft & Interiors | Custom Teak Furniture & Interiors";
export const DEFAULT_DESCRIPTION =
  "Custom teakwood furniture, carved doors, wardrobes and complete home interiors by Royal Grain Woodcraft & Interiors in Malappuram, Kerala.";
export const DEFAULT_KEYWORDS = [
  "custom teakwood furniture",
  "teak doors Kerala",
  "wardrobes",
  "home interiors Kerala",
  "woodworking Malappuram",
  "Royal Grain Woodcraft & Interiors",
];

/** Absolute URL of a path on this site, e.g. "/about-us" */
export const absoluteUrl = (path: string) =>
  /^https?:\/\//i.test(path)
    ? path
    : `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

/** Plain text from a string, a list of strings or Portable Text blocks (anything with `text`). */
export function plainText(input: unknown): string {
  const parts: string[] = [];
  const walk = (node: unknown) => {
    if (!node) return;
    if (typeof node === "string") parts.push(node);
    else if (Array.isArray(node)) node.forEach(walk);
    else if (typeof node === "object") {
      const n = node as {
        _type?: string;
        text?: unknown;
        description?: unknown;
        children?: unknown;
      };
      if (n._type === "block" || n.children) walk(n.children);
      else if (typeof n.text === "string") parts.push(n.text);
      else if (typeof n.description === "string") parts.push(n.description);
    }
  };
  walk(input);
  return parts.join(" ").replace(/\s+/g, " ").trim();
}

/** Shortens to about `max` characters, cutting at a word boundary, with an ellipsis. */
export function truncateAtWord(text: string, max = 160) {
  const t = text.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max - 1);
  const space = cut.lastIndexOf(" ");
  const base = space > max * 0.6 ? cut.slice(0, space) : cut;
  return `${base.replace(/[\s,;:.\-–—]+$/, "")}…`;
}

/** Adds the brand once ("Custom Furniture | Royal Grain"); skipped if present or too long. */
export function withBrand(title: string) {
  const t = title.replace(/\s+/g, " ").trim().replace(/[.\s]+$/, "");
  if (!t) return DEFAULT_TITLE;
  if (/royal grain/i.test(t)) return t;
  const withSuffix = `${t} | ${BRAND_SHORT}`;
  return withSuffix.length <= 65 ? withSuffix : t;
}

/** Shape returned by the `seo` projection in sanity/lib/queries.ts */
export type SeoData = {
  metaTitle?: string | null;
  metaDescription?: string | null;
  keywords?: string[] | null;
  noIndex?: boolean | null;
  noFollow?: boolean | null;
  ogImage?: string | null;
  ogImageAlt?: string | null;
  ogHotspot?: { x: number; y: number } | null;
} | null;

type Fallback = {
  /** Used when "Meta title" is empty in Sanity: the page's own title / heading. The brand is added if missing. */
  title?: string | null;
  /** Used when "Meta description" is empty: text, a list of strings or Portable Text (shortened to ~160 characters). */
  description?: unknown;
  /** Used when "Keywords" is empty; topped up with the site-wide keywords */
  keywords?: string[] | null;
  /** Used when no social sharing image is set (e.g. the post's main image) */
  image?: string | null;
  type?: "website" | "article";
  publishedTime?: string | null;
};

// Social networks want 1200 × 630. Sanity's image CDN can crop to that size
// (around the hotspot, when one is set), so editors can upload any size.
export function ogImageUrl(
  url: string,
  hotspot?: { x: number; y: number } | null,
) {
  if (!url.startsWith("https://cdn.sanity.io/")) return url;
  const params = new URLSearchParams({
    w: "1200",
    h: "630",
    fit: "crop",
    auto: "format",
  });
  if (hotspot) {
    params.set("crop", "focalpoint");
    params.set("fp-x", String(hotspot.x));
    params.set("fp-y", String(hotspot.y));
  }
  return `${url}?${params}`;
}

/**
 * Turns the Sanity SEO fields (plus fallbacks) into Next.js `Metadata`.
 * Anything left empty in Sanity falls back to `fallback`.
 */
export function buildMetadata({
  seo,
  fallback,
  path,
}: {
  seo?: SeoData;
  fallback: Fallback;
  /** Path of this page on the site, e.g. "/about-us" (used for the canonical URL) */
  path: string;
}): Metadata {
  // Manual values from Sanity win and are used exactly as typed
  // On the home page the brand must always be in the title and description, even when the
  // Sanity SEO fields are filled in without it.
  const isHome = path === "/";
  const hasBrand = (t?: string) => /royal grain woodcraft/i.test(t ?? "");
  const rawTitle = seo?.metaTitle?.trim();
  const manualTitle = isHome && rawTitle && !hasBrand(rawTitle) ? "" : rawTitle;
  const title =
    manualTitle ||
    (fallback.title?.trim() ? withBrand(fallback.title) : DEFAULT_TITLE);
  const rawDescription = seo?.metaDescription?.trim();
  const manualDescription =
    isHome && rawDescription && !hasBrand(rawDescription) ? "" : rawDescription;
  const resolvedDescription =
    manualDescription ||
    truncateAtWord(plainText(fallback.description)) ||
    DEFAULT_DESCRIPTION;
  const description =
    isHome && !hasBrand(resolvedDescription)
      ? DEFAULT_DESCRIPTION
      : resolvedDescription;
  const keywords = seo?.keywords?.length
    ? seo.keywords
    : Array.from(
        new Set([...(fallback.keywords ?? []), ...DEFAULT_KEYWORDS]),
      ).slice(0, 10);
  const url = absoluteUrl(path);

  const hasOwnImage = !!seo?.ogImage;
  const imageSource = seo?.ogImage || fallback.image;
  const images = imageSource
    ? [
        {
          url: ogImageUrl(imageSource, hasOwnImage ? seo?.ogHotspot : null),
          width: 1200,
          height: 630,
          alt: (hasOwnImage && seo?.ogImageAlt) || title,
        },
      ]
    : undefined;

  const index = !seo?.noIndex;
  const follow = !seo?.noFollow;

  const openGraph = {
    type: fallback.type ?? "website",
    siteName: SITE_NAME,
    title,
    description,
    url,
    locale: "en_IN",
    images,
    ...(fallback.type === "article" && fallback.publishedTime
      ? { publishedTime: fallback.publishedTime }
      : {}),
  } as NonNullable<Metadata["openGraph"]>;

  return {
    // `absolute`: the title is used exactly as typed in Sanity (no suffix added)
    title: { absolute: title },
    description,
    keywords,
    alternates: { canonical: url },
    robots: { index, follow },
    openGraph,
    twitter: {
      card: images ? "summary_large_image" : "summary",
      title,
      description,
      images: images?.map((i) => i.url),
    },
  };
}
