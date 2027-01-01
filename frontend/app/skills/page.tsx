import { SkillList } from '@/components/lists'
import { ListPage } from '@/components/blocks'
import { getSite } from '@/lib/content'
import { pageMeta } from '@/lib/meta'

export const generateMetadata = () => pageMeta('skills')
export default async function Page() {
  const s = await getSite()
  return <ListPage site={s} slug="skills" list={<SkillList items={s.skills} />} />
}
