import type { MetadataRoute } from "next";
import { SITE_URL } from "@/sanity/lib/seo";
import { getCollectionsList } from "@/sanity/lib/getCollections";
import { getExpertiseIndex } from "@/sanity/lib/getExpertisePage";
import { getGuideSlugs } from "@/sanity/lib/getDesignGuide";
import { FALLBACK_COLLECTIONS } from "@/lib/collections";
import { EXPERTISE_PAGES } from "@/lib/expertisePages";

// The legal pages are placeholders marked "noindex" (see their page.tsx), and a noindex page
// must not be listed in a sitemap. Set this to true when the real texts are published and
// `noIndex` is removed from those pages.
const LIST_LEGAL_PAGES = false;

const STATIC_PAGES: { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/about-us", priority: 0.8 },
  { path: "/explore-collections", priority: 0.9 },
  { path: "/our-expertise", priority: 0.9 },
  { path: "/instagram-feed", priority: 0.6 },
  { path: "/design-guide", priority: 0.7 },
  { path: "/contact-us", priority: 0.8 },
];

type Entry = { slug?: string | null; updatedAt?: string | null };

// "  /Some-Slug " -> "some-slug"-safe path piece; empty when unusable
const cleanSlug = (v?: string | null) =>
  (v ?? "").trim().replace(/^\/+|\/+$/g, "");

// Valid ISO date or nothing. Undated pages get NO lastModified on purpose: stamping them with
// "now" would change on every request, and Google ignores a lastmod that is always today.
const dateOf = (v?: string | null) => {
  const d = v ? new Date(v) : null;
  return d && !Number.isNaN(d.getTime()) ? d : undefined;
};

function sectionEntries(
  base: string,
  list: Entry[],
  priority: number,
): MetadataRoute.Sitemap {
  return list.flatMap((e) => {
    const slug = cleanSlug(e.slug);
    return slug
      ? [
          {
            url: `${SITE_URL}${base}/${encodeURIComponent(slug)}`,
            lastModified: dateOf(e.updatedAt),
            priority,
          },
        ]
      : [];
  });
}

// /sitemap.xml: static pages + every collection, expertise page and Design Guide post.
//  - Collections: the Sanity list, exactly what /explore-collections, the menu and the footer
//    show; the built-in collections only while Sanity has none.
//  - Expertise: getExpertiseIndex() already = the built-in five + any page added in Sanity.
//  - Empty or repeated slugs are dropped.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [collections, expertise, guide] = await Promise.all([
    getCollectionsList().catch(() => null),
    getExpertiseIndex().catch(() => null),
    getGuideSlugs().catch(() => null),
  ]);

  const collectionList: Entry[] = collections?.length
    ? collections
    : FALLBACK_COLLECTIONS;
  const expertiseList: Entry[] = expertise?.length ? expertise : EXPERTISE_PAGES;

  const entries: MetadataRoute.Sitemap = [
    ...STATIC_PAGES.map((p) => ({
      url: p.path === "/" ? `${SITE_URL}/` : `${SITE_URL}${p.path}`,
      priority: p.priority,
    })),
    ...sectionEntries("/explore-collections", collectionList, 0.7),
    ...sectionEntries("/our-expertise", expertiseList, 0.7),
    ...sectionEntries("/design-guide", guide ?? [], 0.5),
  ];

  if (LIST_LEGAL_PAGES) {
    entries.push(
      { url: `${SITE_URL}/privacy-policy`, priority: 0.2 },
      { url: `${SITE_URL}/terms-and-conditions`, priority: 0.2 },
    );
  }

  // one entry per URL
  return Array.from(new Map(entries.map((e) => [e.url, e])).values());
}
