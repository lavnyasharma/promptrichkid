import { DeviceCards } from '@/components/ui'
import { ListPage } from '@/components/blocks'
import { getSite } from '@/lib/content'
import { pageMeta } from '@/lib/meta'

export const generateMetadata = () => pageMeta('on-device')
export default async function Page() {
  const s = await getSite()
  return <ListPage site={s} slug="on-device" list={<DeviceCards items={s.deviceAi} />} />
}
