import { revalidateTag } from 'next/cache'
import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from 'payload'

/**
 * Invalidate Next.js cache tags. `revalidateTag` only works inside a Next.js
 * request (admin panel, route handlers). Scripts and the worker run outside
 * one, so failures there are ignored; the worker will call the internal
 * revalidate endpoint instead (M2).
 */
export const revalidateTags = (tags: string[]) => {
  for (const tag of tags) {
    try {
      revalidateTag(tag, { expire: 0 })
    } catch {
      // outside a Next.js request context
    }
  }
}

export const revalidateAfterChange =
  (tags: (doc: Record<string, unknown>) => string[]): CollectionAfterChangeHook =>
  ({ doc, req }) => {
    if (!req.context?.skipRevalidate) revalidateTags(tags(doc))
    return doc
  }

export const revalidateAfterDelete =
  (tags: (doc: Record<string, unknown>) => string[]): CollectionAfterDeleteHook =>
  ({ doc, req }) => {
    if (!req.context?.skipRevalidate) revalidateTags(tags(doc))
    return doc
  }
