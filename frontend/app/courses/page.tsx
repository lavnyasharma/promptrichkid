import { Links } from '@/components/ui'
import { groupBy } from '@/lib/format'
import { ListPage } from '@/components/blocks'
import { getSite } from '@/lib/content'
import { pageMeta } from '@/lib/meta'

export const generateMetadata = () => pageMeta('courses')
export default async function Page() {
  const s = await getSite()
  const names: Record<string, string> = { Course: 'Courses', Guide: 'Guides', Play: 'Just for fun' }
  return <ListPage site={s} slug="courses" list={groupBy(s.courses, (c) => c.group).map(([g, l]) => <section key={g} className="sub"><h2>{names[g] || g}</h2><Links items={l} /></section>)} />
}
