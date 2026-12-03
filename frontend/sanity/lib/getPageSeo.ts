import { cacheLife, cacheTag } from "next/cache";
import { client } from "./client";
import { pageSeoQuery } from "./queries";
import type { SeoData } from "./seo";

/** What the page itself says (hero heading / text / image): the source for automatic SEO */
export type PageSeoContent = {
  heading?: string | null;
  description?: string | string[] | null;
  image?: string | null;
} | null;

/**
 * SEO fields of a one-document page, e.g. getPageSeo('about').
 * Cached like the other fetchers and refreshed by the "seo" tag
 * (see app/api/revalidate/route.ts).
 */
export async function getPageSeo(
  type: string,
): Promise<{ seo: SeoData; content?: PageSeoContent } | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag("seo");

  return client.fetch(pageSeoQuery, { type });
}
