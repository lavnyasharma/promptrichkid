import { Socials, To } from '@/components/ui'
import { ListPage } from '@/components/blocks'
import { getSite } from '@/lib/content'
import { pageMeta } from '@/lib/meta'

export const generateMetadata = () => pageMeta('menu')
export default async function Page() {
  const s = await getSite()
  return <ListPage site={s} slug="menu" list={<><div className="sect">{s.nav.groups.map((g) => <section key={g.name} className="sub"><h2>{g.name}</h2>{g.links.map((l) => <To key={l.to} to={l.to}><strong>{l.label}</strong><span className="muted">{l.line}</span></To>)}</section>)}</div><div className="social lt"><Socials items={s.settings.social} /></div></>} />
}
