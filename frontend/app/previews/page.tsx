import { Previews } from '@/components/previews'
import { ListPage } from '@/components/blocks'
import { getSite } from '@/lib/content'
import { pageMeta } from '@/lib/meta'

export const generateMetadata = () => pageMeta('previews')
export default async function Page() {
  const s = await getSite()
  return <ListPage site={s} slug="previews" list={<Previews site={s} />} />
}
