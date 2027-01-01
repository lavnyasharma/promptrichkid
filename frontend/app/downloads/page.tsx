import { DownloadButton } from '@/components/actions'
import { Tile } from '@/components/ui'
import { ListPage } from '@/components/blocks'
import { getSite } from '@/lib/content'
import { pageMeta } from '@/lib/meta'

export const generateMetadata = () => pageMeta('downloads')
export default async function Page() {
  const s = await getSite()
  const packs = [
    ['prompts', 'Prompt pack', `${s.prompts.length} prompts to copy`, s.prompts.map((p) => `${p.title} (${p.category})\n\n${p.text}`).join('\n\n----------\n\n')],
    ['swaps', 'Free swap list', `${s.swaps.length} paid apps and what to try first`, s.swaps.map((x) => `${x.paid} -> ${x.options.map((o) => `${o.name} (${o.url})`).join(', ')}`).join('\n')],
    ['tools', 'Every tool, by category', `${s.tools.length} tools with links`, s.categories.map((c) => `${c.name.toUpperCase()}\n${c.groups.map((g) => `\n${g.name}\n${g.tools.map((t) => `- ${t.name}: ${t.url}`).join('\n')}`).join('\n')}`).join('\n\n\n')],
  ]
  return <ListPage site={s} slug="downloads" list={<div className="opts">{packs.map(([id, name, line, text]) => <article key={id} className="opt"><div className="row"><Tile name={name} art={name.length} /></div><h2>{name}</h2><p>{line}, in a plain text file.</p><DownloadButton name={`freefirst-${id}.txt`} text={`FreeFirst: ${name}\n\n${text}\n`} /></article>)}</div>} />
}
