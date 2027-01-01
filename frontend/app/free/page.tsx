import { SwapList } from '@/components/lists'
import { ListPage } from '@/components/blocks'
import { getSite, swapCard } from '@/lib/content'
import { meta } from '@/lib/meta'
import { plainName, Trail } from '@/lib/seo'
import Link from 'next/link'

export async function generateMetadata() {
  const s = await getSite()
  return meta('Free alternatives to paid apps', `${s.swaps.length} paid apps and the free ones that do the same job, from ChatGPT and Canva to Photoshop, Microsoft Office and PDF readers.`, '/free')
}
export default async function Page() {
  const s = await getSite()
  return <ListPage site={s} slug="free" list={<><Trail path={[['Home', '/'], ['Free swaps', '/free']]} /><SwapList swaps={s.swaps.map(swapCard)} ask={s.settings.ask} />
    <section className="sub" style={{ marginTop: 46 }}><h2>Free alternatives, A to Z</h2><div className="chips">{[...s.swaps].sort((a, b) => a.paid.localeCompare(b.paid)).map((x) => <Link key={x.slug} className="chip" href={`/free/${x.slug}`}>{plainName(x.paid)}</Link>)}</div></section></>} />
}
