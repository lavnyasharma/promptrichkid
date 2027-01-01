import { Verdicts } from '@/components/verdicts'
import { ListPage } from '@/components/blocks'
import { getSite } from '@/lib/content'
import { pageMeta } from '@/lib/meta'

export const generateMetadata = () => pageMeta('compare')
export default async function Page() {
  const s = await getSite()
  return <ListPage site={s} slug="compare" list={<div className="dark flat"><div className="vs one"><Verdicts items={s.comparisons} /></div></div>} />
}
