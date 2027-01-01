import { MoveCard } from '@/components/lists'
import { ListPage } from '@/components/blocks'
import { getSite } from '@/lib/content'
import { pageMeta } from '@/lib/meta'

export const generateMetadata = () => pageMeta('motion')
export default async function Page() {
  const s = await getSite()
  return <ListPage site={s} slug="motion" list={<div className="moves">{s.moves.map((m) => <MoveCard key={m.className} m={m} />)}</div>} />
}
