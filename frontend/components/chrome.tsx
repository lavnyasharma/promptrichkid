'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'
import type { MenuLink } from '@/lib/types'
import { BagCount } from './actions'

const on = (path: string, to: string) => (to === '/' ? path === '/' : path === to || path.startsWith(`${to}/`)) ? 'on' : ''
/* eslint-disable @next/next/no-img-element */
export function Header({ links, more }: { links: MenuLink[]; more: { name: string; links: MenuLink[] }[] }) {
  const path = usePathname(), menu = useRef<HTMLDetailsElement>(null)
  useEffect(() => { if (menu.current) menu.current.open = false }, [path])
  useEffect(() => {
    const shut = (e: Event) => { const m = menu.current; if (m && (e instanceof KeyboardEvent ? e.key === 'Escape' : !m.contains(e.target as Node))) m.open = false }
    document.addEventListener('click', shut); document.addEventListener('keydown', shut)
    return () => { document.removeEventListener('click', shut); document.removeEventListener('keydown', shut) }
  }, [])
  return <header className="top"><div className="wrap bar">
    <Link className="logo" href="/" aria-label="FreeFirst home"><img src="/brand/logo.svg" alt="FreeFirst" height={42} /></Link>
    <nav aria-label="Main">{links.map((l) => <Link key={l.to} href={l.to} className={on(path, l.to)}>{l.label}</Link>)}
      <details className="more-menu" ref={menu}><summary>More</summary><div>{more.map((g) => <div key={g.name}><b>{g.name}</b>{g.links.map((l) => <Link key={l.to} href={l.to}>{l.label}</Link>)}</div>)}</div></details></nav>
    <Link className="btn small bag" href="/backpack">Backpack <BagCount /></Link>
  </div></header>
}
export function PhoneMenu({ links }: { links: MenuLink[] }) {
  const path = usePathname()
  return <nav className="tabs" aria-label="Quick menu">{links.map((l) => <Link key={l.to} href={l.to} className={on(path, l.to)}>{l.label}</Link>)}</nav>
}
