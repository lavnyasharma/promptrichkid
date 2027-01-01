import Link from 'next/link'
import { Fan } from '@/components/ui'
import { plural } from '@/lib/format'
import { ListPage } from '@/components/blocks'
import { getSite } from '@/lib/content'
import { pageMeta } from '@/lib/meta'

export const generateMetadata = () => pageMeta('apps')
export default async function Page() {
  const s = await getSite()
  return <ListPage site={s} slug="apps" list={<div className="cats">{s.platforms.map((p) => <Link key={p.slug} className="cat" href={`/apps/${p.slug}`}><Fan tools={p.tools.slice(0, 4)} /><h3>{p.name}</h3><p className="muted">{p.line}</p><small>{plural(p.tools.length, 'tool', 'tools')}</small></Link>)}</div>} />
}
