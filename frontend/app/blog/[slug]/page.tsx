import { AdSpot } from '@/components/google'
import Link from 'next/link'
import { ShareButton } from '@/components/actions'
import { RichText } from '@/components/blocks'
import { Face, Head, Posts, To } from '@/components/ui'
import { longDate } from '@/lib/format'
import { notFound } from 'next/navigation'
import { getSite, postCard } from '@/lib/content'
import { meta } from '@/lib/meta'
import { JsonLd, siteUrl, Trail } from '@/lib/seo'

type Props = { params: Promise<{ slug: string }> }
export const generateStaticParams = async () => (await getSite()).posts.map(({ slug }) => ({ slug }))
export async function generateMetadata({ params }: Props) {
  const { slug } = await params, x = (await getSite()).posts.find((i) => i.slug === slug)
  return x ? meta(x.title, x.line, `/blog/${slug}`) : {}
}
export default async function Page({ params }: Props) {
  const { slug } = await params, s = await getSite(), x = s.posts.find((i) => i.slug === slug)
  if (!x) notFound()
  return <><Trail path={[['Home', '/'], ['Blog', '/blog'], [x.title, `/blog/${slug}`]]} /><JsonLd data={{ '@type': 'Article', headline: x.title, description: x.line, datePublished: x.date, dateModified: x.updated, mainEntityOfPage: `${siteUrl}/blog/${slug}`, image: x.picture?.url || `${siteUrl}/brand/share.png`, author: { '@type': 'Organization', name: s.settings.name, url: siteUrl }, publisher: { '@type': 'Organization', name: s.settings.name, url: siteUrl } }} /><article className="wrap inner read"><Link className="more" href="/blog">All articles</Link><h1>{x.title}</h1><p className="lead">{x.line}</p><p className="muted by"><Face mood="wow" /><span>{s.settings.name}, {longDate(x.date)}<br />{x.cat}, {x.mins} min read</span></p>
      <RichText nodes={x.body} site={s} />
      {x.tools.length > 0 && <><h2>Side by side</h2><div className="tbl"><table><thead><tr><th scope="col">Tool</th><th scope="col">Free plan</th><th scope="col">Our view</th></tr></thead><tbody>{x.tools.map((t) => <tr key={t.slug}><th scope="row"><Link className="more" href={`/tools/${t.slug}`}>{t.name}</Link></th><td>{t.free}</td><td>{t.verdict}</td></tr>)}</tbody></table></div></>}
      <div className="acts" style={{ margin: '34px 0' }}>{x.links.map((l) => <To key={l.to} className="btn" to={l.to}>{l.label}</To>)}<ShareButton /></div><AdSpot ids={s.settings.google} /></article>
    <section className="wrap" style={{ paddingTop: 0 }}><Head title="Read next" /><Posts items={s.posts.filter((p) => p !== x).slice(0, 3).map(postCard)} /></section></>
}
