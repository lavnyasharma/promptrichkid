import { Follow, ReelCards } from '@/components/ui'
import { ListPage } from '@/components/blocks'
import { getSite } from '@/lib/content'
import { pageMeta } from '@/lib/meta'
import { notFound } from 'next/navigation'

export const generateMetadata = () => pageMeta('reels')
export default async function Page() {
  const s = await getSite()
  if (!s.pages.some((p) => p.slug === 'reels')) notFound() // Switched off in the CMS
  return <ListPage site={s} slug="reels" list={<><ReelCards items={s.reels} all /><div className="acts" style={{ marginTop: 30 }}><Follow social={s.settings.social} /></div></>} />
}
