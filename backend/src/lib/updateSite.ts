import { after } from 'next/server'
import type { CollectionAfterChangeHook, CollectionAfterDeleteHook, GlobalAfterChangeHook, PayloadRequest } from 'payload'

// Tells the website which content changed, so it redraws the pages that use it.
// It waits until the save is finished. Asking sooner could make the site save the old version again.
async function updateSite(tag: string, req: PayloadRequest) {
  if (req.context.quiet || !process.env.FRONTEND_URL) return
  const log = (text: string) => req.payload.logger.error(text)
  try {
    after(() => queue(tag, log))
  } catch {
    await queue(tag, log) // Outside a web request, for example in a script
  }
}

// Quick edits are sent in turns. Two refreshes at once could mix old and new content.
const waiting = new Set<string>()
let working: Promise<void> | null = null
function queue(tag: string, log: (text: string) => void) {
  waiting.add(tag)
  return (working ||= send(log).finally(() => { working = null }))
}
async function send(log: (text: string) => void) {
  const site = process.env.FRONTEND_URL
  while (waiting.size) {
    const tags = [...waiting]
    waiting.clear()
    try {
      for (const tag of tags) {
        const r = await fetch(`${site}/api/revalidate`, { method: 'POST', headers: { 'content-type': 'application/json', 'x-site-secret': process.env.SITE_SECRET || '' }, body: JSON.stringify({ tag }), signal: AbortSignal.timeout(8000) })
        if (!r.ok) log(`The website did not accept the update for "${tag}" (${r.status})`)
      }
      // Make the site save a fresh copy now, while the CMS is awake. After this it can run without us.
      await fetch(`${site}/search-index`, { signal: AbortSignal.timeout(20000) })
    } catch {
      log(`Saved, but the website could not be reached to update: ${tags.join(', ')}`)
    }
  }
}

export const afterChange: CollectionAfterChangeHook = async ({ collection, doc, previousDoc, req }) => {
  const live = (d?: { _status?: string }) => !d?._status || d._status === 'published'
  if (live(doc) || (previousDoc?.id && live(previousDoc))) await updateSite(collection.slug, req)
  return doc
}
export const afterDelete: CollectionAfterDeleteHook = async ({ collection, doc, req }) => {
  await updateSite(collection.slug, req)
  return doc
}
export const afterGlobalChange: GlobalAfterChangeHook = async ({ global, doc, req }) => {
  await updateSite(global.slug, req)
  return doc
}
