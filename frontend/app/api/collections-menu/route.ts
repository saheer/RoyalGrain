import { NextResponse } from "next/server";
import { getCollectionsList } from "@/sanity/lib/getCollections";
import { FALLBACK_COLLECTIONS } from "@/lib/collections";

// Feeds the "Explore Collections" dropdown in the header (fetched on first hover).
// Uses the same cached Sanity fetcher as /explore-collections, so it refreshes with the
// "collections" tag. Built-in collections are returned until some exist in Sanity.
export async function GET() {
  let items: { _id: string; title: string; slug: string; image?: string | null; imageAlt?: string | null; hotspot?: { x: number; y: number } | null }[] = [];
  try {
    const list = (await getCollectionsList()) ?? [];
    items = list
      .filter((c: { slug?: string; title?: string }) => c?.slug && c?.title)
      .map(
        (c: {
          _id: string;
          title: string;
          slug: string;
          image?: string | null;
          imageAlt?: string | null;
          hotspot?: { x: number; y: number } | null;
          menuImage?: string | null;
          menuImageAlt?: string | null;
          menuHotspot?: { x: number; y: number } | null;
        }) => ({
          _id: c._id,
          title: c.title,
          slug: c.slug,
          // dedicated dropdown photo first, then the card photo
          image: c.menuImage ?? c.image ?? null,
          imageAlt: c.menuImage ? (c.menuImageAlt ?? null) : (c.imageAlt ?? null),
          hotspot: c.menuImage ? (c.menuHotspot ?? null) : (c.hotspot ?? null),
        }),
      );
  } catch {
    // fall through to the built-in list
  }
  if (items.length === 0) {
    items = FALLBACK_COLLECTIONS.map((c) => ({
      _id: c._id,
      title: c.title,
      slug: c.slug,
      image: c.image ?? null,
      imageAlt: c.imageAlt ?? null,
      hotspot: c.hotspot ?? null,
    }));
  }
  return NextResponse.json(
    items.map((c) => ({
      id: c._id,
      title: c.title,
      href: `/explore-collections/${c.slug}`,
      image: c.image ?? null,
      imageAlt: c.imageAlt ?? null,
      hotspot: c.hotspot ?? null,
    })),
  );
}
