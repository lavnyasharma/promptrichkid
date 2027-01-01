import Link from 'next/link'
import { Code, Setup } from '@/components/setup'
import { Face, Head, McpCard, Tile } from '@/components/ui'
import { notFound } from 'next/navigation'
import { getSite } from '@/lib/content'
import { meta } from '@/lib/meta'

type Props = { params: Promise<{ slug: string }> }
export const generateStaticParams = async () => (await getSite()).mcp.map(({ slug }) => ({ slug }))
export async function generateMetadata({ params }: Props) {
  const { slug } = await params, x = (await getSite()).mcp.find((i) => i.slug === slug)
  return x ? meta(`${x.name} MCP server`, x.line, `/mcp/${slug}`) : {}
}
export default async function Page({ params }: Props) {
  const { slug } = await params, s = await getSite(), x = s.mcp.find((i) => i.slug === slug)
  if (!x) notFound()
  const tool = s.tools.find((t) => t.slug === slug), more = s.mcp.filter((m) => m !== x).sort((a, b) => Number(b.cat === x.cat) - Number(a.cat === x.cat)).slice(0, 3)
  return <div className="wrap inner"><Link className="more" href="/mcp">All MCP servers</Link><div className="detail"><div><div className="intro"><Tile name={x.name} art={x.art} size="l" /><div><h1>{x.name}</h1><p>{x.line}</p></div></div>
      {x.guide && <div className="acts" style={{ marginTop: 28 }}><a className="btn" href={x.guide} target="_blank" rel="noopener">Official setup guide</a></div>}
      {x.at ? <><h2 className="h">{x.kind === 'Online' ? 'Address' : 'Command'}</h2><Code text={x.at} /><h2 className="h">Add it to your AI</h2><Setup m={x} /></> : <><h2 className="h">Add it to your AI</h2><p className="muted">{x.by} keeps the steps up to date on its own page. Open the official setup guide and pick your AI app.</p></>}<h2 className="h">Then ask</h2><Code text={x.ask} label="Copy question" /></div>
    <aside className="take"><Face mood="wink" /><h3>Good to know</h3><dl className="facts" style={{ marginTop: 0 }}><dt>Made by</dt><dd>{x.by}</dd><dt>Runs</dt><dd>{x.kind}</dd><dt>Sign-in</dt><dd>{x.auth === 'None' ? 'Not needed' : x.auth === 'Optional' ? 'Works without, better with' : 'You need an account'}</dd><dt>Topic</dt><dd>{x.cat}</dd></dl>
      <p style={{ marginTop: 20 }}>{x.kind === 'Online' ? 'Some services only work with apps they have approved, or ask for a key.' : 'This one runs on your computer and needs Node.js.'}</p>{tool && <p><Link className="more" href={`/tools/${tool.slug}`}>About {tool.name}</Link></p>}</aside></div>
    <section style={{ paddingBottom: 0 }}><Head title="More servers" /><div className="grid">{more.map((m) => <McpCard key={m.slug} m={m} />)}</div></section></div>
}
