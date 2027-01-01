import Link from 'next/link'
import { JumpButton } from '@/components/actions'
import { Grid, Title } from '@/components/ui'
import { notFound } from 'next/navigation'
import { getSite, toolCard } from '@/lib/content'
import { meta } from '@/lib/meta'

type Props = { params: Promise<{ slug: string }> }
export const generateStaticParams = async () => (await getSite()).categories.map(({ slug }) => ({ slug }))
export async function generateMetadata({ params }: Props) {
  const { slug } = await params, x = (await getSite()).categories.find((i) => i.slug === slug)
  return x ? meta(x.slug === 'ai' ? 'Free AI tools' : `Free ${x.name.toLowerCase()} tools`, `${x.line} ${x.tools.length} tools that are free or have a free plan.`, `/categories/${slug}`) : {}
}
export default async function Page({ params }: Props) {
  const { slug } = await params, s = await getSite(), x = s.categories.find((i) => i.slug === slug)
  if (!x) notFound()
  return <div className="wrap inner"><Title title={x.name} line={x.line} /><nav className="chips" aria-label="Jump to" style={{ margin: '0 0 36px' }}>{x.groups.map((g, i) => <JumpButton key={g.name} to={`g${i}`} label={g.name} />)}</nav>
    {x.groups.map((g, i) => <section key={g.name} className="sub" id={`g${i}`}><h2>{g.name}</h2><Grid tools={g.tools.map(toolCard)} /></section>)}
    <section className="sub"><h2>Other categories</h2><div className="chips">{s.categories.filter((c) => c !== x).map((c) => <Link key={c.slug} className="chip" href={`/categories/${c.slug}`}>{c.name}</Link>)}</div></section></div>
}
