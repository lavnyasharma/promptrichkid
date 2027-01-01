import { Grid, Title } from '@/components/ui'
import { notFound } from 'next/navigation'
import { getSite, toolCard } from '@/lib/content'
import { meta } from '@/lib/meta'

type Props = { params: Promise<{ slug: string }> }
export const generateStaticParams = async () => (await getSite()).sets.map(({ slug }) => ({ slug }))
export async function generateMetadata({ params }: Props) {
  const { slug } = await params, x = (await getSite()).sets.find((i) => i.slug === slug)
  return x ? meta(x.title, x.line, `/collections/${slug}`) : {}
}
export default async function Page({ params }: Props) {
  const { slug } = await params, s = await getSite(), x = s.sets.find((i) => i.slug === slug)
  if (!x) notFound()
  return <div className="wrap inner"><Title title={x.title} line={x.line} /><p className="note">{x.tip}</p><Grid tools={x.tools.map(toolCard)} /></div>
}
