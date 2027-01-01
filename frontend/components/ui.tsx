// Small building blocks used on every page. They work on the server and in the browser.
import Link from 'next/link'
import { Fragment, type ReactNode } from 'react'
import { outside } from '@/lib/format'
import type { DeviceAi, LinkItem, Mcp, MenuLink, PostCard, Reel, Skill, Social, SwapCard, Tool, ToolCard } from '@/lib/types'
import { SaveButton } from './actions'

const shapes = [
  <circle key="0" cx="50" cy="50" r="48" />,
  <path key="1" d="M50 2c12 0 15 12 24 14s18 6 18 18-4 12-4 18 8 14 2 24-18 6-26 12-10 10-20 8-10-10-20-14S4 78 4 66s8-12 8-20S4 30 12 20s18-2 24-8S42 2 50 2Z" />,
  <rect key="2" x="4" y="4" width="92" height="92" rx="30" />,
  <path key="3" d="M50 0 61 17 79 9 83 29 100 36 90 52 100 69 82 75 78 94 60 86 48 100 37 85 18 92 16 72 0 64 10 48 1 30 20 26 25 7 42 15Z" />,
  <path key="4" d="M50 3a24 24 0 0 1 24 23 24 24 0 0 1 0 48 24 24 0 0 1-48 0 24 24 0 0 1 0-48A24 24 0 0 1 50 3Z" />,
]
const paints = [['#141412', '#FAF9F6'], ['#E3DDCC', '#141412'], ['#fff', '#141412'], ['#57534A', '#FAF9F6']]
// A drawn letter that stands in for a logo
export function Tile({ name, art, size = '' }: { name: string; art: number; size?: '' | 's' | 'l' }) {
  const [fill, ink] = paints[art % 4]
  return (
    <svg className={`tile ${size}`} viewBox="0 0 100 100" aria-hidden="true">
      <g fill={fill} stroke="#141412" strokeWidth={art % 4 === 2 ? 3 : 0}>{shapes[art % 5]}</g>
      <text x="50" y="67" textAnchor="middle" fontSize="50" fontWeight="900" fill={ink}>{[...name][0]?.toUpperCase()}</text>
    </svg>
  )
}
/* eslint-disable @next/next/no-img-element */
export const Face = ({ mood, className = '' }: { mood: string; className?: string }) => <span className={`face ${className}`}><img src={`/brand/mascot/${mood}.webp`} alt="" /></span>

// A link that knows if it stays on the site
export function To({ to, children, ...rest }: { to: string; children: ReactNode; className?: string; 'aria-label'?: string }) {
  return outside(to) ? <a href={to} target="_blank" rel="noopener" {...rest}>{children}</a> : <Link href={to} {...rest}>{children}</Link>
}
// Turns **bold** and [links](/tools) from the CMS into real text. Nothing else gets through.
export function Rich({ text }: { text: string }) {
  return <>{text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\((?:\/|https:\/\/|mailto:)[^)\s]*\))/g).map((part, i) => {
    const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part)
    if (link) return <To key={i} className="more" to={link[2]}>{link[1]}</To>
    if (/^\*\*.+\*\*$/.test(part)) return <strong key={i}>{part.slice(2, -2)}</strong>
    return <Fragment key={i}>{part}</Fragment>
  })}</>
}
export const Points = ({ items }: { items: string[] }) => <ul className="plain">{items.map((p, i) => <li key={i}><Rich text={p} /></li>)}</ul>

export const Head = ({ title, line, more, to }: { title: string; line?: string; more?: string; to?: string }) => (
  <div className="head"><div><h2>{title}</h2>{line && <p className="muted">{line}</p>}</div>{more && to && <To className="more" to={to}>{more}</To>}</div>
)
export const Title = ({ title, line, mood, children }: { title: ReactNode; line?: ReactNode; mood?: string; children?: ReactNode }) => (
  <div className="title">{mood && <Face mood={mood} />}<div><h1>{title}</h1>{line && <p>{line}</p>}{children}</div></div>
)
export const Price = ({ price }: { price: string }) => <span className={`price ${price === 'Free' ? 'free' : ''}`}>{price === 'Free' ? 'Free' : 'Free plan'}</span>

export const Card = ({ t }: { t: ToolCard }) => (
  <article className="card">
    <div className="row"><Tile name={t.name} art={t.art} /><SaveButton slug={t.slug} name={t.name} /></div>
    <h3><Link href={`/tools/${t.slug}`}>{t.name}</Link></h3><p>{t.line}</p>
    <div className="end"><Price price={t.price} /><span className="muted">{t.category}</span></div>
  </article>
)
export const Grid = ({ tools }: { tools: ToolCard[] }) => <div className="grid">{tools.map((t) => <Card key={t.slug} t={t} />)}</div>
export const ToolRow = ({ t }: { t: Pick<Tool, 'slug' | 'name' | 'art' | 'category' | 'price'> }) => (
  <Link href={`/tools/${t.slug}`}><Tile name={t.name} art={t.art} size="s" /><span><strong>{t.name}</strong><small>{t.category}, {t.price === 'Free' ? 'free' : 'free plan'}</small></span></Link>
)
export const Fan = ({ tools }: { tools: Pick<Tool, 'slug' | 'name' | 'art'>[] }) => <div className="fan">{tools.map((t) => <Tile key={t.slug} name={t.name} art={t.art} />)}</div>
export const Swaps = ({ items }: { items: SwapCard[] }) => (
  <div className="swaps">{items.map((s) => <Link key={s.slug} className="swap" href={`/free/${s.slug}`}><s>{s.paid}</s><strong>{s.best}</strong><span className="muted">{s.job}</span></Link>)}</div>
)
export const Posts = ({ items }: { items: PostCard[] }) => (
  <div className="posts">{items.map((p) => (
    <Link key={p.slug} className="post" href={`/blog/${p.slug}`}>
      <span className={`cover c${p.n % 3}`}>{p.picture ? <img src={`/_next/image?url=${encodeURIComponent(p.picture.url)}&w=828&q=75`} alt={p.picture.alt} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <Tile name={p.cover} art={[2, 1, 0][p.n % 3] + 4 * p.n} />}</span>
      <small>{p.cat}, {p.mins} min read</small><h3>{p.title}</h3><p className="muted">{p.line}</p>
    </Link>
  ))}</div>
)
export const ReelCards = ({ items, all }: { items: Pick<Reel, 'slug' | 'title' | 'instagram' | 'cover' | 'n'>[]; all?: boolean }) => (
  <div className={all ? 'rls all' : 'rls'}>{items.map((r) => <Link key={r.slug} className={`rl r${r.n % 3}`} href={`/reels/${r.slug}`}><span className="tag">{r.instagram ? 'Reel' : 'Demo reel'}</span><h3>{r.title}</h3><Face mood={r.cover} /><span className="play" aria-hidden="true" /></Link>)}</div>
)
export const McpCard = ({ m }: { m: Mcp }) => (
  <article className="card">
    <div className="row"><Tile name={m.name} art={m.art} /><span className="pill">{m.auth === 'None' ? 'No sign-in' : m.auth === 'Optional' ? 'Sign-in optional' : 'Sign in'}</span></div>
    <h3><Link href={`/mcp/${m.slug}`}>{m.name}</Link></h3><p>{m.line}</p><div className="end"><span>{m.kind}</span><span className="muted">{m.cat}</span></div>
  </article>
)
export const SkillCard = ({ s }: { s: Skill }) => (
  <article className="card">
    <div className="row"><Tile name={s.name} art={s.n} /><span className="pill">{s.cat}</span></div>
    <h3><Link href={`/skills/${s.slug}`}>{s.name}</Link></h3><p>{s.line}</p><div className="end"><span className="muted">by {s.maker}</span></div>
  </article>
)
export const Links = ({ items }: { items: (LinkItem & { note?: string })[] }) => (
  <div className="lnks">{items.map((x) => (
    <a key={x.url} className="lnk" href={x.url} target="_blank" rel="noopener"><Tile name={x.name} art={x.art} size="s" /><span><strong>{x.name}</strong>{x.by && <small>by {x.by}{x.note}</small>}<span className="muted">{x.line}</span></span></a>
  ))}</div>
)
export const DeviceCards = ({ items }: { items: DeviceAi[] }) => (
  <div className="opts">{items.map((o) => (
    <article key={o.name} className="opt">
      <div className="row"><Tile name={o.name} art={o.art} /><span className="stamp">{o.beginner ? 'Good for beginners' : 'Some setup'}</span></div><h2>{o.name}</h2>
      <dl className="facts"><dt>You need</dt><dd>{o.device}</dd><dt>Cost</dt><dd>{o.cost}</dd><dt>Internet</dt><dd>{o.internet}</dd></dl>
      <a className="btn" href={o.url} target="_blank" rel="noopener">Learn more</a>
    </article>
  ))}</div>
)
const icons: Record<string, ReactNode> = {
  Instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4.2" /><path d="M17.2 6.8h.01" /></>,
  YouTube: <><rect x="2" y="5" width="20" height="14" rx="4.5" /><path d="m10 9 5 3-5 3Z" fill="currentColor" /></>,
  TikTok: <path d="M13 3v12.5a3.7 3.7 0 1 1-3.7-3.7M13 3c.4 3 2.5 5 5.5 5.2" />, X: <path d="m4 4 16 16M20 4 4 20" />, LinkedIn: <path d="M5 10v9M5 5.5v.01M10 19v-9M10 14c0-5 8-5.5 8 0v5" />,
}
export const Socials = ({ items }: { items: Social[] }) => <>{items.filter((s) => s.url).map(({ network, url }) => {
  const icon = <svg viewBox="0 0 24 24" aria-hidden="true">{icons[network]}</svg>
  return <a key={network} href={url} target="_blank" rel="noopener" aria-label={network}>{icon}</a>
})}</>
export function Follow({ social }: { social: Social[] }) {
  const url = social.find((s) => s.network === 'Instagram')?.url
  return url ? <a className="btn" href={url} target="_blank" rel="noopener"><svg className="ic" viewBox="0 0 24 24" aria-hidden="true">{icons.Instagram}</svg>Follow on Instagram</a> : null
}
export const InstagramIcon = () => <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">{icons.Instagram}</svg>
export const Nothing = ({ ask }: { ask: { url: string; label: string } }) => <><p><strong>Nothing found.</strong> Tell us your problem and we will look for a free tool.</p><a className="btn" href={ask.url} target="_blank" rel="noopener">{ask.label}</a></>
export type { MenuLink }
