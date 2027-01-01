import { AdSpot } from '@/components/google'
import { Head, Swaps, Tile, Title } from '@/components/ui'
import { notFound } from 'next/navigation'
import { getSite, swapCard } from '@/lib/content'
import { meta } from '@/lib/meta'

type Props = { params: Promise<{ slug: string }> }
export const generateStaticParams = async () => (await getSite()).swaps.map(({ slug }) => ({ slug }))
export async function generateMetadata({ params }: Props) {
  const { slug } = await params, x = (await getSite()).swaps.find((i) => i.slug === slug)
  return x ? meta(`Free instead of ${x.paid}`, `${x.job}, for free. Try ${x.best} first.`, `/free/${slug}`) : {}
}
export default async function Page({ params }: Props) {
  const { slug } = await params, s = await getSite(), x = s.swaps.find((i) => i.slug === slug)
  if (!x) notFound()
  const more = s.swaps.filter((y) => y !== x).sort((a, b) => Number(b.cat === x.cat) - Number(a.cat === x.cat)).slice(0, 3)
  return <div className="wrap inner"><Title title={<s>{x.paid}</s>} line={<>{x.job}, for free. Try <strong>{x.best}</strong> first.</>} />
    <div className="opts">{x.options.map((o) => <article key={o.name} className="opt"><div className="row"><Tile name={o.name} art={o.art} />{o.name === x.best && <span className="stamp">Try first</span>}</div><h2>{o.name}</h2><p>{o.line}</p><dl className="facts"><dt>Cost</dt><dd>{o.type}</dd><dt>Works on</dt><dd>{o.where}</dd><dt>The catch</dt><dd>{o.catch}</dd></dl><a className="btn" href={o.url} target="_blank" rel="noopener">Open {o.name}</a></article>)}</div>
    <p className="note">Before you switch, open two of your old files in the new app and check they look right. Keep the originals.</p>
    <AdSpot ids={s.settings.google} />
    <section style={{ paddingBottom: 0 }}><Head title="More swaps" more="All swaps" to="/free" /><Swaps items={more.map(swapCard)} /></section></div>
}
