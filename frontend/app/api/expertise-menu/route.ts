import { NextResponse } from "next/server";
import { getExpertiseIndex } from "@/sanity/lib/getExpertisePage";
import { EXPERTISE_PAGES } from "@/lib/expertisePages";

// Feeds the "Our Expertise" dropdown in the header (fetched on first hover): the built-in five
// pages plus any page added in Sanity, with the banner photo when one is uploaded.
export async function GET() {
  let list = await getExpertiseIndex().catch(() => null);
  if (!list || list.length === 0) {
    list = EXPERTISE_PAGES.map((p) => ({
      slug: p.slug,
      label: p.label,
      description: p.bannerCopy,
      icon: p.menuIcon,
    }));
  }
  return NextResponse.json(
    list.map((e) => ({
      id: e.slug,
      title: e.label,
      href: `/our-expertise/${e.slug}`,
      image: e.image ?? null,
      imageAlt: e.imageAlt ?? null,
      hotspot: e.hotspot ?? null,
      icon: e.icon,
    })),
  );
}
