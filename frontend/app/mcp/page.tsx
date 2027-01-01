import { McpList } from '@/components/lists'
import { ListPage } from '@/components/blocks'
import { getSite } from '@/lib/content'
import { pageMeta } from '@/lib/meta'

export const generateMetadata = () => pageMeta('mcp')
export default async function Page() {
  const s = await getSite()
  return <ListPage site={s} slug="mcp" list={<McpList items={s.mcp} />} />
}
