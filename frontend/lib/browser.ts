'use client'
import { useEffect, useState, useSyncExternalStore } from 'react'
import type { SearchIndex } from './types'

// Saved on this device only
const cacheOf = new Map<string, { raw: string | null; value: unknown[] }>(), none: unknown[] = []
const read = (key: string) => {
  let raw: string | null = null
  try { raw = localStorage.getItem(key) } catch {}
  const old = cacheOf.get(key)
  if (old && old.raw === raw) return old.value
  let value: unknown[] = none
  try { const v = JSON.parse(raw || '[]'); if (Array.isArray(v)) value = v } catch {}
  cacheOf.set(key, { raw, value })
  return value
}
const listen = (f: () => void) => { addEventListener('storage', f); addEventListener('ff-saved', f); return () => { removeEventListener('storage', f); removeEventListener('ff-saved', f) } }
export function useSaved<T>(key: string) {
  const value = useSyncExternalStore(listen, () => read(key), () => none) as T[]
  const toggle = (x: T) => {
    const now = read(key) as T[], on = !now.includes(x)
    try { localStorage.setItem(key, JSON.stringify(on ? [...now, x] : now.filter((y) => y !== x))) } catch {}
    dispatchEvent(new Event('ff-saved'))
    return on
  }
  return [value, toggle] as const
}
export const toast = (text: string) => dispatchEvent(new CustomEvent('ff-toast', { detail: text }))
export async function copy(text: string, done = 'Copied') {
  try { await navigator.clipboard.writeText(text); toast(done) } catch { toast('Could not copy. Select the text instead') }
}
let index: Promise<SearchIndex> | null = null
const loadIndex = () => (index ||= fetch('/search-index').then((r) => { if (!r.ok) throw new Error('No index'); return r.json() }).catch((e) => { index = null; throw e }))
export function useSearchIndex(on: boolean) {
  const [data, set] = useState<SearchIndex | null>(null), [failed, fail] = useState(false)
  useEffect(() => { if (!on) return; let live = true; loadIndex().then((d) => live && set(d), () => live && fail(true)); return () => { live = false } }, [on])
  return { data, failed }
}
