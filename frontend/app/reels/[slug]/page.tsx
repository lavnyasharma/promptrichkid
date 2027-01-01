import Link from 'next/link'
import { CopyButton, ReelPlayer } from '@/components/actions'
import { Face, InstagramIcon, Swaps, ToolRow } from '@/components/ui'
import { notFound } from 'next/navigation'
import { getSite, swapCard } from '@/lib/content'
import { meta } from '@/lib/meta'

type Props = { params: Promise<{ slug: string }> }
export const generateStaticParams = async () => (await getSite()).reels.map(({ slug }) => ({ slug }))
export async function generateMetadata({ params }: Props) {
  const { slug } = await params, x = (await getSite()).reels.find((i) => i.slug === slug)
  return x ? meta(x.title, x.steps[0] || x.title, `/reels/${slug}`) : {}
}
export default async function Page({ params }: Props) {
  const { slug } = await params, s = await getSite(), x = s.reels.find((i) => i.slug === slug)
  if (!x) notFound()
  const instagram = s.settings.social.find((i) => i.network === 'Instagram')?.url
  return <div className="wrap inner"><Link className="more" href="/reels">All reels</Link><div className="watch"><div>
      <div className="player">{x.instagram ? <ReelPlayer url={x.instagram.replace(/[/?]*(\?.*)?$/, '')} title={x.title}><h3>{x.title}</h3><Face mood={x.cover} /></ReelPlayer> : <div className="rl r0"><span className="tag">Demo reel</span><h3>{x.title}</h3><Face mood={x.cover} /></div>}</div>
      {(x.instagram || instagram) && <a className="btn" href={x.instagram || instagram} target="_blank" rel="noopener"><InstagramIcon />{x.instagram ? 'Watch on Instagram' : 'Open our Instagram'}</a>}</div>
    <div><h1>{x.title}</h1><ol className="steps">{x.steps.map((t, i) => <li key={i}>{t}</li>)}</ol>
      {x.prompt && <div className="paper"><h3>{x.prompt.title}</h3><pre style={{ marginTop: 12, minHeight: 0 }}>{x.prompt.text}</pre><CopyButton text={x.prompt.text} label="Copy prompt" done="Copied. Now paste it into your AI app" /></div>}
      {x.swap && <div style={{ marginTop: 20 }}><Swaps items={[swapCard(x.swap)]} /></div>}
      <h2 style={{ margin: '38px 0 10px', fontSize: '2rem' }}>Tools in this reel</h2><div className="rows two-up">{x.tools.map((t) => <ToolRow key={t.slug} t={t} />)}</div></div></div></div>
}
