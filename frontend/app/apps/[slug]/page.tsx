import Link from 'next/link'
import { Grid, Title } from '@/components/ui'
import { notFound } from 'next/navigation'
import { getSite, toolCard } from '@/lib/content'
import { meta } from '@/lib/meta'

type Props = { params: Promise<{ slug: string }> }
export const generateStaticParams = async () => (await getSite()).platforms.map(({ slug }) => ({ slug }))
export async function generateMetadata({ params }: Props) {
  const { slug } = await params, x = (await getSite()).platforms.find((i) => i.slug === slug)
  return x ? meta(`Free tools that work with ${x.name}`, x.line, `/apps/${slug}`) : {}
}
export default async function Page({ params }: Props) {
  const { slug } = await params, s = await getSite(), x = s.platforms.find((i) => i.slug === slug)
  if (!x) notFound()
  return <div className="wrap inner"><Title title={x.name} line={x.line} /><Grid tools={x.tools.map(toolCard)} /><p className="note">Connections change. Check the tool&apos;s own site before you rely on one.</p><Link className="more" href="/apps">See everything else</Link></div>
}
