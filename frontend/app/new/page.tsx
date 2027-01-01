import { ToolRow } from '@/components/ui'
import { groupBy, longDate } from '@/lib/format'
import { ListPage } from '@/components/blocks'
import { getSite } from '@/lib/content'
import { pageMeta } from '@/lib/meta'

export const generateMetadata = () => pageMeta('new')
export default async function Page() {
  const s = await getSite()
  return <ListPage site={s} slug="new" list={groupBy(s.newest, (t) => t.added).map(([d, l]) => <section key={d} className="sub"><h3>{longDate(d)}</h3><div className="rows">{l.map((t) => <ToolRow key={t.slug} t={t} />)}</div></section>)} />
}
