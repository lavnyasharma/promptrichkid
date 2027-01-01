import Link from 'next/link'
import { Points, Title } from '@/components/ui'
import { notFound } from 'next/navigation'
import { getSite } from '@/lib/content'
import { meta } from '@/lib/meta'

type Props = { params: Promise<{ slug: string }> }
export const generateStaticParams = async () => (await getSite()).comparisons.map(({ slug }) => ({ slug }))
export async function generateMetadata({ params }: Props) {
  const { slug } = await params, x = (await getSite()).comparisons.find((i) => i.slug === slug)
  return x ? meta(x.title, x.short, `/compare/${slug}`) : {}
}
export default async function Page({ params }: Props) {
  const { slug } = await params, s = await getSite(), x = s.comparisons.find((i) => i.slug === slug)
  if (!x) notFound()
  return <div className="wrap inner"><Title title={x.title} line={x.short} mood={x.verdict === 'Stay Free' ? 'wink' : 'think'} /><p style={{ marginBottom: 30 }}><span className="stamp big">{x.verdict}</span></p>
    <div className="tbl"><table><thead><tr><th scope="col"><span className="vh">Feature</span></th><th scope="col">Free</th><th scope="col">{x.paidName}</th></tr></thead><tbody>{x.rows.map((r) => <tr key={r.feature}><th scope="row">{r.feature}</th><td>{r.free}</td><td>{r.paid}</td></tr>)}<tr><th scope="row">Price</th><td>$0</td><td>{x.price}</td></tr></tbody></table></div>
    <p className="muted">US price. {x.priceNote} Our view from public information.</p>
    <div className="two"><div><h2>What paying gets you</h2><Points items={x.benefits} /></div><div><h2>Final advice for beginners</h2><p style={{ marginTop: 16 }}>{x.advice}</p><div className="acts" style={{ marginTop: 22 }}><Link className="btn small" href={`/tools/${x.tool.slug}`}>About {x.tool.name}</Link>{x.alternative && <Link className="btn small ghost" href={`/tools/${x.alternative.slug}`}>Free option: {x.alternative.name}</Link>}</div></div></div></div>
}
