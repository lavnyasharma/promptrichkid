'use client'
import { useEffect, useRef, useState } from 'react'
import { HomeSearch } from '../lists'

export function Hero({ heading, hint, play }: { heading: string; hint: string; play: [string, string][] }) {
  const slot = useRef<HTMLDivElement>(null), [flat, setFlat] = useState(false)
  useEffect(() => {
    let here = true
    // The 3D part loads after the page is ready. If it cannot run, the plain mascot shows.
    import('./playground.js').then((m) => { if (here && slot.current) m.mount(slot.current, play) }).catch(() => here && setFlat(true))
    return () => { here = false }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return <div className="toy"><div className="toy-top"><h1>{heading}</h1><HomeSearch hint={hint} /></div>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    {flat ? <img className="toy-flat" src="/brand/mascot/duo.webp" width={657} height={1150} alt="The FreeFirst mascot, a curly-haired kid in a hoodie with a small robot on his shoulder" /> : <div ref={slot} />}</div>
}
