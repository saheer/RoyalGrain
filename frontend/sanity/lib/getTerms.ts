import {cacheLife, cacheTag} from 'next/cache'
import {groq} from 'next-sanity'
import {client} from './client'
import {seoFragment} from './queries'
import type {SeoData} from './seo'

const termsQuery = groq`
  *[_id == "termsAndConditions"][0]{
    title,
    lastUpdated,
    content,
    ${seoFragment}
  }
`

export type Terms = {
  title?: string | null
  lastUpdated?: string | null
  content?: unknown[] | null
  seo?: SeoData
} | null

// Cached like the other fetchers; busted by the "termsAndConditions" tag
// (see app/api/revalidate/route.ts).
export async function getTerms(): Promise<Terms> {
  'use cache'
  cacheLife('minutes')
  cacheTag('termsAndConditions')

  return client.fetch(termsQuery)
}
