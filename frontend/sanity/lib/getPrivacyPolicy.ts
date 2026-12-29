import {cacheLife, cacheTag} from 'next/cache'
import {groq} from 'next-sanity'
import {client} from './client'
import {seoFragment} from './queries'
import type {SeoData} from './seo'

const privacyPolicyQuery = groq`
  *[_id == "privacyPolicy"][0]{
    title,
    effectiveDate,
    content,
    ${seoFragment}
  }
`

export type PrivacyPolicy = {
  title?: string | null
  effectiveDate?: string | null
  content?: unknown[] | null
  seo?: SeoData
} | null

// Cached like the other fetchers; busted by the "privacyPolicy" tag
// (see app/api/revalidate/route.ts).
export async function getPrivacyPolicy(): Promise<PrivacyPolicy> {
  'use cache'
  cacheLife('minutes')
  cacheTag('privacyPolicy')

  return client.fetch(privacyPolicyQuery)
}
