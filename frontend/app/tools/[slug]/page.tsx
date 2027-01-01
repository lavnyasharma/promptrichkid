import { AdSpot } from '@/components/google'
import Link from 'next/link'
import { SaveButton } from '@/components/actions'
import { Face, Grid, Head, Posts, ReelCards, Tile } from '@/components/ui'
import { longDate } from '@/lib/format'
import { notFound } from 'next/navigation'
import { getSite, toolCard, postCard } from '@/lib/content'
import { meta } from '@/lib/meta'
import { JsonLd, plainName, Trail } from '@/lib/seo'

type Props = { params: Promise<{ slug: string }> }
export const generateStaticParams = async () => (await getSite()).tools.map(({ slug }) => ({ slug }))
export async function generateMetadata({ params }: Props) {
  const { slug } = await params, x = (await getSite()).tools.find((i) => i.slug === slug)
  return x ? meta(`Is ${x.name} free? What you get for free`, `${x.line} ${x.free}`, `/tools/${slug}`) : {}
}
export default async function Page({ params }: Props) {
  const { slug } = await params, s = await getSite(), x = s.tools.find((i) => i.slug === slug)
  if (!x) notFound()
  const c = s.comparisons.find((i) => i.tool === x), reels = s.reels.filter((r) => r.tools.includes(x)), posts = s.posts.filter((p) => p.tools.includes(x)).slice(0, 3), mcp = s.mcp.find((m) => m.slug === slug)
  const works = s.platforms.filter((p) => x.worksWith.includes(p.id)), within = s.categories.filter((k) => k.tools.includes(x))
  const like = s.tools.filter((t) => t !== x && (t.category === x.category || t.keywords.filter((k) => x.keywords.includes(k)).length > 1)).slice(0, 3)
  const instead = s.swaps.filter((w) => w.options.some((o) => o.name === x.name))
  return <div className="wrap inner"><Trail path={[['Home', '/'], ['Tools', '/tools'], [x.name, `/tools/${slug}`]]} /><JsonLd data={{ '@type': 'SoftwareApplication', name: x.name, url: x.url, description: x.line, applicationCategory: x.category, offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' } }} /><Link className="more" href="/tools">All tools</Link>
    <div className="detail"><div>
      <div className="intro"><Tile name={x.name} art={x.art} size="l" /><div><h1>{x.name}</h1><p>{x.line}</p></div></div>
      <div className="acts"><a className="btn" href={x.url} target="_blank" rel="noopener">Open {x.name}</a><SaveButton slug={x.slug} name={x.name} /></div>
      <dl className="facts"><dt>What you get for free</dt><dd>{x.free}</dd><dt>Who it is for</dt><dd>{x.bestFor}</dd><dt>How hard is it?</dt><dd>{x.level}</dd>
        <dt>Free plan last checked</dt><dd>{x.checked ? longDate(x.checked) : "Not checked yet. See the tool's own site."}</dd>
        {works.length > 0 && <><dt>Works with</dt><dd style={{ display: 'flex', flexWrap: 'wrap', gap: '4px 18px' }}>{works.map((p) => <Link key={p.slug} className="more" href={`/apps/${p.slug}`}>{p.name}</Link>)}</dd></>}
        {within.length > 0 && <><dt>Find it in</dt><dd style={{ display: 'flex', flexWrap: 'wrap', gap: '4px 18px' }}>{within.map((k) => <Link key={k.slug} className="more" href={`/categories/${k.slug}`}>{k.name}</Link>)}</dd></>}
        {instead.length > 0 && <><dt>A free alternative to</dt><dd style={{ display: 'flex', flexWrap: 'wrap', gap: '4px 18px' }}>{instead.map((w) => <Link key={w.slug} className="more" href={`/free/${w.slug}`}>{plainName(w.paid)}</Link>)}</dd></>}
        {mcp && <><dt>Connect it to AI</dt><dd><Link className="more" href={`/mcp/${mcp.slug}`}>{x.name} MCP server</Link></dd></>}</dl>
    </div><aside className="take"><Face mood="wink" /><h3>FreeFirst Verdict</h3><p>{x.verdict}</p>
      {c && <><p style={{ marginTop: 20 }}><span className="stamp">{c.verdict}</span></p><p>{c.paidName}: {c.price}. {c.priceNote}</p><p><Link className="more" href={`/compare/${c.slug}`}>See free vs paid</Link></p></>}
      <p className="muted" style={{ fontSize: '.95rem' }}>Our view from public information, not a hands-on test.</p></aside></div>
    <AdSpot ids={s.settings.google} />
    {reels.length > 0 && <section style={{ paddingBottom: 0 }}><Head title="See it in a reel" /><ReelCards items={reels} /></section>}
    {posts.length > 0 && <section style={{ paddingBottom: 0 }}><Head title="In our articles" /><Posts items={posts.map(postCard)} /></section>}
    {like.length > 0 && <section style={{ paddingBottom: 0 }}><Head title="You might also like" /><Grid tools={like.map(toolCard)} /></section>}
  </div>
}
