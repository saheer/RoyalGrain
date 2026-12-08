import {cacheLife, cacheTag} from 'next/cache'
import {client} from './client'
import {
  collectionBySlugQuery,
  collectionSlugsQuery,
  collectionsListQuery,
  exploreCollectionsPageQuery,
} from './queries'

// Same pattern as the other fetchers, but with the short 'seconds' lifetime: an edit published in
// Studio shows up on the next reload or two, even when the revalidate webhook is not connected
// (local development, a missing SANITY_REVALIDATE_SECRET). The "collections" tag still refreshes
// everything instantly (see app/api/revalidate/route.ts).

export async function getExploreCollectionsPage() {
  'use cache'
  cacheLife('seconds')
  cacheTag('collections')
  return client.fetch(exploreCollectionsPageQuery)
}

export async function getCollectionsList() {
  'use cache'
  cacheLife('seconds')
  cacheTag('collections')
  return client.fetch(collectionsListQuery)
}

// One collection, or null when the slug doesn't exist
export async function getCollection(slug: string) {
  'use cache'
  cacheLife('seconds')
  cacheTag('collections')
  return client.fetch(collectionBySlugQuery, {slug})
}

export async function getCollectionSlugs(): Promise<{slug: string}[]> {
  'use cache'
  cacheLife('seconds')
  cacheTag('collections')
  return client.fetch(collectionSlugsQuery)
}