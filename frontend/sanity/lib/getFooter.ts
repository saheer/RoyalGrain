import {cacheLife, cacheTag} from 'next/cache'
import {client} from './client'
import {collectionsListQuery, expertisePagesListQuery, footerQuery} from './queries'
import {buildExpertiseIndex} from '@/lib/expertisePages'

// Cached like the other fetchers; busted by the "footer" tag
// (see app/api/revalidate/route.ts).
export async function getFooter() {
  'use cache'
  cacheLife('minutes')
  cacheTag('footer')

  return client.fetch(footerQuery)
}

// Everything the site footer shows, in ONE cache entry: the Footer document, every expertise page
// and every collection. A single entry (instead of three nested ones with different lifetimes) keeps
// the footer part of the static shell under cacheComponents, and it is refreshed by any of the
// three tags (see app/api/revalidate/route.ts).
// A failed fetch throws on purpose: errors are never cached, and the Footer then falls back to its
// built-in defaults instead of keeping a half-empty list for an hour.
export async function getFooterContent() {
  'use cache'
  cacheLife({stale: 300, revalidate: 300, expire: 3600})
  cacheTag('footer', 'ourExpertise', 'collections')

  const [footer, expertiseDocs, collections] = await Promise.all([
    client.fetch(footerQuery),
    client.fetch(expertisePagesListQuery),
    client.fetch(collectionsListQuery),
  ])

  return {
    footer: footer ?? null,
    expertise: buildExpertiseIndex(expertiseDocs).map((p) => ({label: p.label, slug: p.slug})),
    collections: ((collections ?? []) as {title?: string; slug?: string}[])
      .filter((c) => c?.slug && c?.title)
      .map((c) => ({title: c.title as string, slug: c.slug as string})),
  }
}
