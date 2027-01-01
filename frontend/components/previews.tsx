// Our own drawn examples of link previews
import type { ReactNode } from 'react'
import type { Site } from '@/lib/content'
import { Fan } from './ui'
export function Previews({ site, max = 99 }: { site: Site; max?: number }) {
  const all: [string, string, ReactNode][] = [
    ['Big words', 'When you have one thing to say.', <b key="a" className="big">Look for free first.</b>],
    ['Crossed out', 'When you replace something people know.', <b key="a" className="big"><s>Paid app</s><br />Free one</b>],
    ['One number', 'When a fact does the work.', <div key="a" style={{ display: 'contents' }}><b className="num">$0</b><i>is a good place to start</i></div>],
    // eslint-disable-next-line @next/next/no-img-element
    ['Friendly face', 'When you want people to like you.', <div key="a" style={{ display: 'contents' }}><img src="/brand/mascot/wow.webp" alt="" /><b>Hi. Need a tool?</b></div>],
    ['Question', 'When people have the same worry.', <b key="a" className="big">Do you need Pro?</b>],
    ['A set', 'When you share a list.', <div key="a" style={{ display: 'contents' }}><Fan tools={site.tools.slice(0, 4)} /><b>Four free tools</b></div>],
    ['Quote', 'When somebody said it better.', <div key="a" style={{ display: 'contents' }}><b className="quo">“I cancelled three apps today.”</b><i>Example quote</i></div>],
    ['Steps', 'When you teach something.', <ol key="a"><li>Copy</li><li>Paste</li><li>Done</li></ol>],
  ]
  return <div className="prevs">{all.slice(0, max).map(([name, line, art], i) => <article key={name} className="prev"><div className={`og o${i}`} aria-hidden="true">{art}</div><h3>{name}</h3><p className="muted">{line}</p></article>)}</div>
}
