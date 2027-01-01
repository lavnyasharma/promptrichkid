'use client'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { copy, useSearchIndex } from '@/lib/browser'
import { plural } from '@/lib/format'
import { findIn, findSwaps, findTools } from '@/lib/search'
import type { Mcp, Move, PostCard, Prompt, Skill, SwapCard, ToolCard, Video } from '@/lib/types'
import { CopyButton } from './actions'
import { Face, Grid, McpCard, Nothing, Posts, SkillCard, Swaps, Tile } from './ui'

type Ask = { url: string; label: string }
// The search box. The mascot reacts to what it finds.
export function SearchField({ hint, value, onChange, mood, onEnter, children }: { hint: string; value: string; onChange: (v: string) => void; mood: string; onEnter?: () => void; children?: ReactNode }) {
  const face = useRef<HTMLSpanElement>(null), first = useRef(true)
  useEffect(() => {
    if (first.current) { first.current = false; return }
    const f = face.current
    if (f) { f.classList.remove('hop'); void f.offsetWidth; f.classList.add('hop') }
  }, [mood])
  // eslint-disable-next-line @next/next/no-img-element
  return <div className="search"><div className="field"><span className="face" ref={face}><img src={`/brand/mascot/${mood}.webp`} alt="" /></span><input type="search" aria-label={hint} placeholder={hint} autoComplete="off" enterKeyHint="search" value={value} onChange={(e) => onChange(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') onEnter?.() }} /></div>{children}</div>
}
export function HomeSearch({ hint }: { hint: string }) {
  const [q, set] = useState(''), [open, show] = useState(false), [used, use] = useState(false), box = useRef<HTMLDivElement>(null), router = useRouter()
  const { data, failed } = useSearchIndex(used), typed = q.trim()
  useEffect(() => {
    const away = (e: Event) => { if (!box.current?.contains(e.target as Node)) show(false) }, esc = (e: KeyboardEvent) => { if (e.key === 'Escape') show(false) }
    document.addEventListener('pointerdown', away); document.addEventListener('focusin', away); document.addEventListener('keydown', esc)
    return () => { document.removeEventListener('pointerdown', away); document.removeEventListener('focusin', away); document.removeEventListener('keydown', esc) }
  }, [])
  const swaps = data ? findSwaps(data.swaps, q).slice(0, 2) : [], tools = data ? findTools(data.tools, q).slice(0, 4 - Math.min(swaps.length, 1)) : [], any = swaps.length + tools.length > 0, all = `/search?q=${encodeURIComponent(typed)}`
  return <div ref={box} onFocus={() => { use(true); show(true) }} style={{ display: 'contents' }}>
    <SearchField hint={hint} value={q} onChange={(v) => { set(v); use(true); show(true) }} mood={!typed || !data ? 'wow' : any ? 'wink' : 'think'} onEnter={() => typed && router.push(all)}>
      {open && typed && (data || failed) && <div className="drop">
        {swaps.map((s) => <Link key={s.slug} className="hit" href={`/free/${s.slug}`}><Tile name={s.best} art={s.art} size="s" /><span><strong>Free instead of {s.paid}</strong><small>{s.names}</small></span></Link>)}
        {tools.map((t) => <Link key={t.slug} className="hit" href={`/tools/${t.slug}`}><Tile name={t.name} art={t.art} size="s" /><span><strong>{t.name}</strong><small>{t.line}</small></span></Link>)}
        {any || !data ? <Link className="hit all" href={all}>See all results</Link> : <div className="none"><Nothing ask={data.ask} /></div>}
      </div>}
    </SearchField>
  </div>
}
const Chips = ({ label, options, value, onPick }: { label?: string; options: string[]; value: string; onPick: (v: string) => void }) => (
  <div className="chips" role="group" aria-label={label || 'Topic'}>{label && <span className="lab">{label}</span>}{options.map((o) => <button key={o} type="button" className="chip" aria-pressed={o === value} onClick={() => onPick(o)}>{o.replace(/\/.*/, '')}</button>)}</div>
)
const unique = (l: string[]) => ['All', ...new Set(l)]

export function ToolList({ tools, lines, ask }: { tools: ToolCard[]; lines: Record<string, string>; ask: Ask }) {
  const [q, type] = useState(''), [cat, pick] = useState('All'), [free, setFree] = useState(false), [ai, setAi] = useState(false), [az, setAz] = useState(false), [shown, more] = useState(24), list = useRef<HTMLDivElement>(null)
  const found = (q.trim() ? findTools(tools, q) : tools).filter((t) => (cat === 'All' || t.category === cat) && (!free || t.price === 'Free') && (!ai || t.ai))
  if (az) found.sort((a, b) => a.name.localeCompare(b.name))
  return <>
    <SearchField hint="Try resume, poster or password" value={q} onChange={(v) => { type(v); more(24) }} mood={!q ? 'wow' : found.length ? 'wink' : 'think'} />
    <div className="filters"><Chips options={unique(tools.map((t) => t.category))} value={cat} onPick={(v) => { pick(v); more(24) }} />
      <div className="chips"><button type="button" className="chip" aria-pressed={free} onClick={() => setFree(!free)}>Fully free</button><button type="button" className="chip" aria-pressed={ai} onClick={() => setAi(!ai)}>AI only</button><button type="button" className="chip" aria-pressed={az} onClick={() => setAz(!az)}>A to Z</button></div></div>
    <div ref={list}>{found.length ? <>
      <p className="muted" role="status" style={{ marginBottom: 16 }}>{lines[cat] ? `${lines[cat]} ` : ''}{plural(found.length, 'tool', 'tools')}.</p><Grid tools={found.slice(0, shown)} />
      {found.length > shown && <div className="acts" style={{ justifyContent: 'center', marginTop: 30 }}><button type="button" className="btn ghost" onClick={() => { const n = shown; more(n + 24); requestAnimationFrame(() => list.current?.querySelectorAll<HTMLElement>('.card h3 a')[n]?.focus({ preventScroll: true })) }}>Show more</button></div>}
    </> : <div className="empty"><Face mood="think" /><Nothing ask={ask} /></div>}</div>
  </>
}
export function SwapList({ swaps, ask }: { swaps: SwapCard[]; ask: Ask }) {
  const [q, type] = useState(''), [cat, pick] = useState('All'), found = (q.trim() ? findSwaps(swaps, q) : swaps).filter((s) => cat === 'All' || s.cat === cat)
  return <><SearchField hint="Try Word, Photoshop or Zoom" value={q} onChange={type} mood={!q ? 'wow' : found.length ? 'wink' : 'think'} /><div className="filters"><Chips options={unique(swaps.map((s) => s.cat))} value={cat} onPick={pick} /></div>{found.length ? <Swaps items={found} /> : <div className="empty"><Nothing ask={ask} /></div>}</>
}
// One filterable list for servers, skills, prompts, articles and videos
function Directory<T>({ items, keys, facets, hint, word, show }: { items: T[]; keys: (keyof T)[]; facets: [keyof T, string][]; hint: string; word: [string, string]; show: (l: T[]) => ReactNode }) {
  const [q, type] = useState(''), [by, filter] = useState<Record<string, string>>({}), [shown, more] = useState(24)
  // A filter with many choices only offers the ones with four or more entries. Search still finds the rest.
  const choices = (k: keyof T) => { const all = items.map((x) => String(x[k])), names = [...new Set(all)]; return ['All', ...(names.length > 18 ? names.filter((n) => all.filter((a) => a === n).length > 3) : names)] }
  const found = (q.trim() ? findIn(items, keys, q) : items).filter((x) => facets.every(([k]) => !by[String(k)] || by[String(k)] === 'All' || x[k] === by[String(k)]))
  return <><SearchField hint={hint} value={q} onChange={type} mood={!q ? 'wow' : found.length ? 'wink' : 'think'} />
    <div className="filters">{facets.map(([k, label]) => <Chips key={String(k)} label={label} options={choices(k)} value={by[String(k)] || 'All'} onPick={(v) => { filter({ ...by, [String(k)]: v }); more(24) }} />)}</div>
    {found.length ? <><p className="muted" role="status" style={{ marginBottom: 16 }}>{plural(found.length, ...word)}.</p>{show(found.slice(0, shown))}{found.length > shown && <div className="acts" style={{ marginTop: 30, justifyContent: 'center' }}><button type="button" className="btn ghost" onClick={() => more(shown + 24)}>Show more</button></div>}</> : <div className="empty"><h2>Nothing matches</h2><p className="muted">Try fewer filters.</p></div>}</>
}
export const McpList = ({ items }: { items: Mcp[] }) => <Directory items={items} keys={['name', 'line', 'cat', 'by']} facets={[['cat', 'Topic'], ['kind', 'Runs'], ['auth', 'Sign-in']]} hint="Try Notion, files or browser" word={['server', 'servers']} show={(l) => <div className="grid">{l.map((m) => <McpCard key={m.slug} m={m} />)}</div>} />
export const SkillList = ({ items }: { items: Skill[] }) => <Directory items={items} keys={['name', 'line', 'cat', 'maker', 'repo']} facets={[['cat', 'Topic'], ['maker', 'Made by']]} hint="Try slides, PDF or poster" word={['skill', 'skills']} show={(l) => <div className="grid">{l.map((s) => <SkillCard key={s.slug} s={s} />)}</div>} />
export const PostList = ({ items }: { items: PostCard[] }) => <Directory items={items} keys={['title', 'cat', 'line']} facets={[['cat', 'Topic']]} hint="Search articles" word={['article', 'articles']} show={(l) => <Posts items={l} />} />
export const PromptList = ({ items }: { items: Prompt[] }) => <Directory items={items} keys={['title', 'category', 'text']} facets={[['category', 'Topic'], ['level', 'Level']]} hint="Try email, exam or caption" word={['prompt', 'prompts']} show={(l) => <div className="papers">{l.map((p) => <article key={p.slug} className="paper"><small className="muted">{p.category}, {p.level.toLowerCase()}</small><h3>{p.title}</h3><pre>{p.text}</pre><CopyButton text={p.text} label="Copy prompt" done="Copied. Now paste it into your AI app" /></article>)}</div>} />
export function Film({ v }: { v: Video }) {
  const [on, play] = useState(false)
  return <article className="film"><div className="screen">{on ? <iframe src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1`} title={v.title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" /> : <button type="button" className={`s${v.n % 3}`} onClick={() => play(true)}><span className="by">{v.by}</span><strong>{v.title}</strong><span className="play" /><span className="vh">Play video</span></button>}</div><p>{v.look}</p><a className="more" href={`https://www.youtube.com/watch?v=${v.id}`} target="_blank" rel="noopener">Watch on YouTube</a></article>
}
export const VideoList = ({ items }: { items: Video[] }) => <Directory items={items} keys={['title', 'by', 'cat']} facets={[['cat', 'Type']]} hint="Search videos" word={['video', 'videos']} show={(l) => <div className="films">{l.map((v) => <Film key={v.id} v={v} />)}</div>} />
export function MoveCard({ m }: { m: Move }) {
  const el = useRef<HTMLSpanElement>(null), word = m.letter.length > 1
  const play = () => { const s = el.current; if (!s) return; s.classList.remove(m.className); void s.offsetWidth; s.classList.add(m.className) }
  return <article className="move"><button type="button" className="pad" aria-label={`Play ${m.name}`} onClick={play}><span ref={el} className={`${m.className}${word ? ' plainword' : ''}`}>{word ? m.letter : <Tile name={m.letter} art={m.n} />}</span></button><h3>{m.name}</h3><p className="muted">{m.line}</p><button type="button" className="save" onClick={() => copy(m.css)}>Copy CSS</button></article>
}
// Home page pieces
export function SwapStage({ title, swaps, link, to }: { title: string; swaps: { slug: string; paid: string; options: { name: string; url: string; line: string; art: number }[] }[]; link: string; to: string }) {
  const [at, pick] = useState(0), s = swaps[at], id = useId()
  if (!s) return null
  return <div className="stage"><div><h2>{title}</h2><div className="chips" style={{ marginTop: 24 }}>{swaps.map((x, i) => <button key={x.slug} type="button" className="chip" aria-pressed={i === at} aria-controls={id} onClick={() => pick(i)}>{x.paid}</button>)}</div>{link && to && <Link className="btn" style={{ marginTop: 28 }} href={to}>{link}</Link>}</div>
    <div className="out" aria-live="polite" id={id}><p className="paid" key={s.slug}><s>{s.paid}</s></p><ul key={`${s.slug}-list`}>{s.options.slice(0, 3).map((o) => <li key={o.name}><Tile name={o.name} art={o.art} /><div><a href={o.url} target="_blank" rel="noopener"><strong>{o.name}</strong></a><span>{o.line}</span></div></li>)}</ul><Link className="more" href={`/free/${s.slug}`}>Compare these</Link></div></div>
}
type Small = { slug: string; name: string; line: string; art: number }
export function Surprise({ title, line, label, tools }: { title: string; line: string; label: string; tools: Small[] }) {
  const [t, set] = useState(tools[0]), [spin, go] = useState(false), timer = useRef<ReturnType<typeof setInterval>>(undefined)
  useEffect(() => () => clearInterval(timer.current), [])
  const pick = () => set(tools[Math.floor(Math.random() * tools.length)])
  const start = () => { if (spin) return; if (matchMedia('(prefers-reduced-motion:reduce)').matches) return pick(); let n = 0; go(true); timer.current = setInterval(() => { pick(); if (++n > 11) { clearInterval(timer.current); go(false) } }, 110) }
  if (!t) return null
  return <div className="wrap lucky"><div><h2>{title}</h2><p>{line}</p><button type="button" className="btn" onClick={start}>{label || 'Surprise me'}</button></div><div className={`reel ${spin ? 'spin' : ''}`} aria-live={spin ? 'off' : 'polite'}><Tile name={t.name} art={t.art} /><Link href={`/tools/${t.slug}`}><h3>{t.name}</h3><small>{t.line}</small></Link></div></div>
}
export function PromptPicker({ title, line, link, to, prompts }: { title: string; line: string; link: string; to: string; prompts: { title: string; text: string }[] }) {
  const [at, next] = useState(0), p = prompts[at]
  if (!p) return null
  return <div className="prompt"><div><h2>{title}</h2><p className="muted" style={{ margin: '16px 0 20px', maxWidth: '36ch' }}>{line}</p>{link && to && <Link className="more" href={to}>{link}</Link>}</div><div className="paper"><h3>{p.title}</h3><pre style={{ marginTop: 14 }}>{p.text}</pre><div className="acts"><CopyButton className="btn" text={p.text} label="Copy prompt" done="Copied. Now paste it into your AI app" /><button type="button" className="btn ghost" onClick={() => next((at + 1) % prompts.length)}>Show another</button></div></div></div>
}
