import Link from 'next/link'
import { Fan } from '@/components/ui'
import { ListPage } from '@/components/blocks'
import { getSite } from '@/lib/content'
import { pageMeta } from '@/lib/meta'

export const generateMetadata = () => pageMeta('categories')
export default async function Page() {
  const s = await getSite()
  return <ListPage site={s} slug="categories" list={<div className="cats">{s.categories.map((c) => <Link key={c.slug} className="cat" href={`/categories/${c.slug}`}><Fan tools={c.tools.slice(0, 4)} /><h3>{c.name}</h3><p className="muted">{c.line}</p><small>{c.tools.length} tools</small></Link>)}</div>} />
}
