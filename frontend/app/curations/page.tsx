import { Film, MoveCard } from '@/components/lists'
import { Previews } from '@/components/previews'
import { Head, Links } from '@/components/ui'
import { ListPage } from '@/components/blocks'
import { getSite } from '@/lib/content'
import { pageMeta } from '@/lib/meta'

export const generateMetadata = () => pageMeta('curations')
export default async function Page() {
  const s = await getSite()
  return <ListPage site={s} slug="curations" list={<>
    <section className="sub"><Head title="Link previews" line="Pictures that show when you share a link." more="All previews" to="/previews" /><Previews site={s} max={3} /></section>
    <section className="sub"><Head title="Motion" line="Tap one to play it, then copy the CSS." more="All motion" to="/motion" /><div className="moves">{s.moves.slice(0, 4).map((m) => <MoveCard key={m.className} m={m} />)}</div></section>
    <section className="sub"><Head title="Launch videos" line="See how good companies introduce something new." more="All videos" to="/launches" /><div className="films">{s.videos.slice(0, 3).map((v) => <Film key={v.id} v={v} />)}</div></section>
    <section className="sub"><Head title="Pictures and fonts" line="Free things to design with." more="See everything" to="/inspiration" /><Links items={s.ideas.slice(3, 7)} /></section>
  </>} />
}
