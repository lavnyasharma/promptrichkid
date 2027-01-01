import { AdSpot } from '@/components/google'
import { Head, Swaps, Tile, Title } from '@/components/ui'
import { notFound } from 'next/navigation'
import { getSite, swapCard } from '@/lib/content'
import { longDate } from '@/lib/format'
import { meta } from '@/lib/meta'
import { JsonLd, plainName, swapAnswers, swapLine, swapTitle, Trail } from '@/lib/seo'

type Props = { params: Promise<{ slug: string }> }
export const generateStaticParams = async () => (await getSite()).swaps.map(({ slug }) => ({ slug }))
export async function generateMetadata({ params }: Props) {
  const { slug } = await params, x = (await getSite()).swaps.find((i) => i.slug === slug)
  return x ? meta(swapTitle(x), swapLine(x), `/free/${slug}`) : {}
}
export default async function Page({ params }: Props) {
  const { slug } = await params, s = await getSite(), x = s.swaps.find((i) => i.slug === slug)
  if (!x) notFound()
  const more = s.swaps.filter((y) => y !== x).sort((a, b) => Number(b.cat === x.cat) - Number(a.cat === x.cat)).slice(0, 3)
  return <div className="wrap inner"><Trail path={[['Home', '/'], ['Free swaps', '/free'], [`Free ${plainName(x.paid)} alternatives`, `/free/${slug}`]]} />
    <JsonLd data={{ '@type': 'ItemList', name: `Free alternatives to ${plainName(x.paid)}`, numberOfItems: x.options.length, itemListElement: x.options.map((o, i) => ({ '@type': 'ListItem', position: i + 1, name: o.name, url: o.url })) }} />
    <Title title={<>Free alternatives to <s>{plainName(x.paid)}</s></>} line={<>{x.job}, for free. Try <strong>{x.best}</strong> first.</>} />
    {x.checked && <p className="muted checked">Free plans last checked <time dateTime={x.checked}>{longDate(x.checked)}</time></p>}
    <div className="opts">{x.options.map((o) => <article key={o.name} className="opt"><div className="row"><Tile name={o.name} art={o.art} />{o.name === x.best && <span className="stamp">Try first</span>}</div><h2>{o.name}</h2><p>{o.line}</p><dl className="facts"><dt>Cost</dt><dd>{o.type}</dd><dt>Works on</dt><dd>{o.where}</dd><dt>The catch</dt><dd>{o.catch}</dd></dl><a className="btn" href={o.url} target="_blank" rel="noopener">Open {o.name}</a></article>)}</div>
    <p className="note">Before you switch, open two of your old files in the new app and check they look right. Keep the originals.</p>
    <section className="sub"><h2>Quick answers</h2><dl className="facts" style={{ marginTop: 0, maxWidth: '70ch' }}>{swapAnswers(x).map((f) => <div key={f.q}><dt>{f.q}</dt><dd>{f.a}</dd></div>)}</dl></section>
    <AdSpot ids={s.settings.google} />
    <section style={{ paddingBottom: 0 }}><Head title="More swaps" more="All swaps" to="/free" /><Swaps items={more.map(swapCard)} /></section></div>
}
