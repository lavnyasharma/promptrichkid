import Link from 'next/link'
import { Code } from '@/components/setup'
import { Face, Head, SkillCard, Tile } from '@/components/ui'
import { notFound } from 'next/navigation'
import { getSite } from '@/lib/content'
import { meta } from '@/lib/meta'

type Props = { params: Promise<{ slug: string }> }
export const generateStaticParams = async () => (await getSite()).skills.map(({ slug }) => ({ slug }))
export async function generateMetadata({ params }: Props) {
  const { slug } = await params, x = (await getSite()).skills.find((i) => i.slug === slug)
  return x ? meta(`${x.name} skill`, x.line, `/skills/${slug}`) : {}
}
export default async function Page({ params }: Props) {
  const { slug } = await params, s = await getSite(), x = s.skills.find((i) => i.slug === slug)
  if (!x) notFound()
  const more = s.skills.filter((k) => k !== x).sort((a, b) => Number(b.cat === x.cat) - Number(a.cat === x.cat)).slice(0, 3)
  return <div className="wrap inner"><Link className="more" href="/skills">All skills</Link><div className="detail"><div><div className="intro"><Tile name={x.name} art={x.n} size="l" /><div><h1>{x.name}</h1><p>{x.line}</p></div></div>
      <h2 className="h">Add it</h2><p className="muted">Paste this in your terminal. It works with Claude Code, Cursor and others.</p><Code text={`npx skills add ${x.repo} --skill ${x.install}`} /><h2 className="h">Then ask</h2><Code text={x.ask} label="Copy question" />
      <div className="acts" style={{ marginTop: 28 }}><a className="btn" href={`https://github.com/${x.repo}/tree/HEAD/${x.folder}`} target="_blank" rel="noopener">View on GitHub</a></div></div>
    <aside className="take"><Face mood="wink" /><h3>Good to know</h3><dl className="facts" style={{ marginTop: 0 }}><dt>Made by</dt><dd>{x.maker}</dd><dt>Original name</dt><dd>{x.install}</dd><dt>GitHub project</dt><dd><a href={`https://github.com/${x.repo}`} target="_blank" rel="noopener" style={{ overflowWrap: 'anywhere' }}>{x.repo}</a></dd><dt>Topic</dt><dd>{x.cat}</dd></dl><p style={{ marginTop: 20 }}>A skill can include code. Read it before you add it.</p></aside></div>
    <section style={{ paddingBottom: 0 }}><Head title="More skills" /><div className="grid">{more.map((k) => <SkillCard key={k.slug} s={k} />)}</div></section></div>
}
