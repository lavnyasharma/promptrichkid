import { VideoList } from '@/components/lists'
import { ListPage } from '@/components/blocks'
import { getSite } from '@/lib/content'
import { pageMeta } from '@/lib/meta'

export const generateMetadata = () => pageMeta('launches')
export default async function Page() {
  const s = await getSite()
  return <ListPage site={s} slug="launches" list={<VideoList items={s.videos} />} />
}
