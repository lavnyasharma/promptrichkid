// Draws the blocks an editor adds to a page in the CMS
import Link from 'next/link'
import type { ReactNode } from 'react'
import type { Site } from '@/lib/content'
import { postCard, swapCard } from '@/lib/content'
import type { PageEntry, RichNode } from '@/lib/types'
import { Countdown, MessageForm } from './actions'
import { Head, Points, Posts, Price, Rich, Swaps, Tile, Title, To } from './ui'

const lines = (s: unknown) => String(s || '').split('\n').map((x) => x.trim()).filter(Boolean)
const Text = ({ body }: { body: unknown }) => <>{lines(body).map((p, i) => <p key={i} style={i ? { marginTop: 12 } : undefined}><Rich text={p} /></p>)}</>
type Btn = { label: string; to: string; light?: boolean }
const Buttons = ({ items }: { items?: Btn[] }) => items?.length ? <div className="acts" style={{ marginTop: 28 }}>{items.map((b, i) => <To key={i} to={b.to} className={b.light ? 'btn ghost' : 'btn'}>{b.label}</To>)}</div> : null

export function Blocks({ site, page, list }: { site: Site; page: PageEntry; list?: ReactNode }) {
  const placed = page.layout.some((b) => b.blockType === 'list')
  return <>{!placed && list}{page.layout.map((b) => {
    const s = (k: string) => String(b[k] || ''), ids = (k: string) => (b[k] as number[]) || []
    switch (b.blockType) {
      case 'list': return <div key={b.id}>{list}</div>
      case 'text': return <div key={b.id} className="read flat" style={{ marginBottom: 30 }}>{s('heading') && <h2>{s('heading')}</h2>}{lines(b.body).map((p, i) => <p key={i} style={{ marginBottom: 12 }}><Rich text={p} /></p>)}</div>
      case 'note': return <div key={b.id} className="note"><Text body={b.body} /></div>
      case 'badge': return <p key={b.id} style={{ marginBottom: 24 }}><span className="stamp big">{s('label')}</span></p>
      case 'buttons': return <Buttons key={b.id} items={b.buttons as Btn[]} />
      case 'columns': return <div key={b.id} className="two" style={{ margin: '0 0 46px' }}>{((b.columns as { id: string; heading: string; body?: string; points?: string }[]) || []).map((c) => <div key={c.id}><h2>{c.heading}</h2>{c.body && <div style={{ marginTop: 14 }}><Text body={c.body} /></div>}{c.points && <Points items={lines(c.points)} />}</div>)}</div>
      // eslint-disable-next-line @next/next/no-img-element
      case 'mascot': return <div key={b.id} className="ask" style={{ margin: '10px 0 50px' }}><img src="/brand/mascot/badge.webp" alt="" width={280} height={280} /><div><h2>{s('heading')}</h2><Text body={b.body} /><Buttons items={b.buttons as Btn[]} /></div></div>
      case 'countdown': return <Countdown key={b.id} date={s('date')} before={s('before')} after={s('after')} />
      case 'swaps': return <section key={b.id} className="sub">{s('heading') && <h2>{s('heading')}</h2>}<Swaps items={site.pickIds.swaps(ids('items')).map(swapCard)} /></section>
      case 'articles': return <section key={b.id} style={{ paddingBottom: 0 }}>{s('heading') && <Head title={s('heading')} line={s('line')} />}<Posts items={site.pickIds.posts(ids('items')).map(postCard)} /></section>
      case 'agents': return <div key={b.id} className="split">
        <section><h2>MCP servers</h2><p>{s('serversText')}</p><div className="rows one">{site.pickIds.mcp(ids('servers')).map((m) => <Link key={m.slug} href={`/mcp/${m.slug}`}><Tile name={m.name} art={m.art} size="s" /><span><strong>{m.name}</strong><small>{m.line}</small></span></Link>)}</div><Link className="btn" href="/mcp">See all {site.mcp.length} servers</Link></section>
        <section><h2>Skills</h2><p>{s('skillsText')}</p><div className="rows one">{site.pickIds.skills(ids('skills')).map((k) => <Link key={k.slug} href={`/skills/${k.slug}`}><Tile name={k.name} art={k.n} size="s" /><span><strong>{k.name}</strong><small>{k.line}</small></span></Link>)}</div><Link className="btn" href="/skills">See all {site.skills.length} skills</Link></section></div>
      case 'form': return <MessageForm key={b.id} kind={s('kind')} />
      case 'sampleListing': return <article key={b.id} className="card still"><div className="row"><Tile name={s('name')} art={1} /><span className="pill gold">Sponsored</span></div><h3>{s('name')}</h3><p>{s('body')}</p><div className="end"><Price price="Freemium" /><span className="muted">Example</span></div></article>
      default: return null
    }
  })}</>
}
// A page whose title and text come from the CMS. "list" is the part the code draws.
export const ListPage = ({ site, slug, list, line }: { site: Site; slug: string; list?: ReactNode; line?: ReactNode }) => {
  const page = site.page(slug)
  return <div className="wrap inner"><Title title={page.title} line={line || page.line} mood={page.mood} /><Blocks site={site} page={page} list={list} /></div>
}
// Article text from the CMS editor
export function RichText({ nodes, site }: { nodes: RichNode[]; site: Site }): ReactNode {
  return nodes.map((n, i) => {
    const inside = n.children ? <RichText nodes={n.children} site={site} /> : null
    switch (n.type) {
      case 'text': {
        const f = Number(n.format) || 0
        let t: ReactNode = n.text
        if (f & 16) t = <code>{t}</code>
        if (f & 1) t = <strong>{t}</strong>
        if (f & 2) t = <em>{t}</em>
        if (f & 4) t = <s>{t}</s>
        if (f & 8) t = <u>{t}</u>
        return <span key={i} style={{ display: 'contents' }}>{t}</span>
      }
      case 'linebreak': return <br key={i} />
      case 'paragraph': return n.children?.length ? <p key={i}>{inside}</p> : null
      case 'heading': return n.tag === 'h3' || n.tag === 'h4' ? <h3 key={i} style={{ marginTop: 26 }}>{inside}</h3> : <h2 key={i}>{inside}</h2>
      case 'quote': return <blockquote key={i} className="note">{inside}</blockquote>
      case 'horizontalrule': return <hr key={i} />
      case 'list': return n.listType === 'number' ? <ol key={i} className="steps">{inside}</ol> : <ul key={i} className="plain">{inside}</ul>
      case 'listitem': return <li key={i}>{inside}</li>
      case 'link': case 'autolink': { const url = n.fields?.url || ''; return /^(https?:\/\/|\/|mailto:)/.test(url) ? <To key={i} to={url} className="more">{inside}</To> : <span key={i}>{inside}</span> }
      case 'upload': {
        const p = site.picture(typeof n.value === 'object' ? n.value?.id : n.value)
        // eslint-disable-next-line @next/next/no-img-element
        return p ? <img key={i} src={`/_next/image?url=${encodeURIComponent(p.url)}&w=1080&q=75`} alt={p.alt} width={p.width} height={p.height} loading="lazy" style={{ maxWidth: '100%', height: 'auto', borderRadius: 24, margin: '28px 0' }} /> : null
      }
      default: return inside ? <div key={i}>{inside}</div> : null
    }
  })
}
