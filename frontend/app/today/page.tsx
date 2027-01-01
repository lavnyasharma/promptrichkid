import Link from 'next/link'
import { SaveButton } from '@/components/actions'
import { Head, Tile, ToolRow } from '@/components/ui'
import { ListPage } from '@/components/blocks'
import { getSite } from '@/lib/content'
import { longDate } from '@/lib/format'
import { pageMeta } from '@/lib/meta'

export const generateMetadata = () => pageMeta('today')
// Draw this page again every half hour, so the tool changes with the day
export const revalidate = 1800
export default async function Page() {
  const s = await getSite()
  const d = Math.floor(Date.now() / 864e5), at = (i: number) => s.tools[((d - i) * 37) % s.tools.length], x = at(0)
  return <ListPage site={s} slug="today" line={longDate(new Date().toISOString())} list={!x ? null : <><div className="daily"><Tile name={x.name} art={x.art} size="l" /><div><h2>{x.name}</h2><p>{x.line}</p><p><strong>Our view:</strong> {x.verdict}</p><div className="acts"><Link className="btn" href={`/tools/${x.slug}`}>See the details</Link><SaveButton slug={x.slug} name={x.name} /></div></div></div>
    <section style={{ paddingBottom: 0 }}><Head title="Earlier this week" /><div className="rows">{[1, 2, 3, 4, 5, 6].map((i) => at(i)).filter((t, i, a) => t !== x && a.indexOf(t) === i).map((t) => <ToolRow key={t.slug} t={t} />)}</div></section></>} />
}
