import Link from 'next/link'
import type { ReactNode } from 'react'
import { Hero } from '@/components/hero/Hero'
import { MoveCard, PromptPicker, Surprise, SwapStage } from '@/components/lists'
import { Face, Fan, Follow, Grid, Head, McpCard, Posts, ReelCards, SkillCard, Tile, ToolRow } from '@/components/ui'
import { Verdicts } from '@/components/verdicts'
import { getSite, postCard, toolCard } from '@/lib/content'
import { meta } from '@/lib/meta'
import { JsonLd, siteUrl } from '@/lib/seo'

export async function generateMetadata() {
  const { settings: s } = await getSite(), m = meta(`${s.name}: free alternatives to paid apps and free AI tools`, `Find a free alternative before you pay. Free swaps for ChatGPT, Canva, Photoshop, Microsoft Office, PDF apps and more, with the catch in plain words.`, '/')
  return { ...m, title: { absolute: m.title as string } }
}
export default async function Home() {
  const s = await getSite(), flush = { paddingTop: 0 }, tight = { paddingBottom: 0 }
  type Section = (typeof s.home.sections)[number]
  // One entry per section type in the CMS
  const draw: Record<string, (x: Section) => ReactNode> = {
    swaps: (x) => <section className="wrap"><SwapStage title={x.title} link={x.link} to={x.to} swaps={s.home.swaps.map(({ slug, paid, options }) => ({ slug, paid, options: options.map(({ name, url, line, art }) => ({ name, url, line, art })) }))} /></section>,
    picks: (x) => <section className="wrap"><Head title={x.title} line={x.line} more={x.link} to={x.to} /><Grid tools={s.tools.filter((t) => t.pick).map(toolCard)} /></section>,
    categories: (x) => <section className="wrap" style={flush}><Head title={x.title} line={x.line} more={x.link} to={x.to} /><div className="catrow">{s.categories.map((c) => <Link key={c.slug} href={`/categories/${c.slug}`}>{c.tools[0] && <Tile name={c.tools[0].name} art={c.tools[0].art} size="s" />}<span><strong>{c.name}</strong><small>{c.tools.length} tools</small></span></Link>)}</div></section>,
    reels: (x) => <section className="band"><div className="wrap"><Head title={x.title} line={x.line} more={x.link} to={x.to} /><ReelCards items={s.reels} /><div style={{ marginTop: 26 }}><Follow social={s.settings.social} /></div></div></section>,
    collections: (x) => <section className="wrap"><Head title={x.title} line={x.line} more={x.link} to={x.to} /><div className="cols">{s.sets.slice(0, 6).map((c) => <Link key={c.slug} className="col" href={`/collections/${c.slug}`}><Fan tools={c.tools} /><h3>{c.title}</h3><p>{c.line}</p></Link>)}</div></section>,
    surprise: (x) => <Surprise title={x.title} line={x.line} label={x.link} tools={s.tools.filter((t) => !t.pick).map(({ slug, name, line, art }) => ({ slug, name, line, art }))} />,
    compare: (x) => <section style={tight}><div className="dark"><div className="vs"><div><Face mood="think" /><h2>{x.title}</h2><p className="muted" style={{ margin: '16px 0 24px', maxWidth: '34ch' }}>{x.line}</p>{x.to && <Link className="more" href={x.to}>{x.link}</Link>}</div><Verdicts items={s.comparisons} /></div></div></section>,
    agents: (x) => <section className="wrap" style={tight}><Head title={x.title} line={x.line} more={x.link} to={x.to} /><div className="grid">{s.home.mcp.map((m) => <McpCard key={m.slug} m={m} />)}{s.home.skills.map((k) => <SkillCard key={k.slug} s={k} />)}</div><div className="acts" style={{ marginTop: 26 }}><Link className="btn" href="/mcp">See MCP servers</Link><Link className="btn ghost" href="/skills">See skills</Link></div></section>,
    prompts: (x) => <section className="wrap"><PromptPicker title={x.title} line={x.line} link={x.link} to={x.to} prompts={s.prompts.map(({ title, text }) => ({ title, text }))} /></section>,
    articles: (x) => <section className="wrap" style={flush}><Head title={x.title} line={x.line} more={x.link} to={x.to} /><Posts items={s.posts.slice(0, 3).map(postCard)} /></section>,
    motion: (x) => <section className="wrap" style={flush}><Head title={x.title} line={x.line} more={x.link} to={x.to} /><div className="moves">{s.moves.slice(0, 4).map((m) => <MoveCard key={m.className} m={m} />)}</div></section>,
    new: (x) => <section className="wrap" style={flush}><Head title={x.title} line={x.line} more={x.link} to={x.to} /><div className="rows">{s.newest.slice(0, 9).map((t) => <ToolRow key={t.slug} t={t} />)}</div></section>,
    // eslint-disable-next-line @next/next/no-img-element
    ask: (x) => <section className="wrap ask" style={flush}><img src="/brand/mascot/badge.webp" alt="" loading="lazy" width={280} height={280} /><div><h2>{x.title}</h2><p>{x.line}</p><a className="btn" href={s.settings.ask.url} target="_blank" rel="noopener">{s.settings.ask.label}</a></div></section>,
  }
  const pay = s.home.sections.find((x) => x.type === 'swaps')
  return <><JsonLd data={{ '@graph': [{ '@type': 'WebSite', '@id': `${siteUrl}/#site`, name: s.settings.name, url: siteUrl, description: s.settings.description, publisher: { '@id': `${siteUrl}/#org` } }, { '@type': 'Organization', '@id': `${siteUrl}/#org`, name: s.settings.name, url: siteUrl, logo: `${siteUrl}/brand/apple-touch-icon.png`, sameAs: s.settings.social.map((x) => x.url).filter((u) => u.startsWith('http')) }] }} /><Hero heading={s.home.heading} hint={s.home.searchHint} play={s.home.play} pay={pay && { title: pay.title, link: pay.link, to: pay.to, swaps: s.home.swaps.map(({ slug, paid }) => ({ slug, paid })) }} />{s.home.sections.map((x, i) => <div key={`${x.type}${i}`} style={{ display: 'contents' }}>{draw[x.type]?.(x)}</div>)}</>
}
