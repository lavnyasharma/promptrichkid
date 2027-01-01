import { SwapList } from '@/components/lists'
import { ListPage } from '@/components/blocks'
import { getSite, swapCard } from '@/lib/content'
import { pageMeta } from '@/lib/meta'

export const generateMetadata = () => pageMeta('free')
export default async function Page() {
  const s = await getSite()
  return <ListPage site={s} slug="free" list={<SwapList swaps={s.swaps.map(swapCard)} ask={s.settings.ask} />} />
}
