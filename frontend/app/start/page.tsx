import { StartSteps } from '@/components/actions'
import { ListPage } from '@/components/blocks'
import { getSite } from '@/lib/content'
import { pageMeta } from '@/lib/meta'

export const generateMetadata = () => pageMeta('start')
export default async function Page() {
  const s = await getSite()
  return <ListPage site={s} slug="start" list={<StartSteps {...s.start} />} />
}
