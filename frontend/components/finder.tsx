'use client'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { useState } from 'react'
import { useSaved, useSearchIndex } from '@/lib/browser'
import { findIn, findSwaps, findTools } from '@/lib/search'
import { SearchField } from './lists'
import { Face, Grid, Links, McpCard, Nothing, Posts, SkillCard, Swaps, Tile, Title } from './ui'

const Broken = () => <div className="empty"><Face mood="think" /><p>This did not load. Please refresh the page.</p></div>
export function SearchPage() {
  const asked = useSearchParams().get('q') || '', [q, type] = useState(asked), [last, sync] = useState(asked), router = useRouter(), { data, failed } = useSearchIndex(true)
  if (asked !== last) { sync(asked); type(asked) }
  const r = data && { swaps: findSwaps(data.swaps, q), tools: findTools(data.tools, q), mcp: findIn(data.mcp, ['name', 'cat', 'line'], q).slice(0, 6), skills: findIn(data.skills, ['name', 'cat', 'line'], q).slice(0, 6), prompts: findIn(data.prompts, ['title', 'category'], q), posts: findIn(data.posts, ['title', 'cat', 'line'], q), github: findIn(data.github, ['name', 'line'], q) }
  const any = r ? Object.values(r).some((l) => l.length) : false
  return <div className="wrap inner"><Title title="Search" /><SearchField hint="What do you want to do today?" value={q} onChange={type} mood={any ? 'wink' : q ? 'think' : 'wow'} onEnter={() => router.replace(`/search?q=${encodeURIComponent(q.trim())}`)} /><div style={{ height: 30 }} />
    {failed && <Broken />}
    {r && !any && <div className="empty"><Face mood="think" />{q.trim() ? <Nothing ask={data.ask} /> : <p>Type what you want to do.</p>}</div>}
    {r && <>
      {r.swaps.length > 0 && <section className="sub"><h2>Free swaps</h2><Swaps items={r.swaps} /></section>}
      {r.tools.length > 0 && <section className="sub"><h2>Tools</h2><Grid tools={r.tools} /></section>}
      {r.mcp.length > 0 && <section className="sub"><h2>MCP servers</h2><div className="grid">{r.mcp.map((m) => <McpCard key={m.slug} m={m} />)}</div></section>}
      {r.skills.length > 0 && <section className="sub"><h2>Skills</h2><div className="grid">{r.skills.map((s) => <SkillCard key={s.slug} s={s} />)}</div></section>}
      {r.prompts.length > 0 && <section className="sub"><h2>Prompts</h2><div className="rows">{r.prompts.map((p) => <Link key={p.slug} href="/prompts"><Tile name={p.title} art={1} size="s" /><span><strong>{p.title}</strong><small>{p.category}</small></span></Link>)}</div></section>}
      {r.posts.length > 0 && <section className="sub"><h2>Articles</h2><Posts items={r.posts} /></section>}
      {r.github.length > 0 && <section className="sub"><h2>GitHub finds</h2><Links items={r.github} /></section>}
    </>}</div>
}
export function BackpackPage() {
  const [bag] = useSaved<string>('ffBag'), { data, failed } = useSearchIndex(bag.length > 0), tools = bag.map((s) => data?.tools.find((t) => t.slug === s)).filter((t) => t !== undefined)
  return <div className="wrap inner"><Title title="Your Backpack" line={bag.length ? 'Saved on this device. No account needed.' : ''} />
    {failed ? <Broken /> : bag.length && (!data || tools.length) ? <Grid tools={tools} /> : <div className="empty"><Face mood="think" /><h2>It&apos;s empty in here</h2><p className="muted">Tap Save on any tool to keep it for later.</p><Link className="btn" href="/tools">Find a tool</Link></div>}</div>
}
