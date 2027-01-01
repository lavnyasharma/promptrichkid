'use client'
// Google Analytics and AdSense. Nothing from Google loads until the visitor presses Allow.
// The IDs come from the CMS (Site settings). With no IDs there is no banner and no Google code.
import Link from 'next/link'
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import type { GoogleIds } from '@/lib/types'

type Choice = '' | 'yes' | 'no'
type Win = Window & { dataLayer?: unknown[]; adsbygoogle?: unknown[]; globalPrivacyControl?: boolean }
const key = 'ffCookies', win = () => window as unknown as Win
const read = (): Choice => {
  try { const v = localStorage.getItem(key); if (v === 'yes' || v === 'no') return v } catch {}
  return (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl ? 'no' : '' // The browser already said no
}
const listen = (f: () => void) => { addEventListener('ff-cookies', f); addEventListener('storage', f); return () => { removeEventListener('ff-cookies', f); removeEventListener('storage', f) } }
const useChoice = () => useSyncExternalStore<Choice | null>(listen, read, () => null)
function addScript(id: string, src: string) {
  if (document.getElementById(id)) return
  const s = Object.assign(document.createElement('script'), { id, src, async: true, crossOrigin: 'anonymous' })
  document.head.append(s)
}
function forget() {
  for (const name of document.cookie.split(';').map((c) => c.split('=')[0].trim()).filter((n) => /^(_ga|_gid|__gads|__gpi|__eoi|_gcl)/.test(n)))
    for (const domain of ['', `;domain=${location.hostname}`, `;domain=.${location.hostname.split('.').slice(-2).join('.')}`]) document.cookie = `${name}=;path=/;max-age=0${domain}`
}
function choose(v: 'yes' | 'no') {
  const before = read()
  try { localStorage.setItem(key, v) } catch {}
  if (v === 'no') { forget(); if (before === 'yes') return location.reload() } // A reload removes Google code that is already running
  dispatchEvent(new Event('ff-cookies'))
}

export function CookieChoice({ ids }: { ids: GoogleIds }) {
  const choice = useChoice(), [open, setOpen] = useState(false)
  // Google can write a cookie again while the page closes, so clear them once more after the reload
  useEffect(() => { if (choice === 'no') forget() }, [choice])
  useEffect(() => {
    if (choice !== 'yes' || !ids.analytics) return
    const w = win()
    if (document.getElementById('ff-ga')) return
    w.dataLayer = w.dataLayer || []
    // Google only reads the real "arguments" object here, not an array
    function gtag(..._: unknown[]) { w.dataLayer!.push(arguments) } // eslint-disable-line prefer-rest-params
    const ads = ids.ads ? 'granted' : 'denied'
    gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: ads, ad_user_data: ads, ad_personalization: ads })
    gtag('js', new Date()); gtag('config', ids.analytics)
    addScript('ff-ga', `https://www.googletagmanager.com/gtag/js?id=${ids.analytics}`)
  }, [choice, ids])
  useEffect(() => { const f = () => setOpen(true); addEventListener('ff-cookies-open', f); return () => removeEventListener('ff-cookies-open', f) }, [])
  if (choice === null || (!ids.analytics && !ids.ads) || (choice !== '' && !open)) return null
  const why = [ids.analytics && 'count visits', ids.ads && 'show ads that help keep FreeFirst free'].filter(Boolean).join(' and ')
  const pick = (v: 'yes' | 'no') => { setOpen(false); choose(v) }
  return <section className="cookie" aria-label="Cookie choice"><p>Can we use Google cookies to {why}? The site works the same if you say no. <Link href="/privacy">Read more</Link></p>
    <div><button type="button" className="btn small ghost" onClick={() => pick('no')}>No thanks</button><button type="button" className="btn small" onClick={() => pick('yes')}>Allow</button></div></section>
}
export const CookieButton = () => <button type="button" className="cookie-open" onClick={() => dispatchEvent(new Event('ff-cookies-open'))}>Cookie choices</button>

// One labelled ad. It takes no space until ads are set up and the visitor has allowed them.
export function AdSpot({ ids }: { ids: GoogleIds }) {
  const choice = useChoice(), box = useRef<HTMLModElement>(null), on = choice === 'yes' && Boolean(ids.ads && ids.slot)
  useEffect(() => {
    if (!on || !box.current || box.current.dataset.asked) return
    box.current.dataset.asked = '1'
    addScript('ff-ads', `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-${ids.ads}`)
    const w = win(); (w.adsbygoogle = w.adsbygoogle || []).push({})
  }, [on, ids])
  return on ? <aside className="ad" aria-label="Advertisement"><small>Advertisement</small><ins ref={box} className="adsbygoogle" style={{ display: 'block' }} data-ad-client={`ca-${ids.ads}`} data-ad-slot={ids.slot} data-ad-format="auto" data-full-width-responsive="true" /></aside> : null
}
