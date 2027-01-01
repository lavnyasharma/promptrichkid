import { Links } from '@/components/ui'
import { groupBy } from '@/lib/format'
import { ListPage } from '@/components/blocks'
import { getSite } from '@/lib/content'
import { pageMeta } from '@/lib/meta'

export const generateMetadata = () => pageMeta('inspiration')
export default async function Page() {
  const s = await getSite()
  return <ListPage site={s} slug="inspiration" list={groupBy(s.ideas, (c) => c.group).map(([g, l]) => <section key={g} className="sub"><h2>{g}</h2><Links items={l} /></section>)} />
}
