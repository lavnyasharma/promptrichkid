import { PostList } from '@/components/lists'
import { ListPage } from '@/components/blocks'
import { getSite, postCard } from '@/lib/content'
import { pageMeta } from '@/lib/meta'

export const generateMetadata = () => pageMeta('blog')
export default async function Page() {
  const s = await getSite()
  return <ListPage site={s} slug="blog" list={<PostList items={s.posts.map(postCard)} />} />
}
