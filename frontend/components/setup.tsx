import type { ReactNode } from 'react'
import type { Mcp } from '@/lib/types'
import { CopyButton } from './actions'
export const Code = ({ text, label = 'Copy' }: { text: string; label?: string }) => <div className="code"><pre tabIndex={0}>{text}</pre><CopyButton text={text} label={label} /></div>
export function Setup({ m }: { m: Mcp }) {
  const web = m.kind === 'Online', [command, ...args] = m.at.split(' '), json = (o: unknown) => JSON.stringify(o, null, 2), local = { command, args }
  const ways: [string, ReactNode][] = [
    ['Claude app', web ? <p key="a">Open Settings, then Connectors. Add a custom connector and paste the address.</p> : <div key="a"><p>Open Settings, then Developer, and edit the config file. Add this, then restart Claude.</p><Code text={json({ mcpServers: { [m.slug]: local } })} /></div>],
    ['Claude Code', <Code key="a" text={web ? `claude mcp add --transport http ${m.slug} ${m.at}` : `claude mcp add ${m.slug} -- ${m.at}`} />],
    ['Cursor', <div key="a"><p>Add this to the file <strong>.cursor/mcp.json</strong>.</p><Code text={json({ mcpServers: { [m.slug]: web ? { url: m.at } : local } })} /></div>],
    ['VS Code', <div key="a"><p>Add this to the file <strong>.vscode/mcp.json</strong>.</p><Code text={json({ servers: { [m.slug]: web ? { type: 'http', url: m.at } : { type: 'stdio', ...local } } })} /></div>],
  ]
  return <>{ways.map(([name, body], i) => <details key={name} className="fold" open={!i}><summary>{name}</summary><div>{body}</div></details>)}</>
}
