import {createClient} from 'next-sanity'

const baseClient = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2024-01-01',
  //useCdn: process.env.NODE_ENV === 'production',
  useCdn: false,
})

// A short Sanity outage (502/503/504, a dropped connection) during `next build` would otherwise
// fail the whole deployment. Every fetch is retried twice with a short backoff before giving up.
const RETRIES = 2
const BACKOFF_MS = [500, 1500]
const RETRYABLE_STATUS = new Set([502, 503, 504])
const RETRYABLE_CODES = new Set(['ECONNRESET', 'ETIMEDOUT', 'ECONNREFUSED', 'EAI_AGAIN', 'UND_ERR_SOCKET'])

type ErrorLike = {
  statusCode?: number
  status?: number
  response?: {statusCode?: number; status?: number}
  code?: string
  message?: string
}

function isTransient(error: unknown): boolean {
  const e = (error ?? {}) as ErrorLike
  const status = e.statusCode ?? e.status ?? e.response?.statusCode ?? e.response?.status
  if (status !== undefined) return RETRYABLE_STATUS.has(status)
  if (e.code && RETRYABLE_CODES.has(e.code)) return true
  return /\b(502|503|504)\b|ECONNRESET|ETIMEDOUT|fetch failed|socket hang up/i.test(e.message ?? '')
}

async function withRetry<T>(run: () => Promise<T>): Promise<T> {
  for (let attempt = 0; ; attempt++) {
    try {
      return await run()
    } catch (error) {
      if (attempt >= RETRIES || !isTransient(error)) throw error
      await new Promise((resolve) => setTimeout(resolve, BACKOFF_MS[attempt] ?? 1500))
    }
  }
}

// Same client as before (same type, same calls everywhere); only `fetch` retries.
export const client = new Proxy(baseClient, {
  get(target, prop) {
    const value = Reflect.get(target, prop, target)
    if (prop === 'fetch') {
      return (...args: unknown[]) =>
        withRetry(() => (value as (...a: unknown[]) => Promise<unknown>).apply(target, args))
    }
    return typeof value === 'function' ? value.bind(target) : value
  },
})
