import { Links } from '@/components/ui'
import { groupBy } from '@/lib/format'
import { ListPage } from '@/components/blocks'
import { getSite } from '@/lib/content'
import { pageMeta } from '@/lib/meta'

export const generateMetadata = () => pageMeta('github')
export default async function Page() {
  const s = await getSite()
  return <ListPage site={s} slug="github" list={groupBy(s.github, (c) => c.group).map(([g, l]) => <section key={g} className="sub"><h2>{g}</h2><Links items={l.map((r) => ({ ...r, line: `${r.line} ${r.bestFor}`, note: `, ${Math.round(r.stars / 1000)}k stars` }))} /></section>)} />
}
