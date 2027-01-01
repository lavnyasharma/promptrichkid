// Any page made in the CMS that has no page of its own here, like About or Privacy
import { notFound } from 'next/navigation'
import { ListPage } from '@/components/blocks'
import { getSite } from '@/lib/content'
import { pageMeta } from '@/lib/meta'

type Props = { params: Promise<{ slug: string }> }
export const generateStaticParams = async () => (await getSite()).pages.filter((p) => p.layout.length).map(({ slug }) => ({ slug }))
export const generateMetadata = async ({ params }: Props) => pageMeta((await params).slug)
export default async function Page({ params }: Props) {
  const { slug } = await params, s = await getSite()
  if (!s.pages.some((p) => p.slug === slug)) notFound()
  return <ListPage site={s} slug={slug} />
}
