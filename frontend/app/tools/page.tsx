import { ToolList } from '@/components/lists'
import { ListPage } from '@/components/blocks'
import { getSite, toolCard } from '@/lib/content'
import { pageMeta } from '@/lib/meta'

export const generateMetadata = () => pageMeta('tools')
export default async function Page() {
  const s = await getSite()
  return <ListPage site={s} slug="tools" list={<ToolList tools={s.tools.map(toolCard)} lines={s.topicLines} ask={s.settings.ask} />} />
}
