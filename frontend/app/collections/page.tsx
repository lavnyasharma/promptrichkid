import Link from 'next/link'
import { Fan } from '@/components/ui'
import { ListPage } from '@/components/blocks'
import { getSite } from '@/lib/content'
import { pageMeta } from '@/lib/meta'

export const generateMetadata = () => pageMeta('collections')
export default async function Page() {
  const s = await getSite()
  return <ListPage site={s} slug="collections" list={<div className="cols">{s.sets.map((c) => <Link key={c.slug} className="col" href={`/collections/${c.slug}`}><Fan tools={c.tools} /><h3>{c.title}</h3><p>{c.line}</p></Link>)}</div>} />
}
