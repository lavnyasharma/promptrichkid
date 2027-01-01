import { CopyButton } from '@/components/actions'
import { Tile } from '@/components/ui'
import { ListPage } from '@/components/blocks'
import { getSite } from '@/lib/content'
import { pageMeta } from '@/lib/meta'

export const generateMetadata = () => pageMeta('deals')
export default async function Page() {
  const s = await getSite()
  return <ListPage site={s} slug="deals" list={<div className="opts">{s.deals.map((d) => <article key={d.name} className="opt"><div className="row"><Tile name={d.name} art={d.art} /><span className="stamp">{d.partner ? `Partner, ${d.who}` : d.who}</span></div><h2>{d.name}</h2><p>{d.line}</p>{d.code && <CopyButton className="btn ghost" text={d.code} label={`Copy ${d.code}`} done="Code copied" />}{d.url && <a className="btn" href={d.url} target="_blank" rel={d.partner ? 'noopener sponsored' : 'noopener'}>See the offer</a>}</article>)}</div>} />
}
