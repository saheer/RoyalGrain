import {cacheLife, cacheTag} from 'next/cache'
import {client} from './client'
import {
  collectionBySlugQuery,
  collectionSlugsQuery,
  collectionsListQuery,
  exploreCollectionsPageQuery,
} from './queries'

// Same pattern as the other fetchers, with a shorter refresh: content is re-checked at most 30 s
// after an edit, even when the revalidate webhook is not connected, and the "collections" tag
// still refreshes it instantly (see app/api/revalidate/route.ts).
// Keep `expire` at 5 minutes or more: with cacheComponents, a cache that expires sooner (the
// built-in 'seconds' profile) is treated as runtime data and breaks prerendering.

export async function getExploreCollectionsPage() {
  'use cache'
  cacheLife({stale: 30, revalidate: 30, expire: 3600})
  cacheTag('collections')
  return client.fetch(exploreCollectionsPageQuery)
}

export async function getCollectionsList() {
  'use cache'
  cacheLife({stale: 30, revalidate: 30, expire: 3600})
  cacheTag('collections')
  return client.fetch(collectionsListQuery)
}

// One collection, or null when the slug doesn't exist
export async function getCollection(slug: string) {
  'use cache'
  cacheLife({stale: 30, revalidate: 30, expire: 3600})
  cacheTag('collections')
  return client.fetch(collectionBySlugQuery, {slug})
}

export async function getCollectionSlugs(): Promise<{slug: string}[]> {
  'use cache'
  cacheLife({stale: 30, revalidate: 30, expire: 3600})
  cacheTag('collections')
  return client.fetch(collectionSlugsQuery)
}