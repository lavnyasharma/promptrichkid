'use client'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { HomeSearch } from '../lists'

type Pay = { title: string; swaps: { slug: string; paid: string }[]; link: string; to: string }
export function Hero({ heading, hint, play, pay }: { heading: string; hint: string; play: [string, string][]; pay?: Pay }) {
  const slot = useRef<HTMLDivElement>(null), [flat, setFlat] = useState(false)
  useEffect(() => {
    let here = true
    // The 3D part loads after the page is ready. If it cannot run, the plain mascot shows.
    import('./playground.js').then((m) => { if (here && slot.current) m.mount(slot.current, play) }).catch(() => here && setFlat(true))
    return () => { here = false }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return <div className="toy"><div className="toy-top"><h1>{heading}</h1>
    {/* Phones only. Wider screens have the full picker just below. */}
    {pay && pay.swaps.length > 0 && <nav className="toy-pay" aria-label={pay.title}><p><strong>{pay.title}</strong> Tap to see free apps.</p><div>{pay.swaps.map((x) => <Link key={x.slug} className="chip" href={`/free/${x.slug}`}>{x.paid}</Link>)}{pay.link && pay.to && <Link className="chip" href={pay.to}>{pay.link}</Link>}</div></nav>}
    <HomeSearch hint={hint} /></div>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    {flat ? <img className="toy-flat" src="/brand/mascot/duo.webp" width={657} height={1150} alt="The FreeFirst mascot, a curly-haired kid in a hoodie with a small robot on his shoulder" /> : <div ref={slot} />}</div>
}
